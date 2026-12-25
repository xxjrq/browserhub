# BrowserHub 可执行外链与目录提交包（2026-12-25）

> **数据依据**：基于外贸侠 Semrush 商业版实测 `browserscan.net`、`adspower.com`、`gologin.com` 各 Top 100 引荐域名（[semrush-backlinks-intel-2026-12-25.json](./semrush-backlinks-intel-2026-12-25.json) 与 [semrush-competitor-intel-2026-12-25.md](./semrush-competitor-intel-2026-12-25.md)）。
> **目标**：把当前 9 款已上线王牌 7 语种实时工具（63 页）推送到高权重目录站、技术社区与生态伙伴，打破自站互链集中度，先拿下首批 **>= 10 个独立高 AS 外部引荐域**。

---

## Tier 1：免费目录站直接可填表素材

### 优先提交站点清单（按 AS 与竞品重合度排序）

| # | 站点 | AS 权威分 | 实测竞品命中 | 提交入口 |
| ---: | :--- | ---: | :--- | :--- |
| 1 | `saashub.com` | 44 | `adspower.com` (118 BL) | https://www.saashub.com/submit |
| 2 | `brewology.com` | 35 | `gologin.com` (364 BL) | https://www.brewology.com/ |
| 3 | `topai.tools` | 31 | `gologin.com` (811 BL) | https://topai.tools/submit |
| 4 | `alternativeto.net` | — | 行业高频替代品目录 | https://alternativeto.net/manage-apps/ |
| 5 | `aitoolly.com` | — | AI / 开发者效率目录 | https://aitoolly.com/submit |
| 6 | `toolify.ai` | — | 高流量 AI & 工具目录 | https://www.toolify.ai/submit |

### 统一填表标准文案（可直接复制）

- **Name**: `BrowserHub`
- **Primary URL**: `https://browserhub.co/en/tools/`
- **Secondary / Repo URL**: `https://github.com/xxjrq/antidetect-browser-hub`
- **Pricing Model**: `Free` (No login, no backend storage for local tools)
- **Tagline (<= 60 chars)**: `Free 8-in-1 fingerprint, IP purity & offline 2FA lab`
- **Short Description (<= 160 chars)**: `Free zero-login browser diagnostics: offline batch 2FA TOTP, DNS/WebRTC leak tests, 11-DB IP purity check, Cookie converter, JA4 decoder & 36-browser database.`
- **Long Description**:
  `BrowserHub combines a curated database of 36+ anti-detect browsers with 9 standalone, free diagnostic tools that run without login or storing user secrets. Highlights include: (1) an offline batch 2FA TOTP authenticator supporting up to 50 multi-account secrets via WebCrypto with zero uploads; (2) a live DNS leak & proxy timezone consistency checker with a Chrome DoH/SOCKS5 launch flag generator; (3) an 11-DB offline IP purity & proxy risk gauge (Scamalytics/IPQS alternative) backed by DB-IP Lite, RIR, Tor, X4BNet, FireHOL, and Spamhaus; (4) WebRTC ICE/SDP leak analysis, local Netscape/JSON cookie conversion, JA4/TLS decoding, and live Whoer/Iphey alternatives powered by an 8-in-1 fingerprint workbench.`
- **Categories / Tags**: `Developer Tools`, `Privacy`, `Security`, `Browser Testing`, `Web Scraping`, `Proxy`, `2FA Authenticator`, `Anti-Detect Browser`
- **Alternatives To (for AlternativeTo / SaaSHub)**: `BrowserScan`, `BrowserLeaks`, `Whoer.net`, `Iphey`, `Scamalytics`, `IPQualityScore`, `2FA.live`
- **Core 9 Tool URLs (EN)**:
  1. `https://browserhub.co/en/tools/2fa-authenticator/`
  2. `https://browserhub.co/en/tools/dns-leak-test/`
  3. `https://browserhub.co/en/tools/webrtc-leak-test/`
  4. `https://browserhub.co/en/tools/ip-purity-check/`
  5. `https://browserhub.co/en/tools/cookie-converter/`
  6. `https://browserhub.co/en/tools/ja4-fingerprint-lookup/`
  7. `https://browserhub.co/en/tools/whoer-alternative/`
  8. `https://browserhub.co/en/tools/iphey-alternative/`
  9. `https://browserhub.co/en/tools/scamalytics-alternative/`

