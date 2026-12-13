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
| Backend Worker  | geo-audit-api | CI 自动部署                                     |
| Frontend Worker | geoscoreapp   | CI 自动部署                                     |

Worker 版本由 CI 在 main 上自动部署，不在文档里固定。查询当前版本：

```bash
npx wrangler deployments list --name geo-audit-api
npx wrangler deployments list --name geoscoreapp --config wrangler.frontend.toml
```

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
- 前端由 Cloudflare Access 应用 `GeoScore` 保护，允许 `apple.shan@gmail.com` 通过 One-time PIN 登录，session 24h；API 保持公开
- `workers_dev = false`
- `preview_urls = false`
- `NOMINATIM_USER_AGENT = "GeoAuditTool/1.0 (tech@alanpally.com)"`
- `ALERT_FROM` 默认值为 `alerts@send.alanpally.com`，定义在 `src/index.ts`；`wrangler.toml` 不再设置 `ALERT_*`
- 告警邮件只走 Resend，`geo-audit-api` 没有 `[[send_email]]` binding
- `RESEND_API_KEY` 已配置为 Worker secret；未配置时 `/api/monitor` 返回 `enabled:false`
- Cloudflare Email Sending 保持启用，`saasmail` Worker 通过 `mail.alanpally.com` 使用；不要执行 `wrangler email sending disable alanpally.com`
- Workers AI 主模型：`@cf/meta/llama-3.3-70b-instruct-fp8-fast`
- AI 接口返回单个 `{response}` SSE 事件，不再逐字流式
- `GROQ_API_KEY` 未配置；Groq 对中国大陆出口返回 403，AI 只走 Workers AI

## 部署命令

```bash
npm run deploy        # 后端 Worker
npm run deploy:pages  # 前端 Workers 静态资源
npm run db:migrate    # 远程 D1 migrations
```

CI 在 PR 和 push 到 main 时运行 typecheck、前端语法检查和 Wrangler dry-run。main 上检查通过后，会自动部署变更的后端/前端并执行 smoke test。仍可手动执行上面的命令作为回退。

### CI 自动部署

- Workflow：`.github/workflows/ci.yml`
- `CLOUDFLARE_ACCOUNT_ID`：GitHub repository variable，已配置
- `CLOUDFLARE_API_TOKEN`：GitHub repository secret，已配置；scope 到本账号和 `alanpally.com`
- 手动触发：`gh workflow run CI --ref main`，或在 Actions 页面点 `Run workflow`
- main push 只部署变更的后端/前端；只有文档或 workflow 变化时跳过部署
- 手动触发会部署后端和前端两端

设置可选密钥：

```bash
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put PAGESPEED_API_KEY
npx wrangler secret put GOOGLE_API_KEY
npx wrangler secret put OPENPAGERANK_KEY
```

## 后续配置

### 邮件提醒（Resend）

告警邮件只走 Resend。当前是 `ALERT_MODE = "public"`，收件人来自 `/api/monitor` 的订阅表，`ALERT_FROM` 只是发件人。

发送域名使用独立子域 `send.alanpally.com`，与根域 `alanpally.com` 的收信完全分开：

- 根域 `alanpally.com` 的 MX 保持 `route1/2/3.mx.cloudflare.net`，由 Cloudflare Email Routing 收信。
- Resend 只验证 `send.alanpally.com`。2026-12-09 通过 Resend 的 Cloudflare 自动配置只写入了 3 条子域记录：
  - CNAME `rsend.send.alanpally.com` -> `rsend.forge.rmta.net`
  - CNAME `send.send.alanpally.com` -> `send.forge.rmta.net`
  - TXT `resend._domainkey.send.alanpally.com`（DKIM）
- 配置前后根域 MX、SPF、DMARC 完全一致，没有被覆盖。
- 不要把 Resend 的 MX 记录加到根域，否则会覆盖 Email Routing 的 MX，根域收信会中断。
- 不要修改根域的 SPF（`include:_spf.mx.cloudflare.net`）和 DMARC（`p=reject`）。Resend 用子域 DKIM 对齐，不需要动根域记录。
- Cloudflare Email Sending 继续为 `saasmail` 服务，不要关闭。Resend 只新增 `send.alanpally.com` 子域记录，没有改根域。

