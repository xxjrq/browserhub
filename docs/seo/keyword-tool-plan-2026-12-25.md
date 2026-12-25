# BrowserHub 真实流量关键词挖掘与独立工具页规划（2026-12-25）

> 数据来源：① Google Search Console（`https://browserhub.co/`，2026-12-25 实时拉取，近 28 天点击 `325` / 展示 `4.58万` / CTR `0.7%` / 排名 `14.3`；近 3 个月点击 `603` / 展示 `7.76万`）；② `node scripts/seo-kit/keyword-miner.mjs` 刷新词库（[semrush-free-keyword-gaps-2026-12-25.md](./semrush-free-keyword-gaps-2026-12-25.md) 与 2026-12-20 基线对比）。
> 过滤口径：剔除品牌词与拼写变体（`browser hub`、`browserhub`、`browse hub`、`browser hup`、`broser hub`、`brower hub`、`hub browser`、`ebrower`、`easybr`）及无关消费级 `dia` / `arc` 浏览器词。

## 1. 词库刷新对比（2026-12-20 vs 2026-12-25）

| 指标 | 2026-12-20 | 2026-12-25 | 变化 |
| :--- | :--- | :--- | :--- |
| 去重总词数 | 358 | 361 | +3 |
| 已覆盖词数 | 127 | 157 | +30 |
| **空白缺口词** | 231 | **204** | -27 |
| Google / Bing / DDG 返回 | 191 / 210 / 123 | 194 / 210 / 123 | — |

空白意图分布：**Diagnostic Tool**: 32 · **Free & Commercial**: 25 · **General Antidetect**: 77 · **Stealth Automation**: 10 · **Comparison**: 18 · **Proxy & Error Fix**: 42

## 2. 第一批 4 个独立高频刚需工具专页（本轮上线）

| # | 工具专页 URL（7 语种） | 瞄准核心词 | 数据依据（GSC + 多引擎缺口） | 搜索意图 | 优先级 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/[locale]/tools/webrtc-leak-test/` | `webrtc leak test` / `webrtc泄漏检测` | 3 引擎重合缺口（`webrtc泄漏检测` Google+Bing+DDG，`webrtc 泄露检测` Bing+DDG）+ GSC `browserleaks` 529/3M、`dns leak test` 219/3M、`leak test` 166/3M | 即测型隐私泄漏诊断 | **P0** |
| 2 | `/[locale]/tools/ip-purity-check/` | `free ip purity check` / `ip纯净度检测` | GSC `ipqualityscore` 近 28 天 319 展示 / 5 点击 / 排名 5.0（占比 3M 的 90%，爆发中）+ `proxydetect` | 即测型代理 IP 风险评分 | **P0** |
| 3 | `/[locale]/tools/cookie-converter/` | `netscape to json cookie converter` / `cookies json to netscape` | 多引擎缺口：`cookie converter from netscape to json format`、`netscape format cookies file`、`netscape http cookie file`（2 引擎重合，高转化开发者工具） | 本地安全格式转换刚需 | **P0** |
| 4 | `/[locale]/tools/ja4-fingerprint-lookup/` | `ja4 fingerprint lookup` / `ja4 fingerprint tool` / `ja4指纹检测` | 3 引擎重合缺口（`ja4 fingerprint lookup`、`ja4 fingerprint explained`、`ja4指纹库`）+ 2 引擎重合（`ja4 fingerprint tool`、`ja4指纹`）+ GSC `ja4` 已入第 1 页（排名 7.8）+ `fingerbank` 217/3M | 实时回显 + 离线解码 | **P0** |

## 3. GSC 近 28 天 Top 50 非品牌高曝光查询词