---

## Tier 2：三篇完整可发技术外链成稿

### 稿件 A（英文主稿 · Dev.to / Hashnode / Medium）

- **Title**: `Stop Pasting 2FA Secrets and Live Proxies Into Random Web Tools: A Local-First Diagnostic Stack`
- **Suggested Tags**: `webdev`, `security`, `privacy`, `testing`
- **Body**:

```markdown
When you manage QA accounts, scraping proxies, or multi-region browser profiles, routine debugging turns into a risky habit: pasting Base32 2FA seeds into ad-heavy authenticator sites, uploading live `cookies.json` files to unknown converters, or bouncing between five static blog posts disguised as "Whoer alternatives."

Over the past week I split BrowserHub's 8-in-1 browser diagnostics engine into dedicated, zero-login tools focused on three problems where leaking credentials or misreading signals actually hurts.

## 1. Batch Offline 2FA TOTP via WebCrypto (Zero Uploads)

Most browser-based 2FA utilities accept a single key, reload or call an analytics-wrapped script, and give you no way to audit multiple team or test accounts side by side.

Using the native `SubtleCrypto` API (`HMAC-SHA1` per RFC 6238), you can generate 6-digit TOTP codes completely in browser memory with zero network traffic:

- Supports both Base32 secrets and `otpauth://totp/...` URIs
- Handles batch multi-account lists (`Label | Secret`, up to 50 cards) with one-click copy and a synced 30-second countdown bar
- Works even after going offline in DevTools

Live tool: https://browserhub.co/en/tools/2fa-authenticator/

## 2. DNS Leak + Proxy Timezone Parity + Chrome SOCKS5 Flags

A residential proxy can pass basic IP checks and still trigger verification loops when:

- Chromium resolves DNS locally instead of routing lookups through SOCKS5
- `Intl.DateTimeFormat().resolvedOptions().timeZone` disagrees with the IP's GeoIP timezone
- WebRTC STUN candidates expose a secondary public IP over non-proxied UDP

Instead of showing just an exit IP, pairing a live server echo (`/fpapi/echo`) with GeoIP timezone/language parity checks and WebRTC ICE probing surfaces mismatches immediately. When a leak shows up, copy-ready Chrome launch flags remove the guesswork:

```bash
--host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE 127.0.0.1" \
  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \
  --disable-features=DnsOverHttpsUpgrade
```

Live tools:
- DNS Leak & Chrome Flag Generator: https://browserhub.co/en/tools/dns-leak-test/
- WebRTC ICE / SDP Analyzer: https://browserhub.co/en/tools/webrtc-leak-test/

## 3. 11-DB Offline IP Purity Without Paid API Quotas

Checking whether a candidate proxy is a hosting ASN, broadcast range, Tor exit, or blocklisted subnet shouldn't require creating a trial account on a commercial fraud-scoring API. BrowserHub runs a lightweight `no-store` backend scoring IPv4 and IPv6 addresses against 11 weekly updated public offline databases (DB-IP Lite City & ASN, RIR Delegated, Tor Exits, iCloud Relay, X4BNet Hosting/VPN, FireHOL L1/L2, Spamhaus DROP, and StopForumSpam 30d).

Live tools:
- IP Purity & Proxy Risk Check: https://browserhub.co/en/tools/ip-purity-check/
- Scamalytics Alternative (IP Fraud Gauge): https://browserhub.co/en/tools/scamalytics-alternative/

## Bonus: Local Cookie Conversion & JA4 TLS Decoding

- **Netscape ↔ JSON Cookie Converter** (100% in-memory, never uploads session cookies): https://browserhub.co/en/tools/cookie-converter/
- **JA4 / TLS Fingerprint Lookup** (live HTTP/TLS/header echo + offline 36-char decoder): https://browserhub.co/en/tools/ja4-fingerprint-lookup/
- **Full 8-in-1 Workbench** (Whoer & Iphey alternatives): https://browserhub.co/en/tools/whoer-alternative/ and https://browserhub.co/en/tools/iphey-alternative/

