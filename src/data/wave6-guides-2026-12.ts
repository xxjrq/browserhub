/**
 * Wave 6 high-intent bilingual guides (2026-12-28):
 *   1. connect-playwright-mcp-antidetect-profile (amplifying GA4 Top-5 Playwright MCP traffic)
 *   2. selenium-browser-fingerprint-detection-fix (targeting Semrush KD 14% selenium browser fingerprint & KD 29% browser fingerprint api)
 * Zero React imports so standalone Node scripts (check-llms-txt.mjs) can transpile directly.
 */
import type { EditorialGuide, EditorialGuideCopy, EditorialLocale, EditorialSource } from "./editorial-guides";

type BilingualSpec = {
	slug: string;
	date: string;
	relatedBrowsers: string[];
	relatedTools: string[];
	sources: EditorialSource[];
	relatedGuides: string[];
	copy: Record<EditorialLocale, EditorialGuideCopy>;
};

const src = {
	pwMcp: { title: "Playwright MCP official GitHub repository", url: "https://github.com/microsoft/playwright-mcp" },
	pwCdp: { title: "Playwright Docs: connectOverCDP()", url: "https://playwright.dev/docs/api/class-browsertype#browser-type-connect-over-cdp" },
	pwAuth: { title: "Playwright Docs: Authentication and storageState", url: "https://playwright.dev/docs/auth" },
	cdpSpec: { title: "Chrome DevTools Protocol documentation", url: "https://chromedevtools.github.io/devtools-protocol/" },
	seleniumDocs: { title: "Selenium WebDriver official documentation", url: "https://www.selenium.dev/documentation/webdriver/" },
	w3cWebdriver: { title: "W3C WebDriver specification", url: "https://www.w3.org/TR/webdriver/" },
	mdnUaData: { title: "MDN: Navigator.userAgentData (Client Hints)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData" },
	w3cFp: { title: "W3C: Mitigating Browser Fingerprinting", url: "https://w3c.github.io/fingerprinting-guidance/" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	nodriver: { title: "nodriver official GitHub repository", url: "https://github.com/ultrafunkamsterdam/nodriver" },
	camoufox: { title: "Camoufox official GitHub repository", url: "https://github.com/daijro/camoufox" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "connect-playwright-mcp-antidetect-profile",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
		relatedTools: ["playwright", "cdp", "creepjs", "browserscan"],
		sources: [src.pwMcp, src.pwCdp, src.pwAuth, src.cdpSpec, src.easybr],
		relatedGuides: ["playwright-mcp-existing-browser", "playwright-mcp-vs-chrome-devtools-mcp", "patchright-vs-nodriver-vs-camoufox-antidetect", "browser-automation-profile-persistence"],
		copy: {
			en: {
				title: "Connect Playwright MCP to Antidetect Profile",
				description: "Step-by-step 2027 guide to connect Playwright MCP to an existing isolated Chrome or antidetect browser profile via CDP, keep logins, and audit leaks.",
				category: "AI browser dev guide",
				content: "TL;DR: Instead of spawning a blank headless Chromium window on every AI agent turn, start your isolated profile with a dedicated local CDP endpoint (`--remote-debugging-port=9222` on `127.0.0.1` only) and pass `--cdp-endpoint` to Playwright MCP. Then verify the attached session inside BrowserHub's [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Why blank Playwright MCP sessions trigger instant re-logins",
						body: "By default, Playwright MCP launches a clean temporary browser context with zero cookies, empty localStorage, and stock automation flags. That is ideal for stateless QA, but on real operations workflows it immediately hits MFA prompts, CAPTCHA loops, and account-linking checks.\n\nConnecting Playwright MCP to a pre-warmed, isolated profile preserves cookies, extensions, proxy routing, and synced timezone/language settings—while giving the agent only the single profile you explicitly exposed."
					},
					{
						heading: "Step-by-step: attach Playwright MCP via local CDP endpoint",
						body: "Bind the debugging port strictly to `127.0.0.1` so no external device on your LAN can control the browser session:\n\n```bash\n# 1) Launch an isolated Chrome profile (or copy the CDP URL from your profile manager)\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/work-profile-01\" \\\n  --remote-debugging-address=127.0.0.1 \\\n  --remote-debugging-port=9222 \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp\n\n# 2) Confirm the local CDP WebSocket endpoint is listening\ncurl -sS http://127.0.0.1:9222/json/version\n```\n\nNext, configure your MCP client to attach to that exact loopback endpoint rather than launching a fresh binary:\n\n```json\n{\n  \"mcpServers\": {\n    \"playwright-isolated\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"@playwright/mcp@latest\",\n        \"--cdp-endpoint=http://127.0.0.1:9222\"\n      ]\n    }\n  }\n}\n```\n\nFor managed multi-account teams using an antidetect browser such as [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=connect-playwright-mcp-antidetect-profile) (disclosure: affiliated product; 5 free isolated profiles), start the target profile via the desktop UI or local API, read its per-profile loopback debugging port, and point `--cdp-endpoint` there."
					},
					{
						heading: "Architecture comparison: fresh launch vs CDP attach vs GUI profile",
						body: "| Approach | Keeps logins & 2FA | Proxy & WebRTC isolation | CDP leak risk | Best for |\n| --- | --- | --- | --- | --- |\n| Default Playwright MCP | No (ephemeral) | Manual flags only | High (`Runtime.enable` + clean UA) | Stateless UI tests |\n| Chrome `--user-data-dir` + CDP | Yes | Needs manual proxy relay | Medium | Solo local automation |\n| Isolated antidetect profile + CDP | Yes (per account) | Built-in proxy, TZ & UDP policy | Lower when verified | Multi-account AI ops |\n\nAlways treat the CDP port as equivalent to full browser access: never expose it to `0.0.0.0`, and never connect an untrusted prompt or agent directly to a primary banking or root admin profile."
					},
					{
						heading: "Mandatory post-attach audit (don't skip)",
						body: "Before asking an AI agent to perform real navigation, run two quick checks inside the attached profile:\n\n1. Open the [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) to verify exit IP, 11-DB IP purity, WebRTC candidate leaks, timezone/language parity, and TLS/JA4 handshake.\n2. Open the [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) to check whether attaching Playwright MCP introduced `Runtime.enable` side effects, prototype tampering warnings, or Window/Worker/Iframe drift.\n3. Confirm there are no stale `socks5://` local DNS leaks using the [DNSLeakTest Free Alternative](/en/tools/dns-leak-test/)."
					},
					{
						heading: "Operational guardrails & recovery",
						body: "Use dedicated, least-privilege profiles for agent tasks and close the CDP listener when finished. Keep a separate browser session for human-only approvals, MFA resets, and payment confirmations. If you want to compare the underlying trade-offs between Playwright MCP and Chrome DevTools MCP, read [Playwright MCP vs Chrome DevTools MCP](/en/guides/playwright-mcp-vs-chrome-devtools-mcp/) and our [2026 Patchright vs Camoufox guide](/en/guides/patchright-vs-nodriver-vs-camoufox-antidetect/)."
					}
				],
				faq: [
					{ question: "Can Playwright MCP connect to an existing logged-in antidetect browser profile?", answer: "Yes. Expose a loopback-only CDP endpoint (127.0.0.1:PORT) for the target profile and pass --cdp-endpoint=http://127.0.0.1:PORT to @playwright/mcp." },
					{ question: "Is it safe to bind --remote-debugging-port to 0.0.0.0?", answer: "No. Any process reaching the CDP port can read cookies and execute arbitrary JS. Always keep debugging bound to 127.0.0.1." },
					{ question: "How do I check if attaching Playwright MCP triggers bot detection?", answer: "Run BrowserHub's CreepJS Alternative and BrowserScan Alternative inside the attached window to verify prototype integrity, CDP probes, and IP/WebRTC consistency." },
					{ question: "Which free antidetect browser supports isolated profiles for testing?", answer: "You can compare 36+ options on our multi account browser comparison page, or test EasyBR's 5 free isolated profiles (affiliated product disclosure)." }
				]
			},
			"zh-cn": {
				title: "Playwright MCP 连接指纹浏览器隔离环境实战",
				description: "2027 实战教程：通过本地回环 CDP 端口将 Playwright MCP 接入已登录的 Chrome 或指纹浏览器隔离环境，保留登录态并排查泄漏风险。",
				category: "AI 浏览器开发指南",
				content: "速答 TL;DR：不要每次都让 Playwright MCP 启动空白临时无头浏览器。正确做法是只对 `127.0.0.1` 暴露目标隔离环境的 CDP 调试端口（如 `--remote-debugging-port=9222`），再用 `--cdp-endpoint` 接入；连接后立刻用 [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) 和 [CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/) 完成上线前验收。",
				sections: [
					{
						heading: "为什么默认 Playwright MCP 会频繁触发重新登录与验证？",
						body: "Playwright MCP 默认拉起一个全新的临时无头上下文：无 Cookie、无扩展、无历史本地存储，且带着明显自动化特征。做无状态 UI 测试没问题，但一到真实运营和自媒体后台任务，就会立刻遇到 2FA 循环与风控挑战。\n\n通过接入预先隔离并登录好的浏览器环境，既可以保留独立 Cookie、代理与时区/语言配置，又能把 AI Agent 的操作范围严格锁在单一指定环境内。"
					},
					{
						heading: "三步通过本地回环 CDP 连接隔离环境",
						body: "务必把调试端口绑定到 `127.0.0.1`，严禁监听 `0.0.0.0`：\n\n```bash\n# 1) 启动独立隔离环境（或在指纹浏览器中开启目标环境并复制其本地调试端口）\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/work-profile-01\" \\\n  --remote-debugging-address=127.0.0.1 \\\n  --remote-debugging-port=9222 \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp\n\n# 2) 验证本地回环 CDP 接口是否就绪\ncurl -sS http://127.0.0.1:9222/json/version\n```\n\n随后在 MCP 客户端配置中改为附着现有端点：\n\n```json\n{\n  \"mcpServers\": {\n    \"playwright-isolated\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"@playwright/mcp@latest\",\n        \"--cdp-endpoint=http://127.0.0.1:9222\"\n      ]\n    }\n  }\n}\n```\n\n如果你使用 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=connect-playwright-mcp-antidetect-profile)（披露：关联产品，提供 5 个永久免费隔离环境）等指纹浏览器，只需先启动目标环境并获取其独立回环调试端口，再填入 `--cdp-endpoint` 即可。"
					},
					{
						heading: "三种连接方式对比表（2026）",
						body: "| 方案 | 保留登录与 2FA | 代理/WebRTC 隔离 | CDP 暴露风险 | 适用场景 |\n| --- | --- | --- | --- | --- |\n| 默认 Playwright MCP | 否（临时空环境） | 需手动写参数 | 高（`Runtime.enable` + 默认特征） | 无状态测试 |\n| Chrome `--user-data-dir` + CDP | 是 | 需自备代理认证中转 | 中 | 单人本机自动化 |\n| 独立指纹环境 + 本地 CDP | 是（按账号一对一） | 内置代理/时区/UDP 策略 | 经核验后较低 | 多账号 AI 协作 |"
					},
					{
						heading: "连接后必做的 3 项防泄漏自检",
						body: "1. 在已连接窗口打开 [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)，核对出口 IP、11 库纯净度、WebRTC、时区语言与 TLS/JA4；\n2. 打开 [CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)，确认连接 Playwright MCP 后没有出现原型篡改、`Runtime.enable` 告警或跨上下文漂移；\n3. 用 [DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) 检查是否存在本地运营商 DNS 或 IPv6 双栈泄漏。"
					},
					{
						heading: "安全边界与延伸阅读",
						body: "CDP 端口等价于当前浏览器的完整控制权。请仅用于最小权限的任务环境，任务结束关闭调试监听，切勿将主支付或超级管理员环境直接交由不可信提示词操作。延伸阅读：[Playwright MCP vs Chrome DevTools MCP](/zh-cn/guides/playwright-mcp-vs-chrome-devtools-mcp/) 与 [Camoufox vs Patchright vs nodriver 对比](/zh-cn/guides/patchright-vs-nodriver-vs-camoufox-antidetect/)。"
					}
				],
				faq: [
					{ question: "Playwright MCP 可以接管已经登录好的指纹浏览器环境吗？", answer: "可以。只需在目标隔离环境开启仅限本机 127.0.0.1 的 CDP 调试端口，并在启动 @playwright/mcp 时传入 --cdp-endpoint 参数。" },
					{ question: "可以把远程调试端口绑定到 0.0.0.0 吗？", answer: "绝对不要。任何能访问该端口的程序都能读取 Cookie 并执行任意脚本，必须始终绑定到 127.0.0.1。" },
					{ question: "接入后如何确认没有触发风控检测？", answer: "直接在已接入窗口运行 CreepJS 测谎替代和 BrowserScan 8 合 1 替代，检查原型完整性、CDP 信号与 IP/WebRTC 一致性。" },
					{ question: "哪里可以对比支持独立环境的指纹浏览器？", answer: "可前往 BrowserHub 多账号指纹浏览器对比页横向查看 36+ 款产品，或体验关联产品 EasyBR 的 5 个永久免费环境。" }
				]
			}
		}
	},
	{
		slug: "selenium-browser-fingerprint-detection-fix",
		date: "2027-01-02",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "multilogin"],
		relatedTools: ["selenium", "creepjs", "brotector", "sannysoft"],
		sources: [src.seleniumDocs, src.w3cWebdriver, src.mdnUaData, src.w3cFp, src.patchright, src.nodriver, src.camoufox],
		relatedGuides: ["patchright-vs-nodriver-vs-camoufox-antidetect", "user-agent-client-hints-check", "browser-fingerprinting-explained", "browser-fingerprint-testing-checklist"],
		copy: {
			en: {
				title: "Fix Selenium Browser Fingerprint Leaks (2027)",
				description: "Diagnose Selenium browser fingerprint leaks across webdriver, CDC markers, and browser fingerprint APIs (Client Hints, WebGL, Canvas) with a 2026 table.",
				category: "Automation guides",
				content: "TL;DR: Default Selenium sessions expose far more than `navigator.webdriver = true`. Sites cross-check `cdc_*` globals, `HeadlessChrome` tokens, and standard browser fingerprint APIs (`navigator.userAgentData`, `WebGL`, `Canvas`, `Worker` contexts). Test your build live with our [UA & Selenium Fingerprint Inspector](/en/tools/user-agent-parser/) and [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Top 6 signals that expose a Selenium browser fingerprint",
						body: "| Signal / Layer | Default Selenium leak | Browser fingerprint API involved | How to inspect |\n| --- | --- | --- | --- |\n| WebDriver flag | `navigator.webdriver === true` | `Navigator.prototype.webdriver` | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| ChromeDriver artifact | `$cdc_asdjflasutopfhvcZLmcfl_` property | `window` / `document` globals | DevTools Console / Sannysoft |\n| Headless UA & CH | `HeadlessChrome/1xx` token or missing brands | `navigator.userAgentData` / `Sec-CH-UA` | [UA & Client Hints Lab](/en/tools/user-agent-parser/) |\n| Software GPU | `SwiftShader` or `llvmpipe` renderer | `WebGLRenderingContext.getParameter` | [BrowserScan Alternative](/en/tools/browserscan-alternative/) |\n| Naive JS overrides | Broken `toString` / `Illegal invocation` | `Function.prototype.toString` / descriptors | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Cross-context drift | Main window differs from Worker / Iframe | `DedicatedWorkerGlobalScope` | [Iphey Alternative](/en/tools/iphey-alternative/) |"
					},
					{
						heading: "Why patching navigator.webdriver alone fails in 2026",
						body: "One-line JS scripts like `Object.defineProperty(navigator, 'webdriver', { get: () => undefined })` only hide a single surface and often trigger lie detectors. Modern anti-bot stacks inspect property descriptors, `Function.prototype.toString`, HTTP vs JS Client Hints parity, and whether a `Web Worker` reports the same platform and language as the main thread.\n\nLikewise, changing `user-agent` without syncing [MDN Navigator.userAgentData](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData) high-entropy values (`platformVersion`, `architecture`, `uaFullVersion`) immediately creates a contradiction."
					},
					{
						heading: "Step-by-step diagnostic workflow for Selenium & WebDriver",
						body: "Run this repeatable baseline before changing any options:\n\n```python\nfrom selenium import webdriver\n\nopts = webdriver.ChromeOptions()\n# Always start with a clean profile directory and remote-DNS-safe proxy\nopts.add_argument(\"--disable-blink-features=AutomationControlled\")\nopts.add_argument(\"--force-webrtc-ip-handling-policy=disable_non_proxied_udp\")\ndriver = webdriver.Chrome(options=opts)\n\nfor url in [\n    \"https://browserhub.co/en/tools/user-agent-parser/\",\n    \"https://browserhub.co/en/tools/creepjs-alternative/\",\n    \"https://browserhub.co/en/tools/browserscan-alternative/\",\n]:\n    driver.get(url)\n    print(url, \"->\", driver.title)\n```\n\nRecord three items on each page: (1) whether any prototype lie check flips to `TAMPERED`, (2) whether `navigator.userAgentData` matches the HTTP `User-Agent` header, and (3) whether WebRTC exposes a non-proxied public IP."
					},
					{
						heading: "When to stay on Selenium vs move to modern stacks",
						body: "| Requirement | Recommended option | Trade-off |\n| --- | --- | --- |\n| Internal QA / regression tests you control | Standard Selenium 4 / Playwright | Fast CI, no stealth needed |\n| Python scraping with CDP patches | `nodriver` or `Patchright` | No GUI profile manager |\n| C++-level Firefox consistency | `Camoufox` | Firefox-only extensions |\n| Team multi-account isolation + GUI | Commercial antidetect browser | Compare quotas & pricing in [Compare](/en/compare/) |\n\nOnly automate websites you are authorized to test, and follow rate limits and platform terms. Remember that changing a browser fingerprint API value without understanding the underlying invariant usually makes a profile more unique, not less."
					}
				],
				faq: [
					{ question: "Does --disable-blink-features=AutomationControlled fix every Selenium leak?", answer: "No. It only reduces the navigator.webdriver blink flag; HeadlessChrome tokens, software WebGL, CDC globals, proxy DNS leaks, and Worker mismatches must all be checked separately." },
					{ question: "What browser fingerprint API signals should I check first?", answer: "Start with navigator.userAgentData (Client Hints), Navigator.prototype.webdriver, WebGL getParameter, Canvas toDataURL, Intl.DateTimeFormat timezone, and Worker parity." },
					{ question: "Why do naive JS overrides get flagged by CreepJS?", answer: "Overriding prototype getters or methods in JS often breaks Function.prototype.toString native code checks, property descriptors, or Illegal invocation exceptions." },
					{ question: "Where can I test my Selenium browser fingerprint live for free?", answer: "Open BrowserHub's UA & Selenium Browser Fingerprint Inspector, CreepJS Alternative, and BrowserScan 8-in-1 Alternative directly inside your WebDriver session." }
				]
			},
			"zh-cn": {
				title: "Selenium 浏览器指纹泄漏排查与修复 (2027)",
				description: "深度拆解 Selenium 浏览器指纹泄漏源头（webdriver、CDC 残留与 navigator.userAgentData 等浏览器指纹 API 冲突），附 2027 对照表与检测脚本。",
				category: "自动化指南",
				content: "速答 TL;DR：默认 Selenium 会话暴露的不止 `navigator.webdriver = true`，还包括 `cdc_*` 全局变量、`HeadlessChrome` 标识以及 `navigator.userAgentData`、WebGL、Canvas、Worker 等标准浏览器指纹 API 矛盾。建议直接在待测会话打开[UA 与 Selenium 指纹检测](/zh-cn/tools/user-agent-parser/)和[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)定位根因。",
				sections: [
					{
						heading: "暴露 Selenium 浏览器指纹的 6 大核心信号",
						body: "| 信号 / 层级 | 默认 Selenium 泄漏表现 | 涉及的浏览器指纹 API | 实测检测工具 |\n| --- | --- | --- | --- |\n| WebDriver 标志 | `navigator.webdriver === true` | `Navigator.prototype.webdriver` | [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) |\n| ChromeDriver 残留 | `$cdc_*` 全局变量 | `window` / `document` 属性 | DevTools / Sannysoft |\n| Headless UA 与 CH | `HeadlessChrome/1xx` 或缺失 brands | `navigator.userAgentData` / `Sec-CH-UA` | [UA 与 Selenium 检测](/zh-cn/tools/user-agent-parser/) |\n| 软件渲染 GPU | `SwiftShader` / `llvmpipe` | `WebGLRenderingContext.getParameter` | [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) |\n| 粗糙 JS Hook | `toString` 非原生 / 绕过异常 | `Function.prototype.toString` / 描述符 | [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) |\n| 跨线程漂移 | 主窗口与 Worker / Iframe 参数不同 | `DedicatedWorkerGlobalScope` | [Iphey 替代工具](/zh-cn/tools/iphey-alternative/) |"
					},
					{
						heading: "为什么 2026 年只隐藏 navigator.webdriver 远远不够？",
						body: "网上的单行 `Object.defineProperty(navigator, 'webdriver', ...)` 只改了最表面一个字段，反而很容易被属性描述符、`Function.prototype.toString` 和 `Illegal invocation` 测谎抓包。此外，如果只改了 `User-Agent` 字符串而没同步 `navigator.userAgentData` 高熵字段与 HTTP 请求头，现代风控会瞬间判定为伪造。"
					},
					{
						heading: "可复现的 Selenium 指纹自测脚本",
						body: "在修改任何配置前，先用下面这段最小只读脚本记录基线：\n\n```python\nfrom selenium import webdriver\n\nopts = webdriver.ChromeOptions()\nopts.add_argument(\"--disable-blink-features=AutomationControlled\")\nopts.add_argument(\"--force-webrtc-ip-handling-policy=disable_non_proxied_udp\")\ndriver = webdriver.Chrome(options=opts)\n\nfor url in [\n    \"https://browserhub.co/zh-cn/tools/user-agent-parser/\",\n    \"https://browserhub.co/zh-cn/tools/creepjs-alternative/\",\n    \"https://browserhub.co/zh-cn/tools/browserscan-alternative/\",\n]:\n    driver.get(url)\n    print(url, \"->\", driver.title)\n```\n\n重点记录三件事：是否有原型测谎项变红（`TAMPERED`）、`userAgentData` 是否与 HTTP 头一致、WebRTC 是否泄漏真实公网 IP。"
					},
					{
						heading: "继续用 Selenium 还是切换现代方案？",
						body: "| 业务场景 | 推荐方案 | 主要权衡 |\n| --- | --- | --- |\n| 自有站点自动化 QA / 回归测试 | 标准 Selenium 4 / Playwright | CI 稳定，无需反检测 |\n| Python 轻量自动化 / 采集研究 | `nodriver` 或 `Patchright` | 无可视化环境管理界面 |\n| Firefox C++ 内核级一致性 | `Camoufox` | 仅支持 Firefox 生态 |\n| 团队多账号隔离与交接 | 商业指纹浏览器 | 前往[多账号对比页](/zh-cn/compare/)查看 |"
					}
				],
				faq: [
					{ question: "加上 --disable-blink-features=AutomationControlled 就够了吗？", answer: "不够。它只影响 Blink 的 webdriver 标志；HeadlessChrome、软件 WebGL、CDC 残留、代理 DNS 泄漏与 Worker 漂移都需要分别核查。" },
					{ question: "应该先排查哪些浏览器指纹 API？", answer: "优先核对 navigator.userAgentData、Navigator.prototype.webdriver、WebGL getParameter、Canvas toDataURL、Intl 时区与 Worker 一致性。" },
					{ question: "为什么粗糙的 JS 改写会被 CreepJS 抓出来？", answer: "因为 JS 层覆盖属性或方法时经常破坏 Function.prototype.toString 原生代码标记、属性描述符或 Illegal invocation 异常。" },
					{ question: "在哪里免费实测 Selenium 会话指纹？", answer: "可直接在 WebDriver 会话里打开 BrowserHub 的 UA 与 Selenium 检测、CreepJS 测谎替代和 BrowserScan 8 合 1 替代。" }
				]
			}
		}
	}
];

export const wave6Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/wave6-guides-2026-12.ts#${item.slug}`,
	title: item.copy["zh-cn"].title,
	description: item.copy["zh-cn"].description,
	category: item.copy["zh-cn"].category,
	content: item.copy["zh-cn"].content,
	sections: item.copy["zh-cn"].sections,
	faq: item.copy["zh-cn"].faq,
	sources: item.sources,
	relatedBrowsers: item.relatedBrowsers,
	relatedTools: item.relatedTools,
	relatedGuides: item.relatedGuides,
	availableLocales: ["zh-cn", "en"]
}));

export const wave6Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
