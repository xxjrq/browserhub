/**
 * Wave 14 — Official Column #5: Chromium & Fingerprint Browser Engineering (Batch 4, 6 bilingual guides).
 * Column cumulative total after Batch 4: 30 / 36 guides = 60 bilingual pages.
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
	chromiumSrc: { title: "Chromium official source repository", url: "https://chromium.googlesource.com/chromium/src/" },
	chromiumRel: { title: "Chromium Release Cycle documentation", url: "https://www.chromium.org/developers/calendar/" },
	blinkFonts: { title: "Chromium Blink platform fonts directory", url: "https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/platform/fonts/" },
	uaChSpec: { title: "W3C User-Agent Client Hints specification", url: "https://wicg.github.io/ua-client-hints/" },
	mdnUaData: { title: "MDN: Navigator.userAgentData (Client Hints)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData" },
	cdpNetwork: { title: "CDP Network domain specification", url: "https://chromedevtools.github.io/devtools-protocol/tot/Network/" },
	chromiumDns: { title: "Chromium net/dns/ source directory", url: "https://chromium.googlesource.com/chromium/src/+/main/net/dns/" },
	rfc8484: { title: "RFC 8484: DNS Queries over HTTPS (DoH)", url: "https://www.rfc-editor.org/rfc/rfc8484" },
	chromeMv3: { title: "Chrome Developers: Manifest V3 overview", url: "https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3" },
	chromiumExt: { title: "Chromium extensions/browser/ source directory", url: "https://chromium.googlesource.com/chromium/src/+/main/extensions/browser/" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "maintain-dual-chromium-kernels-patches",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "creepjs", "browserleaks"],
		sources: [src.chromiumSrc, src.chromiumRel, src.easybr],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "build-chromium-windows-macos-cross-platform", "chromium-source-code-navigation-guide"],
		copy: {
			en: {
				title: "Maintain Dual Chromium Kernel Patches",
				description: "Engineering guide to maintaining dual Chromium kernel patch queues (e.g., 146/119), chrome/VERSION pinning, upstream rebase pipelines, and CI verification.",
				category: "Chromium engineering",
				content: "TL;DR: Supporting two Chromium major branches simultaneously (for example a current branch alongside an older enterprise/legacy compatibility branch like 146 and 119) doubles rebase conflict resolution, security patching, and QA cost. Keep patch queues minimal, version-pinned via `chrome/VERSION`, and automated against repeatable smoke tests in [Fingerprint Playground](/en/tools/fingerprint-playground/).",
				sections: [
					{
						heading: "Threat model: why dual-kernel drift breaks reliability & security",
						body: "Organizations running both a modern Chromium milestone and a legacy branch face two competing pressures: keeping older profiles stable without forcing sudden browser-fingerprint jumps, while preventing unpatched CVEs and outdated TLS/Client Hints from leaking into production. Unmanaged dual forks quickly diverge in default flags, font handling, and cookie encryption formats — creating silent failures when moving accounts or automation scripts between kernels."
					},
					{
						heading: "Real Chromium source chain: chrome/VERSION & patch queues",
						body: "Every reproducible Chromium fork tracks three concrete artifacts:\n\n- **`chrome/VERSION`**: Defines `MAJOR`, `MINOR`, `BUILD`, and `PATCH` numbers baked into User-Agent, `Sec-CH-UA`, crash reports, and installer metadata.\n- **`patches/` queue**: Ordered, topic-scoped `.patch` files (or a clean rebaseable git branch) separated into `core/`, `network/`, `rendering/`, and `branding/` layers.\n- **`DEPS` lock & toolchain pin**: Guarantees identical V8, Blink, BoringSSL, ICU, and Clang revisions when CI rebuilds historical branches months later."
					},
					{
						heading: "Reproducible patch-queue audit commands",
						body: "```bash\n# Inspect exact upstream milestone baked into a Chromium checkout\ncat chrome/VERSION\n\n# Dry-run every patch in order before starting an expensive compile\nfor p in patches/*.patch; do\n  echo \"Checking $p\"\n  git apply --check \"$p\" || exit 1\ndone\n\n# Record commit SHA + patch hash in build manifest\ngit rev-parse HEAD && sha256sum patches/*.patch\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Editing Chromium files directly without a structured `patches/` queue | Next milestone upgrade turns into an unmaintainable manual diff | Store minimal, topic-scoped patches and test `git apply --check` in CI |\n| Silently migrating a profile from an older kernel (e.g. 119) to a much newer one (e.g. 146) | Sudden jumps in TLS/UA-CH/WebGL & App-Bound cookie format trigger failures | Keep profiles pinned to compatible branches and test migrations cleanly |\n| Skipping security awareness on legacy pinned branches | Old branches accumulate critical renderer and V8 CVEs rapidly | Document strict lifecycle deadlines and isolate legacy environments carefully |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR dual-kernel option",
						body: "After every branch rebase, launch each compiled kernel against a fresh `--user-data-dir` and save baseline reports from [Fingerprint Playground](/en/tools/fingerprint-playground/), [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/), and [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/). Teams that need stable dual-kernel multi-account isolation without operating internal Chromium build farms can compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=maintain-dual-chromium-kernels-patches) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Where does Chromium store its milestone version numbers?", answer: "Chromium reads MAJOR, MINOR, BUILD, and PATCH directly from chrome/VERSION at build time." },
					{ question: "Why split Chromium customizations into ordered topic patches?", answer: "Small, independent patches let CI catch rebase conflicts early via git apply --check before wasting hours compiling." },
					{ question: "What happens when an account moves suddenly between distant Chrome major versions?", answer: "UA/Client Hints, BoringSSL TLS parameters, WebGL features, and Windows cookie encryption (such as App-Bound Encryption) can shift abruptly." },
					{ question: "How should teams verify both kernels after an update?", answer: "Run identical baseline checks in BrowserHub's Fingerprint Playground and BrowserScan Alternative against clean temporary profiles." }
				]
			},
			"zh-cn": {
				title: "双核 Chromium 补丁队列与上游 Rebase 流水线",
				description: "工程级拆解双核 Chromium（如 146 / 119）补丁队列管理、chrome/VERSION 锁定、上游 rebase 自动化检测与安全边界。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：同时维护新老双核 Chromium（例如主流新分支与旧版兼容分支 146 / 119）会让 rebase 冲突、安全同步与回归测试成本直接翻倍。核心在于通过 `chrome/VERSION` 锁定基线、维护原子化的 `patches/` 补丁队列，并在每次升级后于[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)留存对比基线。",
				sections: [
					{
						heading: "威胁模型：双核分支失控带来的安全与兼容风险",
						body: "团队同时运营现代主版本与旧版兼容内核时，往往面临两难：一方面旧业务环境不希望指纹突然跳变，另一方面老分支会不断累积 V8 与渲染进程漏洞、过时 TLS 特征以及与新版不兼容的 Cookie 加密格式。如果缺乏清晰的补丁队列与基线归档，跨内核迁移和问题复现将变得极为困难。"
					},
					{
						heading: "Chromium 真实源码链路：chrome/VERSION 与补丁分层",
						body: "稳定可复现的双核分支通常固化三项工程资产：\n\n- **`chrome/VERSION`**：定义写入 User-Agent、`Sec-CH-UA`、崩溃报告与安装包的 `MAJOR`、`MINOR`、`BUILD` 与 `PATCH` 版本号。\n- **`patches/` 分层队列**：按 `core/`、`network/`、`rendering/` 与 `branding/` 拆分小粒度 `.patch` 文件，避免巨型混合补丁。\n- **`DEPS` 与工具链锁定**：确保数月后重编历史分支时使用完全一致的 V8、Blink、BoringSSL、ICU 与 Clang 版本。"
					},
					{
						heading: "可复现的补丁预检与清单命令",
						body: "```bash\n# 查看当前检出分支的精确里程碑号\ncat chrome/VERSION\n\n# 在耗时全量编译前预检全部补丁是否干净应用\nfor p in patches/*.patch; do\n  echo \"Checking $p\"\n  git apply --check \"$p\" || exit 1\ndone\n\n# 记录构建基线 SHA 与补丁校验和\ngit rev-parse HEAD && sha256sum patches/*.patch\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何难以维护 | 2026 推荐做法 |\n| --- | --- | --- |\n| 直接在整仓里零散修改源码，无独立 `patches/` | 每次升级大版本沦为手工痛苦 diff | 拆分为独立小补丁，CI 先跑 `git apply --check` |\n| 无评估直接把旧核 Profile 切到最新大版本 | UA-CH、TLS、WebGL 与 Cookie 加密格式剧烈跳变 | 固定绑定兼容内核，升级迁移前先做副本测试 |\n| 对停留在旧分支的二进制完全忽略安全风险 | 老内核持续暴露已知浏览器漏洞 | 设定清晰淘汰周期并严格隔离旧核使用范围 |"
					},
					{
						heading: "BrowserHub 实验室实测与 EasyBR 双核方案",
						body: "每次双核 rebase 编译完毕后，挂载临时 `--user-data-dir` 依次在[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)、[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)导出对比基线。若不想自建高成本双核编译集群，可前往[36+ 产品对比](/zh-cn/compare/)选型，或体验提供双核隔离环境的关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=maintain-dual-chromium-kernels-patches)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chromium 的大版本号定义在哪个文件？", answer: "编译期版本号（MAJOR、MINOR、BUILD、PATCH）统一存放在源码根目录的 chrome/VERSION 文件中。" },
					{ question: "为什么要按模块拆分 patches/ 补丁队列？", answer: "小粒度独立补丁可在编译前通过 git apply --check 秒级定位冲突来源，大幅缩短升级排障时间。" },
					{ question: "把旧核环境直接升级到跨度很大的新内核会有什么风险？", answer: "不仅 UA-CH、TLS 与 WebGL 特性可能发生明显变化，Windows 下的 Cookie 加密格式也可能因版本跨度触发兼容问题。" },
					{ question: "双核编译完成后应该如何做基线验收？", answer: "分别使用干净临时 --user-data-dir 启动并在 BrowserHub 指纹游乐场与 BrowserScan 8 合 1 替代留存 JSON 报告对比。" }
				]
			}
		}
	},
	{
		slug: "chromium-font-enumeration-os-leak-architecture",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "multilogin"],
		relatedTools: ["browserscan", "browserleaks", "creepjs"],
		sources: [src.blinkFonts, src.chromiumSrc, src.easybr],
		relatedGuides: ["browser-font-fingerprint-os-leak-check", "chromium-canvas-webgl-fingerprint-source-architecture", "webgl-unmasked-renderer-angle-swiftshader-guide"],
		copy: {
			en: {
				title: "Chromium Font Enumeration Leak Guide",
				description: "Source-level guide to DirectWrite, CoreText, and FontConfig font enumeration inside Blink third_party/blink/renderer/platform/fonts/ and OS leak checks.",
				category: "Chromium engineering",
				content: "TL;DR: Installed OS fonts expose a user's operating system family, locale packs, and specialized software even when `User-Agent` says otherwise. Chromium queries DirectWrite (Windows), CoreText (macOS), and FontConfig (Linux) via `third_party/blink/renderer/platform/fonts/`. Verify your visible font stack inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and our [Font Fingerprint guide](/en/guides/browser-font-fingerprint-os-leak-check/).",
				sections: [
					{
						heading: "Threat model: why system fonts immediately expose your OS",
						body: "Changing `navigator.userAgent` to claim macOS while running on Windows or Linux fails the instant a script measures a handful of OS-exclusive font families (for example `Segoe UI` / `Calibri` on Windows vs `San Francisco` / `Menlo` on macOS vs `DejaVu Sans` on Linux). Font metrics also shift Skia Canvas text widths, feeding both direct font-list entropy and indirect Canvas fingerprints."
					},
					{
						heading: "Real Chromium source chain: platform font backends",
						body: "Under `third_party/blink/renderer/platform/fonts/`, Blink abstracts three distinct OS font stacks:\n\n- **Windows (`win/` — DirectWrite)**: Enumerates system and user font collections through Microsoft DirectWrite.\n- **macOS (`mac/` — CoreText)**: Resolves Apple system fonts, SF/PingFang fallback chains, and CoreText glyph metrics.\n- **Linux (`linux/` — FontConfig)**: Reads `/etc/fonts/` rules and installed FreeType font files (commonly thin inside minimal Docker images)."
					},
					{
						heading: "Reproducible read-only font measurement probe",
						body: "```javascript\nconst probeFonts = ['Segoe UI', 'Calibri', 'Helvetica Neue', 'Menlo', 'PingFang SC', 'DejaVu Sans', 'Noto Sans CJK SC'];\nconst canvas = document.createElement('canvas');\nconst ctx = canvas.getContext('2d');\nconst base = '72px monospace';\nctx.font = base; const refWidth = ctx.measureText('mmmmmmmmmmlli').width;\nconst hits = probeFonts.filter(f => { ctx.font = `72px \"${f}\", monospace`; return ctx.measureText('mmmmmmmmmmlli').width !== refWidth; });\nconsole.log({ detectedSample: hits });\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Spoofing `document.fonts` alone while ignoring `measureText` | Canvas width probes still reveal every installed system font | Align actual available font set with declared OS platform |\n| Running minimal Linux Docker images with zero desktop fonts | Triggers glaring fallback glyphs and identical sparse Canvas hashes | Audit OS/font parity carefully before trusting container sessions |\n| Claiming macOS UA while exposing Windows-only fonts like `Segoe UI` | Instant OS contradiction caught by basic scripts | Keep UA, `Sec-CH-UA-Platform`, fonts, and WebGL mutually consistent |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Review your full font stack, Canvas, WebGL, and Client Hints together inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and read [Browser Font Fingerprint & OS Leak Check](/en/guides/browser-font-fingerprint-os-leak-check/). For consistent per-profile OS/font isolation without manual FontConfig hacks, check [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-font-enumeration-os-leak-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Which Chromium directory bridges Blink to OS font engines?", answer: "Platform font wrappers for DirectWrite (Windows), CoreText (macOS), and FontConfig (Linux) live under third_party/blink/renderer/platform/fonts/." },
					{ question: "How can websites detect fonts without special browser permissions?", answer: "By measuring rendered text widths using Canvas measureText or DOM layout boxes against fallback generic families like monospace." },
					{ question: "Why do font stacks expose fake User-Agent strings instantly?", answer: "Fonts like Segoe UI/Calibri belong predominantly to Windows, while Menlo/PingFang belong to macOS, contradicting mismatched UA claims." },
					{ question: "Where can I inspect my browser's font fingerprint free?", answer: "Open BrowserHub's BrowserScan 8-in-1 Alternative and our Font Fingerprint OS Leak Check guide." }
				]
			},
			"zh-cn": {
				title: "Chromium 字体枚举泄漏与跨平台字体栈架构",
				description: "深入 third_party/blink/renderer/platform/fonts/ 拆解 DirectWrite、CoreText 与 FontConfig 字体枚举泄漏原理及排查方案。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：已安装的系统字体能在零权限下直接暴露真实操作系统家族与语言环境。Chromium 在 `third_party/blink/renderer/platform/fonts/` 下分别对接 Windows DirectWrite、macOS CoreText 与 Linux FontConfig。建议结合[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[字体指纹排查指南](/zh-cn/guides/browser-font-fingerprint-os-leak-check/)实测。",
				sections: [
					{
						heading: "威胁模型：系统字体如何瞬间戳穿伪装 UA",
						body: "哪怕把 `User-Agent` 改成 macOS，只要脚本用零权限的文本宽度测量探测到 `Segoe UI`、`Calibri`（典型 Windows 字体）或 `DejaVu Sans`（典型 Linux 字体），操作系统矛盾就会立刻暴露。此外，字体集合还会直接改变 Skia 的 Canvas 文字渲染像素，同时抬高字体与 Canvas 两项熵值。"
					},
					{
						heading: "Chromium 真实源码链路：三大平台字体后端",
						body: "在 `third_party/blink/renderer/platform/fonts/` 目录下，Blink 封装了三套截然不同的操作系统字体栈：\n\n- **Windows（`win/` — DirectWrite）**：调用微软 DirectWrite 枚举系统与用户级字体集合。\n- **macOS（`mac/` — CoreText）**：解析 Apple 系统字体、SF/PingFang 回退链与字形度量。\n- **Linux（`linux/` — FontConfig）**：读取 `/etc/fonts/` 配置与 FreeType 字体文件（极简 Docker 镜像往往缺字严重）。"
					},
					{
						heading: "合法可复现的只读字体探测脚本",
						body: "```javascript\nconst probeFonts = ['Segoe UI', 'Calibri', 'Helvetica Neue', 'Menlo', 'PingFang SC', 'DejaVu Sans', 'Noto Sans CJK SC'];\nconst canvas = document.createElement('canvas');\nconst ctx = canvas.getContext('2d');\nctx.font = '72px monospace'; const refWidth = ctx.measureText('mmmmmmmmmmlli').width;\nconst hits = probeFonts.filter(f => { ctx.font = `72px \"${f}\", monospace`; return ctx.measureText('mmmmmmmmmmlli').width !== refWidth; });\nconsole.log({ detectedSample: hits });\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只拦截 `document.fonts` 忽略 Canvas `measureText` | 文本宽度测量依然暴露真实已装字体 | 让可用字体集合与宣称操作系统保持一致 |\n| 在极简 Linux Docker 容器里不装桌面字体 | 触发显眼缺字回退与异常稀疏的 Canvas 哈希 | 先核验字体基线，再评估容器与桌面方案 |\n| 宣称 macOS UA 却保留 Windows 专属字体 | 基础脚本即可直接识别系统矛盾 | 确保 UA、Client Hints、字体与 WebGL 自洽 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "前往[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)综合核查字体栈、Canvas 与 Client Hints，并接续阅读[浏览器字体指纹泄漏排查](/zh-cn/guides/browser-font-fingerprint-os-leak-check/)。如需更稳定的多账号隔离环境，可对比[36+ 产品](/zh-cn/compare/)或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-font-enumeration-os-leak-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chromium 哪个目录对接操作系统字体引擎？", answer: "Windows DirectWrite、macOS CoreText 与 Linux FontConfig 封装均位于 third_party/blink/renderer/platform/fonts/。" },
					{ question: "网页没有权限怎么也能检测我的字体？", answer: "只需用 Canvas measureText 或 DOM 盒子对比指定字体与默认 monospace 回退字体的渲染宽度即可。" },
					{ question: "为什么字体会暴露假 User-Agent？", answer: "Segoe UI/Calibri 典型属于 Windows，Menlo/PingFang 典型属于 macOS，与不匹配的 UA 立刻形成冲突。" },
					{ question: "哪里免费检查自己的字体栈与系统一致性？", answer: "打开 BrowserHub 的 BrowserScan 8 合 1 替代并配合字体指纹指南即可完成排查。" }
				]
			}
		}
	},
	{
		slug: "chromium-ua-ch-grease-brand-ordering-guide",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
		relatedTools: ["browserscan", "creepjs", "pixelscan"],
		sources: [src.uaChSpec, src.mdnUaData, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-client-hints-navigator-timezone-parity", "user-agent-client-hints-check", "cef-electron-vs-chromium-fingerprinting-differences"],
		copy: {
			en: {
				title: "Sec-CH-UA GREASE Brand Ordering Guide",
				description: "Source-level guide to Chromium Sec-CH-UA GREASE brand ordering, content/common/user_agent.cc, HTTP/JS Client Hints parity, and spoofing pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium injects a synthetic **GREASE** brand token (like `\"Not)A;Brand\";v=\"99\"`) and permutes the brand list order deterministically per major version inside `content/common/user_agent.cc` and `components/embedder_support/user_agent_utils.cc`. Hard-coding static brand strings breaks immediately across versions — verify live parity inside [User Agent Parser](/en/tools/user-agent-parser/).",
				sections: [
					{
						heading: "Threat model: how rigid Client Hints expose naive overrides",
						body: "The W3C User-Agent Client Hints specification includes GREASE (Generate Random Extensions And Sustain Extensibility) specifically to stop servers from hard-coding fragile brand assumptions. Ironically, naive header-spoofing scripts often forget GREASE entirely, use an obsolete punctuation pattern, or reorder the 3-element brand array incorrectly relative to the claimed Chromium major version."
					},
					{
						heading: "Real Chromium source chain: GREASE & permutation",
						body: "- **`components/embedder_support/user_agent_utils.cc`**: Orchestrates Chromium's `UserAgentMetadata`, major-version brand strings, and high-entropy Client Hints.\n- **`content/common/user_agent.cc`**: Builds standard UA string tokens and reduced OS fields.\n- **Consistent permutation**: Both the HTTP `Sec-CH-UA` header and JS `navigator.userAgentData.brands` emit the *exact same* 3-entry list and ordering for a given Chromium milestone."
					},
					{
						heading: "Reproducible read-only Client Hints check",
						body: "```bash\n# Compare server-observed Sec-CH-UA & User-Agent headers\ncurl -sS https://browserhub.co/fpapi/echo | jq '.headers'\n```\n\n```javascript\nconsole.log({\n  ua: navigator.userAgent,\n  brands: navigator.userAgentData?.brands,\n  platform: navigator.userAgentData?.platform,\n  mobile: navigator.userAgentData?.mobile\n});\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Sending only `" + `"Google Chrome"` + "` without a GREASE brand | Real Chromium always includes a synthetic GREASE brand entry | Let the genuine Chromium milestone emit GREASE & ordering naturally |\n| Updating HTTP `User-Agent` while leaving `Sec-CH-UA` static | Server headers immediately contradict `navigator.userAgentData` | Keep HTTP UA, `Sec-CH-UA`, and JS APIs locked to the exact same engine version |\n| Copying a hardcoded `Not_A Brand` string from an older blog post | GREASE characters and ordering rotate across Chromium major releases | Verify live parity inside [User Agent Parser](/en/tools/user-agent-parser/) after every bump |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Inspect your live `Sec-CH-UA`, high-entropy `navigator.userAgentData`, and HTTP `User-Agent` side by side inside [User Agent Parser](/en/tools/user-agent-parser/) (includes copyable JS/Python parsing snippets). For multi-account workflows requiring matched UA, Client Hints, and engine versions per profile, check [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-ua-ch-grease-brand-ordering-guide) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What is the GREASE brand inside Sec-CH-UA?", answer: "A deliberately non-real brand token (such as Not)A;Brand) inserted by Chromium to prevent rigid header parsers from fossilizing." },
					{ question: "Where does Chromium build User-Agent and Client Hints metadata?", answer: "Primarily inside components/embedder_support/user_agent_utils.cc and content/common/user_agent.cc." },
					{ question: "Must HTTP Sec-CH-UA match navigator.userAgentData.brands exactly?", answer: "Yes. Both layers derive from the same metadata structure inside a real Chromium build, so discrepancies flag artificial header overrides." },
					{ question: "Where can I inspect my live Client Hints and GREASE brands free?", answer: "Open BrowserHub's free User Agent Parser to view HTTP headers, JS brands, high-entropy fields, and mismatch alerts locally." }
				]
			},
			"zh-cn": {
				title: "Sec-CH-UA GREASE 品牌乱序与一致校验指南",
				description: "深入 content/common/user_agent.cc 与 user_agent_utils.cc 解析 Sec-CH-UA GREASE 品牌乱序规则及 HTTP/JS 高熵字段对齐。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：真实 Chromium 会在 `components/embedder_support/user_agent_utils.cc` 与 `content/common/user_agent.cc` 中按主版本确定性地注入 **GREASE** 合成品牌（如 `\"Not)A;Brand\"`）并打乱三项品牌顺序。写死旧版字符串会立刻暴露伪造，请直接在[UA 解析器](/zh-cn/tools/user-agent-parser/)实测。",
				sections: [
					{
						heading: "威胁模型：僵化的伪造头部如何暴露",
						body: "W3C User-Agent Client Hints 规范引入 GREASE（防止解析器僵化的合成占位品牌）后，大量手工拼装请求头的脚本要么完全漏掉 GREASE 项，要么沿用数年前的旧符号组合与固定顺序，导致在版本比对阶段即刻露馅。"
					},
					{
						heading: "Chromium 真实源码链路：GREASE 与确定性乱序",
						body: "- **`components/embedder_support/user_agent_utils.cc`**：负责生成 `UserAgentMetadata`、品牌列表与高熵 Client Hints。\n- **`content/common/user_agent.cc`**：组装缩减版 `User-Agent` 字符串及平台标识。\n- **双端一致**：同一里程碑下的 HTTP `Sec-CH-UA` 头与 JS `navigator.userAgentData.brands` 始终输出完全相同的 3 项品牌与顺序。"
					},
					{
						heading: "合法可复现的双端核验命令",
						body: "```bash\ncurl -sS https://browserhub.co/fpapi/echo | jq '.headers'\n```\n\n```javascript\nconsole.log({\n  ua: navigator.userAgent,\n  brands: navigator.userAgentData?.brands,\n  platform: navigator.userAgentData?.platform,\n  mobile: navigator.userAgentData?.mobile\n});\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 手拼只含 `Google Chrome` 的 `Sec-CH-UA` | 真实 Chrome 始终含合成 GREASE 项 | 由对应真实 Chromium 内核自动输出 |\n| 只改 HTTP `User-Agent` 漏掉 `Sec-CH-UA` | 服务端头与 JS `userAgentData` 直接冲突 | 让 UA、Client Hints 与底层内核版本同步 |\n| 照搬老博客里的固定 `Not_A Brand` 字符串 | 不同主版本 GREASE 字符与顺序会轮换 | 每次升级后用[UA 解析器](/zh-cn/tools/user-agent-parser/)复核 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "使用[UA 解析器](/zh-cn/tools/user-agent-parser/)并排查看实时 `Sec-CH-UA`、高熵字段与 HTTP `User-Agent`（内置 JS/Python 解析代码）。若需按账号自动匹配一致的 UA、内核与 Client Hints，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-ua-ch-grease-brand-ordering-guide)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Sec-CH-UA 里的 GREASE 品牌是什么？", answer: "是 Chromium 刻意插入的合成占位品牌（如 Not)A;Brand），用来避免服务端解析逻辑僵化。" },
					{ question: "Chromium 哪个文件生成 UA 与 Client Hints 元数据？", answer: "主要由 components/embedder_support/user_agent_utils.cc 与 content/common/user_agent.cc 协同生成。" },
					{ question: "HTTP Sec-CH-UA 和 JS navigator.userAgentData.brands 必须完全一致吗？", answer: "是的。真实 Chromium 两者源自同一份底层数据结构，任何不一致都意味着存在人为覆盖。" },
					{ question: "哪里免费在线排查 Client Hints 与 GREASE 冲突？", answer: "直接打开 BrowserHub 的免费 UA 解析器即可纯本地对比 HTTP 头与 JS 高熵字段。" }
				]
			}
		}
	},
	{
		slug: "cdp-network-cookies-extra-headers-best-practices",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["cookie-editor", "playwright", "browserscan"],
		sources: [src.cdpNetwork, src.chromiumSrc, src.easybr],
		relatedGuides: ["cookie-json-netscape-converter-guide", "chromium-app-bound-encryption-cookie-migration", "chrome-devtools-protocol-runtime-enable-detection-architecture"],
		copy: {
			en: {
				title: "CDP Network Cookies & Extra Headers Guide",
				description: "Engineering best practices for CDP Network.getAllCookies and Network.setExtraHTTPHeaders (network_handler.cc), session sync pitfalls, and cookie safety.",
				category: "Chromium engineering",
				content: "TL;DR: Automation tools commonly call CDP `Network.getAllCookies` and `Network.setExtraHTTPHeaders` (implemented in `content/browser/devtools/protocol/network_handler.cc`). Misusing extra headers injects contradictory `User-Agent`/`Accept-Language` values onto subresources without updating JS APIs. Handle offline cookie conversions safely in our [Cookie JSON & Netscape Converter Guide](/en/guides/cookie-json-netscape-converter-guide/).",
				sections: [
					{
						heading: "Threat model: header drift & accidental session exposure",
						body: "Developers calling CDP directly often treat `Network.setExtraHTTPHeaders` as a shortcut to fake headers and `Network.getAllCookies` as a quick session backup. In practice, extra headers can leak onto cross-origin requests (breaking CORS preflights or sending auth headers to unintended hosts), contradict JS `navigator` values, and accidentally dump live session cookies into plaintext CI logs."
					},
					{
						heading: "Real Chromium source chain: network_handler.cc",
						body: "Browser-side CDP cookie and header commands route through `content/browser/devtools/protocol/network_handler.cc` into `services/network/`:\n\n- **`Network.getAllCookies`**: Reads cookies across all origins inside the active `BrowserContext` (respecting the current isolated profile boundary).\n- **`Network.setExtraHTTPHeaders`**: Attaches persistent custom headers to every outgoing HTTP request made by that DevTools target — without modifying `navigator.userAgent`, `navigator.languages`, or `Sec-CH-UA` JS objects."
					},
					{
						heading: "Safe loopback inspection snippet",
						body: "```bash\n# Verify loopback-only CDP target list (never print raw cookie values to shared logs)\ncurl -sS http://127.0.0.1:9222/json/list | jq 'map({id, title, url})'\n\n# Reformat authorized exported cookies purely offline in BrowserHub:\n# https://browserhub.co/en/tools/cookie-converter/\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Using `Network.setExtraHTTPHeaders` to spoof `User-Agent` | Leaves `navigator.userAgent` and `Sec-CH-UA` out of sync & may trigger CORS errors | Align UA/locale at the browser profile or launch level rather than raw header overrides |\n| Printing `Network.getAllCookies` JSON into CI stdout logs | Leaks live auth tokens and MFA-bypass cookies | Redact sensitive cookie values and store backups encrypted locally |\n| Sending custom bearer headers globally via `setExtraHTTPHeaders` | Forwards sensitive headers to third-party CDN/analytics origins | Scope sensitive headers strictly per origin using proper API clients |"
					},
					{
						heading: "BrowserHub lab verification & cookie safety",
						body: "Never paste live session cookies obtained via `Network.getAllCookies` into unfamiliar web converters. Use our zero-upload [Cookie Converter](/en/tools/cookie-converter/), follow [Cookie JSON & Netscape Converter Guide](/en/guides/cookie-json-netscape-converter-guide/), and read [Chrome App-Bound Encryption & Cookies](/en/guides/chromium-app-bound-encryption-cookie-migration/). For isolated persistent multi-account profiles, check [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=cdp-network-cookies-extra-headers-best-practices) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Where is CDP Network.getAllCookies implemented in Chromium?", answer: "Browser-side handling lives in content/browser/devtools/protocol/network_handler.cc, delegating to the network service cookie manager." },
					{ question: "Why shouldn't Network.setExtraHTTPHeaders be used to override User-Agent?", answer: "It alters outgoing HTTP headers only, leaving JS navigator.userAgent and Client Hints contradictory, and applies globally across third-party subresources." },
					{ question: "What is the security risk of global setExtraHTTPHeaders?", answer: "Custom authentication or tracking headers set globally can be forwarded accidentally to third-party origins requested by the page." },
					{ question: "How should I convert exported cookies safely?", answer: "Use BrowserHub's zero-upload local Cookie Converter so session tokens stay strictly in browser memory." }
				]
			},
			"zh-cn": {
				title: "CDP Network.getAllCookies 与请求头最佳实践",
				description: "基于 network_handler.cc 拆解 CDP Network.getAllCookies 与 Network.setExtraHTTPHeaders 的会话同步踩坑、CORS 风险与安全导出规范。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：CDP 的 `Network.getAllCookies` 与 `Network.setExtraHTTPHeaders`（位于 `content/browser/devtools/protocol/network_handler.cc`）若被误用于全局覆盖 UA 或打印会话日志，极易引发请求头/JS 冲突、CORS 报错与 Cookie 泄漏。离线转换请配合[Cookie JSON/Netscape 转换指南](/zh-cn/guides/cookie-json-netscape-converter-guide/)。",
				sections: [
					{
						heading: "威胁模型：请求头撕裂与会话令牌误泄漏",
						body: "许多自动化脚本把 `Network.setExtraHTTPHeaders` 当成改写 UA/语言的捷径，又把 `Network.getAllCookies` 输出直接打进 CI 日志。这不仅会造成 HTTP 头与 JS `navigator` 前后矛盾、第三方子资源 CORS 失败，还可能把高权限登录令牌意外发送给第三方域名或留存在明文日志中。"
					},
					{
						heading: "Chromium 真实源码链路：network_handler.cc",
						body: "浏览器端 CDP Network 域指令由 `content/browser/devtools/protocol/network_handler.cc` 路由至 `services/network/`：\n\n- **`Network.getAllCookies`**：读取当前 `BrowserContext`（即当前隔离环境）内的全部域 Cookie。\n- **`Network.setExtraHTTPHeaders`**：为该 DevTools 会话发起的所有 HTTP 请求附加自定义头，但**不会**同步修改 `navigator.userAgent`、`navigator.languages` 或 JS Client Hints。"
					},
					{
						heading: "安全的回环调试目标核验命令",
						body: "```bash\n# 仅列举本地回环调试目标（切勿把 Cookie 明文输出到共享日志）\ncurl -sS http://127.0.0.1:9222/json/list | jq 'map({id, title, url})'\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 用 `setExtraHTTPHeaders` 强改 `User-Agent` | HTTP 与 JS `navigator` / `Sec-CH-UA` 瞬间撕裂 | 在 Profile 或启动参数层统一对齐 |\n| 把 `getAllCookies` JSON 明文打入 CI 控制台 | 严重泄漏活跃登录态与会话凭据 | 脱敏处理并在本地加密备份 |\n| 全局注入自定义鉴权请求头 | 被动发送给页面引用的第三方 CDN/统计域 | 严格按目标 Origin 收窄作用域 |"
					},
					{
						heading: "BrowserHub 实验室实测与安全转换",
						body: "切勿将导出 Cookie 粘贴到陌生第三方网站。请使用零上传的[Cookie 格式转换器](/zh-cn/tools/cookie-converter/)，并延伸阅读[Cookie JSON/Netscape 转换指南](/zh-cn/guides/cookie-json-netscape-converter-guide/)及[Chrome App-Bound 加密指南](/zh-cn/guides/chromium-app-bound-encryption-cookie-migration/)。多账号持久化隔离可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=cdp-network-cookies-extra-headers-best-practices)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "CDP Network.getAllCookies 在 Chromium 哪个文件处理？", answer: "浏览器端处理器位于 content/browser/devtools/protocol/network_handler.cc，底层调用网络服务的 Cookie Manager。" },
					{ question: "为什么不推荐用 Network.setExtraHTTPHeaders 改写 UA？", answer: "它只改出站 HTTP 头，不更新 JS navigator.userAgent 与 Client Hints，且可能影响第三方子资源请求。" },
					{ question: "全局设置 setExtraHTTPHeaders 有什么安全隐患？", answer: "页面加载任意第三方资源时可能一并带上敏感自定义请求头，造成凭据外泄。" },
					{ question: "哪里安全转换已导出的 Cookie 格式？", answer: "使用 BrowserHub 纯本地零上传的 Cookie 转换器，数据永不离机。" }
				]
			}
		}
	},
	{
		slug: "chromium-doh-dns-prefetch-proxy-leak-architecture",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "gologin", "adspower", "octo-browser"],
		relatedTools: ["dnsleaktest", "browserleaks", "browserscan"],
		sources: [src.chromiumDns, src.rfc8484, src.chromiumSrc, src.easybr],
		relatedGuides: ["dns-leak-test-browser-proxy", "chromium-webrtc-ice-sdp-proxy-leak-fix", "configure-socks5-proxy"],
		copy: {
			en: {
				title: "Chromium DoH, DNS Prefetch & Proxy Leaks",
				description: "Network privacy guide to Chromium net/dns/, DNS-over-HTTPS (DoH), DNS prefetching, and --host-resolver-rules SOCKS5 remote resolution.",
				category: "Chromium engineering",
				content: "TL;DR: Even with a working SOCKS5 proxy, local DNS queries, DNS prefetching, or uncoordinated DNS-over-HTTPS (DoH) inside Chromium's `net/dns/` subsystem can expose destination hostnames to your local ISP resolver. Pair `--host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\"` with remote-DNS verification inside our [DNS Leak Test](/en/tools/dns-leak-test/).",
				sections: [
					{
						heading: "Threat model: why DNS still leaks behind a proxy",
						body: "Routing HTTP payloads through a SOCKS5 server does not guarantee domain resolution stays on the proxy side. If the browser resolves hostnames locally before handing an IP address to the proxy, your ISP sees every visited domain and GeoDNS routes you to the wrong region — breaking consistency with your proxy exit IP."
					},
					{
						heading: "Real Chromium source chain: net/dns/ & DoH",
						body: "- **`net/dns/`**: Coordinates Chromium's built-in async DNS client, host cache, and fallback to the OS resolver.\n- **DNS-over-HTTPS (DoH, RFC 8484)**: Encrypts DNS lookups to a configured HTTPS resolver, which still bypasses your SOCKS5 exit geography if pointed at a domestic provider.\n- **DNS prefetching (`dns-prefetch`)**: Speculatively resolves hostnames for links on a page before the user clicks them."
					},
					{
						heading: "Reproducible Chrome proxy DNS flags & curl check",
						body: "```bash\n# Force remote SOCKS5 DNS resolution and fail closed if a domain leaks locally\ngoogle-chrome \\\n  --proxy-server=\"socks5://127.0.0.1:1080\" \\\n  --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\"\n\n# Compare curl --socks5 (local DNS) vs --socks5-hostname (remote DNS)\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Passing `socks5://` in CLI scripts without `--socks5-hostname` | Local DNS resolution happens before proxying | Use `--socks5-hostname` (or `socks5h://`) in CLI checks and `--host-resolver-rules` in Chrome |\n| Enabling random public DoH without checking proxy exit region | Resolves domains via a mismatched country CDN POP | Align DNS egress with proxy exit and audit via [DNS Leak Test](/en/tools/dns-leak-test/) |\n| Ignoring dual-stack IPv6 leaks alongside DNS | IPv6 DNS/WebRTC requests can bypass IPv4-only proxies | Test both IPv4 & IPv6 inside [WebRTC Leak Test](/en/tools/webrtc-leak-test/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Verify remote DNS behavior, IPv6 leaks, and Chrome SOCKS5 flags inside our free [DNS Leak Test](/en/tools/dns-leak-test/) and [WebRTC Leak Test](/en/tools/webrtc-leak-test/). For teams configuring per-profile proxies and DNS isolation automatically, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-doh-dns-prefetch-proxy-leak-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What does --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\" do?", answer: "It prevents Chromium from resolving external hostnames through the local OS resolver so lookups must traverse the SOCKS5 proxy." },
					{ question: "Does DNS-over-HTTPS (DoH) automatically fix proxy DNS leaks?", answer: "Not always. If DoH queries a resolver in a different country than your proxy exit, CDN GeoDNS and resolver checks can still mismatch." },
					{ question: "What is the difference between curl --socks5 and --socks5-hostname?", answer: "--socks5 resolves DNS locally before connecting; --socks5-hostname delegates hostname resolution to the SOCKS5 proxy." },
					{ question: "Where can I run a free DNS leak check?", answer: "Open BrowserHub's free DNS Leak Test alongside our WebRTC Leak Test to verify both IPv4/IPv6 paths." }
				]
			},
			"zh-cn": {
				title: "Chromium DoH、DNS 预取与代理泄漏架构拆解",
				description: "深入 net/dns/ 源码解析 DNS-over-HTTPS（DoH）、DNS 预取与 --host-resolver-rules SOCKS5 远端解析防泄漏实践。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：挂了 SOCKS5 代理仍可能因 `net/dns/` 本地解析、DNS 预取或区域不匹配的 DoH 暴露访问域名与真实运营商。结合 `--host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\"` 与[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)即可闭环验收。",
				sections: [
					{
						heading: "威胁模型：挂了代理为什么 DNS 依然会泄漏",
						body: "将网页流量交给 SOCKS5 代理并不自动保证域名解析在远端完成。只要浏览器提前用本机运营商 DNS 解析出目标 IP，不仅本地网络可见访问域名，GeoDNS 还会把请求导流至错误区域的 CDN 节点，与代理出口 IP 形成明显矛盾。"
					},
					{
						heading: "Chromium 真实源码链路：net/dns/ 与 DoH",
						body: "- **`net/dns/`**：管理 Chromium 内置异步 DNS 客户端、缓存与系统解析器回退逻辑。\n- **DNS-over-HTTPS（RFC 8484）**：加密 DNS 查询，但若指向与代理不同国家的公共解析商，仍会触发地理不一致。\n- **DNS 预取（`dns-prefetch`）**：在用户点击前提前预解析页面链接域名。"
					},
					{
						heading: "合法可复现的 SOCKS5 远端解析命令",
						body: "```bash\ngoogle-chrome \\\n  --proxy-server=\"socks5://127.0.0.1:1080\" \\\n  --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\"\n\n# 终端对比：使用 --socks5-hostname 确保远端代理解析\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何泄漏 | 2026 推荐做法 |\n| --- | --- | --- |\n| 命令行只传 `--socks5` 不传 `--socks5-hostname` | 默认在本机先解析域名再连代理 | 终端改用 `--socks5-hostname` / `socks5h://`，Chrome 加 `--host-resolver-rules` |\n| 盲目开启异地公共 DoH | DNS 出口国家与代理出口不匹配 | 确保解析区域一致并用[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)实测 |\n| 只排查 IPv4 忽略 IPv6 双栈 | IPv6 查询绕过仅代理 IPv4 的隧道 | 联动[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)排查双栈 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "直接打开免费的[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)与[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)复核双栈与 SOCKS5 参数。需要自动为每个账号隔离代理与 DNS 策略，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-doh-dns-prefetch-proxy-leak-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "--host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\" 有什么作用？", answer: "它阻止 Chromium 回退到本地操作系统 DNS 解析外部域名，强制域名查询经由 SOCKS5 代理完成。" },
					{ question: "开启 DoH 就一定能防住代理 DNS 泄漏吗？", answer: "不一定。如果 DoH 解析器所在国家与代理出口 IP 不一致，仍可能被 CDN GeoDNS 与泄漏测试识别。" },
					{ question: "curl 的 --socks5 与 --socks5-hostname 有何区别？", answer: "--socks5 会在本地解析域名，而 --socks5-hostname 将域名交给 SOCKS5 服务端代理解析。" },
					{ question: "哪里可以免费测试 DNS 与 IPv6 双栈泄漏？", answer: "直接使用 BrowserHub 的 DNS 泄漏检测与 WebRTC 泄漏检测工具。" }
				]
			}
		}
	},
	{
		slug: "chromium-extension-mv3-profile-loading-architecture",
		date: "2026-12-30",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["playwright", "cdp", "browserscan"],
		sources: [src.chromeMv3, src.chromiumExt, src.chromiumSrc, src.easybr],
		relatedGuides: ["connect-playwright-mcp-antidetect-profile", "chromium-profile-isolation-cookie-encryption-architecture", "playwright-mcp-existing-browser"],
		copy: {
			en: {
				title: "Chrome MV3 Extension Profile Isolation",
				description: "Engineering guide to Manifest V3 extensions in isolated multi-account Chromium profiles (extensions/browser/), permissions, service workers, and MCP bridges.",
				category: "Chromium engineering",
				content: "TL;DR: Loading Manifest V3 (MV3) extensions across isolated profiles relies on `extensions/browser/` inside each separate `UserDataDir`. Treat unpacked automation/bridge extensions as privileged software: restrict `host_permissions`, isolate them to task-specific profiles, and never share extension state across accounts. Follow [Connect Playwright MCP to Antidetect Profile](/en/guides/connect-playwright-mcp-antidetect-profile/) for safe agent attachment.",
				sections: [
					{
						heading: "Threat model: extension cross-profile leaks & overbroad permissions",
						body: "Browser extensions can read cookies, inject content scripts, observe navigation URLs, and bridge page DOM state to local apps. Installing a single overpowered extension across dozens of accounts — or loading an unverified third-party extension with `<all_urls>` host permissions — dramatically expands both the security blast radius and the observable web-accessible-resource fingerprint surface."
					},
					{
						heading: "Real Chromium source chain: extensions/browser/ & MV3",
						body: "Under `extensions/browser/`, Chromium scopes extension installations, permissions, and persistent storage strictly per `Profile` / `UserDataDir`:\n\n- **Service Worker background lifecycle**: MV3 replaces persistent background pages with ephemeral event-driven service workers.\n- **`chrome.storage.local`**: Isolated per profile directory so Account A's extension state never leaks into Account B.\n- **`web_accessible_resources`**: Unscoped assets exposed to arbitrary pages allow sites to fingerprint which extensions are installed."
					},
					{
						heading: "Reproducible isolated MV3 launch command",
						body: "```bash\n# Load a scoped MV3 extension strictly inside one dedicated profile\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/task-profile-01\" \\\n  --disable-extensions-except=\"$PWD/my-mv3-ext\" \\\n  --load-extension=\"$PWD/my-mv3-ext\"\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Building new automation bridges on Manifest V2 | MV2 is deprecated/disabled in modern Chrome milestones | Target Manifest V3 service workers and explicit `host_permissions` |\n| Granting `<all_urls>` and exposing `web_accessible_resources` globally | Security risk plus easy extension fingerprinting by visited sites | Narrow matches to required domains and restrict resource origins |\n| Sharing one profile directory across multiple agents/extensions | Collides `chrome.storage` and leaks session permissions | Assign one minimal extension set per dedicated `--user-data-dir` |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR option",
						body: "Pair this guide with [Connect Playwright MCP to Antidetect Profile](/en/guides/connect-playwright-mcp-antidetect-profile/) and verify live runtime signals inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [CreepJS Alternative](/en/tools/creepjs-alternative/). For teams managing extension sets across isolated profiles cleanly, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-extension-mv3-profile-loading-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Where does Chromium manage extension loading and isolation?", answer: "Extension registration, permissions, storage isolation, and MV3 service worker lifecycles live under extensions/browser/." },
					{ question: "Why can websites detect installed Chrome extensions?", answer: "Extensions declaring overly broad web_accessible_resources or injecting obvious DOM markers can be probed by visited pages." },
					{ question: "Is extension storage shared across separate --user-data-dir profiles?", answer: "No. Separate UserDataDir paths isolate chrome.storage, cookies, caches, and extension permissions independently." },
					{ question: "How should AI browser bridges connect safely to an isolated profile?", answer: "Scope host permissions tightly, keep local debugging/bridge endpoints bound to 127.0.0.1, and follow our Playwright MCP isolated profile guide." }
				]
			},
			"zh-cn": {
				title: "Chrome MV3 扩展在多开环境中的隔离加载架构",
				description: "基于 extensions/browser/ 拆解 Manifest V3 扩展在独立多开环境中的存储隔离、权限收口、资源指纹与安全桥接。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Manifest V3（MV3）扩展的安装、权限与 `chrome.storage` 均由 `extensions/browser/` 按独立 `UserDataDir` 隔离。任何本地桥接或自动化扩展都应按高权限组件管理：收紧 `host_permissions`、避免全局暴露 `web_accessible_resources`，并参考[Playwright MCP 连接隔离环境实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)。",
				sections: [
					{
						heading: "威胁模型：扩展越权与资源指纹暴露",
						body: "浏览器扩展拥有读取 Cookie、注入脚本与监听导航的强大能力。如果给几十个独立账号统一装入 `<all_urls>` 权限的未审计扩展，不仅会成倍放大攻击爆炸半径，还会因 `web_accessible_resources` 或 DOM 特征让网页轻松识别“装了哪些特定扩展”。"
					},
					{
						heading: "Chromium 真实源码链路：extensions/browser/ 与 MV3",
						body: "在 `extensions/browser/` 下，Chromium 严格按独立 Profile 隔离扩展状态：\n\n- **Service Worker 生命周期**：MV3 用按需唤醒的轻量事件 worker 取代常驻后台页面。\n- **`chrome.storage.local`**：按物理目录隔离，确保账号 A 的扩展数据不会串进账号 B。\n- **`web_accessible_resources`**：若匹配域过宽，任何网页都可探测该扩展是否存在。"
					},
					{
						heading: "合法可复现的隔离扩展加载命令",
						body: "```bash\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/task-profile-01\" \\\n  --disable-extensions-except=\"$PWD/my-mv3-ext\" \\\n  --load-extension=\"$PWD/my-mv3-ext\"\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 继续基于 Manifest V2 编写新桥接扩展 | 现代 Chrome 已逐步淘汰禁用 MV2 | 统一采用 MV3 Service Worker 与显式 `host_permissions` |\n| 滥用 `<all_urls>` 并全局开放资源访问 | 安全风险高且极易被探测扩展指纹 | 严格限定目标匹配域名与资源可见范围 |\n| 多个任务共用同一 Profile 目录装扩展 | 导致存储串号与权限污染 | 每个 `--user-data-dir` 仅加载最小必要扩展集 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "配合[Playwright MCP 连接隔离环境实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)及[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)、[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查实际运行时影响。如需便捷地为多账号按环境管理独立扩展集，可对比[36+ 产品](/zh-cn/compare/)或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-extension-mv3-profile-loading-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Chromium 哪个目录管理扩展隔离与权限？", answer: "扩展注册、权限校验、存储隔离与 MV3 Service Worker 调度均在 extensions/browser/ 下管理。" },
					{ question: "为什么网页有时能检测到我装了什么扩展？", answer: "当扩展过度开放 web_accessible_resources 或向页面注入明显 DOM 特征时，网页可以主动探测其存在。" },
					{ question: "不同 --user-data-dir 之间会共享扩展存储吗？", answer: "不会。独立的 UserDataDir 会完全隔离 chrome.storage、Cookie、缓存与扩展权限。" },
					{ question: "AI 桥接扩展该如何安全接入隔离环境？", answer: "收紧 host_permissions、确保本地桥接监听仅绑定 127.0.0.1，并遵循 Playwright MCP 隔离接入指南。" }
				]
			}
		}
	}
];

export const chromiumEngineeringBatch4Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-batch4-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringBatch4Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
