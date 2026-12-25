# BrowserHub 第二轮 SEO 交付回执（2026-12-25）

> **操作边界**：严格限定在 `browsertools/`（`browserhub.co`）及对应的源站 Nginx 配置备份修改；未修改其他子项目或 `langgraph-runtime`；Chrome 使用独立标签组 `session="browserhub-w2-20261225"`（`groupTitle="BrowserHub第二轮SEO"`），结束已 `close_session`（`closed: 1`），未触碰用户原有标签页与 Semrush 标签页 `1469069624`。

## 1. 本地提交推送

- 已将首轮干净提交 `9f5e588` 推送至 `origin/main`（`3cf22ae..9f5e588 main -> main`）。

## 2. GSC 15 条历史 `404` URL 排查与实测清零

- **GSC 资源**：`https://browserhub.co/`（URL 前缀资源；`sc-domain:browserhub.co` 无权限）。截至 `2026/12/21`：已编入索引 **`1,260`**，未编入索引 **`253`**（6 个原因），其中 **`未找到 (404)` = `15`**（软 404 = `0`）。
- **根因拆分**：
  - **13 条历史相对 Markdown 链接**：`*/fingerprint/(storage|extensions)/docs/zh-CN/fingerprint-technologies.md`（抓取于 `2026-09-28 ~ 2026-10-04`；当前构建已改为 GitHub 绝对链接）。
  - **2 条旧版构建哈希字体**：`/_next/static/media/797e433ab948586e-s.p.0r6juujl39pe6.woff2` 与 `/_next/static/media/83afe278b6a6bb3c-s.p.2bn3s6zvc0dyp.woff2`（抓取于 `2026-11-30`）。
- **修复方式**（已同步至 [browserhub.co.conf](../../deploy/nginx/browserhub.co.conf)、[browsers.draxgr.cc.conf](../../deploy/nginx/browsers.draxgr.cc.conf) 与线上 `/etc/nginx/sites-available/*`，备份戳 `20261225-072506`，`nginx -t && systemctl reload nginx` 成功）：
  - 13 条 `.md` 历史 URL → **`301`** 直达对应规范 `200` 指纹页（零跳转链）；
  - `/_next/static/media/*.woff2` 缺失历史哈希 → **`410 Gone`**（活跃字体 `inter_latin-s.p.1y4-pdgsjb-pw.woff2` 仍返回 **`200`**）。
- **公网回读实测**：15/15 全部命中预期状态码（13 × `301` → `200`，2 × `410`）。因按指令仅只读打开 GSC，未代点后台「验证修正情况」，可由人工一键触发复抓。

## 3. 外链 / 平台只读核查与目录提交结果

| 渠道 | 状态 | 实测回执 / 原因 |
| :--- | :--- | :--- |
| **简书 (`jianshu`, `task_id=3812`, `account_id=3582`)** | 🟡 只读回读 `needs_user_action` | `reason`: `投递成功：已提交，平台反馈独立更新`，`receipt: ""`；按规定未盲目重投 |
| **博客园 (`cnblogs`, `task_id=3810`, `account_id=3576`)** | 🟡 审核中（`submitted`） | `https://www.cnblogs.com/easybr1/p/24077573` 实测 `HTTP 302 -> account.cnblogs.com/signin`（仅登录后可见/待审） |
| **掘金 (`juejin`, `task_id=3811`, `account_id=1972`)** | 🚫 未重试 | 保持草稿/账号受限状态，未再触发 |
| **AIToolly (`aitoolly.com/submit`)** | 💰 付费墙拦截，已停 | 全表单仅提供付费套餐（`Listing $29.99` / `Listing + Video $49.99`，Stripe Checkout），无免费提交入口；严守不付费原则，已停止提交 |

## 4. 第二波 Semrush 情报落地（Wave 8 站内深化）

基于 [semrush-wave2-intel-2026-12-25.md](./semrush-wave2-intel-2026-12-25.md)（`dns leak` 1,601 变体词、`check for dns leaks` 1,300/月 KD 6%、`dns leak detector` 320/月 KD 42%、`free antidetect browser` 260/月 KD 0%、`best antidetect browser` 260/月 KD 33%、HK `指纹浏览器` 3,600/月 KD 24%、`ip purity` CPC $5.95）完成：

