/*
 * GeoScore UI localisation (English source strings → Simplified Chinese).
 *
 * The frontend is a build-free vanilla app whose labels are written inline in
 * index.html / app.js / tools.html / tools.js. Instead of wrapping every
 * template literal, this module translates rendered text nodes and a small set
 * of user-facing attributes in place, keeping the original English on the node
 * so the language can be switched back without a reload.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "geoscore.lang";
  var SUPPORTED = ["en", "zh"];
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  var SKIP_TAGS = {
    SCRIPT: 1,
    STYLE: 1,
    NOSCRIPT: 1,
    TEXTAREA: 1,
    CODE: 1,
    PRE: 1,
    KBD: 1,
    SAMP: 1,
  };
  var SKIP_SELECTOR = "[data-i18n-skip], .font-mono, #chat-messages, #chat-log";
  var SKIP_ATTRS_SELECTOR = "[data-i18n-skip], #chat-messages, #chat-log";

  var ZH = {
    // ── Shell & navigation ────────────────────────────────────────────────
    "Skip to main content": "跳到主要内容",
    Free: "免费",
    "Free Tools": "免费工具",
    "How it works": "工作原理",
    "Start Fresh": "重新开始",
    "Free Forever": "永久免费",
    "No signup · No API key · No quota limits":
      "无需注册 · 无需 API 密钥 · 无配额限制",
    "See a live example audit →": "查看实时示例审计 →",
    "Free forever": "永久免费",
    "Open source": "开源",
    "Example audit": "示例审计",
    "Star on GitHub": "在 GitHub 加星",
    "Built on Cloudflare's free tier · MIT licence ·":
      "构建于 Cloudflare 免费套餐 · MIT 许可证 ·",
    "Back to top": "回到顶部",
    Close: "关闭",
    "Minimize chat": "最小化聊天",
    "Share score on X / Twitter": "在 X / Twitter 分享得分",

    // ── Homepage hero ─────────────────────────────────────────────────────
    "Will AI search engines": "AI 搜索引擎会",
    "cite your website?": "引用你的网站吗？",
    "The deepest free SEO": "最深入的免费 SEO 与",
    "GEO audit on the web — 39 checks across Technical SEO, AI Citation Prediction, Schema, Authority, and real Core Web Vitals. Results in ~30 seconds.":
      "GEO 审计 —— 覆盖技术 SEO、AI 引用预测、Schema、权威度和真实 Core Web Vitals，共 39 项检查。约 30 秒出结果。",
    "39+ live checks": "39+ 项实时检查",
    "incl. AI bot policy": "含 AI 爬虫策略",
    "AI Visibility": "AI 可见度",
    "Gemini citation test": "Gemini 引用测试",
    "Authority Signals": "权威信号",
    "Domain age · OPR": "域名年龄 · OPR",
    "Wikipedia · Backlinks": "维基百科 · 外链",
    "Zero tracking": "零追踪",
    "No account needed": "无需账号",
    "Open-source stack": "开源技术栈",
    "Enter a website domain to audit (for example: stripe.com)":
      "输入要审计的网站域名（例如：stripe.com）",
    Audit: "开始审计",
    "Try:": "试试：",
    "GeoScore at a glance": "GeoScore 一览",
    "Key facts about the tool — cost, speed, limits, and what the audit covers.":
      "关于这款工具的关键信息：费用、速度、限制以及审计覆盖范围。",
    Price: "价格",
    "Free forever · no tiers": "永久免费 · 没有付费档位",
    Checks: "检查项",
    "Individual checks per audit": "每次审计的独立检查项",
    "All run in parallel": "全部并行运行",
    Speed: "速度",
    "Results stream live": "结果实时流式返回",
    Account: "账号",
    "None required": "无需账号",
    "No API key · no signup": "无需 API 密钥 · 无需注册",
    "Usage limits": "使用限制",
    "No quotas": "无配额",
    "Audit as many domains as you like": "想审计多少域名都可以",
    Licence: "许可证",
    "MIT open source": "MIT 开源",
    "View on GitHub": "在 GitHub 查看",
    "Zero data stored": "不存储数据",
    "No cookies · no tracking · no ads": "无 Cookie · 无追踪 · 无广告",

    // ── What GeoScore checks ──────────────────────────────────────────────
    "What GeoScore Checks": "GeoScore 检查什么",
    "39 individual checks across 15 modules — every one runs live against your real domain. No cached data, no estimates, no marketing fluff.":
      "15 个模块共 39 项独立检查，全部针对你的真实域名实时运行。没有缓存数据，没有估算，没有营销废话。",
    "Technical SEO": "技术 SEO",
    "Response time, page weight, render-blocking scripts, DOM size, compression, AI bot policy in robots.txt, llms.txt presence, sitemap discovery.":
      "响应时间、页面大小、阻塞渲染的脚本、DOM 大小、压缩、robots.txt 中的 AI 爬虫策略、llms.txt 是否存在、站点地图发现。",
    "On-Page SEO": "页面内 SEO",
    "Heading structure (H1–H3), word count, internal vs external links, image alt coverage, modern formats (WebP, AVIF), FAQ section detection.":
      "标题结构（H1–H3）、字数、内部与外部链接、图片 alt 覆盖率、现代格式（WebP、AVIF）、FAQ 区块检测。",
    "Schema Markup": "Schema 结构化数据",
    "JSON-LD parsing, Organization, LocalBusiness, Product, FAQPage, BreadcrumbList, WebSite, Review and Offer coverage scoring.":
      "JSON-LD 解析，Organization、LocalBusiness、Product、FAQPage、BreadcrumbList、WebSite、Review 和 Offer 的覆盖评分。",
    "Content Quality": "内容质量",
    "Flesch reading ease, average grade level, contact-signal detection, content depth, and language declaration.":
      "Flesch 可读性、平均年级水平、联系信号检测、内容深度和语言声明。",
    Accessibility: "无障碍",
    "WCAG 2.1 AA checks: alt text, form labels, ARIA landmarks, skip-nav, heading hierarchy, link text, language attribute.":
      "WCAG 2.1 AA 检查：替代文本、表单标签、ARIA 地标、跳转导航、标题层级、链接文本、语言属性。",
    "Security Audit": "安全审计",
    "Live Mozilla Observatory scan: CSP, HSTS, X-Frame, CORS, COOP, SRI, and grade A+ to F with deduction explanations.":
      "实时 Mozilla Observatory 扫描：CSP、HSTS、X-Frame、CORS、COOP、SRI，以及 A+ 到 F 的评级与扣分说明。",
    "Three real Llama 3.1 simulated queries predict whether ChatGPT, Perplexity, Claude, and Gemini would cite your site as a source.":
      "通过三个真实的 Llama 3.1 模拟查询，预测 ChatGPT、Perplexity、Claude 和 Gemini 是否会把你的网站作为来源引用。",
    "Domain Authority": "域名权威度",
    "Wikipedia presence, Wikidata entity detection, sampled backlinks, domain age, and Open PageRank score for entity grounding.":
      "维基百科收录、Wikidata 实体检测、抽样外链、域名年龄，以及用于实体锚定的 Open PageRank 分数。",
    "E-E-A-T Scorecard": "E-E-A-T 评分卡",
    "Google quality evaluator signals: Experience, Expertise, Authoritativeness, Trustworthiness — derived from on-page and off-page signals.":
      "Google 质量评估信号：经验（Experience）、专业（Expertise）、权威（Authoritativeness）、可信（Trustworthiness）—— 来自页面内和站外信号。",
    Network: "网络",
    "IPv4, IPv6, nameservers, MX records, TXT count, email security (SPF, DMARC, DKIM), CDN identification, server location.":
      "IPv4、IPv6、名称服务器、MX 记录、TXT 数量、邮件安全（SPF、DMARC、DKIM）、CDN 识别、服务器位置。",
    Meta: "Meta",
    "SERP snippet preview, Twitter and LinkedIn card rendering, Open Graph completeness, social profile detection, hreflang scan.":
      "SERP 摘要预览、Twitter 和 LinkedIn 卡片渲染、Open Graph 完整性、社交资料检测、hreflang 扫描。",
    Performance: "性能",
    "Real Google CrUX field data: LCP, INP, CLS — Core Web Vitals from actual Chrome users, not synthetic Lighthouse runs.":
      "真实的 Google CrUX 字段数据：来自真实 Chrome 用户的 LCP、INP、CLS Core Web Vitals，而非合成 Lighthouse 测试。",

    // ── Why AI visibility ─────────────────────────────────────────────────
    "Why AI visibility matters in 2026": "为什么 2026 年 AI 可见度如此重要",
    "Search is splitting in two. Half your prospective customers still type into Google and click a blue link. The other half ask ChatGPT, Perplexity, Claude, or Gemini and read a generated answer — and AI answers only mention you if your site sends the right signals.":
      "搜索正在一分为二。一半潜在客户仍在 Google 输入关键词并点击蓝色链接；另一半则向 ChatGPT、Perplexity、Claude 或 Gemini 提问并阅读生成的答案——只有当你的网站发出正确信号时，AI 答案才会提到你。",
    "Traditional SEO targets": "传统 SEO 追求的是",
    ranking: "排名",
    ". GEO — Generative Engine Optimization — targets being":
      "。GEO（生成式引擎优化）追求的是被",
    quoted: "引用",
    ". The two share some signals (schema, page authority, content quality), but GEO also depends on entity grounding (Wikipedia, Wikidata), structured Q":
      "。两者共享部分信号（Schema、页面权威度、内容质量），但 GEO 还依赖实体锚定（维基百科、Wikidata）、结构化的问",
    "A, specific facts, and whether AI crawlers can actually access your content.":
      "答内容、具体事实，以及 AI 爬虫能否真正访问你的内容。",
    "GeoScore is the first free tool that scores both side by side. Run an audit and you'll see exactly which signals are working, which are missing, and which fixes give the highest return for the effort.":
      "GeoScore 是首个并排评估这两类得分的免费工具。运行一次审计，你就能清楚看到哪些信号在起作用、哪些缺失，以及哪些修复能以最小投入带来最大回报。",
    "What your audit report includes": "审计报告包含什么",
    "SEO score 0–100": "SEO 得分 0–100",
    "— weighted across Technical SEO, On-Page SEO, Schema Markup, Content Quality, Accessibility (9 WCAG 2.1 AA checks), Security, Social":
      "—— 综合技术 SEO、页面内 SEO、Schema 结构化数据、内容质量、无障碍（9 项 WCAG 2.1 AA 检查）、安全、社交",
    "Meta, and real Core Web Vitals from Chrome UX data.":
      "Meta，以及来自 Chrome UX 数据的真实 Core Web Vitals。",
    "GEO score 0–100": "GEO 得分 0–100",
    "— AI citation probability combining domain authority signals (70 %) with a live Llama 3.1 AI citation simulation (30 %), giving a single number for how likely ChatGPT, Perplexity, or Gemini would cite your page.":
      "—— AI 引用概率，由域名权威信号（70%）和实时 Llama 3.1 AI 引用模拟（30%）组合而成，用一个数字表示 ChatGPT、Perplexity 或 Gemini 引用你页面的可能性。",
    "Ranked action plan": "排序后的行动计划",
    "— every finding sorted by impact score so you fix what moves the needle first, not what's easiest.":
      "—— 所有发现按影响分数排序，让你优先修复真正能提升得分的项目，而不是最容易的项目。",
    "PDF export, embed badge": "PDF 导出、嵌入徽章",
    "weekly monitoring": "每周监控",
    "— download a full report, embed a live score badge on your site, and subscribe to weekly email alerts when your score changes.":
      "—— 下载完整报告、在你的网站嵌入实时得分徽章，并在得分变化时订阅每周邮件提醒。",

    // ── FAQ ───────────────────────────────────────────────────────────────
    "Frequently asked questions": "常见问题",
    "Quick answers about what GeoScore does, how it works, and what it costs.":
      "快速了解 GeoScore 的功能、工作原理和费用。",
    "Is GeoScore really free to use?": "GeoScore 真的免费吗？",
    "Yes, completely free with no hidden tiers. There's no signup, no API key, no credit card, and no usage limits. Enter any domain and you get a full 39-check audit in under 30 seconds. The tool runs on Cloudflare's free tier, which is why we can offer it without charge.":
      "是的，完全免费，没有隐藏的付费档位。无需注册、无需 API 密钥、无需信用卡，也没有使用限制。输入任意域名，30 秒内即可获得完整的 39 项检查审计。这款工具运行在 Cloudflare 免费套餐上，因此我们可以免费提供。",
    "How does GeoScore check if ChatGPT would cite my website?":
      "GeoScore 如何判断 ChatGPT 是否会引用我的网站？",
    "We use Cloudflare Workers AI running Llama 3.1 to simulate three realistic AI search queries for your industry. The model evaluates whether your page contains the structured facts, authority signals, and content depth that AI engines look for when constructing cited answers. You get a citation probability score from 0 to 100 with per-query confidence levels and reasoning.":
      "我们使用运行 Llama 3.1 的 Cloudflare Workers AI，为你的行业模拟三个真实的 AI 搜索查询。模型会评估你的页面是否包含 AI 引擎在构建引用答案时寻找的结构化事实、权威信号和内容深度。你会得到 0 到 100 的引用概率分数，以及每个查询的置信度和推理说明。",
    "What is GEO (Generative Engine Optimization)?":
      "什么是 GEO（生成式引擎优化）？",
    "GEO stands for Generative Engine Optimization — the practice of making your website more likely to be cited by AI assistants like ChatGPT, Perplexity, Claude, and Gemini when they answer user questions. Unlike traditional SEO which targets ranking in Google's results, GEO targets being quoted as a source in AI-generated answers. Key GEO signals include schema markup, authority entities (Wikipedia, Wikidata), specific facts, and structured Q":
      "GEO 代表生成式引擎优化（Generative Engine Optimization）—— 让 AI 助手（如 ChatGPT、Perplexity、Claude 和 Gemini）在回答用户问题时更可能引用你的网站。传统 SEO 追求在 Google 结果中排名，而 GEO 追求在 AI 生成的答案中被作为来源引用。关键的 GEO 信号包括 Schema 标记、权威实体（维基百科、Wikidata）、具体事实和结构化的问",
    "A content.": "答内容。",
    "What does the GeoScore audit actually check?":
      "GeoScore 审计实际检查什么？",
    "39 individual checks across 15 modules: Technical SEO, On-Page SEO, Schema Markup, Content Quality, Accessibility (WCAG), Security Headers (Mozilla Observatory), International SEO, Social":
      "15 个模块共 39 项独立检查：技术 SEO、页面内 SEO、Schema 结构化数据、内容质量、无障碍（WCAG）、安全响应头（Mozilla Observatory）、国际 SEO、社交",
    "Meta Tags, AI Visibility (citation prediction), Off-Page SEO, Domain Authority, Site Intelligence, DNS":
      "Meta 标签、AI 可见度（引用预测）、站外 SEO、域名权威度、站点情报、DNS",
    "Network, SSL Certificate, and Redirect Chain. All checks run live against your real domain — no cached or stale data.":
      "网络、SSL 证书和重定向链。所有检查都针对你的真实域名实时运行 —— 没有缓存或过期数据。",
    "How long does a GeoScore audit take?": "GeoScore 审计需要多长时间？",
    "Most audits complete in 15 to 30 seconds. All 15 modules run in parallel via Cloudflare Workers and stream results over Server-Sent Events as each module finishes, so you start seeing data within the first second instead of waiting for the full report.":
      "大多数审计在 15 到 30 秒内完成。全部 15 个模块通过 Cloudflare Workers 并行运行，并在每个模块完成时通过 Server-Sent Events 流式返回结果，因此你在第一秒内就能看到数据，而无需等待完整报告。",
    "Does GeoScore store my data or track me?":
      "GeoScore 会存储我的数据或追踪我吗？",
    "We store only the public audit results for the domain you requested, keyed by domain name and cached for 3 days. There's no user account requirement, no IP-to-profile logging, and no third-party trackers. The full source code is on GitHub under the MIT licence so you can verify this yourself.":
      "我们只存储你请求的域名的公开审计结果，以域名为键缓存 3 天。无需用户账号，不会把 IP 与个人档案关联记录，也没有第三方追踪器。完整源代码以 MIT 许可证发布在 GitHub 上，你可以自行验证。",

    // ── Audit shell & actions ─────────────────────────────────────────────
    "Auditing…": "正在审计…",
    Share: "分享",
    Monitor: "监控",
    "Share score": "分享得分",
    "Agent Tasks": "智能体任务",
    "Export PDF": "导出 PDF",
    "Get weekly score alerts — we'll email you if anything changes.":
      "获取每周得分提醒 —— 有变化我们会发邮件通知你。",
    "Your email address for weekly audit alerts": "用于每周审计提醒的邮箱地址",
    Subscribe: "订阅",
    Overall: "综合",
    "GEO · AI": "GEO · AI",
    "Authority + Citation": "权威度 + 引用",
    AEO: "AEO",
    "Answer Engine": "答案引擎",
    "Live fetch": "实时抓取",
    "Google CrUX · PageSpeed": "Google CrUX · PageSpeed",
    "Workers AI · Llama 3.1": "Workers AI · Llama 3.1",
    "HTML parse · DNS": "HTML 解析 · DNS",
    All: "全部",
    "SEO Foundation": "SEO 基础",
    Authority: "权威度",
    "Site Intel": "站点情报",
    Previews: "预览",
    Tools: "工具",
    "Add GeoScore to your website": "将 GeoScore 添加到你的网站",
    "Embed a live audit badge for any domain — one line of code.":
      "为任意域名嵌入实时审计徽章 —— 一行代码即可。",
    "Get embed code": "获取嵌入代码",
    "Ask AI about this audit": "向 AI 提问此审计",
    "What's my biggest issue?": "我最大的问题是什么？",
    "Quick wins to improve score": "快速提升得分的方法",
    "How's my GEO visibility?": "我的 GEO 可见度如何？",
    "Ask a question about this audit": "就本次审计提问",
    "Ask ↑": "提问 ↑",
    "Ask AI": "问 AI",
    "Instant SEO": "即时 SEO 与",
    "AI visibility audits. Find out if ChatGPT, Perplexity":
      "AI 可见度审计。看看 ChatGPT、Perplexity",
    "Gemini would cite your website — free, no login, open source.":
      "和 Gemini 是否会引用你的网站 —— 免费、无需登录、开源。",
    "Download a structured markdown file optimised for AI coding agents (Claude Code, Cursor, etc.) to fix SEO issues automatically":
      "下载为 AI 编程代理（Claude Code、Cursor 等）优化的结构化 Markdown 文件，自动修复 SEO 问题",
    "Switch language": "切换语言",

    // ── Module names & card titles ────────────────────────────────────────
    "Schema Audit": "Schema 审计",
    "GEO · AI Citation Prediction": "GEO · AI 引用预测",
    "Off-Page SEO": "站外 SEO",
    "Site Intelligence": "站点情报",
    "SSL Certificate": "SSL 证书",
    "Redirect Chain": "重定向链",
    "Accessibility · WCAG": "无障碍 · WCAG",
    "Keyword Research": "关键词研究",
    "Domain Intelligence": "域名情报",
    "CrUX · Real User Data": "CrUX · 真实用户数据",
    "International SEO": "国际 SEO",
    "Broken links": "死链",
    "Mobile Readiness": "移动端就绪度",
    "llms.txt Auto-Generator": "llms.txt 自动生成器",
    "AI Entity Visibility": "AI 实体可见度",
    "Technology Stack": "技术栈",
    "Action Plan": "行动计划",
    "Key Findings": "关键发现",
    "Email Security": "邮件安全",
    "Ads.txt File": "Ads.txt 文件",
    "Crawlability · robots.txt": "可抓取性 · robots.txt",
    "Redirect Chain Audit": "重定向链审计",
    "Speed Optimizations": "速度优化",
    "Lighthouse · Performance Scores": "Lighthouse · 性能分数",
    "Compare vs Competitor": "与竞品对比",
    "Mobile Usability": "移动端可用性",
    "SERP Snippet Preview": "SERP 摘要预览",
    "Social Share": "社交分享",
    "JSON-LD Schema Generator": "JSON-LD Schema 生成器",
    "Broken Link Checker": "死链检查器",
    "Page Keywords Cloud": "页面关键词云",
    "Font Performance": "字体性能",

    // ── Statuses, tables and common labels ────────────────────────────────
    "What's working": "表现良好",
    "Needs attention": "需要关注",
    "How to fix": "如何修复",
    "How to fix ▾": "如何修复 ▾",
    Impact: "影响",
    Critical: "严重",
    High: "高",
    Medium: "中",
    Low: "低",
    Missing: "缺失",
    Found: "已找到",
    "Not found": "未找到",
    "not set": "未设置",
    "Not set": "未设置",
    None: "无",
    default: "默认",
    Enabled: "已启用",
    Disabled: "已禁用",
    Checked: "已检查",
    description: "描述",
    Description: "描述",
    Title: "标题",
    title: "标题",
    Words: "字数",
    "Words count": "字数",
    "Response time": "响应时间",
    "Page weight": "页面大小",
    "Page Weight": "页面大小",
    "DOM Size": "DOM 大小",
    "HTML Compression": "HTML 压缩",
    "Security headers": "安全响应头",
    Email: "邮件",
    "Email provider": "邮件服务商",
    "Email security": "邮件安全",
    "Domain age": "域名年龄",
    "Domain expiry": "域名到期时间",
    "Hosting provider": "托管服务商",
    "Server location": "服务器位置",
    "Name servers": "名称服务器",
    Registrar: "注册商",
    "IP Address": "IP 地址",
    Redirects: "重定向",
    "Viewport meta": "视口 meta",
    "Viewport Meta Tag": "视口 Meta 标签",
    "HTML lang attribute": "HTML lang 属性",
    "hreflang tags": "hreflang 标签",
    "Secure connection (HTTPS) — browsers and visitors trust your site":
      "安全连接（HTTPS）—— 浏览器和访客信任你的网站",
    "Visible to search engines — pages are not blocked from indexing":
      "对搜索引擎可见 —— 页面未被阻止索引",
    "Responsive CSS (Media Queries)": "响应式 CSS（媒体查询）",
    "Responsive images": "响应式图片",
    "Touch icons": "触摸图标",
    "Tap targets": "点按目标",
    Fonts: "字体",
    "Font sizes": "字体大小",
    "Reading ease": "可读性",
    "Certificate valid and healthy": "证书有效且状态健康",
    "No description": "无描述",
    "No meta description found.": "未找到 meta 描述。",
    "Missing opportunities": "缺失的机会",
    "Optimised snippet": "优化后的摘要",
    "Verified signals only · no AI inference": "仅为可验证信号 · 无 AI 推断",
    "Fingerprint-based · individual signals may vary":
      "基于指纹识别 · 个别信号可能有差异",
    "Ranked by impact-to-effort ratio · check off as you fix":
      "按影响与投入比排序 · 修复后勾选",
    "Wikidata entity — AI engines have structured knowledge about this business":
      "Wikidata 实体 —— AI 引擎掌握该业务的结构化知识",
    "Wikipedia presence — strong authority signal for AI citation":
      "维基百科收录 —— 对 AI 引用而言是强权威信号",
    "Check visibility": "检查可见度",
    "Compare →": "对比 →",
    Copy: "复制",
    "Copy title": "复制标题",
    "Copy description": "复制描述",
    "Recent:": "最近：",
    "Est. 1995": "始于 1995 年",
    "Highly established": "非常成熟",
    Classic: "经典",
    "Known brand · add schema": "已知品牌 · 添加 Schema",
    "Not detected — add only if serving multiple languages/regions":
      "未检测到 —— 仅在服务多语言/多地区时添加",
    "Not found — only relevant for ad-supported sites":
      "未找到 —— 仅与广告支持的网站相关",
    "AI-written structured data": "AI 生成的结构化数据",
    "AI-written for": "AI 为以下对象撰写：",
    "No social preview tags — shared links show no image or description on social media":
      "没有社交预览标签 —— 分享链接在社交媒体上不显示图片或描述",
    "No media queries found — layout may not adapt to mobile":
      "未找到媒体查询 —— 布局可能无法适配移动端",
    "No web fonts detected": "未检测到网络字体",
    "No srcset found": "未找到 srcset",
    "No XML sitemap — search engines must discover pages by guessing, and may miss some":
      "没有 XML 站点地图 —— 搜索引擎只能靠猜测发现页面，可能会遗漏",
    "No structured data — search and AI engines cannot reliably extract business name, address, or services":
      "没有结构化数据 —— 搜索和 AI 引擎无法可靠提取企业名称、地址或服务",
    "Language not declared on the page — browsers and search engines cannot auto-detect your target language":
      "页面未声明语言 —— 浏览器和搜索引擎无法自动识别你的目标语言",
    "Full certificate details not retrievable from crt.sh — verify expiry and issuer manually at":
      "无法从 crt.sh 获取完整证书详情 —— 请手动核验到期时间和签发者：",
    "llms.txt helps ChatGPT, Claude, Perplexity, and Gemini discover and correctly understand your site's content.":
      "llms.txt 帮助 ChatGPT、Claude、Perplexity 和 Gemini 发现并正确理解你的网站内容。",
    "Checks whether AI engines (ChatGPT, Gemini, Claude) have been trained on structured knowledge about this brand. Wikipedia/Wikidata presence is the primary signal.":
      "检查 AI 引擎（ChatGPT、Gemini、Claude）是否已针对该品牌的结构化知识进行训练。维基百科/Wikidata 收录是主要信号。",
    "Google quality evaluator signals": "Google 质量评估信号",
    Experience: "经验",
    Expertise: "专业",
    Authoritativeness: "权威",
    Trustworthiness: "可信",
    "Overall E-E-A-T": "综合 E-E-A-T",
    "Ads Security": "广告安全",
    Infrastructure: "基础设施",
    "PaaS / Host": "PaaS / 托管",
    "Web server": "Web 服务器",
    CDN: "CDN",
    "Live HTTP checks": "实时 HTTP 检查",
    "Live HTTP trace": "实时 HTTP 跟踪",
    "Live fetch · robots · sitemap": "实时抓取 · robots · 站点地图",
    "Live fetch · XML parse": "实时抓取 · XML 解析",
    "HTML parse · JSON-LD": "HTML 解析 · JSON-LD",
    "WCAG parse · PageSpeed": "WCAG 解析 · PageSpeed",
    "PageSpeed API · HTML": "PageSpeed API · HTML",
    "DNS · Social scrape": "DNS · 社交抓取",
    "RDAP · Cloudflare DoH": "RDAP · Cloudflare DoH",
    "Wayback · Wikipedia · OPR": "Wayback · 维基百科 · OPR",
    "ipinfo · DoH DNS": "ipinfo · DoH DNS",
    "crt.sh CT log": "crt.sh CT 日志",
    "Mozilla Observatory": "Mozilla Observatory",
    Cloudflare: "Cloudflare",
    "OPR not available": "OPR 不可用",
    "Open Graph completeness": "Open Graph 完整性",
    "WCAG checks": "WCAG 检查",
    "NAP signals": "NAP 信号",
    "Sitemap URLs": "站点地图 URL",
    Sitemap: "站点地图",
    Twelve: "十二",
    CSP: "CSP",
    HSTS: "HSTS",
    DKIM: "DKIM",
    DMARC: "DMARC",
    SPF: "SPF",
    Referrer: "Referrer",
    Permissions: "Permissions",
    "X-Content": "X-Content",
    "X-Frame": "X-Frame",
    IPv6: "IPv6",
    usage: "使用情况",
    "internal ·": "内部 ·",
    "min ·": "分钟 ·",

    // ── Tools page ────────────────────────────────────────────────────────
    "← Audit Tool": "← 审计工具",
    "Free SEO Tools": "免费 SEO 工具",
    "Generate robots.txt, meta tags, sitemaps, schema markup and more. Everything runs in your browser — no signup, no data sent to servers.":
      "生成 robots.txt、Meta 标签、站点地图、Schema 标记等。所有操作都在浏览器中完成 —— 无需注册，数据不会发送到服务器。",
    "🤖 robots.txt Generator": "🤖 robots.txt 生成器",
    "🏷️ Meta Tag Generator": "🏷️ Meta 标签生成器",
    "🔍 SERP Preview": "🔍 SERP 预览",
    "📸 Open Graph Preview": "📸 Open Graph 预览",
    "🗺️ Sitemap XML Builder": "🗺️ 站点地图 XML 构建器",
    "🛡️ Security Headers": "🛡️ 安全响应头",
    "🗂️ Schema Generator": "🗂️ Schema 生成器",
    "⚡ Run Full Audit →": "⚡ 运行完整审计 →",
    "🤖 robots.txt": "🤖 robots.txt",
    "🏷️ Meta Tags": "🏷️ Meta 标签",
    "🔍 SERP": "🔍 SERP",
    "📸 OG Preview": "📸 OG 预览",
    "🗺️ Sitemap": "🗺️ 站点地图",
    "🛡️ Headers": "🛡️ 响应头",
    "🗂️ Schema": "🗂️ Schema",
    "Control which pages search engines and AI crawlers can access. Generates a compliant":
      "控制搜索引擎和 AI 爬虫可以访问哪些页面。生成合规的",
    "Sitemap URL": "站点地图 URL",
    "(optional)": "（可选）",
    "Crawl rules": "抓取规则",
    Allow: "允许",
    Disallow: "禁止",
    "+ Add rule": "+ 添加规则",
    "AI crawler presets": "AI 爬虫预设",
    "✓ Allow all crawlers": "✓ 允许所有爬虫",
    "🚫 Block AI crawlers": "🚫 屏蔽 AI 爬虫",
    "✗ Block everything": "✗ 屏蔽一切",
    "Generate robots.txt →": "生成 robots.txt →",
    Output: "输出",
    Download: "下载",
    "Meta Tag Generator": "Meta 标签生成器",
    "Generate all essential meta tags including Open Graph and Twitter Cards. Copy and paste into your":
      "生成包括 Open Graph 和 Twitter Cards 在内的所有必要 Meta 标签。复制并粘贴到你的",
    "Page Title": "页面标题",
    "Meta Description": "Meta 描述",
    "Canonical URL": "Canonical URL",
    "OG Image URL": "OG 图片 URL",
    "OG Type": "OG 类型",
    Robots: "Robots",
    "Twitter handle": "Twitter 账号",
    "Generate Tags →": "生成标签 →",
    "HTML Output": "HTML 输出",
    "Preview exactly how your page will appear in Google search results. Title cut-off is at ~580px width (~60 chars), description at ~920px (~160 chars).":
      "预览你的页面在 Google 搜索结果中的确切展示效果。标题在约 580px 宽（约 60 字符）处截断，描述在约 920px（约 160 字符）处截断。",
    URL: "URL",
    Date: "日期",
    "Favicon domain": "Favicon 域名",
    "Live Preview": "实时预览",
    "Your meta description will appear here. Keep it between 120–160 characters for best results.":
      "你的 Meta 描述会显示在这里。保持在 120–160 个字符之间效果最好。",
    "✅ Title: 50–60 chars ideal · Description: 120–160 chars ideal":
      "✅ 标题：50–60 字符最佳 · 描述：120–160 字符最佳",
    "⚠️ Google may rewrite titles that are too short, too long, or keyword-stuffed":
      "⚠️ Google 可能会重写过短、过长或堆砌关键词的标题",
    "Open Graph Preview": "Open Graph 预览",
    "See how your page looks when shared on Twitter/X, Facebook, LinkedIn, and Slack. Preview social cards from any URL or enter tags manually.":
      "查看你的页面在 Twitter/X、Facebook、LinkedIn 和 Slack 上分享时的效果。可从任意 URL 预览社交卡片，或手动输入标签。",
    "Fetch from URL": "从 URL 抓取",
    Fetch: "抓取",
    "or enter manually": "或手动输入",
    "OG Title": "OG 标题",
    "OG Description": "OG 描述",
    "Site Name": "站点名称",
    "Twitter / X": "Twitter / X",
    "No image set": "未设置图片",
    "Description…": "描述…",
    "Facebook / LinkedIn": "Facebook / LinkedIn",
    "Sitemap XML Builder": "站点地图 XML 构建器",
    "Generate a valid": "生成有效的",
    "to submit to Google Search Console. Add your URLs below, one per line.":
      "以提交到 Google Search Console。在下方添加 URL，每行一个。",
    URLs: "URL",
    "(one per line)": "（每行一个）",
    "Change Frequency": "更改频率",
    Priority: "优先级",
    "Include today's date as": "包含今天日期作为",
    "Generate Sitemap →": "生成站点地图 →",
    "Security Headers Generator": "安全响应头生成器",
    "Generate HTTP security headers to protect your site. Pick your hosting platform and tune each header — then copy the config snippet.":
      "生成 HTTP 安全响应头以保护你的网站。选择托管平台并调整每个响应头，然后复制配置片段。",
    Platform: "平台",
    "Cloudflare Pages / _headers": "Cloudflare Pages / _headers",
    "Headers to include": "包含的响应头",
    "Force HTTPS, protect from SSL stripping attacks":
      "强制 HTTPS，防止 SSL 剥离攻击",
    "Content Security Policy": "内容安全策略",
    "Prevent XSS and code injection attacks": "防止 XSS 和代码注入攻击",
    "Block clickjacking via iframes": "通过 iframe 阻止点击劫持",
    "Prevent MIME-type sniffing attacks": "防止 MIME 类型嗅探攻击",
    "Control what referrer info is sent with requests":
      "控制请求中发送的 Referrer 信息",
    "Disable unused browser features (camera, mic, etc.)":
      "禁用未使用的浏览器功能（摄像头、麦克风等）",
    "Cross-Origin Policies": "跨源策略",
    "COEP + COOP + CORP for advanced isolation":
      "COEP + COOP + CORP 实现高级隔离",
    "CSP Preset": "CSP 预设",
    "Strict (recommended)": "严格（推荐）",
    "Moderate (allows inline scripts)": "适中（允许内联脚本）",
    "Open (minimal restrictions)": "开放（限制最少）",
    "Config Output": "配置输出",
    "Schema Markup Generator": "Schema 标记生成器",
    "Generate JSON-LD structured data. Schema markup helps Google understand your content and can earn rich results (stars, FAQs, breadcrumbs).":
      "生成 JSON-LD 结构化数据。Schema 标记帮助 Google 理解你的内容，并有机会获得富媒体结果（星级、FAQ、面包屑）。",
    "Schema Type": "Schema 类型",
    "FAQ Page": "FAQ 页面",
    "Article / Blog Post": "文章 / 博客文章",
    Breadcrumb: "面包屑",
    Product: "产品",
    "WebSite + Sitelinks Search": "WebSite + 站内链接搜索",
    "Generate JSON-LD →": "生成 JSON-LD →",
    "JSON-LD Output": "JSON-LD 输出",
    "Validate at:": "验证地址：",
    "schema.org validator": "schema.org 验证器",
    "Google Rich Results Test": "Google 富媒体结果测试",
    "← Back to GeoScore Audit Tool": "← 返回 GeoScore 审计工具",
    "All tools run in your browser · No data stored":
      "所有工具都在浏览器中运行 · 不存储数据",
    weeky: "每周",
    weekly: "每周",
    daily: "每天",
    monthly: "每月",
    always: "总是",
    never: "从不",
    "yoursite.com": "yoursite.com",

    // ── Business-type picker ──────────────────────────────────────────────
    "Correct Business Type": "更正业务类型",
    "We detected this as:": "我们检测到它是：",
    "Select correct type...": "选择正确的类型…",
    "Save & Re-audit": "保存并重新审计",
    Cancel: "取消",
    "Tech / SaaS": "科技 / SaaS",
    Ecommerce: "电商",
    "Finance / Payments": "金融 / 支付",
    Restaurant: "餐厅",
    "Food Delivery": "外卖",
    Dental: "牙科",
    "Medical / Clinic": "医疗 / 诊所",
    "Legal / Law Firm": "法律 / 律师事务所",
    "Fitness / Gym": "健身 / 健身房",
    "Hotel / Accommodation": "酒店 / 住宿",
    "Real Estate": "房地产",
    "General / Other": "通用 / 其他",

    // ── How GeoScore works modal ──────────────────────────────────────────
    "How GeoScore Works": "GeoScore 工作原理",
    "Exact technical details — transparent, no marketing":
      "精确的技术细节 —— 透明，没有营销话术",
    Pipeline: "处理流程",
    Modules: "模块",
    "Free APIs": "免费 API",
    Stack: "技术栈",
    Privacy: "隐私",
    "Execution sequence — from input to cached result:":
      "执行顺序 —— 从输入到缓存结果：",
    "Domain normalisation": "域名规范化",
    "Protocol stripped, paths removed, lowercased.":
      "去除协议、路径，转为小写。",
    "KV cache lookup": "KV 缓存查询",
    "3-day cache. Hit = instant result, no modules run.":
      "缓存 3 天。命中即秒出结果，不运行任何模块。",
    "Homepage pre-fetched once": "首页只预抓取一次",
    "Shared across all modules — no module fetches the page independently, keeping well within Cloudflare's free-tier subrequest limit.":
      "所有模块共享该页面 —— 没有模块会独立抓取页面，从而远低于 Cloudflare 免费套餐的子请求限制。",
    "15 modules run in parallel": "15 个模块并行运行",
    "All modules fire via": "所有模块通过以下方式触发：",
    "in a Cloudflare Worker. Each streams via SSE as it completes.":
      "在 Cloudflare Worker 中并行执行。每个模块完成后通过 SSE 流式返回。",
    Scoring: "评分",
    "Rule-based recommendations": "基于规则的推荐",
    "Sorted by impact/effort ratio. No AI — pure logic.":
      "按影响与投入比排序。不使用 AI —— 纯逻辑。",
    "Persisted to D1 + KV": "持久化到 D1 + KV",
    "Full JSON → Cloudflare D1. Audit ID → KV for cache.":
      "完整 JSON → Cloudflare D1，审计 ID → KV 用于缓存。",
    "Homepage fetched once and shared — modules stream results as they complete:":
      "首页只抓取一次并共享 —— 模块完成后流式返回结果：",
    "Fetches homepage, robots.txt, sitemap.xml, llms.txt in parallel. Checks HTTPS, TTFB, AI bot blocking (GPTBot, ClaudeBot, PerplexityBot), llms.txt, sitemap, noindex, lang, title length, meta description, viewport, canonical, OG tags, H1, hreflang, security headers (HSTS, CSP, X-Frame, etc.), tech stack fingerprinting.":
      "并行抓取首页、robots.txt、sitemap.xml、llms.txt。检查 HTTPS、TTFB、AI 爬虫屏蔽（GPTBot、ClaudeBot、PerplexityBot）、llms.txt、站点地图、noindex、lang、标题长度、meta 描述、视口、canonical、OG 标签、H1、hreflang、安全响应头（HSTS、CSP、X-Frame 等）以及技术栈指纹。",
    "Parses all JSON-LD blocks. Checks for LocalBusiness, Organization, Product, FAQPage, BreadcrumbList, Review, HowTo, Article. Validates field completeness. E-commerce specific: Product/Offer/Review schemas.":
      "解析所有 JSON-LD 块。检查 LocalBusiness、Organization、Product、FAQPage、BreadcrumbList、Review、HowTo、Article。验证字段完整性。电商专项：Product/Offer/Review Schema。",
    "Word count, H2/H3 headings, images + alt coverage, phone/email/address detection, Flesch-Kincaid readability score, reading time.":
      "字数、H2/H3 标题、图片及 alt 覆盖率、电话/邮箱/地址检测、Flesch-Kincaid 可读性分数、阅读时间。",
    "Wayback Machine CDX (domain age), Wikipedia REST (brand article), Wikidata SPARQL (entity graph), DuckDuckGo Instant Answer (backlink sample).":
      "Wayback Machine CDX（域名年龄）、Wikipedia REST（品牌条目）、Wikidata SPARQL（实体图谱）、DuckDuckGo Instant Answer（外链样本）。",
    "Detects vertical + location. Builds 3 AI search queries. Sends each to Meta Llama 3.1-8B to predict citation. Returns citation_rate 0–1 + confidence.":
      "检测行业垂直领域和位置。构建 3 个 AI 搜索查询。将每个查询发送给 Meta Llama 3.1-8B 以预测引用。返回 citation_rate 0–1 和置信度。",
    "Headings hierarchy, internal/external link ratios, image alt coverage, keyword density, canonical tags, structured data signals — all parsed directly from HTML.":
      "标题层级、内链/外链比例、图片 alt 覆盖率、关键词密度、canonical 标签、结构化数据信号 —— 全部直接解析自 HTML。",
    "9 social platform profile checks, email security (MX/SPF/DMARC) via Cloudflare DoH.":
      "9 个社交平台资料检查，通过 Cloudflare DoH 检查邮件安全（MX/SPF/DMARC）。",
    "3 DNS record types (A, MX, NS), IP geolocation (ipinfo.io), font detection, third-party script inventory (50+ domains).":
      "3 种 DNS 记录类型（A、MX、NS）、IP 地理位置（ipinfo.io）、字体检测、第三方脚本清单（50+ 域名）。",
    "Queries crt.sh Certificate Transparency log. Finds most recent valid cert, returns issuer, validity dates, days remaining. Warns at <30d and <90d.":
      "查询 crt.sh 证书透明度日志。找到最近的有效证书，返回签发者、有效期、剩余天数。在剩余不足 30 天和 90 天时警告。",
    "Follows up to 3 redirect hops from http:// recording URL, status code, and timing per hop.":
      "从 http:// 起最多跟踪 3 次重定向跳转，记录每一跳的 URL、状态码和耗时。",
    "8 WCAG 2.1 A/AA checks parsed directly from HTML — alt text, form labels, heading order, contrast signals, ARIA roles.":
      "直接从 HTML 解析 8 项 WCAG 2.1 A/AA 检查 —— alt 文本、表单标签、标题顺序、对比度信号、ARIA 角色。",
    "HTTP header security tests with severity scoring. Mozilla Observatory grade (A–F) if available.":
      "HTTP 响应头安全测试及严重程度评分。如可用，显示 Mozilla Observatory 评级（A–F）。",
    "Google Autocomplete seeds tailored to detected vertical + location. AI generates 8 high-intent keyword suggestions. Each keyword classified by intent (transactional, commercial, informational, local) and GEO potential.":
      "根据检测到的行业和位置定制 Google Autocomplete 种子词。AI 生成 8 个高意图关键词建议。每个关键词按意图（交易型、商业型、信息型、本地）和 GEO 潜力分类。",
    "OpenPageRank domain score, DKIM record checks (Google, mail, selector1 selectors), DNSSEC status, registrar info from RDAP.":
      "OpenPageRank 域名分数、DKIM 记录检查（Google、mail、selector1 选择器）、DNSSEC 状态、来自 RDAP 的注册商信息。",
    "Chrome User Experience Report — real-world LCP, CLS, FCP, INP, TTFB from actual Chrome users. Free API, no key required.":
      "Chrome 用户体验报告 —— 来自真实 Chrome 用户的真实 LCP、CLS、FCP、INP、TTFB。免费 API，无需密钥。",
    "Every external API is free-forever with no key required:":
      "所有外部 API 永久免费且无需密钥：",
    "100% Cloudflare free tier:": "100% Cloudflare 免费套餐：",
    "Llama 3.1-8B. Free: 10,000 neurons/day.":
      "Llama 3.1-8B。免费额度：每天 10,000 neurons。",
    "Free, no key. SSL cert details from CT logs.":
      "免费，无需密钥。来自 CT 日志的 SSL 证书详情。",
    "Brand article + entity graph. Free, no key.":
      "品牌条目 + 实体图谱。免费，无需密钥。",
    "Domain age from earliest archived snapshot. Free, no key.":
      "从最早归档快照获取域名年龄。免费，无需密钥。",
    "City, country, ASN. Free: 50k/month, no key.":
      "城市、国家、ASN。免费：每月 5 万次，无需密钥。",
    "Keyword suggestions via suggestqueries.google.com. Free, no key.":
      "通过 suggestqueries.google.com 获取关键词建议。免费，无需密钥。",
    "HTTP security header grading (A–F). Free, no key.":
      "HTTP 安全响应头评级（A–F）。免费，无需密钥。",
    "Real-user LCP, CLS, FCP, INP, TTFB. Free, no key.":
      "真实用户的 LCP、CLS、FCP、INP、TTFB。免费，无需密钥。",
    "A/MX/NS/TXT/DKIM lookups. Free, no key.":
      "A/MX/NS/TXT/DKIM 查询。免费，无需密钥。",
    "Edge runtime. Free: 100K req/day.": "边缘运行时。免费：每天 10 万请求。",
    "Stores results + monitoring subs. Free: 5M rows.":
      "存储结果和监控订阅。免费：500 万行。",
    "Cache layer (3-day TTL). Free: 100K reads/day.":
      "缓存层（3 天 TTL）。免费：每天 10 万次读取。",
    "Llama inference. Free: 10K neurons/day.":
      "Llama 推理。免费：每天 1 万 neurons。",
    "Frontend hosting. Free: unlimited bandwidth.":
      "前端托管。免费：无限带宽。",
    "Email alerts. Free: 3K emails/month.":
      "邮件提醒。免费：每月 3,000 封邮件。",
    "No account. No cookies. No tracking. No ads.":
      "无需账号。无 Cookie。无追踪。无广告。",
    "Stored:": "存储内容：",
    "Domain, full audit JSON, timestamp in Cloudflare D1 (EU region). Audited domains are non-confidential.":
      "域名、完整审计 JSON、时间戳，存储于 Cloudflare D1（欧盟区域）。被审计的域名不属于机密信息。",
    "Cache:": "缓存：",
    "Results cached in KV for 3 days.": "结果在 KV 中缓存 3 天。",
    "Monitoring:": "监控：",
    "Email stored only in D1, never sold. You can unsubscribe any time.":
      "邮箱仅存储在 D1 中，绝不出售。你可以随时取消订阅。",
    "Rate limiting:": "速率限制：",
    "AI models:": "AI 模型：",
    "Data stays within Cloudflare infrastructure. Never sent to OpenAI or Anthropic.":
      "数据保留在 Cloudflare 基础设施内。绝不发送给 OpenAI 或 Anthropic。",

    // ── Combined hero / footer strings ────────────────────────────────────
    "The deepest free SEO & GEO audit on the web — 39 checks across Technical SEO, AI Citation Prediction, Schema, Authority, and real Core Web Vitals. Results in ~30 seconds.":
      "网络上最深入的免费 SEO 与 GEO 审计 —— 覆盖技术 SEO、AI 引用预测、Schema、权威度和真实 Core Web Vitals，共 39 项检查。约 30 秒出结果。",
    "39 individual checks across 15 modules: Technical SEO, On-Page SEO, Schema Markup, Content Quality, Accessibility (WCAG), Security Headers (Mozilla Observatory), International SEO, Social & Meta Tags, AI Visibility (citation prediction), Off-Page SEO, Domain Authority, Site Intelligence, DNS & Network, SSL Certificate, and Redirect Chain. All checks run live against your real domain — no cached or stale data.":
      "15 个模块共 39 项独立检查：技术 SEO、页面内 SEO、Schema 结构化数据、内容质量、无障碍（WCAG）、安全响应头（Mozilla Observatory）、国际 SEO、社交与 Meta 标签、AI 可见度（引用预测）、站外 SEO、域名权威度、站点情报、DNS 与网络、SSL 证书和重定向链。所有检查都针对你的真实域名实时运行 —— 没有缓存或过期数据。",
    "PDF export, embed badge & weekly monitoring":
      "PDF 导出、嵌入徽章和每周监控",
    "— weighted across Technical SEO, On-Page SEO, Schema Markup, Content Quality, Accessibility (9 WCAG 2.1 AA checks), Security, Social & Meta, and real Core Web Vitals from Chrome UX data.":
      "—— 综合技术 SEO、页面内 SEO、Schema 结构化数据、内容质量、无障碍（9 项 WCAG 2.1 AA 检查）、安全、社交与 Meta，以及来自 Chrome UX 数据的真实 Core Web Vitals。",
    ". The two share some signals (schema, page authority, content quality), but GEO also depends on entity grounding (Wikipedia, Wikidata), structured Q&A, specific facts, and whether AI crawlers can actually access your content.":
      "。两者共享部分信号（Schema、页面权威度、内容质量），但 GEO 还依赖实体锚定（维基百科、Wikidata）、结构化的问答内容、具体事实，以及 AI 爬虫能否真正访问你的内容。",
    "GEO stands for Generative Engine Optimization — the practice of making your website more likely to be cited by AI assistants like ChatGPT, Perplexity, Claude, and Gemini when they answer user questions. Unlike traditional SEO which targets ranking in Google's results, GEO targets being quoted as a source in AI-generated answers. Key GEO signals include schema markup, authority entities (Wikipedia, Wikidata), specific facts, and structured Q&A content.":
      "GEO 代表生成式引擎优化（Generative Engine Optimization）—— 让 AI 助手（如 ChatGPT、Perplexity、Claude 和 Gemini）在回答用户问题时更可能引用你的网站。传统 SEO 追求在 Google 结果中排名，而 GEO 追求在 AI 生成的答案中被作为来源引用。关键的 GEO 信号包括 Schema 标记、权威实体（维基百科、Wikidata）、具体事实和结构化的问答内容。",
    "Instant SEO & AI visibility audits. Find out if ChatGPT, Perplexity & Gemini would cite your website — free, no login, open source.":
      "即时 SEO 与 AI 可见度审计。看看 ChatGPT、Perplexity 和 Gemini 是否会引用你的网站 —— 免费、无需登录、开源。",
    "GEO & AI": "GEO 与 AI",
    "Previews & Tools": "预览与工具",
    "Social & Meta": "社交与 Meta",
    "DNS & Network": "DNS 与网络",

    // ── Audit card titles, checks and tooltips ───────────────────────────
    "♿ Accessibility · WCAG Audit": "♿ 无障碍 · WCAG 审计",
    "🌐 Site Intelligence · Hosting": "🌐 站点情报 · 托管",
    "📄 On-Page SEO · Core Web Vitals": "📄 页面内 SEO · Core Web Vitals",
    "📱 Social Share": "📱 社交分享",
    "🔍 Domain Intel · WHOIS": "🔍 域名情报 · WHOIS",
    "🔗 Off-Page SEO · Social": "🔗 站外 SEO · 社交",
    "🕷️ Crawlability · robots.txt": "🕷️ 可抓取性 · robots.txt",
    "🛡️ Security Audit · Mozilla Observatory":
      "🛡️ 安全审计 · Mozilla Observatory",
    "🧠 AI Content Insights": "🧠 AI 内容洞察",
    "📦 Archived since": "📦 归档于",
    "📧 Email": "📧 邮件",
    "AI visibility stacks up against any competitor — side by side.":
      "AI 可见度与任何竞争对手并排对比。",
    Broken: "已损坏",
    "Free · powered by Wikipedia/DuckDuckGo":
      "免费 · 由维基百科/DuckDuckGo 提供数据",
    "Generate ready-to-paste JSON-LD markup — paste it inside a":
      "生成可直接粘贴的 JSON-LD 标记 —— 粘贴到",
    "in the top bar to re-run for updated scores.":
      "在顶部栏中重新运行以获取更新后的得分。",
    "lang attribute missing": "缺少 lang 属性",
    "Made improvements? Use": "已做改进？使用",
    "No llms.txt file — AI engines like Perplexity and ChatGPT have no content index to reference":
      "没有 llms.txt 文件 —— Perplexity 和 ChatGPT 等 AI 引擎没有可参考的内容索引",
    "No og:image set": "未设置 og:image",
    "Not set — add lang to": "未设置 —— 将 lang 添加到",
    "See exactly how your SEO": "精确查看你的 SEO",
    "Skip navigation link (WCAG 2.4.1)": "跳转导航链接（WCAG 2.4.1）",
    "SPF Email Record": "SPF 邮件记录",
    "twitter:card missing": "缺少 twitter:card",
    "why it matters": "为什么重要",
    "𝕏 Twitter / X Card": "𝕏 Twitter / X 卡片",
    "Ask anything about this audit…": "就本次审计提问…",
    "AEO = Answer Engine Optimisation. Measures how well your website is structured for AI extraction — FAQ schema, question headings, content depth. Note: GEO measures actual AI citation frequency across the web (brand recognition), while AEO measures on-page signals that help AI engines extract and quote your content directly.":
      "AEO = 答案引擎优化。衡量网站为 AI 提取所做的结构化程度 —— FAQ Schema、问题式标题、内容深度。注意：GEO 衡量网站在全网被 AI 引用的实际频率（品牌认知度），而 AEO 衡量帮助 AI 引擎直接提取和引用你内容的页面内信号。",
    "Content depth, FAQs, rich media, freshness signals":
      "内容深度、FAQ、富媒体、新鲜度信号",
    "Domain age, Wikipedia/Wikidata, backlinks, social presence":
      "域名年龄、维基百科/Wikidata、外链、社交存在感",
    "Generative Engine Optimization — optimizing content to appear in AI-generated answers":
      "生成式引擎优化 —— 优化内容以出现在 AI 生成的答案中",
    "GEO = Generative Engine Optimization. How likely AI assistants (ChatGPT, Perplexity, Gemini) are to cite your site in their answers.":
      "GEO = 生成式引擎优化。AI 助手（ChatGPT、Perplexity、Gemini）在回答中引用你网站的可能性。",
    "HTTPS, security headers, DMARC/SPF, canonical, privacy policy":
      "HTTPS、安全响应头、DMARC/SPF、canonical、隐私政策",
    "Mail Exchange — DNS record that routes email to your mail server":
      "邮件交换 —— 将邮件路由到你的邮件服务器的 DNS 记录",
    "Schema completeness, author signals, content quality":
      "Schema 完整性、作者信号、内容质量",
    "Search Engine Optimization — how well search engines like Google can find, understand, and rank your pages.":
      "搜索引擎优化 —— Google 等搜索引擎发现、理解并排名你页面的程度。",
    "⚠ Description too short — aim for 100–170 chars":
      "⚠ 描述过短 —— 目标为 100–170 字符",
    "⚠ No llms.txt found — generate one below":
      "⚠ 未找到 llms.txt —— 可在下方生成",
    "⚠ No social profile links detected — add links to your LinkedIn, Twitter/X, Facebook, etc.":
      "⚠ 未检测到社交资料链接 —— 添加 LinkedIn、Twitter/X、Facebook 等链接",
    "AI bots allowed": "AI 爬虫已允许",
    "Clean redirect": "重定向正常",
    "Mobile-ready": "移动端就绪",
    "No broken links detected": "未检测到死链",
    "System fonts only — zero external font requests, fastest possible load":
      "仅使用系统字体 —— 零外部字体请求，加载速度最快",
    "Wikidata entity": "Wikidata 实体",
    Wikipedia: "维基百科",
    "No address": "无地址",
    "No ARIA landmarks": "无 ARIA 地标",
    "No CAA records": "无 CAA 记录",
    "No FAQ": "无 FAQ",
    "No knowledge panel": "无知识面板",
    "No llms.txt": "无 llms.txt",
    "No phone": "无电话",
    "No security.txt": "无 security.txt",
    "No skip link": "无跳转链接",
    "Not HSTS preloaded": "未预加载 HSTS",
    "Generate llms.txt": "生成 llms.txt",
    "Generate optimal snippet": "生成优化摘要",
    "Generate schema": "生成 Schema",
    "🌐 Site Intelligence · Hosting & Fonts": "🌐 站点情报 · 托管与字体",
    "📧 Email & Ads Security": "📧 邮件与广告安全",
    "🔍 Domain Intel · WHOIS & Email Security":
      "🔍 域名情报 · WHOIS 与邮件安全",
    "🔗 Off-Page SEO · Social & Email": "🔗 站外 SEO · 社交与邮件",
    "🕷️ Crawlability · robots.txt & Sitemap":
      "🕷️ 可抓取性 · robots.txt 与站点地图",
    "HTML parse": "HTML 解析",
    "LinkedIn Post": "LinkedIn 帖子",
    documentation: "文档",
    monitoring: "监控",
    "CDN-managed — enabled": "CDN 托管 —— 已启用",
    "CDN-managed ✓": "CDN 托管 ✓",
    "Sitemap 🔴": "站点地图 🔴",
    "Missing <main>": "缺少 <main>",
    "Not set — add lang to <html>": "未设置 —— 将 lang 添加到 <html>",
    "See exactly how your SEO & AI visibility stacks up against any competitor — side by side.":
      "精确查看你的 SEO 与 AI 可见度和任何竞争对手的并排对比。",
    "JavaScript-rendered page — schema and content scores may be incomplete":
      "JavaScript 渲染页面 —— Schema 和内容得分可能不完整",
    "Lighthouse not configured": "Lighthouse 未配置",
    "Heading hierarchy (no skipped levels)": "标题层级（无跳级）",
    "HTML lang attribute (WCAG 3.1.1)": "HTML lang 属性（WCAG 3.1.1）",
    "Form inputs have labels (WCAG 1.3.1)": "表单输入有标签（WCAG 1.3.1）",
    "Images have alt text (WCAG 1.1.1)": "图片有替代文本（WCAG 1.1.1）",
    "Links have descriptive text (WCAG 2.4.4)":
      "链接有描述性文本（WCAG 2.4.4）",
    "Page has a <title> (WCAG 2.4.2)": "页面有 <title>（WCAG 2.4.2）",
    "Anti-Clickjacking (X-Frame-Options)": "防点击劫持（X-Frame-Options）",
    "Content Security Policy (CSP)": "内容安全策略（CSP）",
    "CORS Policy": "CORS 策略",
    "Cross-Origin Opener Policy (COOP)": "跨源打开策略（COOP）",
    "HTTP Strict Transport Security (HSTS)": "HTTP 严格传输安全（HSTS）",
    "Permissions Policy": "权限策略",
    "Referrer Policy": "Referrer 策略",
    "Secure Cookie Configuration": "安全 Cookie 配置",
    "Subresource Integrity (SRI)": "子资源完整性（SRI）",
    "HTTPS Redirect": "HTTPS 重定向",
    "Top 5% globally": "全球前 5%",
    "Top 15% globally": "全球前 15%",
    "Top 30% — strong": "前 30% —— 强劲",
    "Above average": "高于平均",
    "Average range": "平均水平",
    "Below average": "低于平均",
    "Needs work": "需要改进",
    "Critical gaps": "严重缺口",
    "⚡ ~15 min": "⚡ 约 15 分钟",
    "🕐 ~30 min": "🕐 约 30 分钟",
    "🕑 1–2 hrs": "🕑 1–2 小时",
    "📅 Half day": "📅 半天",
    "📅 Multi-day": "📅 多天",

    // ── Report labels, tooltips and computed cards ───────────────────────
    "AI citation probability": "AI 引用概率",
    "API endpoints — only the root page was analysed; API routes may have different headers":
      "API 端点 —— 仅分析了根页面；API 路由可能有不同的响应头",
    "Accessibility score": "无障碍得分",
    Add: "添加",
    "Add URLs and click Generate →": "添加 URL 并点击生成 →",
    "Add a live GeoScore badge to any website or documentation:":
      "为任意网站或文档添加实时 GeoScore 徽章：",
    "All shopping schemas present ✓": "所有购物 Schema 均存在 ✓",
    Answer: "答案",
    "Article metadata": "文章元数据",
    Author: "作者",
    "Block Googlebot": "屏蔽 Googlebot",
    "Block all crawlers": "屏蔽所有爬虫",
    Blocked: "已屏蔽",
    "Bot Protection Detected — Limited Analysis":
      "检测到机器人防护 —— 分析受限",
    "Browser fingerprinting & timing side-channels (e.g. Spectre) are not detectable via HTTP headers":
      "浏览器指纹和计时侧信道（如 Spectre）无法通过 HTTP 响应头检测",
    "Business Description": "业务描述",
    "Content Summary": "内容摘要",
    "Correct vertical": "正确的行业类型",
    "Could not load fix guide. Try again.": "无法加载修复指南，请重试。",
    "Days remaining": "剩余天数",
    "Deprecated HTML Tags": "已弃用的 HTML 标签",
    "Description for social sharing…": "用于社交分享的描述…",
    "Descriptive text about the image content": "关于图片内容的描述性文本",
    Desktop: "桌面端",
    "Desktop performance": "桌面端性能",
    "Did you mean?": "你是不是想找？",
    "Direct link": "直接链接",
    "Enter a website domain (e.g.": "输入网站域名（例如",
    Expires: "到期时间",
    "FAQ Items": "FAQ 条目",
    "Fetching Lighthouse scores via PageSpeed Insights…":
      "正在通过 PageSpeed Insights 获取 Lighthouse 分数…",
    "Fill in the form and click Generate →": "填写表单并点击生成 →",
    "Flesch Reading Ease": "Flesch 阅读易读性",
    Good: "良好",
    "Google PageSpeed Insights API · Lab data · Throttled mobile network":
      "Google PageSpeed Insights API · 实验室数据 · 模拟移动网络",
    "Grade level": "年级水平",
    "HTTPS redirect ✓": "HTTPS 重定向 ✓",
    "Image could not be loaded": "图片无法加载",
    "Images missing alt text": "缺少 alt 文本的图片",
    "Include today's date as <lastmod>": "包含今天日期作为 <lastmod>",
    Intent: "意图",
    "Issued by": "签发者",
    Issuer: "签发者",
    "Keyboard shortcut: press / to focus search": "键盘快捷键：按 / 聚焦搜索",
    Keyword: "关键词",
    "Last updated": "最后更新",
    "Likely to appear in AI-generated answers": "可能出现在 AI 生成的答案中",
    "Llama 3.1 was temporarily unavailable — this score is estimated from keyword matching and structured data signals, not live AI inference":
      "Llama 3.1 暂时不可用 —— 此分数根据关键词匹配和结构化数据信号估算，并非实时 AI 推理",
    "Login-flow cookies — session & auth cookies set post-login are not visible on the homepage":
      "登录流程 Cookie —— 登录后设置的会话和认证 Cookie 在首页不可见",
    "Meta:": "Meta：",
    Metric: "指标",
    "Missing Alt": "缺少 Alt",
    Mobile: "移动端",
    "Modern (WebP/AVIF)": "现代格式（WebP/AVIF）",
    "Module Breakdown": "模块明细",
    "My Page Title": "我的页面标题",
    "Needs Improvement": "需要改进",
    "No H1 found": "未找到 H1",
    "No H2 found": "未找到 H2",
    "No compression": "无压缩",
    "No matches found for": "未找到匹配项：",
    "No module data": "无模块数据",
    "No technology fingerprints detected": "未检测到技术栈指纹",
    "None identified": "未识别到",
    "OAuth / popup flows — Cross-Origin-Opener-Policy can silently break these; test login popups manually":
      "OAuth / 弹窗流程 —— Cross-Origin-Opener-Policy 可能会悄悄破坏这些流程；请手动测试登录弹窗",
    "OG preview": "OG 预览",
    "Open PageRank": "Open PageRank",
    "Or type a full domain like": "或输入完整域名，例如",
    "Overall Score": "综合得分",
    "Page title": "页面标题",
    "Plaintext Email Links": "明文邮箱链接",
    Poor: "较差",
    "Potential gaps not covered by this header scan":
      "此响应头扫描未覆盖的潜在缺口",
    Present: "存在",
    "No hreflang — site appears multilingual": "无 hreflang —— 站点似乎为多语言",
    "Present, not verified": "存在，尚未验证",
    "Verified — reciprocal and reachable": "已验证 —— 互惠且可达",
    "Present but invalid": "存在但无效",
    "Present — multilingual/regional targeting active":
      "存在 —— 多语言/多地区定位已启用",
    "Probe failed — try again.": "探测失败 —— 请重试。",
    Published: "已发布",
    "Querying DuckDuckGo knowledge graph…": "正在查询 DuckDuckGo 知识图谱…",
    Question: "问题",
    "Quick Wins": "快速改进",
    "Re-audit now": "立即重新审计",
    "Read time": "阅读时间",
    "Real Chrome user data · Mobile · 75th percentile · 28-day rolling window":
      "真实 Chrome 用户数据 · 移动端 · 第 75 百分位 · 28 天滚动窗口",
    "Requires JavaScript — not measurable for client-rendered pages":
      "需要 JavaScript —— 客户端渲染页面无法测量",
    "Running comparison audit — typically 10–20s…":
      "正在运行对比审计 —— 通常需要 10–20 秒…",
    "SEO & GEO Audit Report": "SEO 与 GEO 审计报告",
    "SEO Score": "SEO 得分",
    "Score is capped at 100 — Observatory's bonus/penalty system can offset deductions; the flagged issues below still represent real risks.":
      "分数上限为 100 —— Observatory 的加分/扣分机制可能抵消扣分；下面标记的问题仍然代表真实风险。",
    "Scores are close — even a few targeted fixes could give you the decisive edge.":
      "分数接近 —— 几项有针对性的修复就能带来决定性优势。",
    "Script embed (badge)": "脚本嵌入（徽章）",
    "Searching…": "搜索中…",
    "Seed queries": "种子查询",
    "Simulated AI search queries": "模拟 AI 搜索查询",
    "Sitemap directive": "Sitemap 指令",
    "Social profiles": "社交资料",
    "Social profiles found": "已找到社交资料",
    Status: "状态",
    Strengths: "优势",
    "Strong position. Extending your AI Visibility lead will make this gap even harder to close.":
      "位置强劲。扩大你的 AI 可见度领先优势会让这个差距更难追赶。",
    "Target Audience": "目标受众",
    "Technical or B2B content naturally scores lower on readability scales — AI engines still index complex content well.":
      "技术或 B2B 内容在可读性量表上天然得分较低 —— AI 引擎仍能很好地索引复杂内容。",
    "Third-party JS supply chain — even with SRI, first-party code can still carry vulnerabilities":
      "第三方 JS 供应链 —— 即使有 SRI，第一方代码仍可能存在漏洞",
    'Tip: In the print dialog choose "Save as PDF" → set margins to Minimal for best results':
      "提示：在打印对话框中选择“另存为 PDF” → 将边距设为“最小”以获得最佳效果",
    "Title:": "标题：",
    "Top keywords": "热门关键词",
    "Total Images": "图片总数",
    "Unsafe Cross-Origin Links": "不安全的跨源链接",
    "Valid from": "生效时间",
    "Vertical corrected to": "行业类型已更正为",
    "Vertical:": "行业类型：",
    "Very Difficult": "非常困难",
    "Very Easy": "非常简单",
    Weaknesses: "劣势",
    "Website domain to audit": "要审计的网站域名",
    "Wikipedia summary": "维基百科摘要",
    "Words/sentence": "单词/句",
    "Your Page Title": "你的页面标题",
    "Your Site": "你的网站",
    "Your page description…": "你的页面描述…",
    "and press Enter": "然后按 Enter",
    "for language-neutral URLs.": "用于语言中立的 URL。",
    "for privacy & speed.": "出于隐私和速度考虑。",
    internal: "内部",
    external: "外部",
    "lastmod dates": "lastmod 日期",
    remaining: "剩余",
    "robots.txt not found or empty": "robots.txt 未找到或为空",
    "block. AI engines rely on structured data to extract and cite factual information.":
      "区块。AI 引擎依赖结构化数据来提取和引用事实信息。",
    "Add question": "添加问题",
    "robots.txt Generator": "robots.txt 生成器",
    "Add this inside": "将此添加到",
    "Add inside": "添加到",
    "Add these tags inside": "将这些标签添加到",
    "Add security headers via": "通过以下方式添加安全响应头：",
    "Add to your footer or a contact section": "添加到页脚或联系区块",
    "Add links to your active profiles in the site footer":
      "在网站页脚添加指向活跃资料的链接",
    "Add substantive sections to the homepage": "为首页添加实质性内容区块",
    "Alt text is required for accessibility (WCAG AA) and helps images rank in Google Image Search.":
      "替代文本是无障碍（WCAG AA）所必需的，也有助于图片在 Google 图片搜索中排名。",
    "Broken links found:": "发现死链：",
    "Broken links hurt crawlability and user experience. Internal broken links are especially harmful for SEO.":
      "死链会损害可抓取性和用户体验。内部死链对 SEO 尤其有害。",
    "Content is thin": "内容偏薄",
    "Convert images to WebP format": "将图片转换为 WebP 格式",
    "Fix broken link(s)": "修复死链",
    "Fix images missing alt text": "修复缺少 alt 文本的图片",
    "Missing HTTP security headers:": "缺少 HTTP 安全响应头：",
    "Missing security headers protect against XSS, clickjacking, and MIME-sniffing attacks.":
      "缺少的安全响应头可防范 XSS、点击劫持和 MIME 嗅探攻击。",
    "Missing:": "缺少：",
    "Present:": "存在：",
    "No contact details found. Google's E-E-A-T guidelines and AI engines weight pages with verifiable contact info higher.":
      "未找到联系方式。Google 的 E-E-A-T 指南和 AI 引擎都更看重包含可验证联系信息的页面。",
    "No sitemap found. A sitemap helps Google discover all your pages and is required for Google Search Console submission.":
      "未找到站点地图。站点地图有助于 Google 发现你的所有页面，并且是提交到 Google Search Console 所必需的。",
    "No social profile links found. Social links build brand authority and are used by search engines and AI engines to verify entity identity.":
      "未找到社交资料链接。社交链接能建立品牌权威，搜索引擎和 AI 引擎会用它验证实体身份。",
    "No structured data found. Schema markup is how Google, ChatGPT, Gemini and Perplexity understand your business entity — without it, AI engines won't cite you.":
      "未找到结构化数据。Schema 标记是 Google、ChatGPT、Gemini 和 Perplexity 理解你业务实体的方式 —— 没有它，AI 引擎不会引用你。",
    "Only {x} words detected.": "仅检测到 {x} 个单词。",
    "Pages with fewer than 400 words are rarely cited by AI engines and may be considered thin by Google.":
      "少于 400 个单词的页面很少被 AI 引擎引用，也可能被 Google 视为内容单薄。",

    // ── Status badges, card headers and generator chrome ─────────────────
    "Re-generate": "重新生成",
    "HSTS preload pending": "HSTS 预加载待处理",
    "HSTS preloaded": "HSTS 已预加载",
    "Email present": "存在邮箱",
    "ARIA landmarks": "ARIA 地标",
    Address: "地址",
    "All recommended schemas present": "所有推荐的 Schema 均存在",
    Canonical: "Canonical",
    "FAQ section": "FAQ 区块",
    "Knowledge panel": "知识面板",
    "No crawlability issues detected": "未检测到可抓取性问题",
    "No issues": "无问题",
    Phone: "电话",
    "Sitemap referenced": "已引用站点地图",
    "Skip link": "跳转链接",
    Table: "表格",
    "Video content": "视频内容",
    "llms.txt already exists on your site": "你的网站已存在 llms.txt",
    "No WebP/AVIF": "无 WebP/AVIF",
    "No canonical": "无 canonical",
    "No lazy loading": "无懒加载",
    "No structured data found": "未找到结构化数据",
    "= AI search potential": "= AI 搜索潜力",
    "keyword likely to trigger AI-generated answers in ChatGPT, Perplexity & Gemini":
      "关键词可能触发 ChatGPT、Perplexity 和 Gemini 生成的 AI 答案",
    "Download OG image": "下载 OG 图片",
    "Trust & Authority Scores": "信任与权威得分",
    "View existing": "查看现有",
    "AI Opportunities": "AI 机会",
    "Content Analysis": "内容分析",
    "Copy comparison": "复制对比",
    "Readability Score": "可读性得分",
    "Heading Tags": "标题标签",
    "RSS feed": "RSS 订阅",
    "Social Share & Meta Tags": "社交分享与 Meta 标签",
    "Keyword Opportunities": "关键词机会",
    "Embed Widget": "嵌入组件",
    "Structured Data Viewer": "结构化数据查看器",
    "Content Freshness": "内容新鲜度",
    "Print / Save as PDF": "打印 / 保存为 PDF",
    "Image Optimization": "图片优化",
    "E-commerce schema audit": "电商 Schema 审计",
    "AI training opt-out": "AI 训练退出",
    "Robots.txt": "Robots.txt",
    "GEO Score": "GEO 得分",
    "www normalisation": "www 规范化",
    "+ Add question": "+ 添加问题",
    "Re-audit to apply it.": "重新审计以应用。",
    "tags to signal each region to Google.": "标签，向 Google 标明每个地区。",
    "Country-code TLD detected but no hreflang found. If you serve multiple regions or languages, add":
      "检测到国家代码顶级域名，但未找到 hreflang。如果你服务多个地区或语言，请添加",
    "Description too long — will be cut off in SERP":
      "描述过长 —— 会在 SERP 中被截断",
    "Google Fonts add external DNS lookups — consider self-hosting or":
      "Google Fonts 会增加外部 DNS 查询 —— 考虑自托管或",
    "No sitemap ref": "未引用站点地图",
    "Title too long — Google will truncate it at ~60 chars":
      "标题过长 —— Google 会在约 60 个字符处截断",
    "security.txt expired": "security.txt 已过期",
    "hreflang verified for this page — alternates link back. Internal pages were not verified; keep the set reciprocal and include":
      "本页 hreflang 已验证 —— 各语言版本互相回链。内页未验证；请保持互惠，并包含",
    "A short description of this page.": "此页面的简短描述。",
    "Email address for weekly audit alerts": "用于每周审计提醒的邮箱地址",
    "Impact score": "影响分数",
    "Mail server": "邮件服务器",
    "Mail server ✓": "邮件服务器 ✓",
    "AI search potential": "AI 搜索潜力",
    "robots.txt 🟡": "robots.txt 🟡",
    "Contact Email": "联系邮箱",
    "Logo URL": "Logo URL",
    "Organization Name": "组织名称",
    "Twitter/X URL": "Twitter/X URL",
    "Website URL": "网站 URL",
    "Apache (.htaccess)": "Apache（.htaccess）",
    "Netlify (_headers)": "Netlify（_headers）",
    "Next.js (next.config.js)": "Next.js（next.config.js）",
    "Vercel (vercel.json)": "Vercel（vercel.json）",
    "0.3 (low)": "0.3（低）",
    "0.5 (medium)": "0.5（中）",
    "0.8 (high)": "0.8（高）",
    "1.0 (homepage)": "1.0（首页）",
    "Compliance & Trust": "合规与信任",
    "Email host": "邮件主机",
    "Excellent foundation — fine-tune the highest-impact signals below to enter the top tier.":
      "基础极佳 —— 微调下方影响最大的信号即可进入顶级行列。",
    Frontend: "前端",
    "Good content depth — enough text for search engines to understand your topic":
      "内容深度良好 —— 文本量足以让搜索引擎理解你的主题",
    "Images have descriptive labels — helps accessibility and image search":
      "图片有描述性标签 —— 有助于无障碍和图片搜索",
    "JS Framework": "JS 框架",
    "Mobile-friendly — works properly on phones and tablets":
      "移动端友好 —— 在手机和平板上正常显示",
    "Partially optimised": "部分优化",
    "Sitemap index": "站点地图索引",
    "Sitemap 🟢": "站点地图 🟢",
    "Well-structured content — headings help search engines parse topics":
      "结构良好的内容 —— 标题帮助搜索引擎解析主题",
    "srcset detected": "检测到 srcset",
    "social profiles": "社交资料",
    vertical: "行业类型",
    "Not detected": "未检测到",
    Difficult: "困难",
    Easy: "容易",
    Moderate: "中等",
    "CSS media queries detected — layout adapts to screen size":
      "检测到 CSS 媒体查询 —— 布局可适配屏幕尺寸",
    "The site's structured data declares it as a Organization.":
      "网站的结构化数据将其声明为 Organization。",
    "Links have descriptive text (WCAG 2.4.4) —":
      "链接有描述性文本（WCAG 2.4.4）——",
    "Other (1)": "其他（1）",
    "Crawl-Delay: 2s": "Crawl-Delay: 2s",
    "Schema types detected:": "检测到 Schema 类型：",
    "robots.txt 🟢": "robots.txt 🟢",
    "GeoScore — Free SEO & AI Visibility Audit Tool":
      "GeoScore —— 免费 SEO 与 AI 可见度审计工具",
    "Free SEO Tools — robots.txt Generator, Meta Tags, SERP Preview & More | GeoScore":
      "免费 SEO 工具 —— robots.txt 生成器、Meta 标签、SERP 预览等 | GeoScore",
    "Copied!": "已复制！",
    "Image failed to load": "图片加载失败",
    "Fetching…": "抓取中…",
    "✓ Tags loaded": "✓ 标签已加载",
    "Could not fetch — enter tags manually below":
      "无法抓取 —— 请在下方手动输入",
    "Business Name": "商家名称",
    "Street Address": "街道地址",
    City: "城市",
    "State/Region": "省/地区",
    "Postal Code": "邮政编码",
    Country: "国家",
    Latitude: "纬度",
    Longitude: "经度",
    "Opening Hours (ISO)": "营业时间（ISO）",
    "Price Range": "价格范围",
    Headline: "标题",
    "Author Name": "作者姓名",
    "Published Date": "发布日期",
    "Modified Date": "修改日期",
    "Article Image URL": "文章图片 URL",
    "Article URL": "文章 URL",
    "Publisher Name": "发布者名称",
    "Publisher Logo URL": "发布者 Logo URL",
    "Breadcrumb items (Name | URL — one per line)":
      "面包屑条目（名称 | URL —— 每行一个）",
    "Product Name": "产品名称",
    "Image URL": "图片 URL",
    "Product URL": "产品 URL",
    Currency: "货币",
    Availability: "可用性",
    "Aggregate Rating (1-5)": "综合评分（1-5）",
    "Review Count": "评论数",
    "Site URL": "站点 URL",
    "Search URL pattern": "搜索 URL 模式",
    "What your organization does…": "你的组织是做什么的…",
    "Brief article summary…": "文章简短摘要…",
    "Product description…": "产品描述…",
    "My Website": "我的网站",
    "My Blog": "我的博客",
    InStock: "有货",
    OutOfStock: "缺货",
    PreOrder: "预售",
    Discontinued: "停产",
    "What is [your product/service]?": "什么是[你的产品/服务]？",
    "Brief answer to the question…": "问题的简短回答…",
    "How does it work?": "它是如何工作的？",
    "Step-by-step explanation…": "分步说明…",
    "file.": "文件。",
  };

  var TIMING_LABELS = {
    "no API": "无 API",
    "2 APIs": "2 个 API",
    "3 APIs": "3 个 API",
    "4 free APIs": "4 个免费 API",
    "Workers AI": "Workers AI",
    "crt.sh": "crt.sh",
    "Mozilla Observatory": "Mozilla Observatory",
    "Google CrUX": "Google CrUX",
    "Autocomplete + AI": "Autocomplete + AI",
  };

  var SCORE_CONTEXT = {
    "Top 5% globally": "全球前 5%",
    "Top 15% globally": "全球前 15%",
    "Top 30% — strong": "前 30% —— 强劲",
    "Above average": "高于平均",
    "Average range": "平均水平",
    "Below average": "低于平均",
    "Needs work": "需要改进",
    "Critical gaps": "严重缺口",
  };

  var PATTERNS = [
    [
      /^Title is (\d+) chars — Google may truncate after ~60\.$/,
      function (m) {
        return (
          "标题为 " + m[1] + " 个字符 —— Google 可能在约 60 个字符后截断。"
        );
      },
    ],
    [
      /^Title is short \((\d+) chars\) — aim for 50–60\.$/,
      function (m) {
        return "标题偏短（" + m[1] + " 个字符）—— 目标为 50–60。";
      },
    ],
    [
      /^Description is (\d+) chars — Google may truncate after ~160\.$/,
      function (m) {
        return (
          "描述为 " + m[1] + " 个字符 —— Google 可能在约 160 个字符后截断。"
        );
      },
    ],
    [
      /^Description is short \((\d+) chars\) — aim for 120–160\.$/,
      function (m) {
        return "描述偏短（" + m[1] + " 个字符）—— 目标为 120–160。";
      },
    ],
    [
      /^(\d+) blocking scripts$/,
      function (m) {
        return m[1] + " 个阻塞脚本";
      },
    ],
    [
      /^Impact score (\d+)\/5$/,
      function (m) {
        return "影响分数 " + m[1] + "/5";
      },
    ],
    [
      /^Flesch reading ease: (.+)$/,
      function (m) {
        return "Flesch 阅读易读性：" + m[1];
      },
    ],
    [
      /^Schema types detected: (.+)$/,
      function (m) {
        return "检测到 Schema 类型：" + m[1];
      },
    ],
    [
      /^Grade (.+) · (.+)$/,
      function (m) {
        return "评级 " + m[1] + " · " + m[2];
      },
    ],
    [
      /^Only (\d+) words detected\. Pages with fewer than 400 words.*$/,
      function (m) {
        return (
          "仅检测到 " +
          m[1] +
          " 个单词。少于 400 个单词的页面很少被 AI 引擎引用，也可能被 Google 视为内容单薄。"
        );
      },
    ],
    [
      /^Content is thin \((\d+) words\) — aim for 600\+ words.*$/,
      function (m) {
        return (
          "内容偏薄（" +
          m[1] +
          " 个单词）—— 关键页面建议达到 600+ 单词，以竞争排名。"
        );
      },
    ],
    [
      /^Convert (\d+)\+ images to WebP format$/,
      function (m) {
        return "将 " + m[1] + "+ 张图片转换为 WebP 格式";
      },
    ],
    [
      /^Fix (\d+) broken link\(s\)?$/,
      function (m) {
        return "修复 " + m[1] + " 个死链";
      },
    ],
    [
      /^Fix (\d+) images missing alt text$/,
      function (m) {
        return "修复 " + m[1] + " 张缺少 alt 文本的图片";
      },
    ],
    [
      /^Missing HTTP security headers: (.+)\. These protect against XSS and clickjacking\.$/,
      function (m) {
        return (
          "缺少 HTTP 安全响应头：" +
          m[1] +
          "。这些响应头可防范 XSS 和点击劫持。"
        );
      },
    ],
    [
      /^Missing: (.+)$/,
      function (m) {
        return "缺少：" + m[1];
      },
    ],
    [
      /^Present: (.+)$/,
      function (m) {
        return "存在：" + m[1];
      },
    ],
    [
      /^CAA: (.+)$/,
      function (m) {
        return "CAA：" + m[1];
      },
    ],
    [
      /^CAA：(.+)$/,
      function (m) {
        return "CAA：" + m[1];
      },
    ],
    [
      /^SPF: (.+)$/,
      function (m) {
        return "SPF：" + m[1];
      },
    ],
    [
      /^Neck and neck with (.+)$/,
      function (m) {
        return "与 " + m[1] + " 不分伯仲";
      },
    ],
    [
      /^Generated by GeoScore Audit Tool · (.+)$/,
      function (m) {
        return "由 GeoScore 审计工具生成 · " + m[1];
      },
    ],
    [
      /^SEO & GEO Fix Prompt — (.+)$/,
      function (m) {
        return "SEO 与 GEO 修复提示 —— " + m[1];
      },
    ],
    [
      /^SEO Audit Report — (.+)$/,
      function (m) {
        return "SEO 审计报告 —— " + m[1];
      },
    ],
    [
      /^Comparison failed — (.+)\.$/,
      function (m) {
        return "对比失败 —— " + m[1] + "。";
      },
    ],
    [
      /^Could not load shared audit: (.+)$/,
      function (m) {
        return "无法加载共享审计：" + m[1];
      },
    ],
    [
      /^Could not fetch llms.txt: (.+)$/,
      function (m) {
        return "无法获取 llms.txt：" + m[1];
      },
    ],
    [
      /^📤 Viewing saved audit for (.+) · Run a new audit to get fresh results$/,
      function (m) {
        return "📤 正在查看 " + m[1] + " 的已保存审计 · 运行新审计以获取最新结果";
      },
    ],
    [
      /^Generating… (.+)$/,
      function (m) {
        return "正在生成… " + m[1];
      },
    ],
    [
      /^Re-generate \(took (.+)$/,
      function (m) {
        return "重新生成（耗时 " + m[1];
      },
    ],
    [
      /^Re-generate \((.+)$/,
      function (m) {
        return "重新生成（" + m[1];
      },
    ],
    [
      /^Vertical corrected to (.+)$/,
      function (m) {
        return "行业类型已更正为 " + m[1];
      },
    ],
    [
      /^No matches found for (.+)$/,
      function (m) {
        return "未找到匹配项：" + m[1];
      },
    ],
    [
      /^([+-]\d+) pts$/,
      function (m) {
        return m[1] + " 分";
      },
    ],
    [
      /^(\d+)\/(\d+) passed$/,
      function (m) {
        return m[1] + "/" + m[2] + " 通过";
      },
    ],
    [
      /^(\d+)\/100 overall · (.+)$/,
      function (m) {
        return m[1] + "/100 综合 · " + (SCORE_CONTEXT[m[2]] || m[2]);
      },
    ],
    [
      /^(.+) · improve (SEO|GEO)$/,
      function (m) {
        return (SCORE_CONTEXT[m[1]] || m[1]) + " · 提升 " + m[2];
      },
    ],
    [
      /^([\d,]+) elements? \(target ≤ ([\d,]+)\)$/,
      function (m) {
        return m[1] + " 个元素（目标 ≤ " + m[2] + "）";
      },
    ],
    [
      /^(\d+) 3rd-party domains?$/,
      function (m) {
        return m[1] + " 个第三方域名";
      },
    ],
    [
      /^(\d+) generic link\(s\)$/,
      function (m) {
        return m[1] + " 个通用链接";
      },
    ],
    [
      /^(\d+) disallow rules$/,
      function (m) {
        return m[1] + " 条禁止规则";
      },
    ],
    [
      /^(\d+) user-agents?$/,
      function (m) {
        return m[1] + " 个用户代理";
      },
    ],
    [
      /^(\d+)\/(\d+) have alt text$/,
      function (m) {
        return m[1] + "/" + m[2] + " 张图片有 alt 文本";
      },
    ],
    [
      /^(\d+) tags$/,
      function (m) {
        return m[1] + " 个标签";
      },
    ],
    [
      /^(\d+) tags ⚠ Multiple$/,
      function (m) {
        return m[1] + " 个标签 ⚠ 多个";
      },
    ],
    [
      /^(\d+) min$/,
      function (m) {
        return m[1] + " 分钟";
      },
    ],
    [
      /^([\d,]+) KB — consider lazy-loading & code-splitting$/,
      function (m) {
        return m[1] + " KB —— 考虑懒加载和代码分割";
      },
    ],
    [
      /^(\d+) URLs found$/,
      function (m) {
        return "找到 " + m[1] + " 个 URL";
      },
    ],
    [
      /^(\d+) no dimensions?$/,
      function (m) {
        return m[1] + " 个缺少尺寸";
      },
    ],
    [
      /^(\d+) redirect hops?$/,
      function (m) {
        return m[1] + " 次重定向跳转";
      },
    ],
    [
      /^(\d+) WebP\/AVIF$/,
      function (m) {
        return m[1] + " 个 WebP/AVIF";
      },
    ],
    [
      /^(\d+) lazy-loaded$/,
      function (m) {
        return m[1] + " 个懒加载";
      },
    ],
    [
      /^(\d+) responsive$/,
      function (m) {
        return m[1] + " 个响应式";
      },
    ],
    [
      /^Third-party services \((\d+) domains?\)$/,
      function (m) {
        return "第三方服务（" + m[1] + " 个域名）";
      },
    ],
    [
      /^About (.+)$/,
      function (m) {
        return "关于 " + m[1];
      },
    ],
    [
      /^AI-written for (.+)$/,
      function (m) {
        return "AI 为 " + m[1] + " 撰写";
      },
    ],
    [
      /^Title: (\d+) chars$/,
      function (m) {
        return "标题：" + m[1] + " 字符";
      },
    ],
    [
      /^Desc: (\d+) chars$/,
      function (m) {
        return "描述：" + m[1] + " 字符";
      },
    ],
    [
      /^Top (\d+)% globally$/,
      function (m) {
        return "全球前 " + m[1] + "%";
      },
    ],
    [
      /^(.+) sites audited$/,
      function (m) {
        return m[1] + " 个站点已审计";
      },
    ],
    [
      /^~(\d+)s · (.+)$/,
      function (m) {
        return "约 " + m[1] + " 秒 · " + (TIMING_LABELS[m[2]] || m[2]);
      },
    ],
    [
      /^~(\d+) min$/,
      function (m) {
        return "约 " + m[1] + " 分钟";
      },
    ],
    [
      /^(\d+)[–-](\d+) hrs$/,
      function (m) {
        return m[1] + "–" + m[2] + " 小时";
      },
    ],
    [
      /^(\d+)\s*\/\s*(\d+) modules$/,
      function (m) {
        return m[1] + " / " + m[2] + " 个模块";
      },
    ],
    [
      /^(\d+)\s*\/\s*(\d+) checks$/,
      function (m) {
        return m[1] + "/" + m[2] + " 项检查";
      },
    ],
    [
      /^(\d+)\s+of\s+(\d+) checks passed · Mozilla Observatory$/,
      function (m) {
        return m[1] + "/" + m[2] + " 项检查通过 · Mozilla Observatory";
      },
    ],
    [
      /^All (\d+) security controls passed$/,
      function (m) {
        return "全部 " + m[1] + " 项安全控制通过";
      },
    ],
    [
      /^(\d+) passing controls? — what was measured(?: & why it matters)?$/,
      function (m) {
        return m[1] + " 项通过的检查 —— 测量内容与原因";
      },
    ],
    [
      /^(\d+) words$/,
      function (m) {
        return m[1] + " 个字";
      },
    ],
    [
      /^(\d+) DOM elements$/,
      function (m) {
        return m[1] + " 个 DOM 元素";
      },
    ],
    [
      /^(\d+) font requests$/,
      function (m) {
        return m[1] + " 个字体请求";
      },
    ],
    [
      /^(\d+) schemas found$/,
      function (m) {
        return "找到 " + m[1] + " 个 Schema";
      },
    ],
    [
      /^(\d+) detected$/,
      function (m) {
        return "检测到 " + m[1] + " 个";
      },
    ],
    [
      /^(\d+) passed$/,
      function (m) {
        return m[1] + " 项通过";
      },
    ],
    [
      /^(\d+) (Critical|High|Medium|Low)$/,
      function (m) {
        return (
          m[1] +
          " 项" +
          { Critical: "严重", High: "高", Medium: "中", Low: "低" }[m[2]]
        );
      },
    ],
    [
      /^(\d+)d remaining$/,
      function (m) {
        return "剩余 " + m[1] + " 天";
      },
    ],
    [
      /^(\d+) yrs?$/,
      function (m) {
        return m[1] + " 年";
      },
    ],
    [
      /^(\d+) yr domain$/,
      function (m) {
        return m[1] + " 年域名";
      },
    ],
    [
      /^(\d+) occurrences?$/,
      function (m) {
        return m[1] + " 次";
      },
    ],
    [
      /^(\d+) checks$/,
      function (m) {
        return m[1] + " 项检查";
      },
    ],
    [
      /^(\d+)\s*KB — within budget$/,
      function (m) {
        return m[1] + " KB —— 在预算内";
      },
    ],
    [
      /^Impact (\d+)\/5$/,
      function (m) {
        return "影响 " + m[1] + "/5";
      },
    ],
    [
      /^~(\d+) pages indexed$/,
      function (m) {
        return "约 " + m[1] + " 个页面已收录";
      },
    ],
    [
      /^Top (\d+)% globally$/,
      function (m) {
        return "全球前 " + m[1] + "%";
      },
    ],
    [
      /^(\d+)% confidence$/,
      function (m) {
        return m[1] + "% 置信度";
      },
    ],
    [
      /^(\d+) audits\/hour per IP\. Logs not retained beyond 24 hours\.$/,
      function (m) {
        return "每个 IP 每小时 " + m[1] + " 次审计。日志保留不超过 24 小时。";
      },
    ],
  ];

  function normalise(value) {
    return String(value).replace(/\s+/g, " ").trim();
  }

  function detectLang() {
    try {
      var param = new URLSearchParams(location.search).get("lang");
      if (SUPPORTED.indexOf(param) !== -1) {
        try {
          localStorage.setItem(STORAGE_KEY, param);
        } catch (e) {
          /* ignore */
        }
        return param;
      }
    } catch (e) {
      /* ignore */
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {
      /* storage may be unavailable */
    }
    var languages =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];
    for (var i = 0; i < languages.length; i++) {
      if (/^zh\b/i.test(languages[i])) return "zh";
    }
    return "en";
  }

  function lookupKey(key) {
    if (Object.prototype.hasOwnProperty.call(ZH, key)) return ZH[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = key.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  }

  function lookup(text) {
    var key = normalise(text);
    if (!key) return null;
    var direct = lookupKey(key);
    if (direct != null) return direct;

    // Status bullets, module icons and other leading symbols are presentation;
    // translate the label after them and keep the symbol in place.
    var prefix = key.match(/^([^\p{L}\p{N}]{1,6}\s+)/u);
    if (prefix) {
      var rest = key.slice(prefix[0].length);
      var translated = lookupKey(rest);
      if (translated != null) return prefix[1] + translated;
    }
    return null;
  }

  function translateString(value) {
    var translated = lookup(value);
    if (translated == null) return null;
    var leading = String(value).match(/^\s*/)[0];
    var trailing = String(value).match(/\s*$/)[0];
    return leading + translated + trailing;
  }

  var lang = detectLang();
  var textOriginals = new WeakMap();
  var textLast = new WeakMap();
  var attrOriginals = new WeakMap();
  var attrLast = new WeakMap();
  var applying = false;

  function shouldSkip(node) {
    var el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (SKIP_TAGS[el.tagName]) return true;
    if (el.closest && el.closest(SKIP_SELECTOR)) return true;
    return false;
  }

  // Textareas are skipped for text, but their placeholder/title attributes are
  // still UI copy (e.g. the schema generator fields).
  function shouldSkipAttrs(el) {
    if (!el || !el.closest) return true;
    if (el.closest(SKIP_ATTRS_SELECTOR)) return true;
    if (
      el.tagName === "SCRIPT" ||
      el.tagName === "STYLE" ||
      el.tagName === "NOSCRIPT"
    )
      return true;
    return false;
  }

  function applyText(node) {
    if (shouldSkip(node)) return;
    if (!textOriginals.has(node)) {
      textOriginals.set(node, node.nodeValue);
      textLast.set(node, node.nodeValue);
    } else if (node.nodeValue !== textLast.get(node)) {
      // The app replaced the text itself (counter, status, new audit, …).
      // Treat the new value as the English source instead of reviving the
      // translation of the previous value.
      textOriginals.set(node, node.nodeValue);
      textLast.set(node, node.nodeValue);
    }
    var original = textOriginals.get(node);
    if (original == null || !/\S/.test(original)) return;
    var next = lang === "zh" ? translateString(original) || original : original;
    if (node.nodeValue !== next) {
      textLast.set(node, next);
      node.nodeValue = next;
    }
  }

  function applyAttrs(el) {
    if (shouldSkipAttrs(el)) return;
    if (!attrOriginals.has(el)) attrOriginals.set(el, {});
    if (!attrLast.has(el)) attrLast.set(el, {});
    var originals = attrOriginals.get(el);
    var lasts = attrLast.get(el);
    for (var i = 0; i < ATTRS.length; i++) {
      var name = ATTRS[i];
      if (!el.hasAttribute(name)) continue;
      var current = el.getAttribute(name);
      if (!Object.prototype.hasOwnProperty.call(originals, name)) {
        originals[name] = current;
        lasts[name] = current;
      } else if (current !== lasts[name]) {
        originals[name] = current;
        lasts[name] = current;
      }
      var original = originals[name];
      if (!original || !/\S/.test(original)) continue;
      var next =
        lang === "zh" ? translateString(original) || original : original;
      if (current !== next) {
        lasts[name] = next;
        el.setAttribute(name, next);
      }
    }
  }

  function applyTree(root) {
    if (!root) return;
    applying = true;
    try {
      if (root.nodeType === 3) {
        applyText(root);
        return;
      }
      if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11)
        return;
      if (root.nodeType === 1) applyAttrs(root);
      var walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
        {
          acceptNode: function (node) {
            if (node.nodeType === 3) {
              return shouldSkip(node)
                ? NodeFilter.FILTER_REJECT
                : NodeFilter.FILTER_ACCEPT;
            }
            if (node !== root && shouldSkipAttrs(node))
              return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          },
        },
      );
      var node = walker.currentNode;
      if (node && node.nodeType === 1) applyAttrs(node);
      while ((node = walker.nextNode())) {
        if (node.nodeType === 3) applyText(node);
        else applyAttrs(node);
      }
    } finally {
      applying = false;
    }
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) === -1) return;
    lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* ignore */
    }
    try {
      var url = new URL(location.href);
      if (next === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    } catch (e) {
      /* ignore */
    }
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    applyTree(document.documentElement);
    updateSwitcher();
    document.dispatchEvent(
      new CustomEvent("geoscore:langchange", { detail: { lang: next } }),
    );
  }

  function updateSwitcher() {
    var buttons = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      button.textContent = lang === "zh" ? "EN" : "中文";
      button.setAttribute(
        "aria-label",
        lang === "zh" ? "Switch to English" : "切换到中文",
      );
      button.setAttribute(
        "title",
        lang === "zh" ? "Switch to English" : "切换到中文",
      );
    }
  }

  var observer = new MutationObserver(function (mutations) {
    if (applying || lang !== "zh") return;
    applying = true;
    try {
      for (var i = 0; i < mutations.length; i++) {
        var mutation = mutations[i];
        if (mutation.type === "characterData") {
          applyText(mutation.target);
        } else if (mutation.type === "childList") {
          for (var j = 0; j < mutation.addedNodes.length; j++) {
            var node = mutation.addedNodes[j];
            if (node.nodeType === 3) applyText(node);
            else if (node.nodeType === 1) applyTree(node);
          }
        } else if (mutation.type === "attributes") {
          applyAttrs(mutation.target);
        }
      }
    } finally {
      applying = false;
    }
  });

  function init() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    applyTree(document.documentElement);
    updateSwitcher();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });

    document.addEventListener("click", function (event) {
      var button =
        event.target.closest && event.target.closest("[data-lang-toggle]");
      if (!button) return;
      event.preventDefault();
      setLang(lang === "zh" ? "en" : "zh");
    });
  }

  window.geoscoreI18n = {
    t: function (value) {
      return translateString(value) || value;
    },
    get lang() {
      return lang;
    },
    setLang: setLang,
    apply: function (root) {
      applyTree(root || document.body);
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
