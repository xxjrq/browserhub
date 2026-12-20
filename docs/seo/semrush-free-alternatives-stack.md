# Semrush 免费替代工具栈（BrowserHub 零成本 SEO 增长工作流）

本文件将 Semrush 六大核心付费能力拆解为 **100% 免费、可复现、可自动化** 的本地工具 + 官方免费平台组合，专门服务 `browserhub.co` 的指纹浏览器自然搜索与 AI 引用流量增长。

## 1. 六大功能免费替代矩阵

| Semrush 付费模块 | 免费替代方案 | 数据来源 / 成本 | 日常执行入口 |
| :--- | :--- | :--- | :--- |
| **Keyword Magic Tool**（词库挖掘与空白词） | Google / Bing / DuckDuckGo Autocomplete + 站点差集脚本 | 官方免 Key 补全接口，\$0 | `node scripts/seo-kit/keyword-miner.mjs` |
| **Site Audit**（全站健康分与技术缺陷） | 本仓库静态 HTML 审计 + Screaming Frog（免费版 500 URL） | 本地 `out/` 静态扫描，\$0 | `node scripts/seo-kit/site-audit.mjs --out docs/seo/site-health-after-2026-12-20.json` |
| **Position Tracking**（排名 / 曝光 / CTR） | **Google Search Console** + **Bing Webmaster Tools** | 官方真实搜索数据（比第三方估算更准），\$0 | 每周导出 7d / 28d 对比低 CTR 高曝光词 |
| **Backlink Analytics**（外链审计与监控） | **Ahrefs Free Webmaster Tools** + **GSC Links** + **Bing Backlinks** | 验证域名后免费无限查自己域名外链，\$0 | 每月复核新增外链与内页锚链分布 |
| **Traffic & Crawl Monitor**（爬虫与入口分析） | Nginx 日志聚合脚本 + **Cloudflare Web Analytics** + 百度统计 | 源站真实 14 天日志，\$0 | `node scripts/seo-kit/log-intel.mjs` |
| **AI Visibility / GEO**（AI 搜索引擎引用） | `llms.txt` / 7 语种 `/{locale}/llms.txt` + 日志中的 GPTBot/Perplexity/ClaudeBot | 全量自动校验，\$0 | `npm run check:llms && npm run test:llms-mutations` |

## 2. 本仓库内置 `scripts/seo-kit/` 使用说明

```bash
# 1. 挖掘海内外最新空白长尾词（输出 JSON + Markdown）
node scripts/seo-kit/keyword-miner.mjs --out docs/seo/semrush-free-keyword-gaps-2026-12-20.json

# 2. 对构建产物 out/ 计算 0-100 站内健康分与主题聚焦度
node scripts/seo-kit/site-audit.mjs --out docs/seo/site-health-after-2026-12-20.json

# 3. 拉取生产 14 天 Nginx 日志：Googlebot/Bingbot/OpenAI 抓取 + 真实 404 + 搜索来源
node scripts/seo-kit/log-intel.mjs --out docs/seo/crawl-intel-2026-12-20.json
```

## 3. 每周 30 分钟增长复盘闭环

1. **抓真需求**：跑 `keyword-miner.mjs` + 看 Google Trends（免费）对比新词趋势（如 `camoufox`, `patchright`, `ja4 fingerprint`, 新兴指纹浏览器名）。
2. **修低 CTR**：在 GSC 筛选「排名 3–20、展示高、CTR < 2%」的页面，重写 `<title>`（EN ≤ 68 字符）、首屏直答与 `FAQPage`。
3. **补工具页**：针对高意图查询词优先补充纯本地浏览器工具（如 Fingerprint Lab、WebRTC Leak、Font Leak、Proxy/CIDR、Cookie Converter、JA4 Decoder），天然吸外链与回访。
4. **控爬虫健康**：跑 `log-intel.mjs`，对非扫描器的真实 404 补 301 或修复内链，并观察 Googlebot / Bingbot / OpenAI-SearchBot 是否持续回访新上线 URL。
5. **主动推送收录**：每次发布新增或重大改版页后运行 `node scripts/submit-indexnow.mjs --urls=<changed.json> --submit` 通知 Bing/Yandex/IndexNow 生态即时抓取。