1. **修复 63 个独立工具页的内链截断 Bug**（[standalone-tool-page.tsx](../../src/components/lab/standalone-tool-page.tsx)）：此前 `otherStandalone`（8 条）占满 `.slice(0, 6)` 导致相关指南、目录工具和指纹信号卡片从未渲染。现已拆分为「相关指南/工具/信号（6 卡）」+「其余 8 个实时工具标签」+「免费/最佳指纹浏览器对比桥接（`/compare/` + 3 组高频横评）」。
2. **升级 `DnsLeakLab` 实时组件**（[dns-leak-lab.tsx](../../src/components/lab/dns-leak-lab.tsx)）：新增 **WebRTC 公网 IPv6 双栈候选探测**（与 IPv4 并列并排除 `.local` 与私网/链路本地段）、**4 标签可复制命令**（`Chrome Flags` / `curl socks5h://` / `Playwright` / `Flush DNS`）与诚实能力边界说明。
3. **深化 5 大核心工具页 SEO Meta / 正文 / FAQ**（[standalone-tools.ts](../../src/data/standalone-tools.ts)）：
   - `dns-leak-test`：EN Title 更新为 `DNS Leak Test: Check for DNS Leaks & IPv6 Drift`，ZH 更新为 `DNS 泄漏检测：在线排查 DNS 泄露与时区 IPv6 一致性`，FAQ `2 → 5`；
   - `scamalytics-alternative`：EN Title 更新为 `Scamalytics Alternative: Free IP Purity Check`，ZH 更新为 `Scamalytics 替代：免费 IP 纯净度与风险查分`，FAQ `1 → 4`；
   - `whoer-alternative`：FAQ `2 → 4`；
   - `iphey-alternative`：FAQ `1 → 4`；
   - `ip-purity-check`：补充 `ip purity test` / `ip purity detection` 关键词与对比商业 API 的 FAQ（`3 → 4`）。
4. **深化 `/[locale]/compare/` 选型枢纽页**（[i18n.ts](../../src/lib/i18n.ts)、[locale-ui.ts](../../src/lib/locale-ui.ts)、[page.tsx](../../src/app/%5Blocale%5D/%5B%5B...segments%5D%5D/page.tsx)）：
   - EN Title：`Best & Free Antidetect Browser Comparison (2026)`；
   - ZH Title：`指纹浏览器对比：免费额度、价格与防关联横评`；
   - 新增「选型后立刻复核防泄漏」5 工具直达条与双语 FAQ + `FAQPage` JSON-LD。

## 5. CI、体检、部署、清缓存与 IndexNow 回执

- **`npm run ci`**：全绿通过（`eslint` 0 errors / 4 warnings，`next build` 1,747 页，`check:dist` 1,737 HTML / 1,353 sitemap URL，`check:llms` + `test:llms-mutations` 7/7，`check:headings` 0 异常，`audit:seo` 64,516 内链 / 9,592 hreflang / 0 errors，`check:products` PASS）。
- **`site-audit.mjs`**（[site-health-2026-12-25-wave8.json](./site-health-2026-12-25-wave8.json)）：**`92/100`**，`hasFaq`: `1,311 → 1,313`（**`97%`**），`jsonLdErrors / multiH1 / enHanzi / brokenInternalLinks / nonReciprocalHreflang / orphanPages / missingDesc` 全部为 **`0`**。
- **线上部署**：`/opt/browsertools/releases/20261225-152719`（源站 `browsers.draxgr.cc` 与边缘 `browserhub.co` 均已逐项验证一致）。
- **Cloudflare 缓存刷新**：已执行 `Purge Everything`，回执 Toast：「`已成功收到清除请求，并将在5秒内生效。`」。
- **IndexNow**：通过 IPv4 提交 [changed-urls-2026-12-25-wave8.json](./changed-urls-2026-12-25-wave8.json) 共 **`70`** 个规范 URL，返回 **`HTTP 200`**（`received; this is not an indexing confirmation.`）。
