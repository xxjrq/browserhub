/**
 * Wave 15 — Official Column #5: Chromium & Fingerprint Browser Engineering (Batch 5, FINAL 6 guides).
 * Column GRAND SLAM total: 36 / 36 guides = 72 bilingual pages!
 * Zero React imports so standalone Node scripts (check-llms-txt.mjs) can transpile directly.
 * References real public Chromium source directories and official specifications only.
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
	chromiumSwitches: { title: "Chromium content_switches.cc source", url: "https://chromium.googlesource.com/chromium/src/+/main/content/public/common/content_switches.cc" },
	chromiumSrc: { title: "Chromium official source repository", url: "https://chromium.googlesource.com/chromium/src/" },
	mdnScreen: { title: "MDN: Screen & devicePixelRatio API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Screen" },
	mdnDeviceMem: { title: "MDN: Navigator.deviceMemory API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory" },
	chromiumPerms: { title: "Chromium components/permissions/ directory", url: "https://chromium.googlesource.com/chromium/src/+/main/components/permissions/" },
	mdnPermissions: { title: "MDN: Permissions API overview", url: "https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API" },
	chromedriver: { title: "Chromium WebDriver / ChromeDriver docs", url: "https://developer.chrome.com/docs/chromedriver" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	nodriver: { title: "nodriver official GitHub repository", url: "https://github.com/ultrafunkamsterdam/nodriver" },
	chromiumProxy: { title: "Chromium net/proxy_resolution/ directory", url: "https://chromium.googlesource.com/chromium/src/+/main/net/proxy_resolution/" },
	chromiumProxyDoc: { title: "Chromium Network Proxy Settings docs", url: "https://chromium.googlesource.com/chromium/src/+/main/net/docs/proxy.md" },
	pwCi: { title: "Playwright Docs: Continuous Integration", url: "https://playwright.dev/docs/ci" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "chromium-custom-command-line-flags-guide",
		date: "2026-12-31",
		relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
		relatedTools: ["browserscan", "creepjs", "playwright"],
		sources: [src.chromiumSwitches, src.chromiumSrc, src.easybr],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "chromium-doh-dns-prefetch-proxy-leak-architecture", "chromium-intl-icu-timezone-override-internals"],
		copy: {
			en: {
				title: "Chromium Command-Line Flags Guide",
				description: "Engineering guide to Chromium command-line switches (content_switches.cc), per-profile flag isolation, security trade-offs, and legacy flag pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium defines core switches inside `content/public/common/content_switches.cc`. Passing dangerous flags globally (`--no-sandbox`, `--disable-web-security`) weakens security and stands out clearly. Scope clean flags strictly per isolated `--user-data-dir` and verify timezone/language parity inside [Timezone & Language Checker](/en/tools/timezone-language-checker/).",
				sections: [
					{
						heading: "Threat model: why sloppy launch flags break security & realism",
						body: "Developers frequently assemble giant launch-flag arrays copied from decade-old blog posts. Deprecated or overly aggressive flags (`--disable-web-security`, `--allow-running-insecure-content`, global `--no-sandbox`) strip vital browser security boundaries while creating an unusual runtime signature that ordinary retail Chrome never exhibits."
					},
					{
						heading: "Real Chromium source chain: content_switches.cc",
						body: "Most browser-to-renderer startup options are declared inside `content/public/common/content_switches.cc` (and product-level flags in `chrome/common/chrome_switches.cc`). When the browser process spawns a renderer or utility process, it selectively forwards allowlisted switches across process boundaries so sandboxed renderers obey the intended policy without inheriting unrelated host arguments."
					},
					{
						heading: "Clean reproducible per-profile launch command",
						body: "```bash\n# Minimal clean per-profile launch with scoped locale, timezone & WebRTC policy\nTZ=\"America/New_York\" google-chrome \\\n  --user-data-dir=\"$HOME/.profiles/clean-01\" \\\n  --lang=en-US \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Pasting 30+ legacy Chrome switches blindly | Deprecated flags silently do nothing or trigger yellow infobars | Audit every switch against `content_switches.cc` and keep launch args minimal |\n| Using `--no-sandbox` on desktop workstations | Disables Chromium's primary exploit containment boundary | Reserve strictly for constrained CI containers with proper OS isolation |\n| Changing `--lang` without aligning `TZ` & proxy exit | Leaves HTTP/Intl timezone contradicting browser language | Test live parity via [Timezone & Language Checker](/en/tools/timezone-language-checker/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Verify the exact runtime result of your launch command inside [Timezone & Language Checker](/en/tools/timezone-language-checker/), [WebRTC Leak Test](/en/tools/webrtc-leak-test/), and [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/). Teams preferring clean GUI-managed per-profile configurations without maintaining brittle flag scripts can compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-custom-command-line-flags-guide) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Where are Chromium's core command-line switches defined?", answer: "Core browser/renderer switches live in content/public/common/content_switches.cc, with Chrome UI switches in chrome/common/chrome_switches.cc." },
					{ question: "Why should I avoid copying giant lists of Chrome launch flags?", answer: "Many old flags are deprecated, trigger visible warning banners, weaken sandboxing, or create unusual browser states." },
					{ question: "Is --no-sandbox safe for everyday browsing or multi-account profiles?", answer: "No. --no-sandbox removes Chromium's core renderer isolation boundary and should never be used for normal web browsing." },
					{ question: "Where can I verify my --lang and TZ launch flags live?", answer: "Open BrowserHub's Timezone & Language Leak Checker to verify Intl timezone, UTC offset, navigator.languages, and HTTP Accept-Language together." }
				]
			},
			"zh-cn": {
				title: "Chromium 自定义启动参数开发与多开隔离指南",
				description: "深入 content_switches.cc 拆解启动参数跨进程传递、安全风险边界与多开传参隔离，修正滥用 --no-sandbox 与老旧参数堆砌误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 核心启动开关定义在 `content/public/common/content_switches.cc`。盲目堆砌 `--no-sandbox`、`--disable-web-security` 等危险或废弃参数既破坏安全边界又暴露异常特征。建议按独立 `--user-data-dir` 最小化传参，并用[时区与语言一致性检测](/zh-cn/tools/timezone-language-checker/)验证生效。",
				sections: [
					{
						heading: "威胁模型：盲目复制老旧启动参数的安全与特征风险",
						body: "许多教程把十几年前收集的二三十个 Chrome 启动参数一股脑塞进脚本里。像 `--disable-web-security`、全局 `--no-sandbox` 或早已废弃的实验开关，不仅会拆除渲染器沙盒防护，还会在控制台和浏览器界面暴露明显异于普通桌面 Chrome 的状态。"
					},
					{
						heading: "Chromium 真实源码链路：content_switches.cc",
						body: "绝大多数核心参数声明在 `content/public/common/content_switches.cc`（桌面产品级开关位于 `chrome/common/chrome_switches.cc`）。浏览器主进程派生渲染器或工具进程时，会按白名单转发必要的开关，从而保证沙盒进程只继承最小必要策略。"
					},
					{
						heading: "可复现的最小化干净启动命令",
						body: "```bash\nTZ=\"America/New_York\" google-chrome \\\n  --user-data-dir=\"$HOME/.profiles/clean-01\" \\\n  --lang=en-US \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 照抄 30+ 个老旧 Chrome 启动参数 | 很多开关已失效或弹出安全警示横幅 | 对照 `content_switches.cc` 核实，保持参数精简 |\n| 在日常桌面端强加 `--no-sandbox` | 彻底移除渲染器漏洞隔离防线 | 仅限受控容器 CI 环境配合系统隔离使用 |\n| 只加 `--lang` 不对齐 `TZ` 与代理地区 | 导致时区、偏移量与语言明显矛盾 | 用[时区语言检测](/zh-cn/tools/timezone-language-checker/)复核 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "启动后立即前往[时区与语言一致性检测](/zh-cn/tools/timezone-language-checker/)、[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)与[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)核查实际生效结果。想告别繁琐命令行脚本，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-custom-command-line-flags-guide)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chromium 的核心启动开关定义在哪个文件？", answer: "核心开关位于 content/public/common/content_switches.cc，桌面端产品级开关位于 chrome/common/chrome_switches.cc。" },
					{ question: "为什么不要盲目堆砌大量启动参数？", answer: "废弃参数不仅无效，还可能触发警告提示、削弱沙盒安全并让浏览器显得与常规用户环境不同。" },
					{ question: "日常多开环境可以加 --no-sandbox 吗？", answer: "不可以。--no-sandbox 会移除 Chromium 最核心的渲染沙盒隔离机制，带来极高安全风险。" },
					{ question: "哪里免费核验 --lang 和 TZ 启动参数是否生效？", answer: "直接打开 BrowserHub 的时区与语言一致性检测工具即可并排验证 Intl 时区、UTC 偏移与 Accept-Language。" }
				]
			}
		}
	},
	{
		slug: "chromium-screen-dpr-hardware-concurrency-consistency",
		date: "2026-12-31",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "multilogin"],
		relatedTools: ["browserscan", "creepjs", "browserleaks"],
		sources: [src.mdnScreen, src.mdnDeviceMem, src.chromiumSrc, src.easybr],
		relatedGuides: ["webgl-unmasked-renderer-angle-swiftshader-guide", "chromium-web-worker-service-worker-fingerprint-parity", "chromium-canvas-webgl-fingerprint-source-architecture"],
		copy: {
			en: {
				title: "Chromium Screen, DPR & Hardware Parity",
				description: "Engineering guide to keeping Screen geometry, devicePixelRatio, deviceMemory, hardwareConcurrency, and GPU renderer mutually consistent in Chromium.",
				category: "Chromium engineering",
				content: "TL;DR: Hardware-fingerprint audits never read one number in isolation. They cross-check `window.screen`, `devicePixelRatio` (DPR), `navigator.deviceMemory`, `navigator.hardwareConcurrency`, and the reported WebGL GPU tier together — plus confirm parity inside Web Workers. Verify your live profile vector inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/).",
				sections: [
					{
						heading: "Threat model: impossible hardware combinations",
						body: "Individually plausible numbers become glaring contradictions when combined poorly: for example claiming a mobile `390×844` viewport with `devicePixelRatio: 1` and a desktop RTX GPU, or declaring `deviceMemory: 0.5` alongside `hardwareConcurrency: 64`. Consistency checks evaluate the entire hardware profile vector as a coherent physical device."
					},
					{
						heading: "Real Chromium source chain: Screen & Navigator hardware APIs",
						body: "- **`third_party/blink/renderer/core/frame/screen.cc`**: Exposes `width`, `height`, `availWidth`, `availHeight`, and `colorDepth`.\n- **`window.devicePixelRatio`**: Ties display scaling to OS DPI and Retina/HiDPI settings.\n- **`navigator.hardwareConcurrency` & `navigator.deviceMemory`**: Exposed on both `Window` and `WorkerNavigator`, bucketed for coarse privacy bounds (`deviceMemory` returns powers of 2 capped at `8`)."
					},
					{
						heading: "Reproducible hardware vector inspection snippet",
						body: "```javascript\nconsole.log({\n  screen: `${screen.width}x${screen.height} (avail ${screen.availWidth}x${screen.availHeight})`,\n  dpr: window.devicePixelRatio,\n  cores: navigator.hardwareConcurrency,\n  memoryGB: navigator.deviceMemory,\n  touchPoints: navigator.maxTouchPoints\n});\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Picking random `deviceMemory` values like `16` or `32` | Chromium intentionally caps `navigator.deviceMemory` at `8` | Respect real browser bucketing (`0.25, 0.5, 1, 2, 4, 8`) |\n| Changing `screen.width` without matching `availWidth` / `innerWidth` | Impossible geometries (`innerWidth > screen.width`) stand out immediately | Keep screen, avail, outer/inner dimensions, and DPR physically realistic |\n| Overriding `hardwareConcurrency` only on `window` | Workers still expose the real host CPU core count | Ensure parity across Window and Workers via [BrowserScan Alternative](/en/tools/browserscan-alternative/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Check your full hardware, GPU, screen, and Worker vector inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [CreepJS Alternative](/en/tools/creepjs-alternative/). For teams needing coherent device profiles per account without hand-crafting combinations, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-screen-dpr-hardware-concurrency-consistency) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Why does navigator.deviceMemory never report 16 or 32 GB in Chrome?", answer: "By specification and privacy design, Chromium coarsens and caps navigator.deviceMemory at 8 GB to limit hardware fingerprinting precision." },
					{ question: "What is a classic screen geometry contradiction?", answer: "Reporting an innerWidth larger than screen.width, or pairing mobile viewport dimensions with a desktop GPU renderer and DPR = 1." },
					{ question: "Is hardwareConcurrency readable inside Web Workers?", answer: "Yes. DedicatedWorkers expose navigator.hardwareConcurrency directly, catching main-thread-only JS overrides." },
					{ question: "Where can I inspect my full hardware profile vector free?", answer: "Open BrowserHub's BrowserScan 8-in-1 Alternative to check screen, DPR, cores, memory, WebGL, and Worker parity." }
				]
			},
			"zh-cn": {
				title: "Chromium 屏幕、DPR 与硬件核心数联动一致性",
				description: "解析 screen.cc、devicePixelRatio、deviceMemory（上限 8GB）与 hardwareConcurrency 如何与 GPU 档次保持物理自洽。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：硬件指纹审计从不孤立看单一数值，而是交叉校验 `window.screen`、`devicePixelRatio`（DPR）、`navigator.deviceMemory`（规范封顶 `8`）、`navigator.hardwareConcurrency` 与 WebGL GPU 档次，并核查 Worker 线程一致性。建议直接在[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)实测。",
				sections: [
					{
						heading: "威胁模型：荒谬的硬件参数组合如何瞬间暴露",
						body: "单独看都很正常的数值，一旦随机拼接就会漏洞百出——例如宣称移动端 `390×844` 视口却搭配 `DPR = 1` 与桌面独显，或者填出 `deviceMemory: 16`（违反规范封顶值 `8`）。风控评估的是整台设备画像的物理合理性。"
					},
					{
						heading: "Chromium 真实源码链路：Screen 与 Navigator 硬件接口",
						body: "- **`third_party/blink/renderer/core/frame/screen.cc`**：输出 `width`、`height`、`availWidth`、`availHeight` 与色深。\n- **`window.devicePixelRatio`**：反映系统缩放比与 HiDPI/Retina 设置。\n- **`navigator.hardwareConcurrency` 与 `navigator.deviceMemory`**：主窗口与 `WorkerNavigator` 均可读取，且 `deviceMemory` 按规范仅返回 2 的幂次并封顶为 `8`。"
					},
					{
						heading: "可复现的只读硬件向量自检脚本",
						body: "```javascript\nconsole.log({\n  screen: `${screen.width}x${screen.height} (avail ${screen.availWidth}x${screen.availHeight})`,\n  dpr: window.devicePixelRatio,\n  cores: navigator.hardwareConcurrency,\n  memoryGB: navigator.deviceMemory,\n  touchPoints: navigator.maxTouchPoints\n});\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 随手填 `deviceMemory = 16` 或 `32` | 真实 Chrome 严格封顶为 `8` | 遵守标准桶值（`0.25, 0.5, 1, 2, 4, 8`） |\n| 改 `screen.width` 不改 `availWidth` / 窗口大小 | 出现 `innerWidth > screen.width` 的不可能几何关系 | 保持屏幕、可用区、窗口与 DPR 物理自洽 |\n| 只在主窗口改写 `hardwareConcurrency` | Worker 子线程仍返回真实 CPU 核心数 | 在[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/)联查五上下文 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "前往[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查完整硬件与 Worker 矩阵。如需开箱即用的自洽多账号设备环境，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-screen-dpr-hardware-concurrency-consistency)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "为什么 Chrome 里 navigator.deviceMemory 永远不会显示 16 或 32？", answer: "按规范与隐私保护设计，Chromium 会对内存值粗化分桶并封顶在 8 GB。" },
					{ question: "最常见的屏幕尺寸矛盾是什么？", answer: "如 innerWidth 大于 screen.width，或移动端分辨率搭配桌面 GPU 与 DPR=1。" },
					{ question: "Web Worker 里也能读取 hardwareConcurrency 吗？", answer: "可以。DedicatedWorker 直接暴露该属性，专抓只修改主窗口的 JS 补丁。" },
					{ question: "哪里免费检查自己的硬件画像是否自洽？", answer: "打开 BrowserHub 的 BrowserScan 8 合 1 替代即可一次查看屏幕、DPR、核心数、内存与显卡指标。" }
				]
			}
		}
	},
	{
		slug: "chromium-geolocation-media-devices-permission-isolation",
		date: "2026-12-31",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "browserleaks", "creepjs"],
		sources: [src.chromiumPerms, src.mdnPermissions, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-profile-isolation-cookie-encryption-architecture", "browser-profile-permissions", "chromium-intl-icu-timezone-override-internals"],
		copy: {
			en: {
				title: "Chromium Geolocation & Media Permissions",
				description: "Engineering guide to Chromium permissions (components/permissions/), geolocation/camera/mic device enumeration, per-profile isolation, and API pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium stores per-origin permission grants (`geolocation`, `notifications`, `camera`, `microphone`) per isolated `Profile` under `components/permissions/`. Returning contradictory `Permissions.query()` states or leaking empty media device lists stands out during integrity checks. Audit your live signals inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/).",
				sections: [
					{
						heading: "Threat model: permission states & device enumeration tells",
						body: "Even before a user clicks Allow or Block, sites can call `navigator.permissions.query()` and `navigator.mediaDevices.enumerateDevices()` silently. Returning impossible combinations — such as `Notification.permission === 'denied'` while `permissions.query({ name: 'notifications' })` reports `'prompt'` — flags clumsy JS overrides instantly."
					},
					{
						heading: "Real Chromium source chain: components/permissions/",
						body: "- **`components/permissions/`**: Persists per-origin grants, blocks, and embargo timers inside each profile's `Preferences` file.\n- **`media/device_monitors/`**: Discovers connected audio/video input IDs scoped to the OS hardware stack.\n- **Per-profile isolation**: Separate `--user-data-dir` paths ensure a permission granted inside Account A never leaks into Account B."
					},
					{
						heading: "Reproducible read-only permissions check snippet",
						body: "```javascript\n(async () => {\n  const notifStatus = await navigator.permissions?.query?.({ name: 'notifications' });\n  const devs = await navigator.mediaDevices?.enumerateDevices?.();\n  console.log({\n    notificationApi: Notification.permission,\n    permissionsQuery: notifStatus?.state,\n    mediaCounts: devs?.map(d => d.kind)\n  });\n})();\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Mocking `Notification.permission` without `Permissions.query` | Immediate mismatch between the two APIs | Keep both APIs derived from the real profile permission store |\n| Sharing one profile across tasks with blanket `geolocation` allows | Leaks physical location and cross-account origin grants | Keep geolocation set to prompt/deny per isolated `--user-data-dir` |\n| Faking zero devices on desktop profiles | Real laptops normally expose placeholder device entries (without labels until granted) | Verify expected device shapes inside [BrowserScan Alternative](/en/tools/browserscan-alternative/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Cross-check permissions, media devices, timezone, and IP signals inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [Browser Profile Permissions guide](/en/guides/browser-profile-permissions/). Teams needing clean per-account permission separation can review [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-geolocation-media-devices-permission-isolation) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Where does Chromium manage per-origin permissions?", answer: "Core permission storage, prompt UI coordination, and embargo rules live under components/permissions/." },
					{ question: "Why does Notification.permission mismatch permissions.query()?", answer: "Naive stealth or test scripts frequently override only one API, leaving the two reporting contradictory states." },
					{ question: "Are geolocation permissions shared between separate --user-data-dir profiles?", answer: "No. Each isolated UserDataDir keeps its own independent Preferences file and permission grants." },
					{ question: "Can websites list audio/video device counts without asking permission?", answer: "Yes. enumerateDevices() returns device kinds (typically with blank labels until mic/camera access is granted)." }
				]
			},
			"zh-cn": {
				title: "Chromium 地理位置与媒体设备权限隔离架构",
				description: "深入 components/permissions/ 与 media/device_monitors/ 拆解权限查询一致性、媒体设备枚举与多开 Profile 隔离最佳实践。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 在 `components/permissions/` 下按独立 `Profile` 存储各站点权限状态。如果 `Notification.permission` 与 `navigator.permissions.query()` 返回结果矛盾，或权限在不同账号间串用，都会立刻暴露异常。请结合[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)现场核查。",
				sections: [
					{
						heading: "威胁模型：静默权限查询与设备枚举矛盾",
						body: "即便用户从未点击“允许”或“拒绝”，网页仍可静默调用 `navigator.permissions.query()` 与 `navigator.mediaDevices.enumerateDevices()`。若脚本篡改不当导致 `Notification.permission === 'denied'` 而 `permissions.query` 仍返回 `'prompt'`，风控脚本会立刻判定为异常改写。"
					},
					{
						heading: "Chromium 真实源码链路：components/permissions/",
						body: "- **`components/permissions/`**：按站点 Origin 持久化授权/拒绝记录，写入各环境独立 `Preferences`。\n- **`media/device_monitors/`**：读取系统音视频设备类型列表（未授权前隐去具体标签名）。\n- **环境级隔离**：独立 `--user-data-dir` 可确保账号 A 的权限授权绝不会泄漏到账号 B。"
					},
					{
						heading: "可复现的只读权限一致性探测脚本",
						body: "```javascript\n(async () => {\n  const notifStatus = await navigator.permissions?.query?.({ name: 'notifications' });\n  const devs = await navigator.mediaDevices?.enumerateDevices?.();\n  console.log({\n    notificationApi: Notification.permission,\n    permissionsQuery: notifStatus?.state,\n    mediaCounts: devs?.map(d => d.kind)\n  });\n})();\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只改 `Notification.permission` 漏掉 `Permissions.query` | 两个 API 返回状态直接冲突 | 让两者同源于真实 Profile 权限存储 |\n| 全局永久开启地理位置授权 | 暴露物理位置并跨任务串用权限 | 按独立 `--user-data-dir` 默认保持询问/拒绝 |\n| 把设备列表强行清空为空数组 | 与正常桌面笔记本默认表现不同 | 在[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/)复核真实形态 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)核查权限、媒体设备与时区一致性，并延伸阅读[浏览器 Profile 权限指南](/zh-cn/guides/browser-profile-permissions/)。需要开箱即用的独立权限隔离，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-geolocation-media-devices-permission-isolation)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chromium 哪个目录管理站点权限？", answer: "核心权限存储与状态管理位于 components/permissions/，按每个独立 Profile 的 Preferences 文件隔离。" },
					{ question: "为什么 Notification.permission 会与 permissions.query 冲突？", answer: "常见于只覆盖了单一 API 的粗糙 JS 伪装或测试 Mock，导致双端返回值不一致。" },
					{ question: "独立 --user-data-dir 会共享地理位置授权吗？", answer: "不会。每个物理目录都有彼此独立的权限记录。" },
					{ question: "未授权麦克风/摄像头时网页能看到设备数量吗？", answer: "可以。enumerateDevices() 仍会返回设备类型计数，只是具体名称标签通常为空。" }
				]
			}
		}
	},
	{
		slug: "undetected-chromedriver-vs-patchright-vs-nodriver-internals",
		date: "2026-12-31",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["creepjs", "browserscan", "selenium", "playwright"],
		sources: [src.chromedriver, src.patchright, src.nodriver, src.easybr],
		relatedGuides: ["patchright-vs-rebrowser-patches-cdp-internals", "selenium-browser-fingerprint-detection-fix", "playwright-stealth-guide-2026"],
		copy: {
			en: {
				title: "undetected-chromedriver vs Patchright",
				description: "2026 internals comparison of undetected-chromedriver (chrome/test/chromedriver/), Patchright, and nodriver across WebDriver artifacts and CDP leaks.",
				category: "Chromium engineering",
				content: "TL;DR: Legacy `undetected-chromedriver` patches the `chromedriver` binary to remove `cdc_*` globals (`chrome/test/chromedriver/`), whereas modern **Patchright** and **nodriver** drop WebDriver entirely and address Chromium CDP `Runtime.enable` leaks directly. Verify any live setup inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Threat model: WebDriver binaries vs modern CDP forensics",
						body: "Historically, Selenium sessions leaked unmistakable ChromeDriver signatures (`$cdc_*` globals, `navigator.webdriver = true`). Patching those markers worked years ago. In 2026, anti-bot stacks inspect deeper DevTools Protocol side effects (`Runtime.enable`), Client Hints parity, Worker contexts, and network TLS/HTTP2 consistency — areas where patched ChromeDriver binaries often fall behind."
					},
					{
						heading: "Architecture comparison: three automation layers",
						body: "| Tool | Underlying protocol | Binary patching | CDP `Runtime.enable` | Maintenance trade-off |\n| --- | --- | --- | --- | --- |\n| `undetected-chromedriver` | Selenium WebDriver (`chrome/test/chromedriver/`) | Patches `cdc_` strings in ChromeDriver binary | Still uses standard CDP layers | Breaks easily on Chrome major updates |\n| `Patchright` | Playwright Chromium driver fork | Driver-level protocol fixes | Avoids default `Runtime.enable` | Chromium-only; active driver maintenance |\n| `nodriver` | Direct async CDP (no WebDriver/Selenium) | None (launches browser directly) | Minimal / avoids driver defaults | Smaller ecosystem than Playwright |"
					},
					{
						heading: "Reproducible leak audit checklist",
						body: "```bash\n# After launching your test session, visit all three BrowserHub probes:\n# 1) https://browserhub.co/en/tools/creepjs-alternative/      (CDP + prototype lies)\n# 2) https://browserhub.co/en/tools/user-agent-parser/       (UA-CH & HeadlessChrome)\n# 3) https://browserhub.co/en/tools/browserscan-alternative/ (WebRTC, DNS & TLS/JA4)\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Relying strictly on `undetected-chromedriver` for new 2026 projects | WebDriver binary hacks lag behind CDP & `Runtime.enable` probes | Evaluate `Patchright`, `nodriver`, or Camoucat for authorized automation |\n| Running Selenium with unpatched `HeadlessChrome` UA | Immediately caught by UA-CH and Client Hints checks | Audit live headers in [User Agent Parser](/en/tools/user-agent-parser/) |\n| Ignoring proxy IP reputation & WebRTC UDP leaks | Driver patches never mask datacenter ASNs or ISP UDP candidates | Combine with [BrowserScan Alternative](/en/tools/browserscan-alternative/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Test your exact build live inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) and read [Selenium Browser Fingerprint Detection Fix](/en/guides/selenium-browser-fingerprint-detection-fix/) plus [Patchright vs rebrowser-patches](/en/guides/patchright-vs-rebrowser-patches-cdp-internals/). For persistent multi-account logins with GUI isolation, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=undetected-chromedriver-vs-patchright-vs-nodriver-internals) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What does undetected-chromedriver actually modify?", answer: "It patches compiled chromedriver binaries (built from chrome/test/chromedriver/) to rename or strip revealing cdc_* markers." },
					{ question: "Why did teams migrate from undetected-chromedriver to Patchright or nodriver?", answer: "Modern detection inspects CDP Runtime.enable, Worker parity, and protocol behavior where removing cdc_* alone is no longer sufficient." },
					{ question: "Does nodriver use Selenium or ChromeDriver?", answer: "No. nodriver talks directly to Chromium over asynchronous CDP without spawning ChromeDriver." },
					{ question: "Where can I test my automation session for CDP leaks free?", answer: "Open BrowserHub's CreepJS Lie & CDP Detector directly inside the automated browser window." }
				]
			},
			"zh-cn": {
				title: "undetected-chromedriver vs Patchright vs nodriver",
				description: "深度横评 chrome/test/chromedriver/、undetected-chromedriver、Patchright 与 nodriver 的协议补丁层差异与 2026 选型建议。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：传统 `undetected-chromedriver` 通过修改 `chromedriver` 二进制抹除 `cdc_*` 残留（源码源于 `chrome/test/chromedriver/`），而现代 **Patchright** 与 **nodriver** 直接脱离 WebDriver 层并针对 CDP `Runtime.enable` 做协议级优化。建议在[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)实测验收。",
				sections: [
					{
						heading: "威胁模型：二进制字符修补 vs 现代 CDP 取证",
						body: "早期 Selenium 会话主要暴露 `$cdc_*` 变量与 `navigator.webdriver = true`，修补 ChromeDriver 二进制就能应付大部分检测。但在 2026 年，风控还会进一步检查 CDP `Runtime.enable`、Client Hints 一致性、Worker 线程与 TLS/HTTP2 协议特征，单靠改二进制字符已力不从心。"
					},
					{
						heading: "三大路线架构对比",
						body: "| 工具 | 底层协议 | 修补方式 | CDP `Runtime.enable` | 维护权衡 |\n| --- | --- | --- | --- | --- |\n| `undetected-chromedriver` | Selenium WebDriver | 修改 ChromeDriver 二进制 `cdc_` 标记 | 仍暴露标准 CDP 层 | Chrome 大版本升级易失效 |\n| `Patchright` | Playwright 驱动分支 | 驱动层协议修补 | 规避默认开启 | 仅限 Chromium |\n| `nodriver` | 直连异步 CDP（无 WebDriver） | 不依赖 ChromeDriver | 精简/绕开默认驱动层 | 生态小于 Playwright |"
					},
					{
						heading: "可复现的实测验收顺序",
						body: "```bash\n# 依次在待测会话中打开 BrowserHub 三大探针：\n# 1) https://browserhub.co/zh-cn/tools/creepjs-alternative/\n# 2) https://browserhub.co/zh-cn/tools/user-agent-parser/\n# 3) https://browserhub.co/zh-cn/tools/browserscan-alternative/\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 新项目仍首选 `undetected-chromedriver` | 难应对 `Runtime.enable` 与跨上下文校验 | 评估 `Patchright`、`nodriver` 或 Camoucat |\n| 无头模式保留 `HeadlessChrome` UA | UA-CH 与请求头校验瞬间拦截 | 用[UA 解析器](/zh-cn/tools/user-agent-parser/)排查 |\n| 以为驱动补丁能解决代理信誉与 WebRTC | 不影响出口 ASN 与 UDP 穿透 | 联动[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/)复核 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)现场验证，并接续阅读[Selenium 指纹泄漏修复指南](/zh-cn/guides/selenium-browser-fingerprint-detection-fix/)与[Patchright vs rebrowser-patches](/zh-cn/guides/patchright-vs-rebrowser-patches-cdp-internals/)。多账号 GUI 隔离可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=undetected-chromedriver-vs-patchright-vs-nodriver-internals)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "undetected-chromedriver 实际修改了什么？", answer: "它修改基于 chrome/test/chromedriver/ 构建的 chromedriver 二进制文件，重命名或抹除可识别的 cdc_* 特征。" },
					{ question: "为什么越来越多团队转向 Patchright 或 nodriver？", answer: "因为现代检测深入到了 CDP Runtime.enable 与跨上下文层面，只删 cdc_* 已经不够。" },
					{ question: "nodriver 还依赖 Selenium 或 ChromeDriver 吗？", answer: "不依赖。nodriver 直接通过异步 CDP 与 Chromium 通信。" },
					{ question: "哪里免费测试当前自动化会话的 CDP 泄漏？", answer: "直接在待测浏览器窗口打开 BrowserHub 的 CreepJS 测谎与 CDP 检测工具。" }
				]
			}
		}
	},
	{
		slug: "chromium-socks5-http-proxy-auth-tunnel-design",
		date: "2026-12-31",
		relatedBrowsers: ["easybr", "adspower", "gologin", "octo-browser"],
		relatedTools: ["browserscan", "dnsleaktest", "browserleaks"],
		sources: [src.chromiumProxy, src.chromiumProxyDoc, src.easybr],
		relatedGuides: ["proxy-format-converter-cidr-checker", "chromium-doh-dns-prefetch-proxy-leak-architecture", "configure-socks5-proxy"],
		copy: {
			en: {
				title: "Chromium SOCKS5 & HTTP Proxy Auth Design",
				description: "Engineering guide to Chromium net/proxy_resolution/, per-profile SOCKS5/HTTP proxy binding, credential auth limits, and local relay tunnel design.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium's `--proxy-server` flag (implemented in `net/proxy_resolution/`) does not accept inline `user:pass@` credentials reliably for SOCKS5 or headless automation. Clean multi-profile systems bind each isolated `UserDataDir` to a dedicated loopback relay tunnel (or MV3 auth handler) handling upstream authentication securely. Normalize proxy lists offline in our [Proxy Format Converter](/en/tools/proxy-format-converter/).",
				sections: [
					{
						heading: "Threat model: leaked credentials & unproxied fallback traffic",
						body: "Putting raw proxy passwords inside command-line flags exposes credentials to OS process listings (`ps aux`), crash dumps, and shell histories. Worse, when a proxy fails without fail-closed rules, browsers can fall back silently to direct ISP egress — linking sensitive accounts immediately."
					},
					{
						heading: "Real Chromium source chain: net/proxy_resolution/",
						body: "Chromium resolves proxy rules, PAC scripts, and fail-closed bypass logic inside `net/proxy_resolution/`. Each `NetworkContext` (scoped per isolated profile) maintains its own proxy configuration and connection pool so Account A's socket pool never reuses Account B's authenticated tunnel."
					},
					{
						heading: "Reproducible proxy normalization & remote-DNS test",
						body: "```bash\n# Verify upstream SOCKS5 proxy with remote DNS resolution (no local leak)\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n\n# Convert host:port:user:pass lists offline without uploading credentials:\n# https://browserhub.co/en/tools/proxy-format-converter/\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Passing `socks5://user:pass@host:port` directly to Chrome | Chromium does not natively support SOCKS5 inline CLI auth | Use a local loopback relay per profile forwarding auth upstream safely |\n| Logging proxy passwords in plaintext CLI args / repos | Visible in `ps aux`, CI logs & git history | Inject secrets via env/vault or ephemeral loopback relay |\n| Skipping DNS & WebRTC checks after connecting a proxy | Local DNS or UDP STUN bypasses TCP proxy rules | Pair with `--host-resolver-rules` and test in [DNS Leak Test](/en/tools/dns-leak-test/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Clean and convert bulk proxy formats locally with zero uploads in [Proxy Format Converter](/en/tools/proxy-format-converter/) and check speed/purity in [Proxy Speed Test](/en/tools/proxy-speed-test/) and [IP Purity Check](/en/tools/ip-purity-check/). Teams needing built-in per-profile authenticated proxy binding can compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-socks5-http-proxy-auth-tunnel-design) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Does Chromium natively support socks5://user:pass@host:port on the command line?", answer: "No. Inline SOCKS5 credentials are not reliably supported via --proxy-server; use a local loopback relay or profile-level proxy manager." },
					{ question: "Where does Chromium implement proxy resolution rules?", answer: "Core proxy parsing, PAC evaluation, and network-context routing live inside net/proxy_resolution/." },
					{ question: "Why shouldn't proxy passwords be passed raw on the CLI?", answer: "Command-line arguments are readable by OS process inspection tools, crash logs, and terminal histories." },
					{ question: "Where can I convert proxy formats safely without uploading passwords?", answer: "Use BrowserHub's zero-upload local Proxy Format Converter inside browser memory." }
				]
			},
			"zh-cn": {
				title: "Chromium SOCKS5 与 HTTP 代理鉴权隧道设计",
				description: "基于 net/proxy_resolution/ 拆解多开 Profile 绑定独立 SOCKS5/HTTP 代理、鉴权限制、本地回环中转隧道与防泄漏规范。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 的 `--proxy-server` 参数（位于 `net/proxy_resolution/`）并不原生稳定支持命令行内嵌 `socks5://user:pass@` 鉴权。规范工程方案是为每个独立 `UserDataDir` 分配本地回环中转隧道（或受控鉴权处理）并做到失败关闭。批量转换请用零上传的[代理格式转换器](/zh-cn/tools/proxy-format-converter/)。",
				sections: [
					{
						heading: "威胁模型：凭据明文泄漏与直连回退风险",
						body: "把代理账号密码直接拼进启动命令行，不仅会在 `ps aux`、崩溃报告与终端历史中明文暴露，而且当代理意外断连且未配置 fail-closed 策略时，浏览器可能静默直连真实宽带，瞬间造成多账号关联。此外，在多人协作或 CI/CD 环境中，硬编码的代理凭据一旦进入日志系统或构建产物，还会引发持续性的带宽盗用与 IP 信誉污染风险。"
					},
					{
						heading: "Chromium 真实源码链路：net/proxy_resolution/",
						body: "Chromium 的代理规则解析、PAC 脚本与绕过列表收敛于 `net/proxy_resolution/`。每个独立 Profile 对应的 `NetworkContext` 拥有独立的连接池、DNS 缓存与代理配置，确保账号 A 与账号 B 的长连接绝不混用。对于需要用户名和密码认证的 HTTP 代理，浏览器依赖 `Proxy-Authorization` 握手；而 SOCKS5 代理在命令行 `--proxy-server` 参数中缺乏稳定内嵌鉴权机制，工程上必须通过本地回环中转服务把凭据隔离在进程外，并配合 `fail-closed` 规则阻止代理异常时回退到直连网卡。"
					},
					{
						heading: "可复现的远端 DNS 代理验证命令",
						body: "```bash\n# 通过远端代理解析验证出口 IP 与类型（避免本地 DNS 泄漏）\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n\n# 校验 HTTP/HTTPS 代理链路是否正常返回状态与出口信息\ncurl -sS -x http://127.0.0.1:8080 https://browserhub.co/fpapi/echo | jq '.ip, .cfCountry'\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 直接传 `socks5://user:pass@host:port` 给 Chrome | Chromium 不支持 CLI 内嵌 SOCKS5 账号密码 | 为每个环境挂本地回环中转隧道安全转发鉴权 |\n| 在命令行或代码仓库明文写代理密码 | 极易从进程表与日志外泄 | 使用本地内存/环境变量与最小权限管理 |\n| 挂完代理忽略 DNS 与 WebRTC 验证 | 本地解析与 UDP STUN 依然泄漏真实 IP | 搭配 `--host-resolver-rules` 与[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "使用纯本地零上传的[代理格式转换器](/zh-cn/tools/proxy-format-converter/)清洗代理清单，再用[代理测速工具](/zh-cn/tools/proxy-speed-test/)和[IP 纯净度检测](/zh-cn/tools/ip-purity-check/)验收出口。如需开箱即用的环境级带鉴权代理绑定，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-socks5-http-proxy-auth-tunnel-design)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chrome 命令行支持直接写 socks5://user:pass@host:port 吗？", answer: "不支持稳定鉴权。工程上通常使用本地回环中转隧道或内置代理管理客户端处理上游账号密码。" },
					{ question: "Chromium 哪个目录管理代理路由规则？", answer: "核心实现位于 net/proxy_resolution/，按每个独立 Profile 的 NetworkContext 隔离连接池。" },
					{ question: "为什么不要把代理密码直接放进启动命令行？", answer: "命令行参数可能被系统进程列表、日志采集或终端历史明文记录，存在泄漏风险。" },
					{ question: "哪里可以安全地批量转换代理格式？", answer: "直接使用 BrowserHub 纯本地零上传的代理格式转换器，密码不经过任何后端。" }
				]
			}
		}
	},
	{
		slug: "fingerprint-browser-qa-regression-pipeline",
		date: "2026-12-31",
		relatedBrowsers: ["easybr", "camoufox", "adspower", "gologin"],
		relatedTools: ["browserscan", "creepjs", "playwright"],
		sources: [src.pwCi, src.chromiumSrc, src.easybr],
		relatedGuides: ["maintain-dual-chromium-kernels-patches", "build-chromium-from-source-gn-args-guide", "browser-fingerprint-testing-checklist"],
		copy: {
			en: {
				title: "Fingerprint Browser QA & CI Pipeline",
				description: "Build a repeatable release QA regression gate for fingerprint browsers: CreepJS lie checks, 8-in-1 baseline JSON diffs, WebRTC/DNS checks, and CI gates.",
				category: "Chromium engineering",
				content: "TL;DR: Shipping any Chromium patch or browser update without an automated fingerprint regression gate guarantees silent leaks in production. Build a simple 4-stage CI checklist: **Prototype/CDP audit** (`creepjs-alternative`) → **8-in-1 baseline JSON diff** (`browserscan-alternative`) → **Canvas dual-render noise check** → **WebRTC/DNS/Timezone egress parity**.",
				sections: [
					{
						heading: "Threat model: silent regressions after upstream updates",
						body: "Most severe fingerprint or privacy leaks are not caused by initial design errors — they appear silently weeks later after an upstream Chromium milestone bump, an updated ANGLE/Skia library, a new Chrome flag deprecation, or a minor OS security patch shifts a single API surface."
					},
					{
						heading: "Four-stage QA regression pipeline",
						body: "| Stage | What it verifies | Pass criterion | BrowserHub reference lab |\n| --- | --- | --- | --- |\n| 1. Lie & CDP audit | Native code, descriptors, `Runtime.enable`, Worker parity | Zero unexpected `TAMPERED` lies | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| 2. 8-in-1 snapshot | IP, WebRTC, DNS, Canvas/WebGL/Audio, TLS/JA4 | Matches archived milestone JSON | [BrowserScan Alternative](/en/tools/browserscan-alternative/) |\n| 3. Dual-render noise | Canvas #1 vs #2 pixel diff & GPU string | Deterministic hash, expected GPU | [Canvas Fingerprint Test](/en/tools/canvas-fingerprint-test/) |\n| 4. Locale & egress | `Intl` timezone, UTC offset, `Accept-Language`, IPv6 | Aligned with target proxy region | [Timezone & Language Checker](/en/tools/timezone-language-checker/) |"
					},
					{
						heading: "Reproducible smoke-test driver sketch",
						body: "```bash\n# Run repeatable headless/headed verification against clean temp profile\nTMP_PROFILE=$(mktemp -d)\ngoogle-chrome --user-data-dir=\"$TMP_PROFILE\" \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  \"https://browserhub.co/en/tools/creepjs-alternative/\" \\\n  \"https://browserhub.co/en/tools/browserscan-alternative/\"\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Manually glancing at one homepage before shipping | Misses Worker drift, IPv6 leaks & subtle prototype changes | Archive JSON baselines per milestone and diff automatically |\n| Ignoring failed checks because the page loaded HTTP 200 | Anti-fraud regressions rarely break basic HTML rendering | Treat every `TAMPERED`, mismatch, or software-GPU flag as a release blocker |\n| Testing only on one developer laptop | Misses Windows/macOS/Linux font, GPU, and App-Bound differences | Run regression gates across every shipped OS platform |"
					},
					{
						heading: "BrowserHub verification & EasyBR disclosure",
						body: "Use the complete 36-guide **Chromium & Fingerprint Browser Engineering** column alongside [CreepJS Alternative](/en/tools/creepjs-alternative/) and [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) as your living QA reference. Teams preferring managed isolated dual-engine browsers with built-in readiness can compare [36+ products](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=fingerprint-browser-qa-regression-pipeline) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What should every browser milestone release QA gate check?", answer: "At minimum: prototype/CDP lie integrity, 5-context Worker parity, Canvas dual-render determinism, WebGL renderer realism, WebRTC/DNS egress, and timezone/language alignment." },
					{ question: "Why archive JSON baselines per Chromium version?", answer: "Diffing JSON snapshots between milestones immediately highlights unexpected drift introduced by upstream refactors or compiler changes." },
					{ question: "Why must QA cover both Windows and macOS?", answer: "Fonts (DirectWrite vs CoreText), GPU backends (D3D11 vs Metal), and cookie crypto (App-Bound vs Keychain) behave differently per OS." },
					{ question: "Where can I run this 4-stage QA check for free?", answer: "Use BrowserHub's CreepJS Alternative, BrowserScan 8-in-1 Alternative, Canvas Fingerprint Test, and Timezone & Language Checker with zero login." }
				]
			},
			"zh-cn": {
				title: "指纹浏览器上线前 QA 与回归 CI 门禁流水线",
				description: "构建可复现的指纹浏览器上线前自动化回归门禁：CreepJS 测谎 → 8 合 1 JSON 基线比对 → Canvas 双次渲染 → WebRTC/DNS/时区验收。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：任何内核补丁或版本升级缺少自动化指纹回归门禁，都会在生产环境引发静默泄漏。建议固化四段式流水线：**原型/CDP 审计**（`creepjs-alternative`）→ **8 合 1 JSON 基线比对**（`browserscan-alternative`）→ **Canvas 双次渲染去噪校验** → **WebRTC/DNS/时区出口验收**。",
				sections: [
					{
						heading: "威胁模型：大版本升级后的静默回归",
						body: "绝大多数严重的指纹或隐私泄漏并非源于初始架构失误，而是发生在数周后的某个上游 Chromium 里程碑升级、ANGLE/Skia 库更新、启动参数废弃或系统补丁之后——某一个不起眼的 API 悄悄发生漂移。"
					},
					{
						heading: "四段式上线前 QA 回归门禁矩阵",
						body: "| 阶段 | 核验内容 | 通过标准 | 对应免费实验室 |\n| --- | --- | --- | --- |\n| 1. 测谎与 CDP | 原型 `native code`、`Runtime.enable`、Worker 一致性 | 零异常 `TAMPERED` 告警 | [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) |\n| 2. 8 合 1 快照 | IP、WebRTC、DNS、Canvas/WebGL/Audio、TLS/JA4 | 与历史基线 JSON 对齐 | [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) |\n| 3. 双次渲染 | Canvas #1 vs #2 像素对比与 GPU 真实度 | 确定稳定、无意外软渲染 | [Canvas 指纹检测](/zh-cn/tools/canvas-fingerprint-test/) |\n| 4. 语言与出口 | `Intl` 时区、UTC 偏移、`Accept-Language`、IPv6 | 与目标代理地区匹配 | [时区语言检测](/zh-cn/tools/timezone-language-checker/) |"
					},
					{
						heading: "可复现的临时 Profile 冒烟启动脚本",
						body: "```bash\nTMP_PROFILE=$(mktemp -d)\ngoogle-chrome --user-data-dir=\"$TMP_PROFILE\" \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  \"https://browserhub.co/zh-cn/tools/creepjs-alternative/\" \\\n  \"https://browserhub.co/zh-cn/tools/browserscan-alternative/\"\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何漏测 | 2026 推荐做法 |\n| --- | --- | --- |\n| 上线前只人工打开首页看一眼 | 漏查 Worker 漂移、IPv6 泄漏与原型变更 | 按版本归档 JSON 快照自动 diff |\n| 网页能返回 200 就以为验收通过 | 风控回退很少导致页面报错白屏 | 将 `TAMPERED`/冲突/软件 GPU 视为发布阻塞 |\n| 只在一台开发机上测试 | 忽略 Windows/macOS/Linux 字体、显卡与加密差异 | 在所有发布平台跑满四段门禁 |"
					},
					{
						heading: "专栏大满贯结语与隔离方案",
						body: "至此 **BrowserHub「Chromium 与指纹浏览器内核开发」36 篇双语工程专栏**已完整收官，可配合[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)与[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)作为长期回归基准。需要开箱即用的双核多账号隔离环境，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=fingerprint-browser-qa-regression-pipeline)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "每次浏览器发版 QA 门禁至少要查什么？", answer: "至少覆盖原型/CDP 完整性、五上下文 Worker 一致性、Canvas 双次渲染稳定性、WebGL 渲染器、WebRTC/DNS 出口与时区语言匹配。" },
					{ question: "为什么要按里程碑归档 JSON 快照？", answer: "版本间自动 diff 能第一时间捕获上游重构或编译器变更引入的细微漂移。" },
					{ question: "为什么必须跨 Windows 与 macOS 分别验收？", answer: "字体栈、ANGLE 图形后端与 Cookie 加密机制在各操作系统上完全不同。" },
					{ question: "哪里可以免费完成这套四段式检测？", answer: "使用 BrowserHub 提供的 CreepJS 替代、BrowserScan 8 合 1 替代、Canvas 检测与时区语言检测页，免登录即测。" }
				]
			}
		}
	}
];

export const chromiumEngineeringBatch5Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-batch5-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringBatch5Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