| # | 查询词 | 展示 | 点击 | CTR | 平均排名 | 搜索意图 | 对应目标页面 | 优先级 |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- | :--- | :--- |
| 1 | `browserscan` | 518 | 2 | 0.4% | 7.1 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 2 | `fingerprint playground` | 440 | 3 | 0.7% | 3.9 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 3 | `ipqualityscore` | 319 | 5 | 1.6% | 5 | IP 纯净度/风控 | /en/tools/ip-purity-check/ + /en/tools/ipqualityscore/ | P0 |
| 4 | `dolphin anty` | 301 | 0 | 0% | 49.5 | 产品调研/注册 | /en/browsers/dolphin-anty/ | P1 |
| 5 | `browserleaks` | 266 | 1 | 0.4% | 41.5 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 6 | `creepjs` | 240 | 1 | 0.4% | 19.1 | 深度指纹检测 | /en/tools/creepjs/ | P0 |
| 7 | `pixelscan` | 239 | 0 | 0% | 18.7 | 指纹/机器人检测 | /en/tools/pixelscan/ | P0 |
| 8 | `demo fingerprint playground` | 219 | 1 | 0.5% | 5.3 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 9 | `dnsleaktest` | 219 | 1 | 0.5% | 13.6 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 10 | `multilogin browser` | 204 | 1 | 0.5% | 25.4 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 11 | `fingerbank` | 165 | 1 | 0.6% | 6.8 | 网络/TLS 指纹 | /en/tools/fingerbank/ + /en/tools/ja4-fingerprint-lookup/ | P1 |
| 12 | `kameleo vs multilogin` | 153 | 0 | 0% | 19.6 | 对比 / 替代 | /en/compare/kameleo-vs-multilogin/ | P1 |
| 13 | `fingerprint demo playground` | 140 | 0 | 0% | 4.4 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 14 | `scanbrowser` | 137 | 0 | 0% | 9 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 15 | `what is cypress` | 120 | 0 | 0% | 8 | 泛技术/AI 长尾（非核心工具） | 既有指南自然承接（不新建独立页） | P3 |
| 16 | `camoufox` | 120 | 0 | 0% | 65.1 | 开源反检测 | /en/browsers/camoufox/ | P1 |
| 17 | `dns leak test` | 111 | 0 | 0% | 31.2 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 18 | `incogniton` | 110 | 0 | 0% | 47.9 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 19 | `kameleo pricing` | 109 | 0 | 0% | 48.6 | 竞品价格/试用 | /en/browsers/kameleo/ | P1 |
| 20 | `curl_cffi` | 104 | 0 | 0% | 7.6 | TLS/HTTP 模拟库 | /en/tools/curl-cffi/ + /en/tools/ja4-fingerprint-lookup/ | P1 |
| 21 | `camoufox alternative` | 85 | 0 | 0% | 63.1 | 对比 / 替代 | /en/guides/patchright-vs-nodriver-vs-camoufox-antidetect/ | P1 |
| 22 | `gologin vs multilogin` | 81 | 0 | 0% | 32 | 对比 / 替代 | /en/compare/gologin-vs-multilogin/ | P1 |
| 23 | `multilogin` | 80 | 1 | 1.2% | 39.6 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 24 | `kameleo vs gologin` | 80 | 0 | 0% | 19.9 | 对比 / 替代 | /en/compare/kameleo-vs-gologin/ | P1 |
| 25 | `browerscan` | 79 | 0 | 0% | 6.7 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 26 | `morelogin` | 79 | 0 | 0% | 11.3 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 27 | `playwright` | 74 | 0 | 0% | 29.9 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 28 | `gologin` | 66 | 0 | 0% | 27.4 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 29 | `multilogin or morelogin , which is better` | 63 | 0 | 0% | 6.9 | 对比 / 替代 | /en/compare/ | P1 |
| 30 | `anty dolphin sign up` | 60 | 0 | 0% | 6.6 | 产品调研/注册 | /en/browsers/dolphin-anty/ | P1 |
| 31 | `browsercan` | 58 | 0 | 0% | 7.5 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 32 | `camoufox alternatives` | 58 | 0 | 0% | 64.9 | 对比 / 替代 | /en/guides/patchright-vs-nodriver-vs-camoufox-antidetect/ | P1 |
| 33 | `browserleak` | 56 | 0 | 0% | 23.6 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 34 | `fingerprint pro playground` | 55 | 0 | 0% | 6.8 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 35 | `nodriver` | 54 | 1 | 1.9% | 17.4 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 36 | `curl-impersonate` | 53 | 0 | 0% | 7.6 | TLS/HTTP 模拟库 | /en/tools/curl-cffi/ + /en/tools/ja4-fingerprint-lookup/ | P1 |
| 37 | `multilogin vs gologin` | 51 | 0 | 0% | 45.4 | 对比 / 替代 | /en/compare/gologin-vs-multilogin/ | P1 |
| 38 | `multilogin vs adspower` | 50 | 0 | 0% | 42 | 对比 / 替代 | /en/compare/adspower-vs-multilogin/ | P1 |
| 39 | `kameleo trial` | 50 | 0 | 0% | 47.1 | 竞品价格/试用 | /en/browsers/kameleo/ | P1 |
| 40 | `vmlogin crack` | 48 | 0 | 0% | 5.8 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 41 | `fingerprint playground demo` | 47 | 0 | 0% | 3.9 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 42 | `browser leaks` | 45 | 0 | 0% | 46.4 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 43 | `fingerprint js playground` | 44 | 0 | 0% | 8.4 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 44 | `check webgl fingerprint` | 44 | 0 | 0% | 74 | WebGL 指纹测试 | /en/fingerprint/webgl/（第二批拆专页候选） | P1 |
| 45 | `chatgpt chrome extension not available` | 43 | 0 | 0% | 8.8 | 泛技术/AI 长尾（非核心工具） | 既有指南自然承接（不新建独立页） | P3 |
| 46 | `playground fingerprint` | 41 | 0 | 0% | 4.2 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 47 | `pixel scan` | 41 | 0 | 0% | 14.9 | 指纹/机器人检测 | /en/tools/pixelscan/ | P0 |
| 48 | `how to share tab with gemini` | 39 | 0 | 0% | 6.5 | 泛技术/AI 长尾（非核心工具） | 既有指南自然承接（不新建独立页） | P3 |
| 49 | `leak test` | 39 | 0 | 0% | 72.2 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 50 | `dashnull` | 36 | 6 | 16.7% | 2.6 | 小众反检测浏览器 | /en/browsers/dashnull/ | P2 |

