import { ZH } from "./zh";
import { ZH_BACKEND } from "./zh-backend";
import type { ModuleResult } from "./types";

export type Lang = "en" | "zh";

export function normaliseLang(raw: string | null | undefined): Lang {
  if (!raw) return "en";
  return /^zh\b/i.test(raw.trim()) ? "zh" : "en";
}

export function langDirective(lang: Lang): string {
  if (lang !== "zh") return "";
  return "\n\nIMPORTANT: Write every user-facing sentence in Simplified Chinese (简体中文). Keep code, URLs, schema type names and technical identifiers unchanged.";
}

export function pick(lang: Lang, en: string, zh: string): string {
  return lang === "zh" ? zh : en;
}

const DICT: Record<string, string> = {
  ...ZH,
  ...ZH_BACKEND,
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TEMPLATES = Object.entries(DICT)
  .filter(([key]) => key.includes('{x}'))
  .map(([key, value]) => ({
    regex: new RegExp('^' + key.split('{x}').map(escapeRegExp).join('(.+?)') + '$'),
    value,
  }));

const PATTERNS: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [
    /^(\d+) render-blocking scripts? found — add async or defer to improve page load$/,
    (m) =>
      `发现 ${m[1]} 个阻塞渲染的脚本 —— 添加 async 或 defer 以改善页面加载`,
  ],
  [/^Slow TTFB: (\d+)ms$/, (m) => `TTFB 过慢：${m[1]}ms`],
  [/^Blocking AI crawlers: (.+)$/, (m) => `屏蔽 AI 爬虫：${m[1]}`],
  [
    /^(\d+) H1 tags? \(should be exactly 1\)$/,
    (m) => `${m[1]} 个 H1 标签（应恰好为 1 个）`,
  ],
  [
    /^DOM too large: ([\d,]+) elements \(target ≤ 1,500\)$/,
    (m) => `DOM 过大：${m[1]} 个元素（目标 ≤ 1,500）`,
  ],
  [
    /^HTML document is ([\d,]+) KB — large document size \(excludes JS\/CSS\/images\)$/,
    (m) => `HTML 文档为 ${m[1]} KB —— 文档过大（不含 JS/CSS/图片）`,
  ],
  [
    /^(\d+) unsafe cross-origin links? — add rel="noopener noreferrer"$/,
    (m) => `${m[1]} 个不安全的跨源链接 —— 添加 rel="noopener noreferrer"`,
  ],
  [/^Deprecated HTML tags: <(.+)>$/, (m) => `已弃用的 HTML 标签：<${m[1]}>`],
  [
    /^Missing OG tags: (.+) — affects social sharing and AI citation$/,
    (m) => `缺少 OG 标签：${m[1]} —— 影响社交分享和 AI 引用`,
  ],
  [/^Missing (.+) schema$/, (m) => `缺少 ${m[1]} Schema`],
  [
    /^LocalBusiness schema missing fields: (.+)$/,
    (m) => `LocalBusiness Schema 缺少字段：${m[1]}`,
  ],
  [
    /^E-commerce: Missing (.+) schema — needed for Google Shopping rich results$/,
    (m) => `电商：缺少 ${m[1]} Schema —— Google Shopping 富媒体结果需要它`,
  ],
  [
    /^Domain only (\d+) year\(s\) old — low trust signal$/,
    (m) => `域名仅 ${m[1]} 年历史 —— 信任信号偏低`,
  ],
  [
    /^Only (\d+) internal links — strengthen internal linking for crawlability$/,
    (m) => `只有 ${m[1]} 个内部链接 —— 加强内链以提升可抓取性`,
  ],
  [
    /^TTFB of (\d+)ms detected — slow sites are penalised in Core Web Vitals and crawl budget\.$/,
    (m) =>
      `检测到 TTFB 为 ${m[1]}ms —— 慢站点会在 Core Web Vitals 和抓取预算中受到惩罚。`,
  ],
  [
    /^Only (\d+) indexed pages from Common Crawl found — low crawl coverage reduces both Google ranking and LLM citation likelihood\.$/,
    (m) =>
      `Common Crawl 中仅找到 ${m[1]} 个已收录页面 —— 抓取覆盖不足会同时降低 Google 排名和 LLM 引用概率。`,
  ],
  [
    /^Actively blocking (\d+) AI crawler\(s\) — this prevents any crawling or citation by LLM-based engines\.$/,
    (m) =>
      `正在主动屏蔽 ${m[1]} 个 AI 爬虫 —— 这会阻止所有基于 LLM 的引擎抓取或引用。`,
  ],
  [
    /^(\d+) audit modules? failed — data for these areas is missing$/,
    (m) => `${m[1]} 个审计模块失败 —— 这些领域的数据缺失`,
  ],
  [
    /^The following modules could not complete: (.+)\. Scores and recommendations for these areas are absent or based on partial data\.$/,
    (m) =>
      `以下模块未能完成：${m[1]}。这些领域的得分和建议缺失，或基于部分数据。`,
  ],
  [
    /^Only (\d+) words detected\. Pages with fewer than 400 words.*$/,
    (m) =>
      `仅检测到 ${m[1]} 个单词。少于 400 个单词的页面很少被 AI 引擎引用，也可能被 Google 视为内容单薄。`,
  ],
  [
    /^Only (\d+) words visible to search crawlers.*$/,
    (m) =>
      `搜索引擎爬虫只能看到 ${m[1]} 个单词 —— 页面依赖 JavaScript 加载内容，搜索和 AI 引擎看到的是没有文本或结构化数据的空壳。`,
  ],
  [/^(\d+) words?$/, (m) => `${m[1]} 个单词`],
  [/^(\d+) chars?$/, (m) => `${m[1]} 个字符`],
  [/^(\d+)ms$/, (m) => `${m[1]}ms`],
  [/^(\d+) KB$/, (m) => `${m[1]} KB`],
  [/^(\d+) H1 tags? found$/, (m) => `找到 ${m[1]} 个 H1 标签`],
  [/^(\d+) elements$/, (m) => `${m[1]} 个元素`],
  [
    /^(\d+)\/(\d+) images have alt text$/,
    (m) => `${m[1]}/${m[2]} 张图片有 alt 文本`,
  ],
  [/^(\d+) images? missing alt text$/, (m) => `${m[1]} 张图片缺少 alt 文本`],
  [
    /^(\d+) target="_blank" missing rel="noopener"$/,
    (m) => `${m[1]} 个 target="_blank" 链接缺少 rel="noopener"`,
  ],
  [/^(\d+) blocking scripts?$/, (m) => `${m[1]} 个阻塞脚本`],
  [/^(\d+) redirect hops?$/, (m) => `${m[1]} 次重定向跳转`],
  [/^(\d+) days? remaining$/, (m) => `剩余 ${m[1]} 天`],
  [/^(\d+) year\(s\) old$/, (m) => `${m[1]} 年历史`],
];

