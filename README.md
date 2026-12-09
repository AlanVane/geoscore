# GeoScore — SEO & AI Visibility Audit Tool

<p align="center">
  <a href="https://geoscore.alanpally.com">
    <img src="https://geoscore.alanpally.com/og-image.svg" alt="GeoScore — Free SEO & AI Visibility Audit" width="100%"/>
  </a>
</p>

A free, open-source SEO and AI-visibility audit tool that analyses any website in under 60 seconds. Built entirely on **Cloudflare's free tier** (Workers, Pages, D1, KV, Vectorize, Workers AI).

**Live demo → [geoscore.alanpally.com](https://geoscore.alanpally.com)**  
**Example → [stripe.com audit](https://geoscore.alanpally.com/?d=stripe.com)**

---

## What it audits

| Category | What's checked |
|---|---|
| **Technical SEO** | Crawlability, canonical, hreflang, sitemap, robots.txt, security headers, page weight, render-blocking scripts |
| **On-Page SEO** | Title, meta description, headings, internal links, PageSpeed / Core Web Vitals (mobile + desktop) |
| **Schema Markup** | JSON-LD detection, coverage gaps, e-commerce schema audit |
| **Content Quality** | Word count, readability (Flesch), keyword density, FAQ detection |
| **Off-Page SEO** | Backlink signals, social profile detection, SPF/DMARC/DKIM email security |
| **Domain Authority** | Domain age, Wikipedia/Wikidata presence, backlink sample |
| **AI Visibility (GEO)** | Citation prediction — simulates whether ChatGPT/Claude/Perplexity would cite your site for relevant queries |
| **Keywords** | Opportunity keywords by intent (informational, commercial, transactional) with geo-potential flags |
| **Accessibility** | WCAG 2.1 A/AA checks — alt text, labels, skip links, landmarks, heading hierarchy |
| **Security Audit** | CSP, HSTS, X-Frame-Options, referrer policy, SSL certificate validity |
| **Site Intelligence** | IP, hosting org, CDN, DNS, MX, carbon footprint estimate |
| **Redirect Chain** | Hop count, HTTPS redirect, www/non-www normalisation |

**Computed cards** (assembled from module data):
- SERP snippet preview & character-count warnings
- Social share card (OG/Twitter) with completeness audit
- E-E-A-T scorecard
- Technology stack (Wappalyzer-style)
- Readability score
- Font performance
- DNS & network
- AI Content Insights (business context, trust scores, freshness, opportunities)
- llms.txt generator

---

## Architecture

```
┌──────────────────────┐     SSE stream      ┌──────────────────────┐
│  Cloudflare Pages    │ ◄──────────────────  │  Cloudflare Worker   │
│  (frontend/*)        │                      │  (src/index.ts)      │
│  Static HTML + JS    │  REST + SSE          │                      │
└──────────────────────┘                      │  ┌────────────────┐  │
                                              │  │  D1 (SQLite)   │  │
                                              │  │  KV (cache)    │  │
                                              │  │  Vectorize     │  │
                                              │  │  Workers AI    │  │
                                              │  └────────────────┘  │
                                              └──────────────────────┘
```

Each audit module runs in parallel. Results stream back to the browser via **Server-Sent Events** so the UI fills in card by card as checks complete.

---

## Languages

The UI ships in English and Simplified Chinese. It follows the browser language by default, the nav switcher changes it live, and the choice is stored in `localStorage`. Add `?lang=zh` or `?lang=en` to a URL to force a language.

Frontend labels are translated by `frontend/i18n.js`. The Worker accepts the same `lang` parameter on audit, chat, fix, llms.txt, SERP, schema, GEO probe and comparison requests, and returns checks, issues, recommendations, security notes, AI copy and monitor emails in the selected language. Audit cache keys include the language, so switching languages never reuses a report written in the other language.

To add another language, extend the frontend `ZH` dictionary and `PATTERNS` list, plus the backend `src/lib/zh.ts`, `src/lib/zh-backend.ts` and language directives in `src/lib/i18n.ts`.

---

## Fork & Deploy in ~10 minutes

### Prerequisites

- [Cloudflare account](https://dash.cloudflare.com/sign-up) (free tier is enough)
- [Node.js](https://nodejs.org/) 18+ (for Wrangler CLI)
- [Git](https://git-scm.com/)

---

### Step 1 — Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/geoscore.git
cd geoscore
npm install
```

---

### Step 2 — Authenticate Wrangler

```bash
npx wrangler login
```

This opens a browser window to authorise Wrangler with your Cloudflare account.

---

### Step 3 — Create Cloudflare resources

Run each command and **note the IDs** printed — you'll need them in Step 4.

```bash
# D1 database
npx wrangler d1 create audit-db

# KV namespaces
npx wrangler kv namespace create AUDIT_KV
npx wrangler kv namespace create BUDGET_KV

# Vectorize index (768 dims = Workers AI embedding size)
npx wrangler vectorize create audit-vectors --dimensions=768 --metric=cosine
```

---

### Step 4 — Configure wrangler.toml

```bash
cp wrangler.toml.example wrangler.toml
```

Open `wrangler.toml` and replace the placeholder values with the IDs from Step 3:

```toml
[[d1_databases]]
database_id = "YOUR_D1_DATABASE_ID"    # ← paste here

[[kv_namespaces]]
binding = "AUDIT_KV"
id = "YOUR_AUDIT_KV_ID"               # ← paste here

[[kv_namespaces]]
binding = "BUDGET_KV"
id = "YOUR_BUDGET_KV_ID"              # ← paste here
```

Also update the `NOMINATIM_USER_AGENT` variable with your own contact info (required by OpenStreetMap's terms of use):

```toml
[vars]
NOMINATIM_USER_AGENT = "YourAppName/1.0 (you@yourdomain.com)"
```

> **Note:** This repository tracks a working `wrangler.toml` for the deployed instance. When forking, replace the resource IDs, routes and vars with your own. `wrangler.toml.example` has placeholders.

---

### Step 5 — Apply database migrations

```bash
# Local development
npm run db:migrate:local

# Remote (production)
npm run db:migrate
```

---

### Step 6 — Point the frontend at your Worker

Open `frontend/app.js` and update line 1:

```javascript
// Change this:
const API = 'https://audit-api.sprawf.workers.dev';

// To your Worker's URL or custom domain:
const API = 'https://geo-audit-api.YOUR_DOMAIN.com';
```

Also update the Worker URL in the `connect-src` directive in `frontend/_headers`.

> **Tip:** The Worker and frontend custom domains are configured in `wrangler.toml` and `wrangler.frontend.toml` under `[[routes]]`.

---

### Step 7 — Deploy

```bash
# Deploy the Worker (backend)
npm run deploy

# Deploy the frontend as Workers static assets
npm run deploy:pages
```

The frontend deploys through `wrangler.frontend.toml`. Cloudflare now delivers static assets through Workers, so there is no separate Pages project to create.

Your audit tool is now live at `https://geo-audit-api.YOUR_DOMAIN.com` (API) and `https://geoscore.YOUR_DOMAIN.com` (frontend). Replace those routes in `wrangler.toml` and `wrangler.frontend.toml` with your own domains.

---

### Step 8 (optional) — Local development

```bash
npm run dev
```

This starts a local Wrangler dev server at `http://127.0.0.1:8787`. The frontend at `frontend/index.html` can be opened directly in a browser — it will talk to your local Worker.

---

## Optional features

### Email alerts (weekly score monitoring)

The tool re-audits subscribed domains weekly and emails when the score changes by 5 points or more. Two providers are supported, selected at deployment time.

Cloudflare Email Sending (recommended)

No API key. The sender must use a domain onboarded to Email Sending (`npx wrangler email sending enable example.com`).

Add a binding to `wrangler.toml`:

```toml
[[send_email]]
name = "EMAIL"
```

Set `ALERT_FROM` to an address on that domain, for example `alerts@example.com`. Use the address only; the code adds the `GeoScore` display name.

Recipient rules:

- Workers Paid with a sending domain: any recipient. Use `ALERT_MODE = "public"` for open subscriptions.
- Workers Free with a sending domain: only verified destination addresses. Use `ALERT_MODE = "fixed"` and list those addresses in `ALERT_EMAILS`. Restrict the binding too:

```toml
[[send_email]]
name = "EMAIL"
allowed_destination_addresses = ["you@example.com", "friend@example.com"]
```

Resend

Resend still works on any plan. `ALERT_FROM` must be a sender verified in Resend.

```bash
npx wrangler secret put RESEND_API_KEY
```

Set `EMAIL_PROVIDER = "resend"` when both a `send_email` binding and `RESEND_API_KEY` are present. If only one is configured, it is selected automatically.

`ALERT_MODE` controls who receives alerts:

- `public`: the `/api/monitor` form accepts any email (Paid Cloudflare or Resend).
- `fixed`: the form subscribes every address in `ALERT_EMAILS` for the requested domain (Cloudflare Free, or a private deployment).

### SearXNG (fallback search)

For keyword research, the tool optionally calls a [SearXNG](https://searxng.org/) instance. Set the URL in `wrangler.toml`:

```toml
SEARXNG_URL = "https://your-searxng-instance.com"
```

Leave it empty to skip (keyword module uses Workers AI fallback instead).

---

## Environment variables reference

| Variable | Required | Description |
|---|---|---|
| `NOMINATIM_USER_AGENT` | Yes | Your app name + contact email for OpenStreetMap geocoding API |
| `SEARXNG_URL` | No | URL of a SearXNG search instance |
| `DAILY_BROWSER_BUDGET_SECONDS` | No | Max seconds/day for browser-based checks (default: 540) |
| `EMAIL_PROVIDER` | No | `auto` (default), `cloudflare`, or `resend` |
| `ALERT_MODE` | No | `public` or `fixed` (fixed uses `ALERT_EMAILS`) |
| `ALERT_EMAILS` | No | Comma-separated recipients for `fixed` mode |
| `ALERT_FROM` | No | Sender address; required for Cloudflare Email Sending, defaults to the Resend sender |
| `RESEND_API_KEY` | No | Resend API key for weekly monitoring alert emails |

---

## Project structure

```
geoscore/
├── frontend/               # Static site (Cloudflare Pages)
│   ├── index.html          # Single-page app shell
│   ├── app.js              # All UI logic (~3 700 lines)
│   ├── i18n.js             # English → Chinese UI translation layer
│   ├── print.css           # Print stylesheet
│   ├── _headers            # Cloudflare Pages HTTP headers
│   └── _redirects          # Cloudflare Pages redirects
│
├── src/
│   ├── index.ts            # Worker entry point & router
│   ├── lib/
│   │   ├── bot-detection.ts  # WAF/CAPTCHA page detection
│   │   ├── cache.ts          # KV audit caching
│   │   ├── http.ts           # Fetch with timeout helper
│   │   ├── i18n.ts           # English/Chinese helpers, cache-safe localisation
│   │   ├── llm.ts            # Workers AI wrapper
│   │   ├── rate-limit.ts     # Per-IP rate limiting via KV
│   │   ├── sse.ts            # Server-Sent Events helpers
│   │   ├── types.ts          # Shared TypeScript types (Env, etc.)
│   │   ├── zh.ts             # Shared UI dictionary
│   │   └── zh-backend.ts     # Worker-side report dictionary
│   │
│   ├── modules/            # One file per audit module
│   │   ├── accessibility.ts
│   │   ├── ai_content_insights.ts
│   │   ├── authority.ts
│   │   ├── content_quality.ts
│   │   ├── crux.ts           # Chrome UX Report (CrUX) API
│   │   ├── domain_intel.ts
│   │   ├── geo_predicted.ts  # AI citation prediction
│   │   ├── keywords.ts
│   │   ├── off_page_seo.ts
│   │   ├── on_page_seo.ts
│   │   ├── recommendations.ts
│   │   ├── redirect_chain.ts
│   │   ├── resolver.ts
│   │   ├── schema_audit.ts
│   │   ├── security_audit.ts
│   │   ├── site_intel.ts
│   │   ├── ssl_cert.ts
│   │   └── technical_seo.ts
│   │
│   ├── prompts/            # AI prompt templates
│   │
│   └── routes/             # HTTP route handlers
│       ├── audit.ts        # Main audit orchestrator (SSE streaming)
│       ├── businesses.ts
│       ├── chat.ts         # AI chat about audit results
│       ├── feedback.ts     # User corrections + learning
│       ├── fix.ts          # AI-generated fix guides
│       ├── history.ts      # Score history per domain
│       ├── llms_gen.ts     # llms.txt generator
│       └── search.ts       # Domain search
│
├── migrations/             # D1 SQL schema migrations
│   ├── 0001_init.sql
│   ├── 0002_seed_uae.sql
│   └── 0003_learning.sql
│
├── wrangler.toml.example   # Config template (copy → wrangler.toml)
├── tsconfig.json
└── package.json
```

---

## Cloudflare free tier limits

This project is designed to run comfortably within Cloudflare's free tier:

| Resource | Free limit | Typical usage |
|---|---|---|
| Workers requests | 100,000/day | ~1 request per audit |
| Workers CPU time | 10ms per request | Each module is async I/O, minimal CPU |
| D1 reads | 5M/day | ~50 reads per audit |
| D1 writes | 100K/day | ~5 writes per audit |
| KV reads | 100K/day | 1–2 reads per audit (cache check) |
| KV writes | 1,000/day | 1 write per audit (cache store) |
| Workers AI | ~10K neurons/day | Used for keyword + GEO + AI insights modules |
| Pages builds | 500/month | 1 per frontend deploy |

For high-traffic use, the AI modules (geo_predicted, keywords, ai_content_insights) are the first to hit limits. They fall back gracefully when quota is exceeded.

---

## Contributing

Pull requests welcome. Each module is isolated in `src/modules/` — adding a new audit check means creating a new file and wiring it in `src/routes/audit.ts`.

---

## License

MIT — do whatever you want with it. Attribution appreciated but not required.