## 4. GSC 近 3 个月 Top 50 非品牌高曝光查询词

| # | 查询词 | 展示 | 点击 | CTR | 平均排名 | 搜索意图 | 对应目标页面 | 优先级 |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- | :--- | :--- |
| 1 | `browserscan` | 2259 | 4 | 0.2% | 6.8 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 2 | `pixelscan` | 2254 | 7 | 0.3% | 7.5 | 指纹/机器人检测 | /en/tools/pixelscan/ | P0 |
| 3 | `fingerprint playground` | 806 | 6 | 0.7% | 4.2 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 4 | `browserleaks` | 529 | 2 | 0.4% | 33.9 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 5 | `dolphin anty` | 434 | 0 | 0% | 52.8 | 产品调研/注册 | /en/browsers/dolphin-anty/ | P1 |
| 6 | `demo fingerprint playground` | 432 | 1 | 0.2% | 5.3 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 7 | `multilogin browser` | 385 | 1 | 0.3% | 20.5 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 8 | `creepjs` | 367 | 1 | 0.3% | 15.7 | 深度指纹检测 | /en/tools/creepjs/ | P0 |
| 9 | `ipqualityscore` | 355 | 6 | 1.7% | 5.1 | IP 纯净度/风控 | /en/tools/ip-purity-check/ + /en/tools/ipqualityscore/ | P0 |
| 10 | `browserleak` | 305 | 0 | 0% | 10.3 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 11 | `octo browser` | 266 | 0 | 0% | 15.3 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 12 | `dnsleaktest` | 252 | 3 | 1.2% | 17 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 13 | `scanbrowser` | 244 | 0 | 0% | 8.2 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 14 | `dns leak test` | 219 | 0 | 0% | 41.2 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 15 | `fingerbank` | 217 | 2 | 0.9% | 6.9 | 网络/TLS 指纹 | /en/tools/fingerbank/ + /en/tools/ja4-fingerprint-lookup/ | P1 |
| 16 | `gologin` | 213 | 0 | 0% | 27.9 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 17 | `camoufox` | 206 | 0 | 0% | 48 | 开源反检测 | /en/browsers/camoufox/ | P1 |
| 18 | `check canvas fingerprint` | 206 | 0 | 0% | 50.8 | Canvas 指纹测试 | /en/fingerprint/canvas/（第二批拆专页候选） | P1 |
| 19 | `fingerprint demo playground` | 205 | 0 | 0% | 4.7 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 20 | `check webgl fingerprint` | 204 | 0 | 0% | 59.1 | WebGL 指纹测试 | /en/fingerprint/webgl/（第二批拆专页候选） | P1 |
| 21 | `incogniton` | 199 | 0 | 0% | 53.8 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 22 | `multilogin` | 185 | 1 | 0.5% | 44.2 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 23 | `leak test` | 166 | 0 | 0% | 78.2 | 网络/泄漏检测 | /en/tools/dnsleaktest/ + /en/tools/webrtc-leak-test/ | P0 |
| 24 | `playwright` | 163 | 0 | 0% | 33.2 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 25 | `kameleo vs multilogin` | 162 | 0 | 0% | 19.4 | 对比 / 替代 | /en/compare/kameleo-vs-multilogin/ | P1 |
| 26 | `curl_cffi` | 141 | 0 | 0% | 7.5 | TLS/HTTP 模拟库 | /en/tools/curl-cffi/ + /en/tools/ja4-fingerprint-lookup/ | P1 |
| 27 | `browerscan` | 133 | 0 | 0% | 6.4 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 28 | `fingerprint pro playground` | 125 | 0 | 0% | 6.7 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 29 | `camoufox alternative` | 125 | 0 | 0% | 62.7 | 对比 / 替代 | /en/guides/patchright-vs-nodriver-vs-camoufox-antidetect/ | P1 |
| 30 | `what is cypress` | 120 | 0 | 0% | 8 | 泛技术/AI 长尾（非核心工具） | 既有指南自然承接（不新建独立页） | P3 |
| 31 | `fingerprint playground demo` | 111 | 0 | 0% | 4.4 | 指纹检测体验 | /en/tools/fingerprint-playground/ | P0 |
| 32 | `kameleo pricing` | 109 | 0 | 0% | 48.6 | 竞品价格/试用 | /en/browsers/kameleo/ | P1 |
| 33 | `chrome devtools protocol` | 103 | 0 | 0% | 28 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 34 | `morelogin` | 102 | 0 | 0% | 13.4 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 35 | `gologin vs multilogin` | 96 | 0 | 0% | 33.6 | 对比 / 替代 | /en/compare/gologin-vs-multilogin/ | P1 |
| 36 | `dashnull` | 95 | 12 | 12.6% | 3.1 | 小众反检测浏览器 | /en/browsers/dashnull/ | P2 |
| 37 | `browser leaks` | 95 | 0 | 0% | 45.1 | 浏览器泄漏检测 | /en/tools/browserleaks/ + /en/tools/webrtc-leak-test/ | P0 |
| 38 | `user-agent client hints firefox` | 94 | 0 | 0% | 68.2 | UA-CH 技术原理 | /en/guides/user-agent-client-hints-check/ | P2 |
| 39 | `cloud antidetect browser` | 94 | 0 | 0% | 71.4 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 40 | `vmlogin` | 91 | 0 | 0% | 39.4 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |
| 41 | `nodriver` | 80 | 2 | 2.5% | 14.7 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 42 | `kameleo vs gologin` | 80 | 0 | 0% | 19.9 | 对比 / 替代 | /en/compare/kameleo-vs-gologin/ | P1 |
| 43 | `user agent client hints api` | 75 | 0 | 0% | 58 | UA-CH 技术原理 | /en/guides/user-agent-client-hints-check/ | P2 |
| 44 | `browsercan` | 74 | 0 | 0% | 7.4 | 指纹检测工具 | /en/tools/browserscan/ | P0 |
| 45 | `playwright connect to existing browser` | 73 | 0 | 0% | 25.3 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 46 | `client hints` | 70 | 0 | 0% | 76 | UA-CH 技术原理 | /en/guides/user-agent-client-hints-check/ | P2 |
| 47 | `puppeteer` | 69 | 0 | 0% | 44.3 | 自动化/反检测框架 | /en/tools/ + /en/guides/ | P2 |
| 48 | `user agent client hints` | 69 | 0 | 0% | 69.7 | UA-CH 技术原理 | /en/guides/user-agent-client-hints-check/ | P2 |
| 49 | `user-agent client hints safari` | 69 | 0 | 0% | 78.3 | UA-CH 技术原理 | /en/guides/user-agent-client-hints-check/ | P2 |
| 50 | `undetectable browser` | 68 | 1 | 1.5% | 57.3 | 竞品评测/选型 | /en/browsers/ + /en/compare/ | P1 |