配置步骤：

1. 在 Resend 添加域名 `send.alanpally.com`。
2. 使用 Resend 的 Cloudflare 自动配置，只写入 `send.alanpally.com` 子域记录。
3. 设置 Worker secret：

```bash
npx wrangler secret put RESEND_API_KEY
```

4. 部署后确认 `/api/monitor` 返回 `{"mode":"public","enabled":true}`。

接收周报的步骤：

1. 打开 https://geoscore.alanpally.com
2. 审计一个域名
3. 点 Monitor，填写自己的邮箱，点 Subscribe

如果改成固定收件人：

```toml
ALERT_MODE = "fixed"
ALERT_EMAILS = "you@example.com,friend@example.com"
```

注意这会关闭公开订阅。

### 可选密钥

| 变量                 | 作用                       | 不配置的后果                                | 当前部署                                        |
| -------------------- | -------------------------- | ------------------------------------------- | ----------------------------------------------- |
| `GROQ_API_KEY`       | LLM 备用通道               | Workers AI 是唯一 LLM 路径                  | 未配置；Groq 对中国大陆出口返回 403             |
| `PAGESPEED_API_KEY`  | Lighthouse                 | `/api/lighthouse` 返回 503                  | 已配置                                          |
| `GOOGLE_API_KEY`     | CrUX 真实用户数据          | CrUX 模块提示缺少 key                       | 已配置                                          |
| `OPENPAGERANK_KEY`   | Authority 的 PageRank 信号 | 该信号缺失                                  | 未配置；免费 key 绑定单个 IP，Worker 出口不固定 |
| `RESEND_API_KEY`     | 告警邮件发信（Resend）     | `/api/monitor` 显示 `enabled:false`，不发信 | 已配置                                          |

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

2026-12-09 Resend 切换验证：

- `RESEND_API_KEY` 已设置为 Worker secret
- 当前版本 `6c3ff471-11aa-4fa5-a210-bab04efb2a18` 已 100% 上线
- `/api/monitor` 返回 `{"mode":"public","enabled":true}`
- 部署 binding 中没有 `EMAIL`，告警只走 Resend
- 根域 MX/SPF/DMARC 未变，`send.alanpally.com` 的 Resend CNAME 和 DKIM 记录存在
- 2026-12-09 使用 Resend CLI 从 `alerts@send.alanpally.com` 发送测试邮件成功

2026-12-09 公共链接修复验证：

- 后端版本 `d3b7209c-d310-4b87-bb60-6bff55e37a99`，前端版本 `56f69b17-ee94-420e-badc-f827e310e51f`
- `/embed.js` 输出 `https://geoscore.alanpally.com/`
- `/sitemap.xml` 包含 `/tools`
- `https://geoscore.alanpally.com/tools` 返回 200
- Cloudflare Email Sending 仍启用，`saasmail` 未改动

2026-12-09 AI 模型迁移验证：

- `/api/llm-test`：`cf_ai.ok:true`，`geo_query_test.ok:true`
- `/api/lighthouse?domain=example.com`：score 100，issues 为空
- CrUX `stripe.com`：`has_data:true`，performance score 85
- `GROQ_API_KEY` 已删除；`groq` 返回 `GROQ_API_KEY secret not set`，AI 仍正常

2026-12-09 自动部署验证：

- `gh workflow run CI --ref main` 触发 run `48271256641`
- `checks`、`deploy`、`smoke test` 全部通过
- 本次后端版本 `b9da9a46-2764-45d8-a2de-8ee7ad6cbe4f`，前端版本 `ced188dd-9fc4-4b12-b78a-ee3a419f933f`

2026-12-13 Cloudflare Access 验证：

- 创建 Access 应用 `GeoScore`（`c0b63b30-407e-47e1-90b5-6a25cf25ecc1`），保护 `geoscore.alanpally.com`
- 策略 `GeoScore users`（`4053d9ce-1eea-4107-a8bd-ddd873ee5054`）：允许 `apple.shan@gmail.com`，One-time PIN，24h session
- 未登录访问前端和 `/app.js` 均返回 302 到 `alanpally.cloudflareaccess.com`
- API `/api/health` 仍返回 200，`/api/monitor` 仍为 `{"mode":"public","enabled":true}`
