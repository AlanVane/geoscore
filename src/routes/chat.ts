import type { Env } from '../lib/types';
import { CHAT_SYSTEM } from '../prompts';
import { type Lang, langDirective, pick } from '../lib/i18n';
import { aiText } from '../lib/llm';

export async function handleChat(req: Request, auditId: string, env: Env, ctx: ExecutionContext, lang: Lang = 'en'): Promise<Response> {
  let body: { question?: string; session_id?: string };
  try {
    body = await req.json() as { question?: string; session_id?: string };
  } catch {
    return new Response('{"error":"invalid JSON body"}', {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const question = body.question?.trim() ?? '';
  const sessionId = body.session_id ?? crypto.randomUUID();

  if (!question) {
    return new Response('{"error":"question required"}', {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Load audit data
  const audit = await env.DB.prepare(
    'SELECT full_json, summary_json FROM audits WHERE id = ?'
  ).bind(auditId).first<{ full_json: string; summary_json: string }>();

  if (!audit) {
    return new Response('{"error":"audit not found"}', {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Load recent chat history
  const history = await env.DB.prepare(
    `SELECT role, content FROM chat_history
     WHERE audit_id = ? AND session_id = ?
     ORDER BY created_at ASC LIMIT 10`
  ).bind(auditId, sessionId).all<{ role: string; content: string }>();

  // Save user message
  await env.DB.prepare(
    `INSERT INTO chat_history (audit_id, session_id, role, content) VALUES (?, ?, 'user', ?)`
  ).bind(auditId, sessionId, question).run();

  // Build context (truncate audit to save tokens)
  const auditContext = audit.full_json
    ? JSON.stringify(JSON.parse(audit.full_json)).slice(0, 6000)
    : audit.summary_json ?? '';

  const chatSystem = lang === 'zh'
    ? CHAT_SYSTEM.replace('say exactly: "That isn\'t in this audit."', 'say exactly: "本次审计中没有这项信息。"')
    : CHAT_SYSTEM;
  const messages = [
    { role: 'system' as const, content: `${chatSystem}${langDirective(lang)}\n\nAUDIT DATA:\n${auditContext}` },
    ...history.results.map((h) => ({ role: h.role as 'user' | 'assistant', content: h.content })),
    { role: 'user' as const, content: question },
  ];

  // Stream response
  let aiResult: unknown;
  try {
    aiResult = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
      messages,
      stream: false,
    } as Parameters<typeof env.AI.run>[1]);
  } catch {
    const message = pick(lang, 'AI is temporarily unavailable — please try again in a moment.', 'AI 暂时不可用 —— 请稍后重试。');
    const errMsg = `data: ${JSON.stringify({ response: message })}\ndata: [DONE]\n\n`;
    return new Response(errMsg, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  const text = aiText(aiResult);

  // Save assistant response (best-effort, async)
  if (text) {
    ctx.waitUntil(
      env.DB.prepare(
        `INSERT INTO chat_history (audit_id, session_id, role, content) VALUES (?, ?, 'assistant', ?)`
      ).bind(auditId, sessionId, text).run().catch(() => {})
    );
  }

  const sseBody = `data: ${JSON.stringify({ response: text })}\n\ndata: [DONE]\n\n`;
  return new Response(sseBody, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*',
      'X-Session-Id': sessionId,
    },
  });
}