export function translateText(value: string, lang: Lang): string {
  if (lang === "en" || !value) return value;
  const key = value.replace(/\s+/g, " ").trim();
  if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];

  const prefix = key.match(/^([^\p{L}\p{N}]{1,6}\s+)/u);
  if (prefix) {
    const rest = key.slice(prefix[0].length);
    if (Object.prototype.hasOwnProperty.call(DICT, rest))
      return prefix[1] + DICT[rest];
  }

  for (const [re, fn] of PATTERNS) {
    const match = key.match(re);
    if (match) return fn(match);
  }

  for (const template of TEMPLATES) {
    const match = key.match(template.regex);
    if (match) {
      let index = 0;
      return template.value.replace(/\{x\}/g, () => match[++index] ?? '');
    }
  }
  return value;
}

const AI_MODULES = new Set([
  "geo_predicted",
  "keywords",
  "ai_content_insights",
  "recommendations",
]);

const SKIP_KEYS = new Set([
  "page_meta",
  "h1_texts",
  "h1_tags",
  "h2_tags",
  "top_keywords",
  "tech_stack",
  "schemas_found",
  "social_profiles",
  "missing_alt_srcs",
  "preview",
  "chain",
  "records",
  "nameservers",
  "sitemap_urls",
  "queries",
  "keywords",
  "seeds",
  "versions",
  "url",
  "href",
  "src",
  "domain",
  "word",
  "keyword",
  "query",
  "raw",
  "headers",
  "value",
  "ip",
  "registrar",
  "created",
  "expires",
  "valid_from",
  "valid_to",
  "dns",
  "hosting",
  "server",
  "cdn",
  "cms",
  "framework",
  "organization",
  "person",
  "address",
  "phone",
  "email",
  "favicon",
]);

