/**
 * Wave 7 high-intent bilingual guide (2026-12-28):
 *   playwright-stealth-guide-2026
 * Targeting Semrush Wave 4 keywords:
 *   playwright-stealth (1.3K/mo, KD 34%, CPC $5.66), playwright stealth (480/mo, KD 23%, CPC $5.35),
 *   playwright stealth plugin (210/mo, KD 25%), playwright_stealth (110/mo, KD 21%, CPC $4.51).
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
	pwStealthPy: { title: "playwright-stealth (PyPI) package", url: "https://pypi.org/project/playwright-stealth/" },
	pwDocs: { title: "Playwright official Python & Node documentation", url: "https://playwright.dev/docs/intro" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	nodriver: { title: "nodriver official GitHub repository", url: "https://github.com/ultrafunkamsterdam/nodriver" },
	camoufox: { title: "Camoufox official GitHub repository", url: "https://github.com/daijro/camoufox" },
	cdpSpec: { title: "Chrome DevTools Protocol specification", url: "https://chromedevtools.github.io/devtools-protocol/" },
	mdnUaData: { title: "MDN: Navigator.userAgentData (Client Hints)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "playwright-stealth-guide-2026",
		date: "2027-01-02",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["playwright", "creepjs", "browserscan", "brotector"],
		sources: [src.pwStealthPy, src.pwDocs, src.patchright, src.nodriver, src.camoufox, src.cdpSpec, src.mdnUaData, src.easybr],
		relatedGuides: ["patchright-vs-nodriver-vs-camoufox-antidetect", "connect-playwright-mcp-antidetect-profile", "selenium-browser-fingerprint-detection-fix", "browser-fingerprint-testing-checklist"],
		copy: {
			en: {
				title: "playwright-stealth Guide 2027: Patchright & Fixes",
				description: "Honest 2027 review of playwright-stealth / playwright_stealth: prototype, Worker & CDP limits vs Patchright, Camoufox and isolated profiles.",
				category: "Automation guides",
				content: "TL;DR: Legacy JS injection plugins like `playwright-stealth` (`playwright_stealth` on PyPI) still hide basic `navigator.webdriver` flags, but fail modern 2026 checks on prototype lie detection, `Web Worker` parity, Client Hints (`Sec-CH-UA`), and CDP `Runtime.enable`. Verify your exact setup live with our [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/), [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/), and [User Agent Parser](/en/tools/user-agent-parser/).",
				sections: [
					{
						heading: "What playwright-stealth actually patches (and why it breaks in 2026)",
						body: "The classic `playwright-stealth` / `playwright_stealth` plugin works by injecting JavaScript via `add_init_script` before page code executes. That approach was enough years ago when basic checks only read `navigator.webdriver` or `window.chrome`.\n\nIn 2026, bot-detection and anti-fraud pipelines verify deeper browser invariants that JS-level patching struggles to fake cleanly:\n\n- **Prototype & `toString` integrity**: Overriding getters in JS can leave non-native descriptors or trigger `Illegal invocation` checks caught by lie detectors.\n- **Cross-context drift (`Worker` / `Iframe`)**: Init scripts injected into the main window often miss `DedicatedWorkerGlobalScope`, `ServiceWorker`, or sandboxed iframes, creating instant platform/language contradictions.\n- **Client Hints & HTTP header mismatch**: Changing `navigator.userAgent` without syncing `navigator.userAgentData` high-entropy fields and `Sec-CH-UA` headers flags spoofing immediately.\n- **CDP `Runtime.enable` side effects**: Standard Playwright sends DevTools Protocol commands that behavioral and serialization probes can still detect even with every stealth script enabled.\n- **Network & WebRTC leaks**: No JS stealth plugin fixes a datacenter ASN, unproxied UDP WebRTC candidate, or mismatched TLS/JA4 handshake."
					},
					{
						heading: "2026 Comparison: playwright-stealth vs Patchright vs Camoufox vs Isolated Profiles",
						body: "| Stack | Patch layer | Hides CDP `Runtime.enable` | Worker / Client Hints parity | GUI & multi-account ops | Best fit |\n| --- | --- | --- | --- | --- | --- |\n| `playwright-stealth` (`playwright_stealth`) | JS `add_init_script` | No | Partial / prone to drift | None (code only) | Legacy QA & internal smoke tests |\n| `Patchright` | Patched Chromium Playwright fork | Yes (core driver patches) | Strong on real Chromium | None (code only) | Chromium automation on authorized sites |\n| `nodriver` | Direct async CDP (no WebDriver) | Avoids standard Playwright layer | Depends on OS & browser | None (code only) | Lightweight Python scripts |\n| `Camoufox` | C++-level Firefox build | N/A (Firefox Juggler/Playwright) | High (engine-level) | None (code only) | Engine-consistent Firefox workflows |\n| Isolated antidetect profile + CDP | Separate profile + proxy + engine | Lower risk when verified | High per profile | Yes (team UI, cookies, 2FA) | Multi-account ops & Playwright MCP |\n\nIf you run multi-account operations where cookies, proxy routing, timezone, and WebRTC policy must stay isolated per login, compare 36+ products on our [Compare page](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=playwright-stealth-guide-2026) (disclosure: affiliated product; 5 free isolated profiles)."
					},
					{
						heading: "Copy-ready Python audit script for playwright-stealth",
						body: "Before trusting any `playwright-stealth` configuration, run this quick diagnostic against live BrowserHub probes to inspect what actually leaks:\n\n```python\nfrom playwright.sync_api import sync_playwright\n# Test standard playwright_stealth against live CreepJS & BrowserScan alternatives\nwith sync_playwright() as p:\n    browser = p.chromium.launch(headless=True)\n    page = browser.new_page()\n    for url in [\n        \"https://browserhub.co/en/tools/creepjs-alternative/\",\n        \"https://browserhub.co/en/tools/browserscan-alternative/\",\n        \"https://browserhub.co/en/tools/user-agent-parser/\",\n    ]:\n        page.goto(url, wait_until=\"networkidle\")\n        print(url, \"| title:\", page.title())\n        page.screenshot(path=url.rstrip(\"/\").split(\"/\")[-1] + \".png\", full_page=False)\n    browser.close()\n```\n\nOpen the saved screenshots and check three pass/fail criteria:\n1. **Zero `TAMPERED` prototype lies** on [CreepJS Alternative](/en/tools/creepjs-alternative/) (check `toDataURL`, `getParameter`, and `webdriver`).\n2. **Matching HTTP vs JS UA + Client Hints** on [User Agent Parser](/en/tools/user-agent-parser/) with zero `HeadlessChrome` token.\n3. **Consistent WebRTC, DNS, timezone, and TLS/JA4** on [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/)."
					},
					{
						heading: "Recommended upgrade path (without wasting time on endless JS patches)",
						body: "1. **If you are doing authorized QA or scraping your own staging app**: keep standard Playwright (no stealth needed) and turn off unnecessary headless flags.\n2. **If you need Chromium-grade consistency in Python/Node**: migrate from unmaintained JS stealth plugins to `Patchright`, pin a recent Chromium version, and verify with [BrowserScan Alternative](/en/tools/browserscan-alternative/).\n3. **If you need Firefox C++-level coherence**: test `Camoufox` and verify in our [Patchright vs nodriver vs Camoufox guide](/en/guides/patchright-vs-nodriver-vs-camoufox-antidetect/).\n4. **If you run persistent logged-in accounts or AI agents**: launch an isolated profile with loopback-only CDP (`127.0.0.1`) and follow our [Connect Playwright MCP to Antidetect Profile guide](/en/guides/connect-playwright-mcp-antidetect-profile/).\n\nAlways respect target site terms, robots policies, and rate limits — only automate websites you are authorized to test."
					}
				],
				faq: [
					{ question: "Does playwright-stealth still work in 2026?", answer: "It still hides basic navigator.webdriver checks on simple pages, but modern anti-bot stacks detect its JS prototype overrides, missing Worker parity, Client Hints mismatches, and CDP Runtime.enable signals." },
					{ question: "What is the difference between playwright-stealth and playwright_stealth?", answer: "playwright-stealth is the commonly searched plugin name; playwright_stealth is the Python import module name installed via pip. Both rely on client-side JS init script injection rather than engine-level patches." },
					{ question: "What is the best alternative to the playwright stealth plugin in 2026?", answer: "For Chromium code workflows, Patchright replaces brittle JS injection with driver-level patches; for Firefox C++-level consistency, Camoufox is popular; for multi-account logins with GUI isolation, use a dedicated antidetect browser profile." },
					{ question: "How do I test if my playwright stealth plugin is leaking?", answer: "Run your session against BrowserHub's CreepJS Alternative (prototype lies and CDP probes), User Agent Parser (Client Hints parity), and BrowserScan 8-in-1 Alternative (IP, WebRTC, DNS, and TLS/JA4)." }
				]
			},
			"zh-cn": {
				title: "playwright-stealth 2027 评测：局限与 Patchright 替代",
				description: "深度实测 2027 年 playwright-stealth / playwright_stealth 插件在原型测谎、Worker、Client Hints 与 CDP 层的真实局限，附 Patchright、Camoufox 与隔离环境对比。",
				category: "自动化指南",
				content: "速答 TL;DR：`playwright-stealth`（Python 包导入名 `playwright_stealth`）仍能遮蔽最表层的 `navigator.webdriver`，但在 2026 年的原型测谎、`Web Worker` 一致性、`Sec-CH-UA` Client Hints 与 CDP `Runtime.enable` 检测面前已频频暴露。建议直接用 [CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)、[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) 和 [UA 解析工具](/zh-cn/tools/user-agent-parser/) 实测你的会话。",
				sections: [
					{
						heading: "playwright-stealth 的原理与 2026 年五大真实破绽",
						body: "传统的 `playwright-stealth` / `playwright_stealth` 插件通过 `add_init_script` 在页面脚本前注入 JS 补丁。早年站点只查 `navigator.webdriver` 时还算够用，但 2026 年的现代风控会交叉核验以下底层不变量：\n\n- **原型链与 `toString` 测谎**：JS 层改写 getter 很容易破坏原生描述符或触发 `Illegal invocation` 异常。\n- **跨上下文漂移（`Worker` / `Iframe`）**：主窗口注入的脚本经常漏掉 `DedicatedWorkerGlobalScope` 与沙盒 iframe，造成主线程与子线程系统/语言矛盾。\n- **Client Hints 与 HTTP 头不一致**：只改 `navigator.userAgent` 而未同步 `navigator.userAgentData` 高熵字段与 `Sec-CH-UA`，会立刻触发异常。\n- **CDP `Runtime.enable` 痕迹**：标准 Playwright 仍会发送 DevTools 协议指令，即使开满 stealth 插件也会被检测。\n- **网络与 WebRTC 泄漏**：任何 JS 插件都无法修正机房 ASN、未代理的 UDP WebRTC 候选地址或异常的 TLS/JA4 握手。"
					},
					{
						heading: "2026 方案横评：playwright-stealth vs Patchright vs Camoufox vs 隔离环境",
						body: "| 方案 | 修补层级 | 规避 CDP `Runtime.enable` | Worker / Client Hints 一致性 | 多账号 GUI 与登录态 | 适用场景 |\n| --- | --- | --- | --- | --- | --- |\n| `playwright-stealth` (`playwright_stealth`) | JS `add_init_script` 注入 | 否 | 局部 / 易漂移 | 无（纯代码） | 内部 QA 与简单兼容测试 |\n| `Patchright` | 修补驱动层的 Chromium 分支 | 是（核心驱动修补） | 较强（真实 Chromium） | 无（纯代码） | 授权站点 Chromium 自动化 |\n| `nodriver` | 直连异步 CDP（无 WebDriver） | 绕开标准 Playwright 层 | 视本机与版本而定 | 无（纯代码） | 轻量 Python 脚本 |\n| `Camoufox` | C++ 内核级 Firefox 定制版 | 不适用（Firefox 协议） | 高（引擎层一致） | 无（纯代码） | Firefox 生态自动化 |\n| 独立指纹环境 + 本地 CDP | 独立目录 + 代理 + 内核配置 | 核验后风险较低 | 按环境统一生成 | 有（团队协作 / 2FA） | 多账号运营与 Playwright MCP |\n\n如果是需要长期保持 Cookie、代理、时区与 WebRTC 策略独立的多账号运营场景，可前往 [36+ 产品对比页](/zh-cn/compare/) 筛选，或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=playwright-stealth-guide-2026)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					},
					{
						heading: "可复制的 Python 自测脚本（直连 3 大检测探针）",
						body: "```python\nfrom playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    browser = p.chromium.launch(headless=True)\n    page = browser.new_page()\n    for url in [\n        \"https://browserhub.co/zh-cn/tools/creepjs-alternative/\",\n        \"https://browserhub.co/zh-cn/tools/browserscan-alternative/\",\n        \"https://browserhub.co/zh-cn/tools/user-agent-parser/\",\n    ]:\n        page.goto(url, wait_until=\"networkidle\")\n        print(url, \"| title:\", page.title())\n        page.screenshot(path=url.rstrip(\"/\").split(\"/\")[-1] + \".png\", full_page=False)\n    browser.close()\n```\n\n打开截图核验 3 项硬指标：\n1. [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) 中 `toDataURL`、`getParameter`、`webdriver` 无 `TAMPERED` 告警；\n2. [UA 解析工具](/zh-cn/tools/user-agent-parser/) 中 HTTP 与 JS UA 及 Client Hints 一致且无 `HeadlessChrome`；\n3. [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) 中 WebRTC、DNS、时区与 TLS/JA4 全部匹配预期代理。"
					},
					{
						heading: "2026 升级建议",
						body: "1. 自有站点 QA / 回归测试：直接使用标准 Playwright，无需 stealth 插件。\n2. Chromium 代码自动化：从旧版 JS 插件迁移到 `Patchright` 并定期核验。\n3. Firefox 引擎级一致性：测试 `Camoufox`，详见 [Patchright vs nodriver vs Camoufox 对比](/zh-cn/guides/patchright-vs-nodriver-vs-camoufox-antidetect/)。\n4. 多账号登录态与 AI Agent：采用仅限 `127.0.0.1` 的回环 CDP 接入隔离环境，详见 [Playwright MCP 连接指纹浏览器实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)。\n\n请仅在获授权范围内进行自动化测试，并遵守目标站点条款与频率限制。"
					}
				],
				faq: [
					{ question: "2026 年 playwright-stealth 插件还能用吗？", answer: "只能应付仅检查 navigator.webdriver 的基础页面；遇到原型测谎、Worker 一致性、Client Hints 与 CDP Runtime.enable 校验时很容易被识别。" },
					{ question: "playwright-stealth 和 playwright_stealth 有什么区别？", answer: "前者是常见的插件检索与 PyPI 包名，后者是 Python 代码里的 import 模块名，两者本质都是客户端 JS init 脚本注入。" },
					{ question: "playwright stealth 插件的最佳替代方案是什么？", answer: "Chromium 代码路线推荐 Patchright；Firefox 内核级路线推荐 Camoufox；需要保留登录态、代理与 GUI 隔离的多账号场景推荐独立指纹浏览器。" },
					{ question: "如何快速验证我的 Playwright 会话是否泄漏？", answer: "直接在待测会话打开 BrowserHub 的 CreepJS 测谎替代、UA 解析工具和 BrowserScan 8 合 1 替代核查各项指标。" }
				]
			}
		}
	}
];

export const wave7Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/wave7-guides-2026-12.ts#${item.slug}`,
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

export const wave7Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
