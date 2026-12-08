# GeoScore 部署记录

最后更新：2026-12-09

部署账号：Cloudflare Alanpally

仓库：https://github.com/AlanVane/geoscore

## 线上地址

| 用途     | 地址                                            |
| -------- | ----------------------------------------------- |
| 前端     | https://geoscore.alanpally.com                  |
| 后端 API | https://geo-audit-api.alanpally.com             |
| 健康检查 | https://geo-audit-api.alanpally.com/api/monitor |

`workers.dev` 和 preview URL 已关闭，只保留自定义域名。

## Cloudflare 资源

| 资源            | 名称          | 标识                                            |
| --------------- | ------------- | ----------------------------------------------- |
| D1              | audit-db      | `4fcc587c-7364-4f5a-b0c2-2531a4f0d152`          |
| KV              | AUDIT_KV      | `6e34b1b761754f93b8b7b372e894af8c`              |
| KV              | BUDGET_KV     | `cf5573e52dd143f899554a7e424a345c`              |
| Vectorize       | audit-vectors | 768 维 cosine                                   |
| Backend Worker  | audit-api     | 最近版本 `c5f1016e-79ae-44c2-9079-3e5286300558` |
| Frontend Worker | geoscoreapp   | 最近版本 `7467452e-1ace-4e38-b84e-0692927c5aab` |

D1 migrations 已应用：

- `0001_init.sql`
- `0002_seed_uae.sql`
- `0003_learning.sql`

Cron triggers：

- `0 2 * * *` UTC
- `0 8 * * 1` UTC

## 当前配置

- 前端自定义域名：`geoscore.alanpally.com`
- 后端自定义域名：`geo-audit-api.alanpally.com`
- `workers_dev = false`
- `preview_urls = false`
- `NOMINATIM_USER_AGENT = "GeoAuditTool/1.0 (tech@alanpally.com)"`
- `ALERT_FROM = "alerts@alanpally.com"`
- `ALERT_MODE = "public"`
- `EMAIL` binding 使用 Cloudflare Email Sending
- 没有配置可选密钥
- 不需要 `RESEND_API_KEY`

## 部署命令

```bash
npm run deploy        # 后端 Worker
npm run deploy:pages  # 前端 Workers 静态资源
npm run db:migrate    # 远程 D1 migrations
```

设置可选密钥：

```bash
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put PAGESPEED_API_KEY
npx wrangler secret put GOOGLE_API_KEY
npx wrangler secret put OPENPAGERANK_KEY
```

## 后续配置

### 邮件提醒

Cloudflare Email Sending 已经配置完成。当前是 `ALERT_MODE = "public"`，收件人来自 `/api/monitor` 的订阅表，不是 `ALERT_FROM`。`ALERT_FROM` 只是发件人。

接收周报的步骤：

1. 打开 https://geoscore.alanpally.com
2. 审计一个域名
3. 点 Monitor，填写自己的邮箱，点 Subscribe

如果改成固定收件人：

```toml
ALERT_MODE = "fixed"
ALERT_EMAILS = "you@example.com,friend@example.com"
```

注意这会关闭公开订阅。Free 部署还需要在 `[[send_email]]` 中配置 `allowed_destination_addresses`，并且每个地址都必须先验证。

### 可选密钥

| 变量                 | 作用                       | 不配置的后果                            |
| -------------------- | -------------------------- | --------------------------------------- |
| `GROQ_API_KEY`       | LLM 备用通道               | 使用 Workers AI，当前可用               |
| `PAGESPEED_API_KEY`  | Lighthouse                 | `/api/lighthouse` 返回 503              |
| `GOOGLE_API_KEY`     | CrUX 真实用户数据          | CrUX 模块提示缺少 key                   |
| `OPENPAGERANK_KEY`   | Authority 的 PageRank 信号 | 该信号缺失                              |
| `PERPLEXITY_API_KEY` | 代码未实际调用             | 配了也不会生效                          |
| `RESEND_API_KEY`     | Resend 备用发信            | 不需要，Cloudflare Email Sending 已启用 |

### 已知遗留

- `SEARXNG_URL` 仍在 README 和配置里，但代码没有调用。
- `PERPLEXITY_API_KEY` 只在 `Env` 类型里声明，没有实际使用。
- `compatibility_date` 仍是 `2025-09-23`，可按需更新。

## 验证

```bash
npx tsc --noEmit
node --check frontend/app.js
npx wrangler deploy --dry-run
npx wrangler deploy --config wrangler.frontend.toml --dry-run
curl https://geo-audit-api.alanpally.com/api/monitor
curl https://geo-audit-api.alanpally.com/api/stats
curl -N https://geo-audit-api.alanpally.com/api/audit/example.com
```

2026-12-09 验证结果：

- 前端返回 HTTP 200
- `/api/monitor` 返回 `{"mode":"public","enabled":true}`
- `/api/stats` 正常返回
- `/api/audit/example.com` 正常推送 SSE progress 事件
- 部署输出只包含自定义域名，workers.dev 已关闭