What browser or proxy mismatch trips up your test profiles most often — WebRTC UDP, DNS leaks, or TLS/JA4 downgrades?
```

---

### 稿件 B（英文对比稿 · Hashnode AS 41 / Medium AS 97）

- **Title**: `Whoer vs Iphey vs Scamalytics vs Local Diagnostics: What Each Check Actually Measures`
- **Suggested Tags**: `cybersecurity`, `playwright`, `webscraping`, `privacy`
- **Body**:

```markdown
Search for `whoer alternative`, `iphey`, or `scamalytics` and most top results are SEO listicles that describe what a checker does without letting you run a test. That wastes time when you are trying to debug a real profile mismatch.

Here is a practical breakdown of what each diagnostic layer measures and how to run live replacements without logins or cookie uploads:

| Diagnostic Layer | Typical Commercial Checker | What Often Gets Missed | Live Zero-Login Alternative |
| :--- | :--- | :--- | :--- |
| Overall anonymity & fingerprint parity | Whoer.net | Cross-context Window vs Worker vs Iframe drift | https://browserhub.co/en/tools/whoer-alternative/ |
| Anti-bot & CDP automation traits | Iphey | `toDataURL` / `getParameter` prototype tampering & Brotector traps | https://browserhub.co/en/tools/iphey-alternative/ |
| IP fraud, ASN & hosting risk | Scamalytics / IPQS | Broadcast vs native RIR origin & live Intl timezone parity | https://browserhub.co/en/tools/scamalytics-alternative/ |
| Network leak & DNS egress | BrowserLeaks / DNSLeakTest | Copy-ready Chrome SOCKS5 anti-DNS-leak launch flags | https://browserhub.co/en/tools/dns-leak-test/ |
| TLS ClientHello & header order | TLS Peet / JA4 lookup | Decoding 36-char JA4_a flags (`t12`, missing `h2` ALPN) | https://browserhub.co/en/tools/ja4-fingerprint-lookup/ |

### Practical Debug Workflow

1. **Check the network layer first**: Verify IP purity (`https://browserhub.co/en/tools/ip-purity-check/`), DNS/timezone alignment, and WebRTC candidates (`https://browserhub.co/en/tools/webrtc-leak-test/`).
2. **Verify the TLS handshake**: Check whether your proxy downgrades `h2` ALPN or TLS 1.3 via the JA4 decoder.
3. **Run anti-bot & context parity**: Confirm Window, DedicatedWorker, SharedWorker, and Iframe report consistent `userAgent`, timezone, and WebGL traits.
4. **Keep secrets local**: Convert session cookies (`https://browserhub.co/en/tools/cookie-converter/`) and generate 2FA codes (`https://browserhub.co/en/tools/2fa-authenticator/`) strictly in browser memory.

Full open catalogue comparing 36+ anti-detect browsers on verified public specs: https://browserhub.co/en/compare/
```

---

### 稿件 C（中文干货稿 · CSDN AS 55 / 掘金 / 知乎）

- **标题**：`别再把 2FA 密钥和代理丢给陌生网站了：9 个纯本地/零登录浏览器与代理排查工具`
- **正文**：

```markdown
做跨境电商多账号、海外社媒投放或 Playwright 自动化调试时，最容易埋下安全隐患的动作往往不是写错脚本，而是把敏感凭证随手粘贴进陌生小工具站：比如把 Base32 2FA 密钥贴进带广告的在线验证器，把真实 `cookies.json` 上传到不知名转换站，或者在只放静态文章的所谓「替代页面」里绕来绕去。

最近把 BrowserHub 的 8 合 1 诊断引擎拆成了 9 个开箱即测的独立工具页，全部**免登录、零数据留存**，重点推荐这几个刚需模块：