## 5. 第二批工具页与内容扩张候补（基于真实 GSC 数据）

1. **Canvas 指纹在线测试专页**：GSC 3M `check canvas fingerprint` 206 展示（排名 50.8），建议下轮拆出 `/[locale]/tools/canvas-fingerprint-test/`。
2. **WebGL 指纹在线测试专页**：GSC 3M `check webgl fingerprint` 204 展示（排名 59.1），28D 44 展示，建议下轮拆出 `/[locale]/tools/webgl-fingerprint-test/`。
3. **DNS 泄漏检测专页**：GSC 3M `dnsleaktest` 252 + `dns leak test` 219 + `check dns leak` 42，可进一步强化 `/[locale]/tools/dnsleaktest/` 或独立 `/[locale]/tools/dns-leak-test/`。
4. **高频竞品对比页深化**：`kameleo vs multilogin`（28D 153 展示，排名 19.6）、`kameleo vs gologin`（28D 80 展示，排名 19.9）、`multilogin or morelogin`（28D 63 展示，排名 6.9）。
5. **代理错误修复 & 开源反检测**：`err_proxy_connection_failed chrome`（已覆盖指南，需强化内链）、`camoufox github` / `camoufox mcp` / `camoufox alternative`（GSC 28D 85+58 展示，3 引擎重合缺口）。

## 6. 商业转化漏斗设计

- 每个独立工具在**实时检测结果区下方**嵌入克制、场景化的风险/隔离引导卡片（披露 EasyBR 为关联产品），当检测到风险或需要多账号环境隔离时，引导前往 `https://www.ebrower.com/` 领取 **5 个永久免费独立环境**。
- 统一携带 UTM 参数：`utm_source=browserhub&utm_medium=tool_result&utm_campaign=<tool_slug>`（`webrtc-leak-test` / `ip-purity-check` / `cookie-converter` / `ja4-fingerprint-lookup`）。
- 接入 `src/components/engagement-tracking.tsx`：同时上报既有 `outbound_easybr` 与专属 `tool_result_cta`（白名单 `campaign` slug，零隐私数据采集）。