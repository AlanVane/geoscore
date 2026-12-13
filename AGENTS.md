# AGENTS.md

GeoScore is a Cloudflare Workers SEO and AI-visibility audit tool. This repo is the AlanVane fork deployed to alanpally.com.

## Stack

- Backend: Cloudflare Workers, TypeScript, D1, KV, Vectorize, Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`).
- Frontend: Workers static assets, plain HTML/CSS/JS, no build step.
- Package manager: npm. Use `package-lock.json`; do not introduce pnpm or yarn.
- Compatibility date: `2026-12-09` in `wrangler.toml` and `wrangler.frontend.toml`.

## Deployment

| Resource        | Name or URL                                         |
| --------------- | --------------------------------------------------- |
| Frontend        | https://geoscore.alanpally.com                      |
| Backend         | https://geo-audit-api.alanpally.com                 |
| Backend Worker  | `geo-audit-api`                                     |
| Frontend Worker | `geoscoreapp`                                       |
| D1              | `audit-db` / `4fcc587c-7364-4f5a-b0c2-2531a4f0d152` |
| KV              | `AUDIT_KV` / `6e34b1b761754f93b8b7b372e894af8c`     |
| KV              | `BUDGET_KV` / `cf5573e52dd143f899554a7e424a345c`    |
| Vectorize       | `audit-vectors`                                     |
| Cron            | `0 2 * * *` and `0 8 * * 1` UTC                     |

- `workers_dev` and preview URLs are disabled.
- CI runs on pull requests and pushes to `main`: `npm ci`, TypeScript, frontend syntax, and both Wrangler dry-runs. On `main`, after checks pass, it deploys changed backend/frontend Workers and runs a smoke test. Manual deploy is still available as a fallback.
- CI uses `CLOUDFLARE_API_TOKEN` (GitHub secret) and `CLOUDFLARE_ACCOUNT_ID` (GitHub variable).
- `DEPLOYMENT.md` holds the deployment record and verification results. Query Worker versions with `wrangler deployments list`.

## Access

- `geoscore.alanpally.com` is protected by the Cloudflare Access app `GeoScore` (`c0b63b30-407e-47e1-90b5-6a25cf25ecc1`) with the reusable policy `GeoScore users`: allow `apple.shan@gmail.com`, One-time PIN, 24h session.
- `geo-audit-api.alanpally.com` is intentionally public; the frontend calls it cross-origin and the Worker keeps `Access-Control-Allow-Origin: *`.
- Unauthenticated requests to the frontend return 302 to `alanpally.cloudflareaccess.com`. Do not treat that as a failed smoke test.

## Commands

```bash
npm run dev                 # wrangler dev
npm run deploy              # deploy backend
npm run deploy:pages        # deploy frontend static assets
npm run db:migrate          # apply D1 migrations remotely
npx tsc --noEmit            # typecheck
node --check frontend/app.js
npx wrangler deploy --dry-run
npx wrangler deploy --config wrangler.frontend.toml --dry-run
```

## Email

- Alert emails are Resend-only. `ALERT_FROM` defaults to `alerts@send.alanpally.com` in `src/index.ts`; `wrangler.toml` does not set `ALERT_*`.
- Resend verifies `send.alanpally.com` through Cloudflare DNS. Do not move Resend records to the root domain.
- `RESEND_API_KEY` is a Worker secret on `geo-audit-api`.
- Root `alanpally.com` receives mail through Cloudflare Email Routing: MX `route1/2/3.mx.cloudflare.net`, SPF `include:_spf.mx.cloudflare.net`, DMARC `p=reject`.
- Cloudflare Email Sending stays enabled on `alanpally.com` for the `saasmail` worker at `mail.alanpally.com`. Do not run `wrangler email sending disable alanpally.com`.
- Generated links use `APP_URL = https://geoscore.alanpally.com` in `src/index.ts`.
- `ALERT_MODE=public` accepts any subscriber. `ALERT_MODE=fixed` only sends to `ALERT_EMAILS`. Do not add `ALERT_*` back to `wrangler.toml`; override with a Worker variable only when needed.

## Optional keys

Set with `npx wrangler secret put <NAME>`. Missing keys degrade features but do not break the app.

| Key                 | Effect when set                                   | Effect when missing               |
| ------------------- | ------------------------------------------------- | --------------------------------- |
| `PAGESPEED_API_KEY` | `/api/lighthouse` uses the PageSpeed Insights API | `/api/lighthouse` returns 503     |
| `GOOGLE_API_KEY`    | CrUX real-user Core Web Vitals                    | CrUX module reports a missing key |
| `OPENPAGERANK_KEY`  | Authority score includes Open PageRank            | PageRank signal is omitted        |
| `GROQ_API_KEY`      | LLM fallback when Workers AI is unavailable       | Workers AI is the only LLM path   |

Current deployment: `PAGESPEED_API_KEY` and `GOOGLE_API_KEY` are set. `OPENPAGERANK_KEY` is not set because free keys are bound to one IP. `GROQ_API_KEY` is not set because Groq returns 403 from the current China egress.

## Conventions

- Use semantic commit messages.
- Open a PR and merge with a merge commit. Do not push directly to `main`.
- Keep `wrangler.toml` and `wrangler.toml.example` in sync.
- Keep TypeScript in the existing style: single quotes, 2-space indentation.
- Frontend code is plain JS in `frontend/`; there is no bundler or framework.
- Do not put secrets in the repo. Use `wrangler secret put`.
- Do not reintroduce `SEARXNG_URL` or `PERPLEXITY_API_KEY`; they were removed because the code never used them.

## Gotchas

- `wrangler secret put <NAME>` reads from stdin. `--name` is optional when running in the project directory.
- Local `wrangler dev --local` has no `RESEND_API_KEY`, so `/api/monitor` reports `enabled:false`.
- `/api/monitor` has shown rare transient TLS EOF errors. Retry before treating it as a failure.
- `wrangler d1 migrations list --remote` has shown transient `fetch failed` errors. Retry.
- Renaming a Worker is not a `wrangler` command. Use the Workers API or the dashboard.
- The backend and frontend have separate Wrangler configs and separate deploys.
- The alert email and `/embed.js` links depend on `APP_URL`; update it if the frontend domain changes.
- Workers AI returns OpenAI-format responses. Use `aiText()` from `src/lib/llm.ts` instead of reading `.response` directly.
- `chat`, `fix`, `schema-gen` and `llms-gen` return one `{response}` SSE event, not token-by-token streaming.

## Self-update

Update this file when Worker names, domains, bindings, deploy commands, email configuration, optional key behavior, or project conventions change. Do not duplicate large sections from `README.md` or `DEPLOYMENT.md`.