function localizeDeep(value: unknown, lang: Lang): unknown {
  if (typeof value === "string") return translateText(value, lang);
  if (Array.isArray(value))
    return value.map((item) => localizeDeep(item, lang));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(
      value as Record<string, unknown>,
    )) {
      out[key] = SKIP_KEYS.has(key) ? item : localizeDeep(item, lang);
    }
    return out;
  }
  return value;
}

export function localizeModuleResult(
  module: string,
  result: ModuleResult,
  lang: Lang,
): ModuleResult {
  if (lang === "en" || AI_MODULES.has(module) || result.data == null)
    return result;
  return { ...result, data: localizeDeep(result.data, lang) };
}

export function localizeRecommendations<
  T extends { title: string; why: string; what_to_do: string },
>(recommendations: T[], lang: Lang): T[] {
  if (lang === "en") return recommendations;
  return recommendations.map((rec) => ({
    ...rec,
    title: translateText(rec.title, lang),
    why: translateText(rec.why, lang),
    what_to_do: translateText(rec.what_to_do, lang),
  }));
}

export function localizeAudit<T extends Record<string, unknown>>(
  audit: T,
  lang: Lang,
): T {
  if (lang === "en") return { ...audit, lang } as T;
  if (audit.lang === lang) return audit;
  const modules = audit.modules as Record<string, ModuleResult> | undefined;
  if (!modules) return audit;

  const localizedModules: Record<string, ModuleResult> = {};
  for (const [name, result] of Object.entries(modules)) {
    if (name === "recommendations") {
      const recs = result.data as
        Array<{ title: string; why: string; what_to_do: string }> | undefined;
      localizedModules[name] = recs
        ? { ...result, data: localizeRecommendations(recs, lang) }
        : result;
    } else {
      localizedModules[name] = localizeModuleResult(name, result, lang);
    }
  }

  return {
    ...audit,
    lang,
    modules: localizedModules,
  };
}

export function localizeSseEvent(event: string, data: unknown, lang: Lang): unknown {
  if (lang === "en" || !data || typeof data !== "object") return data;

  if (event === "complete") {
    return localizeAudit(data as Record<string, unknown>, lang);
  }

  if (event === "error") {
    const payload = data as { message?: string };
    return {
      ...payload,
      message: payload.message
        ? translateText(payload.message, lang)
        : payload.message,
    };
  }

  if (event === "section") {
    const payload = data as { module?: string } & Record<string, unknown>;
    const module = payload.module;
    if (!module) return data;

    if (module === "cache_hit") {
      const audit = payload.data as Record<string, unknown> | undefined;
      return audit ? { ...payload, data: localizeAudit(audit, lang) } : data;
    }

    if (module === "recommendations") {
      const recs = payload.data as
        Array<{ title: string; why: string; what_to_do: string }> | undefined;
      return recs
        ? { ...payload, data: localizeRecommendations(recs, lang) }
        : data;
    }

    const result = {
      status: (payload.status ?? "ok") as ModuleResult["status"],
      data: payload.data,
      error: payload.error as string | undefined,
      duration_ms: payload.duration_ms as number | undefined,
    };
    const localized = localizeModuleResult(module, result, lang);
    return { ...payload, ...localized };
  }

  return data;
}