1. **纯本地批量 2FA 动态验证码（WebCrypto 离线算码）**
   支持单条和批量多账号（每行 `备注 | 密钥`，最多 50 张卡片），同时兼容 Base32 与 `otpauth://` 链接。全部 HMAC-SHA1 计算在浏览器本地完成，断网可用，零上传。
   入口：https://browserhub.co/zh-cn/tools/2fa-authenticator/

2. **DNS 泄漏核查 + Chrome 防泄漏启动参数生成器**
   联动实时服务端回显与 WebRTC 候选地址，一次核查 IP 时区 vs 浏览器 `Intl` 时区、出口国家 vs 语言一致性，并直接生成可复制的 Chrome SOCKS5 防 DNS 泄漏参数。
   入口：https://browserhub.co/zh-cn/tools/dns-leak-test/

3. **WebRTC ICE / STUN 泄漏与 Raw SDP 离线解析**
   自动区分 `.local` mDNS 占位符与真实公网 `srflx` IPv4/IPv6，支持填入预期代理出口 IP 精准对比。
   入口：https://browserhub.co/zh-cn/tools/webrtc-leak-test/

4. **11 套离线库 IP 纯净度与 Scamalytics 替代查分**
   整合 DB-IP Lite、RIR、Tor、iCloud Relay、X4BNet、FireHOL、Spamhaus DROP、StopForumSpam，实时输出 0–100 纯净度评分与原生/广播属性，支持查任意代理 IPv4/IPv6。
   - IP 纯净度检测：https://browserhub.co/zh-cn/tools/ip-purity-check/
   - Scamalytics 替代查分：https://browserhub.co/zh-cn/tools/scamalytics-alternative/

5. **本地 Cookie 互转与 JA4 / TLS 解码**
   - Netscape `cookies.txt` ↔ JSON 本地内存双向互转：https://browserhub.co/zh-cn/tools/cookie-converter/
   - JA4 / TLS 实时回显与 36 位字符串解码：https://browserhub.co/zh-cn/tools/ja4-fingerprint-lookup/

6. **Whoer / Iphey 替代实时指挥台**
   打开即跑 8 合 1 指纹总分、12 项反自动化（CreepJS / CDP / Brotector）与 Window / Worker / Iframe 5 上下文一致性矩阵，拒绝空洞文字介绍。
   - Whoer 替代实时检测：https://browserhub.co/zh-cn/tools/whoer-alternative/
   - Iphey 替代反自动化检测：https://browserhub.co/zh-cn/tools/iphey-alternative/

如果你的团队正在做多账号环境隔离选型，还可以顺手查 36 款指纹浏览器的公开字段横向对比：https://browserhub.co/zh-cn/compare/
```

---

## Tier 3：代理 / 验证码生态伙伴互链清单（仅留档供人工联系，不自动私信）

以下域名在 Semrush 商业版实测中为 `browserscan.net`、`adspower.com`、`gologin.com` 的高权重真实引荐源，后续可由人工评估内容互换、代理评测收录或工具页面友情引用：

| # | 域名 | AS 权威分 | 竞品外链样本 | 切入合作点 |
| ---: | :--- | ---: | :--- | :--- |
| 1 | `capsolver.com` | 38 | `browserscan.net`, `adspower.com` (141 BL) | Turnstile / 自动化检测指南互引、推荐本地诊断工具 |
| 2 | `nodemaven.com` | 41 | `adspower.com` (1,838 BL) | 住宅代理纯净度检测指南互链 |
| 3 | `swiftproxy.net` | 40 | `gologin.com` (5,523 BL) | SOCKS5 配置 + DNS/WebRTC 泄漏测试工具嵌入引用 |
| 4 | `naproxy.com` | 38 | `browserscan.net` (144 BL) | IP 纯净度 / 原生广播检测工具引用 |
| 5 | `proxy.cc` | 36 | `browserscan.net` (456 BL) | 代理测验与 /24 C 段重叠工具互链 |
| 6 | `rapidproxy.io` | 33 | `gologin.com` (563 BL) | 静态住宅代理质检工作流教程引用 |
| 7 | `cryptomus.com` | 37 | `adspower.com` (365 BL) | Web3 / 隐私工具生态博客引用 |
