/**
 * Wave 13 — Official Column #5 Track 7: Open-Source Anti-Detect / Privacy Browsers & Custom Engine Ecosystem
 * (6 bilingual flagship guides; column cumulative total: 24 guides / 48 pages).
 * Zero React imports so standalone Node scripts (check-llms-txt.mjs) can transpile directly.
 * Cites verified official repositories and docs only; no fabricated benchmarks or star counts.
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
	fpChromium: { title: "adryfish/fingerprint-chromium GitHub repository", url: "https://github.com/adryfish/fingerprint-chromium" },
	ungoogled: { title: "ungoogled-chromium GitHub repository", url: "https://github.com/ungoogled-software/ungoogled-chromium" },
	camoucat: { title: "daijro/camoucat (formerly Camoufox) GitHub repository", url: "https://github.com/daijro/camoucat" },
	mullvadSite: { title: "Mullvad Browser official site", url: "https://mullvad.net/en/browser" },
	mullvadGit: { title: "mullvad/mullvad-browser GitHub repository", url: "https://github.com/mullvad/mullvad-browser" },
	librewolfSite: { title: "LibreWolf official site", url: "https://librewolf.net/" },
	librewolfCodeberg: { title: "LibreWolf Codeberg organization", url: "https://codeberg.org/librewolf" },
	patchright: { title: "Kaliiiiiiiiii-Vinyzu/patchright GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	rebrowser: { title: "rebrowser/rebrowser-patches GitHub repository", url: "https://github.com/rebrowser/rebrowser-patches" },
	cefRepo: { title: "Chromium Embedded Framework (CEF) repository", url: "https://github.com/chromiumembedded/cef" },
	electronDocs: { title: "Electron official documentation", url: "https://www.electronjs.org/docs/latest/" },
	shardBrowser: { title: "ProxyShard/ShardBrowser GitHub repository", url: "https://github.com/ProxyShard/ShardBrowser" },
	aliasMode: { title: "aliasmode/aliasmode GitHub repository", url: "https://github.com/aliasmode/aliasmode" },
	aliasModeFf: { title: "aliasmode/aliasmode-firefox GitHub repository", url: "https://github.com/aliasmode/aliasmode-firefox" },
	ovoBrowser: { title: "ovobrowsersupport/ovobrowser GitHub repository", url: "https://github.com/ovobrowsersupport/ovobrowser" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "fingerprint-chromium-vs-ungoogled-chromium-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "adspower"],
		relatedTools: ["browserscan", "creepjs", "browserleaks"],
		sources: [src.fpChromium, src.ungoogled, src.easybr],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "chromium-canvas-webgl-fingerprint-source-architecture", "open-source-antidetect-browsers"],
		copy: {
			en: {
				title: "fingerprint-chromium vs ungoogled-chromium",
				description: "Engineering comparison of adryfish/fingerprint-chromium vs ungoogled-chromium: de-Googled base, C++ fingerprint patches, and upstream rebase maintenance.",
				category: "Chromium engineering",
				content: "TL;DR: `ungoogled-chromium` strips Google web services, telemetry, and background pings without adding profile spoofing; `adryfish/fingerprint-chromium` builds directly on top of that de-Googled base with C++-level WebGL, WebGPU, Client Hints, font, and hardware adjustments. Test either build objectively inside [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/).",
				sections: [
					{
						heading: "Threat model & ecosystem positioning",
						body: "Privacy-conscious engineers evaluating open-source Chromium builds often conflate two distinct goals: **eliminating vendor telemetry** versus **isolating multi-account fingerprint surfaces**. `ungoogled-chromium` focuses on the former — removing Google integration while staying close to stock Chromium rendering. `fingerprint-chromium` layers configurable engine-level adjustments on top so separate isolated profiles do not automatically share identical hardware descriptors."
					},
					{
						heading: "Architecture comparison: base layer vs patch queue",
						body: "| Dimension | `ungoogled-chromium` | `adryfish/fingerprint-chromium` |\n| --- | --- | --- |\n| Core goal | De-Googled privacy browser | Engine-level fingerprint configurability on de-Googled base |\n| Google services / telemetry | Stripped at source/patch level | Inherited from `ungoogled-chromium` |\n| C++ fingerprint patches | Minimal (keeps stock APIs) | Adds WebGL, WebGPU, Client Hints, fonts & hardware controls |\n| Rebase maintenance burden | Follows upstream Chromium milestones | Must rebase both `ungoogled-chromium` AND custom fingerprint patches |\n| Out-of-the-box multi-account GUI | None (standard profiles) | CLI / integration driven (pair with launcher) |"
					},
					{
						heading: "Reproducible local verification probe",
						body: "```bash\n# Launch any local Chromium fork with a clean isolated UserDataDir\n./chrome \\\n  --user-data-dir=\"$HOME/.profiles/oss-check-01\" \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --no-first-run\n\n# Then compare Canvas, WebGL, Client Hints & HTTP headers inside BrowserHub\n# https://browserhub.co/en/tools/canvas-fingerprint-test/\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Assuming `ungoogled-chromium` alone prevents cross-account fingerprinting | Removing Google pings does not alter Canvas, WebGL, fonts, or GPU hashes | Decide clearly whether you need telemetry removal or profile isolation |\n| Running an outdated fork binary for months to avoid rebasing | Stale Chromium major versions create instant UA/TLS/feature mismatches | Track upstream security & major milestones and re-verify after every upgrade |\n| Mixing JS spoofing extensions on top of C++ patches | Double-layer overrides trigger `native code` and descriptor contradictions | Verify `toDataURL` / `getParameter` integrity inside [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR alternative",
						body: "Before trusting any custom Chromium build for production profiles, record baseline SHA-256 hashes, dual-render noise checks, and prototype checks inside [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) and [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/). Teams that prefer ready-to-run isolated dual-engine environments without maintaining patch queues can compare products in [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=fingerprint-chromium-vs-ungoogled-chromium-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What is the main difference between ungoogled-chromium and fingerprint-chromium?", answer: "ungoogled-chromium removes Google web services and telemetry; adryfish/fingerprint-chromium builds on top of it with source-level fingerprint controls across WebGL, WebGPU, Client Hints, fonts, and hardware properties." },
					{ question: "Does ungoogled-chromium spoof Canvas or WebGL automatically?", answer: "No. It preserves standard rendering behavior while stripping Google integrations and background requests." },
					{ question: "Why is rebasing fingerprint-chromium harder than standard Chromium?", answer: "Because every upstream Chrome milestone requires resolving conflicts across both the de-Googled patch set and the custom C++ fingerprint patches." },
					{ question: "Where can I test a de-Googled or patched Chromium binary?", answer: "Open BrowserHub's Canvas & WebGL Fingerprint Test and BrowserScan 8-in-1 Alternative using a temporary --user-data-dir." }
				]
			},
			"zh-cn": {
				title: "fingerprint-chromium vs ungoogled-chromium 架构对比",
				description: "工程级对比 adryfish/fingerprint-chromium 与 ungoogled-chromium：去 Google 化基座、C++ 指纹补丁及上游 rebase 维护成本。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：`ungoogled-chromium` 专注剔除 Google 联网服务与遥测，不内置多账号指纹伪装；`adryfish/fingerprint-chromium` 则在其去 Google 化基座上叠加了 WebGL、WebGPU、Client Hints、字体与硬件参数的 C++ 层补丁。任何构建产物都建议用[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)做实证验收。",
				sections: [
					{
						heading: "威胁模型与生态定位",
						body: "许多工程师在调研开源 Chromium 分支时容易混淆两个不同目标：**剥离厂商遥测**与**隔离多账号指纹特征**。`ungoogled-chromium` 解决的是前者——去掉 Google 后台请求但保留接近原版的渲染行为；`fingerprint-chromium` 则在此之上引入内核级参数控制，使不同隔离环境拥有彼此独立且稳定的底层特征。"
					},
					{
						heading: "内核基座与补丁队列架构对比",
						body: "| 维度 | `ungoogled-chromium` | `adryfish/fingerprint-chromium` |\n| --- | --- | --- |\n| 核心定位 | 去 Google 化隐私浏览器 | 去 Google 基座 + C++ 层指纹可配分支 |\n| Google 遥测与联网 | 源码/补丁级剥离 | 继承自 `ungoogled-chromium` |\n| C++ 指纹补丁 | 极少（保持原生 API） | 覆盖 WebGL、WebGPU、Client Hints、字体与硬件 |\n| 上游 rebase 成本 | 只需跟随 Chromium 里程碑 | 需同时解决去 Google 补丁与指纹补丁两层冲突 |\n| 开箱即用多账号界面 | 无（原生 Profile） | 偏命令行与二次集成驱动 |"
					},
					{
						heading: "合法可复现的本地验收命令",
						body: "```bash\n# 使用全新隔离 UserDataDir 启动任意本地 Chromium 分支\n./chrome \\\n  --user-data-dir=\"$HOME/.profiles/oss-check-01\" \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --no-first-run\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 以为 `ungoogled-chromium` 天然防指纹关联 | 去 Google 化不会改变 Canvas、WebGL、字体或 GPU 哈希 | 明确区分“去遥测”与“多账号隔离”需求 |\n| 长期停留在老版本内核拒绝升级 | 过时主版本直接触发 UA/TLS/特性版本断层 | 跟随安全里程碑同步并在升级后重新基线测试 |\n| 在 C++ 补丁之上再叠加 JS 防指纹扩展 | 双层改写极易破坏 `native code` 与描述符完整性 | 用[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)核验 |"
					},
					{
						heading: "BrowserHub 实验室实测与现成隔离方案",
						body: "在正式投入业务前，建议打开[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)与[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)记录 SHA-256 哈希、双次渲染噪声与原型完整性。若团队不想长期维护双层补丁队列，可直接对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=fingerprint-chromium-vs-ungoogled-chromium-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "ungoogled-chromium 和 fingerprint-chromium 最大区别是什么？", answer: "前者聚焦去除 Google 服务与遥测，后者在其基础上新增了 WebGL、WebGPU、Client Hints、字体与硬件参数的 C++ 级可配置补丁。" },
					{ question: "ungoogled-chromium 会自动改变 Canvas 或 WebGL 指纹吗？", answer: "不会。它保留标准渲染行为，只剥离 Google 相关联网集成。" },
					{ question: "为什么维护 fingerprint-chromium 补丁成本更高？", answer: "因为每次跟进 Chromium 新版本，都必须同时维护去 Google 补丁与自定义 C++ 指纹补丁两层变更。" },
					{ question: "哪里可以免费实测自编译分支的指纹特征？", answer: "使用临时 --user-data-dir 启动后打开 BrowserHub 的 Canvas 与 WebGL 指纹检测及 BrowserScan 8 合 1 替代。" }
				]
			}
		}
	},
	{
		slug: "camoufox-firefox-antidetect-engine-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "multilogin"],
		relatedTools: ["creepjs", "browserscan", "playwright"],
		sources: [src.camoucat, src.aliasModeFf, src.easybr],
		relatedGuides: ["patchright-vs-nodriver-vs-camoufox-antidetect", "playwright-stealth-guide-2026", "chrome-devtools-protocol-runtime-enable-detection-architecture"],
		copy: {
			en: {
				title: "Camoufox (Camoucat) Firefox Engine Guide",
				description: "Source-level review of daijro/camoucat (formerly Camoufox): Firefox C++ anti-detect architecture, Juggler/Playwright compatibility, and boundaries.",
				category: "Chromium engineering",
				content: "TL;DR: **Camoucat** (formerly **Camoufox**, renamed following a request from Mozilla) patches Firefox directly at the C++ source level so properties like `hardwareConcurrency`, WebGL, AudioContext, screen geometry, and WebRTC remain internally coherent without JS init-script overrides. Verify any session inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Threat model & why Firefox C++ patching exists",
						body: "Most automation frameworks run Chromium over CDP, which exposes well-known inspector side effects (`Runtime.enable`) and encourages fragile JS stealth scripts. Camoucat (formerly Camoufox) approaches the problem differently: build on Mozilla Firefox's Gecko/SpiderMonkey stack, apply fingerprint overrides directly inside C++, and drive it through Playwright's Firefox protocol (`Juggler`) rather than CDP."
					},
					{
						heading: "Architecture link: Gecko C++ layer vs JS wrappers",
						body: "| Layer | JS stealth on Chromium | Camoucat / Camoufox (Firefox C++) |\n| --- | --- | --- |\n| Override mechanism | `add_init_script` JS injection | C++ source patches compiled into Gecko |\n| Automation protocol | CDP (`Runtime.enable` risk) | Playwright Firefox Juggler |\n| Prototype `native code` checks | Fragile if wrapped carelessly | Naturally native (no JS getter hook) |\n| Extension ecosystem | Full Chrome Web Store | Firefox extensions only |\n| Market share / TLS profile | Retail Chrome baseline | Firefox Gecko / NSS TLS stack |"
					},
					{
						heading: "Reproducible Playwright + inspection workflow",
						body: "```bash\n# Inspect official repository docs & current package naming before installing\n# Repo: https://github.com/daijro/camoucat\n# Always test live prototype integrity, Worker parity, and WebRTC leaks:\n# https://browserhub.co/en/tools/creepjs-alternative/\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Assuming Camoufox only runs under its legacy name | Project renamed to `Camoucat` (`daijro/camoucat`) after a Mozilla request | Check current repo releases & package names when pinning versions |\n| Expecting Chrome-only extensions or `sec-ch-ua` headers | Firefox omits Chromium's `navigator.userAgentData` Client Hints by design | Match workflows to Firefox realities rather than mixing Chrome assumptions |\n| Skipping proxy/DNS/WebRTC hygiene because the engine is patched | Engine patches do not fix datacenter ASNs or mismatched timezone/IP exits | Verify IP, DNS, timezone & WebRTC inside [BrowserScan Alternative](/en/tools/browserscan-alternative/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR alternative",
						body: "Test any Firefox C++ build against [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) (prototype integrity and Worker matrix) and [Timezone & Language Checker](/en/tools/timezone-language-checker/). Teams that need Chromium extensions alongside ready-made multi-account isolation without managing custom automation harnesses can compare [36+ browsers](/en/compare/) or try [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=camoufox-firefox-antidetect-engine-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Why is Camoufox now called Camoucat?", answer: "The repository (github.com/daijro/camoucat) was renamed from Camoufox to Camoucat following a trademark/naming request from Mozilla." },
					{ question: "Does Camoucat suffer from CDP Runtime.enable leaks?", answer: "No. Because it is built on Firefox and driven via Playwright's Juggler protocol, it avoids Chromium's CDP Runtime.enable surface." },
					{ question: "Can Camoucat load Google Chrome extensions?", answer: "No. As a Firefox/Gecko derivative, it supports Firefox extensions rather than Chrome Web Store extensions." },
					{ question: "Where can I test a Camoucat session objectively?", answer: "Open BrowserHub's CreepJS Lie & CDP Detector and BrowserScan 8-in-1 Alternative directly inside the automated session." }
				]
			},
			"zh-cn": {
				title: "Camoufox（Camoucat）Firefox 内核架构与边界",
				description: "深入拆解 daijro/camoucat（原 Camoufox）Firefox C++ 内核级防指纹原理、Juggler/Playwright 兼容性及适用边界。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：**Camoucat**（原名 **Camoufox**，应 Mozilla 要求更名）直接在 Firefox C++ 源码层完成 `hardwareConcurrency`、WebGL、AudioContext、屏幕尺寸与 WebRTC 统一调整，天然避开 JS 改写与 Chromium CDP `Runtime.enable` 破绽。建议在[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)做客观验证。",
				sections: [
					{
						heading: "威胁模型与 Firefox C++ 路线的由来",
						body: "绝大多数自动化框架依赖 Chromium + CDP，不仅容易暴露 `Runtime.enable` 副作用，也催生了大量脆弱的 JS 插件补丁。Camoucat（原 Camoufox）另辟蹊径：以 Mozilla Firefox 的 Gecko/SpiderMonkey 为内核，在 C++ 层统一返回一致的硬件与图形信号，并通过 Playwright Firefox 协议（`Juggler`）驱动，绕开传统 CDP 表面。"
					},
					{
						heading: "内核架构链路：Gecko C++ vs JS 包装层",
						body: "| 维度 | Chromium + JS stealth | Camoucat / Camoufox（Firefox C++） |\n| --- | --- | --- |\n| 改写层级 | `add_init_script` JS 注入 | Gecko C++ 源码级编译 |\n| 自动化协议 | CDP（有 `Runtime.enable` 风险） | Playwright Firefox Juggler |\n| 原型 `native code` 检查 | 稍有不慎即触发异常 | 天然原生（无需 JS getter Hook） |\n| 扩展生态 | Chrome 商店扩展 | 仅限 Firefox 扩展 |\n| TLS / 市场画像 | Chromium BoringSSL | Firefox Gecko / NSS TLS 栈 |"
					},
					{
						heading: "可复现的验证思路",
						body: "```bash\n# 官方仓库：https://github.com/daijro/camoucat\n# 启动后直接在目标窗口打开 BrowserHub 核验原型完整性与 Worker 一致性：\n# https://browserhub.co/zh-cn/tools/creepjs-alternative/\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只搜索或锁定旧名 Camoufox | 应 Mozilla 要求已更名为 `Camoucat`（`daijro/camoucat`） | 关注官方新仓库与发布包命名 |\n| 套用 Chromium `sec-ch-ua` 预期 | Firefox 原生不暴露 `navigator.userAgentData` | 按 Firefox 标准行为核查指纹一致性 |\n| 以为换内核就不用管代理与时区 | 内核补丁不会修复机房 IP 或时区矛盾 | 配合[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/)与时区工具核对 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "在待测会话打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)和[时区与语言一致性检测](/zh-cn/tools/timezone-language-checker/)确认一致性。若业务强依赖 Chrome 扩展与现成多账号隔离管理，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=camoufox-firefox-antidetect-engine-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "为什么 Camoufox 改名叫 Camoucat 了？", answer: "根据官方仓库（github.com/daijro/camoucat）说明，该项目应 Mozilla 命名要求从 Camoufox 更名为 Camoucat。" },
					{ question: "Camoucat 会出现 CDP Runtime.enable 泄漏吗？", answer: "不会。它基于 Firefox 并通过 Playwright Juggler 协议通信，不包含 Chromium 的 CDP Runtime.enable 接口。" },
					{ question: "Camoucat 能直接安装 Chrome 商店扩展吗？", answer: "不能。它是 Firefox/Gecko 分支，只兼容 Firefox 扩展生态。" },
					{ question: "哪里免费测试 Camoucat 的指纹表现？", answer: "直接在会话中打开 BrowserHub 的 CreepJS 测谎替代与 BrowserScan 8 合 1 替代进行本地核验。" }
				]
			}
		}
	},
	{
		slug: "mullvad-browser-vs-librewolf-privacy-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "multilogin"],
		relatedTools: ["browserscan", "browserleaks", "creepjs"],
		sources: [src.mullvadSite, src.mullvadGit, src.librewolfSite, src.librewolfCodeberg, src.easybr],
		relatedGuides: ["browser-fingerprinting-explained", "open-source-antidetect-browsers", "chromium-intl-icu-timezone-override-internals"],
		copy: {
			en: {
				title: "Mullvad Browser vs LibreWolf Architecture",
				description: "Objective privacy engineering comparison of Mullvad Browser vs LibreWolf: resistFingerprinting anonymity sets, letterboxing, UTC timezone, and entropy.",
				category: "Chromium engineering",
				content: "TL;DR: Both **Mullvad Browser** (developed with the Tor Project) and **LibreWolf** harden Firefox for privacy rather than multi-account spoofing. They rely on `privacy.resistFingerprinting` (uniformity/anonymity sets), letterboxing, and UTC timezone normalization — which reduce uniqueness *within* their privacy cohort while looking distinctly different from mainstream Chrome. Measure your exact signals in [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/).",
				sections: [
					{
						heading: "Privacy threat model: blending in vs spoofing profiles",
						body: "Anti-fingerprinting browsers split into two fundamentally opposite engineering philosophies:\n\n- **Uniformity (anonymity set)**: Make every user of the privacy browser look as identical as possible (the Tor Browser / Mullvad Browser approach).\n- **Per-profile isolation/differentiation**: Give each legitimate workspace its own consistent, mainstream-looking hardware & network profile.\n\nConflating those two models leads to confusing test results when running a hardened Firefox privacy browser against commercial multi-account sites."
					},
					{
						heading: "Architecture comparison: Mullvad Browser vs LibreWolf",
						body: "| Feature | Mullvad Browser | LibreWolf |\n| --- | --- | --- |\n| Upstream collaboration | Mullvad VPN + Tor Project | Independent community (Codeberg) |\n| Primary privacy goal | Tor-grade uniformity without the Tor network | Hardened daily-driver Firefox |\n| `privacy.resistFingerprinting` | Enabled strictly by default (with letterboxing) | Available / enabled with user toggles for usability |\n| Timezone & viewport | Forced UTC & letterboxed window steps | Configurable (many users balance RFP usability) |\n| Extension philosophy | Curated privacy defaults (e.g., uBlock Origin) | Pre-hardened defaults + uBlock Origin |"
					},
					{
						heading: "Reproducible privacy check steps",
						body: "```text\n1. Open https://browserhub.co/en/tools/browserscan-alternative/\n2. Open https://browserhub.co/en/tools/timezone-language-checker/\n3. Observe viewport letterboxing, UTC timezone normalization, and Canvas permissions.\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Assuming Mullvad Browser makes you look like normal Chrome | UTC timezone, letterboxing, and Firefox RFP clearly identify the Tor/Mullvad cohort | Use Mullvad Browser for privacy browsing over a VPN, not pretending to be retail Chrome |\n| Pointing developers to stale LibreWolf GitLab URLs | Active LibreWolf development moved to Codeberg (`codeberg.org/librewolf`) | Reference official `librewolf.net` and Codeberg sources |\n| Expecting one privacy browser to manage dozens of distinct accounts cleanly | Uniform settings make every account share identical browser traits | Use dedicated isolated profiles when multi-account separation is required |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR alternative",
						body: "Compare how Mullvad Browser, LibreWolf, and stock Chrome score side by side inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [Timezone & Language Checker](/en/tools/timezone-language-checker/). For multi-account teams needing separate durable profiles instead of a single uniform anonymity set, check [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=mullvad-browser-vs-librewolf-privacy-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What is privacy.resistFingerprinting (RFP)?", answer: "A built-in Firefox hardening suite that standardizes timezone (UTC), canvas prompts, fonts, and window dimensions (letterboxing) so users blend into a uniform cohort." },
					{ question: "Where is LibreWolf actively developed now?", answer: "According to librewolf.net, active development moved to Codeberg (codeberg.org/librewolf)." },
					{ question: "Should I use Mullvad Browser as a multi-account antidetect browser?", answer: "No. Mullvad Browser excels at personal privacy over a VPN by making sessions uniform, which differs from isolating distinct multi-account profiles." },
					{ question: "Where can I inspect letterboxing and UTC drift live?", answer: "Run BrowserHub's BrowserScan 8-in-1 Alternative and Timezone & Language Leak Checker locally." }
				]
			},
			"zh-cn": {
				title: "Mullvad Browser vs LibreWolf 隐私架构对比",
				description: "客观对比 Mullvad Browser 与 LibreWolf：privacy.resistFingerprinting 同质化匿名集、Letterboxing、UTC 时区与熵值实测差异。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：**Mullvad Browser**（联合 Tor Project 打造）与 **LibreWolf** 都走的是“强化 Firefox 隐私保护”路线，核心依赖 `privacy.resistFingerprinting`（让所有人尽量长得一样）、Letterboxing 与 UTC 时区归一。这与“多账号差异化隔离”是两种相反哲学。建议直接在[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)对比实测。",
				sections: [
					{
						heading: "隐私威胁模型：融入同质集合 vs 多账号差异隔离",
						body: "防指纹浏览器存在两条完全不同的设计哲学：\n\n- **同质化匿名集**：让所有使用该浏览器的用户尽可能呈现相同参数（Tor Browser / Mullvad Browser）。\n- **逐环境独立隔离**：为每个合法账号分配彼此独立、符合常规桌面特征的指纹与网络出口。\n\n把两者混为一谈，常常会在实际运营测试中得到完全不符合预期的风控结果。"
					},
					{
						heading: "架构对比：Mullvad Browser vs LibreWolf",
						body: "| 维度 | Mullvad Browser | LibreWolf |\n| --- | --- | --- |\n| 上游协作 | Mullvad VPN + Tor Project | 独立开源社区（Codeberg） |\n| 核心定位 | 不走 Tor 网络的 Tor 级同质隐私浏览 | 适合日常使用的加固版 Firefox |\n| `privacy.resistFingerprinting` | 默认严格启用（含 Letterboxing） | 支持且兼顾部分日常可用性微调 |\n| 时区与视口 | 强制 UTC 与阶梯视口留白 | 可配置（便于日常平衡兼容性） |\n| 扩展策略 | 精简预设隐私扩展（如 uBlock Origin） | 默认加固 + uBlock Origin |"
					},
					{
						heading: "可复现的实测检查步骤",
						body: "```text\n1. 打开 https://browserhub.co/zh-cn/tools/browserscan-alternative/\n2. 打开 https://browserhub.co/zh-cn/tools/timezone-language-checker/\n3. 对比观察 Letterboxing 视口尺寸、UTC 时区强制归一与 Canvas 权限提示。\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何易误判 | 2026 推荐做法 |\n| --- | --- | --- |\n| 误以为 Mullvad Browser 能伪装成普通 Chrome | UTC 时区、Letterboxing 与 RFP 特征明显属于隐私浏览器群体 | 个人隐私上网搭配 VPN 使用，不要混淆为电商多开工具 |\n| 继续引用过时的 LibreWolf GitLab 旧链接 | 活跃开发已迁移至 Codeberg（`codeberg.org/librewolf`） | 以官网 `librewolf.net` 与 Codeberg 为准 |\n| 拿单一隐私浏览器管理几十个独立账号 | 同质参数让多个账号呈现完全相同浏览器画像 | 多账号隔离请使用独立 Profile / 隔离浏览器 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "在[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[时区语言一致性检测](/zh-cn/tools/timezone-language-checker/)对比隐私浏览器与原版 Chrome 的差异。如需为多账号提供独立持久化隔离环境，可前往[36+ 产品对比](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=mullvad-browser-vs-librewolf-privacy-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "什么是 Firefox 的 privacy.resistFingerprinting（RFP）？", answer: "它是 Firefox 内置的一组隐私加固机制，通过强制 UTC 时区、Canvas 权限拦截与 Letterboxing 视口阶梯化让用户尽可能同质化。" },
					{ question: "LibreWolf 目前活跃源码托管在哪里？", answer: "根据 librewolf.net 说明，活跃开发已迁移至 Codeberg（codeberg.org/librewolf）。" },
					{ question: "可以把 Mullvad Browser 当多账号防关联浏览器用吗？", answer: "不适合。它追求的是个人隐私匿名集同质化，而不是为不同账号构建彼此独立的环境。" },
					{ question: "哪里免费观察 Letterboxing 与 UTC 强制归一效果？", answer: "打开 BrowserHub 的 BrowserScan 8 合 1 替代与时区语言一致性检测即可现场看到。" }
				]
			}
		}
	},
	{
		slug: "patchright-vs-rebrowser-patches-cdp-internals",
		date: "2026-12-28",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["creepjs", "browserscan", "playwright"],
		sources: [src.patchright, src.rebrowser, src.easybr],
		relatedGuides: ["chrome-devtools-protocol-runtime-enable-detection-architecture", "playwright-stealth-guide-2026", "puppeteer-extra-plugin-stealth-2026-internals"],
		copy: {
			en: {
				title: "Patchright vs rebrowser-patches CDP Guide",
				description: "Engineering comparison of Patchright vs rebrowser-patches / rebrowser-playwright: CDP Runtime.enable fixes, drop-in aliases, and engine scope.",
				category: "Chromium engineering",
				content: "TL;DR: Both **Patchright** (`Kaliiiiiiiiii-Vinyzu/patchright`) and **rebrowser-patches** (`rebrowser-playwright`) solve the exact same core CDP automation leak — avoiding default `Runtime.enable` exposure via isolated execution contexts — independently with zero shared code. Audit your live setup inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Threat model: why CDP Runtime.enable breaks stock Playwright",
						body: "Stock Playwright and Puppeteer routinely send `Runtime.enable` over CDP to track execution contexts and console logs. Modern bot-detection probes trigger console/error serialization side effects that expose an active inspector session even when `navigator.webdriver` is completely masked. Both Patchright and rebrowser-patches fix this at the **driver protocol layer** instead of injecting fragile JS init scripts."
					},
					{
						heading: "Side-by-side comparison: Patchright vs rebrowser-playwright",
						body: "| Dimension | `Patchright` | `rebrowser-playwright` (`rebrowser-patches`) |\n| --- | --- | --- |\n| Architecture | Standalone forked Playwright driver | Patch set applied directly onto official Playwright releases |\n| Package integration | Dedicated package (`import patchright`) | Drop-in npm alias (keeps `playwright` imports unchanged) |\n| Codebase relation | Independent project (no shared code) | Independent project (no shared code) |\n| Primary CDP fix | Avoids `Runtime.enable`, `Console.enable` & revealing flags | Avoids `Runtime.enable` via isolated context handling |\n| Engine scope | Chromium only (Firefox/WebKit dropped) | Tracks official Playwright packages (CDP patches target Chromium) |"
					},
					{
						heading: "Reproducible installation comparison",
						body: "```bash\n# Option A: Drop-in replacement via rebrowser-playwright npm alias\nnpm install playwright@npm:rebrowser-playwright playwright-core@npm:rebrowser-playwright-core\n\n# Option B: Standalone Patchright package (update imports to patchright)\nnpm install patchright\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Stacking JS stealth plugins on top of Patchright / rebrowser | Extra JS prototype wrappers can re-introduce `TAMPERED` lie signals | Start clean without legacy JS stealth plugins and test first |\n| Assuming Patchright still bundles Firefox & WebKit | Patchright focuses strictly on Chromium | Use Camoucat (Firefox) when a Gecko engine is required |\n| Thinking CDP patches hide bad proxy IPs or WebRTC leaks | Protocol patches never fix datacenter ASNs, DNS, or UDP leaks | Pair with [BrowserScan Alternative](/en/tools/browserscan-alternative/) & [WebRTC Leak Test](/en/tools/webrtc-leak-test/) |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR alternative",
						body: "Verify any Patchright or rebrowser-playwright session directly inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) and review our [playwright-stealth 2026 guide](/en/guides/playwright-stealth-guide-2026/). For persistent multi-account logins with GUI profile management, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=patchright-vs-rebrowser-patches-cdp-internals) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Do Patchright and rebrowser-patches share source code?", answer: "No. They are independent open-source projects addressing the same CDP Runtime.enable leak using similar isolated-context techniques." },
					{ question: "Which one requires fewer code changes to adopt?", answer: "rebrowser-playwright can be installed as a drop-in npm alias for playwright, while Patchright uses its own package imports." },
					{ question: "Does Patchright support Firefox or WebKit?", answer: "No. Patchright focuses strictly on Chromium." },
					{ question: "Where can I test if Runtime.enable is still leaking?", answer: "Open BrowserHub's CreepJS Lie & CDP Detector inside the live automated browser window." }
				]
			},
			"zh-cn": {
				title: "Patchright vs rebrowser-patches CDP 补丁对比",
				description: "工程级对比 Patchright 与 rebrowser-patches / rebrowser-playwright：协议层 Runtime.enable 修复、零改动替换与引擎覆盖边界。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：**Patchright**（`Kaliiiiiiiiii-Vinyzu/patchright`）与 **rebrowser-patches**（`rebrowser-playwright`）是两个独立开源项目（无共享代码），但都直接在**驱动协议层**规避默认 `Runtime.enable` 泄漏。部署后建议立即在[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)实测验收。",
				sections: [
					{
						heading: "威胁模型：标准 Playwright 的 Runtime.enable 破绽",
						body: "官方 Playwright 与 Puppeteer 默认会在 CDP 通道发送 `Runtime.enable` 以管理上下文与日志，而现代检测可通过控制台/异常序列化副作用捕获到活跃的 inspector 会话。Patchright 与 rebrowser-patches 均从驱动协议层入手，彻底区别于脆弱的页面 JS 注入脚本。"
					},
					{
						heading: "Patchright vs rebrowser-playwright 核心对比",
						body: "| 维度 | `Patchright` | `rebrowser-playwright`（`rebrowser-patches`） |\n| --- | --- | --- |\n| 工程形态 | 独立维护的 Playwright 分支 | 直接作用于官方 Playwright 版本的补丁集 |\n| 接入方式 | 独立包（需改 import） | npm alias 透明替换（几乎零改动代码） |\n| 代码关系 | 独立开源项目（无共享代码） | 独立开源项目（无共享代码） |\n| 核心 CDP 修复 | 规避 `Runtime.enable`、`Console.enable` 与可疑参数 | 通过隔离上下文规避默认 `Runtime.enable` |\n| 引擎支持 | 仅 Chromium（移除 Firefox/WebKit） | 跟随官方包（CDP 补丁聚焦 Chromium） |"
					},
					{
						heading: "可复现的安装方式对比",
						body: "```bash\n# 方案 A：rebrowser-playwright 透明 alias 替换\nnpm install playwright@npm:rebrowser-playwright playwright-core@npm:rebrowser-playwright-core\n\n# 方案 B：独立安装 Patchright\nnpm install patchright\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 在 Patchright 之上再叠旧版 JS stealth 插件 | 多余原型补丁反而重新引入 `TAMPERED` 测谎告警 | 先裸跑协议层补丁并实测再决定 |\n| 以为 Patchright 仍同时支持 Firefox 与 WebKit | Patchright 聚焦 Chromium | 需要 Firefox 内核时改看 Camoucat |\n| 误以为协议补丁能掩盖机房 IP 与 WebRTC 泄漏 | 协议层不解决出口信誉与 UDP 穿透 | 搭配[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/)与[WebRTC 检测](/zh-cn/tools/webrtc-leak-test/) |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "直接在待测会话打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)核验探针，并接续阅读[playwright-stealth 2026 评测](/zh-cn/guides/playwright-stealth-guide-2026/)。需要带 GUI 的多账号持久化隔离环境，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=patchright-vs-rebrowser-patches-cdp-internals)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "Patchright 和 rebrowser-patches 共用同一套代码吗？", answer: "不共用。两者是相互独立的开源项目，但采用了相似的隔离上下文思路修复同一个 CDP Runtime.enable 问题。" },
					{ question: "哪一个迁移成本更低？", answer: "rebrowser-playwright 支持通过 npm alias 透明替换现有 playwright，无需大规模修改业务代码 import。" },
					{ question: "Patchright 支持 Firefox 或 WebKit 吗？", answer: "不支持。Patchright 仅聚焦 Chromium 内核。" },
					{ question: "哪里免费测试 Runtime.enable 是否已经修复？", answer: "在待测自动化窗口直接打开 BrowserHub 的 CreepJS 测谎与 CDP 检测页即可。" }
				]
			}
		}
	},
	{
		slug: "cef-electron-vs-chromium-fingerprinting-differences",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "creepjs", "browserleaks"],
		sources: [src.cefRepo, src.electronDocs, src.easybr],
		relatedGuides: ["chromium-source-code-navigation-guide", "chromium-client-hints-navigator-timezone-parity", "user-agent-client-hints-check"],
		copy: {
			en: {
				title: "CEF & Electron vs Chromium Fingerprinting",
				description: "Security audit guide comparing CEF and Electron embedded webviews vs standalone Chromium: UA/Electron tokens, Client Hints, switches, and network parity.",
				category: "Chromium engineering",
				content: "TL;DR: Desktop apps built on **CEF** (Chromium Embedded Framework) or **Electron** embed Chromium's rendering engine, yet routinely differ from retail Google Chrome in `User-Agent` tokens (`Electron/...`), Client Hints, bundled Chromium version lag, missing proprietary codecs, and window/process globals. Inspect your live runtime inside [User Agent Parser](/en/tools/user-agent-parser/).",
				sections: [
					{
						heading: "Security & audit threat model for embedded webviews",
						body: "Developers often build internal dashboards, desktop clients, or login wrappers on CEF or Electron and wonder why web services treat them differently from desktop Chrome. Embedded runtimes ship custom embedder glue, older pinned Chromium milestones, different default switches, and distinct `User-Agent` or preload globals that stand out during security and compatibility checks."
					},
					{
						heading: "CEF / Electron vs standalone retail Chromium",
						body: "| Surface | Retail Chromium / Chrome | Electron | CEF |\n| --- | --- | --- | --- |\n| Default `User-Agent` | Standard Chrome token | Appends `Electron/<ver>` & app name unless customized | Customizable embedder product token |\n| Node.js integration | Never present | Optional preload/IPC globals if misconfigured | None (pure C++ bindings) |\n| Chromium version cadence | ~4-week milestone cadence | Lags behind latest retail Chrome | Tracks CEF branch builds |\n| Client Hints (`Sec-CH-UA`) | Retail Chrome brands | Must align with UA & actual embedded Chromium version | Driven by CEF embedder settings |\n| Proprietary media codecs | Full in Google Chrome | Disabled by default unless custom-built | Disabled by default unless custom-built |"
					},
					{
						heading: "Reproducible read-only inspection snippet",
						body: "```javascript\nconsole.log({\n  ua: navigator.userAgent,\n  brands: navigator.userAgentData?.brands,\n  hasElectronToken: /Electron\\//i.test(navigator.userAgent),\n  hasProcessGlobal: typeof window.process !== 'undefined'\n});\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Stripping `Electron/` from UA string only | Leaves `Sec-CH-UA`, Chromium major version lag, and codec probes mismatched | Audit UA + Client Hints + HTTP headers together via [User Agent Parser](/en/tools/user-agent-parser/) |\n| Exposing Node globals directly inside renderer windows | Severe XSS/security risk AND glaring non-browser runtime tell | Enable `contextIsolation: true` and `nodeIntegration: false` in Electron |\n| Running years-old CEF/Electron builds for web logins | Outdated BoringSSL/HTTP2 fingerprints and unpatched security CVEs | Maintain current major branches aligned with active Chromium releases |"
					},
					{
						heading: "BrowserHub lab verification & EasyBR alternative",
						body: "Compare your embedded webview's HTTP headers, `navigator.userAgentData`, and JS globals side by side inside [User Agent Parser](/en/tools/user-agent-parser/) and [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/). For isolated multi-account web sessions, rely on standalone browser environments rather than custom Electron wrappers — compare [36+ products](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=cef-electron-vs-chromium-fingerprinting-differences) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Why do Electron apps get flagged differently from Google Chrome?", answer: "Electron appends its own token to the User-Agent by default, often lags behind retail Chromium versions, omits proprietary codecs, and can expose custom preload globals if misconfigured." },
					{ question: "Is CEF identical to standalone Google Chrome?", answer: "No. CEF embeds Chromium's content layer with a custom embedder wrapper, different default flags, and typically lacks Chrome's proprietary codecs and update cadence." },
					{ question: "Why should Electron disable nodeIntegration for remote web pages?", answer: "Exposing Node.js globals to untrusted web content introduces critical security vulnerabilities and unmistakable non-browser runtime artifacts." },
					{ question: "Where can I check HTTP vs JS UA and Client Hints parity?", answer: "Open BrowserHub's free User Agent Parser directly inside your browser or webview to inspect headers, Client Hints, and mismatches." }
				]
			},
			"zh-cn": {
				title: "CEF 与 Electron 对比独立 Chromium 指纹差异",
				description: "安全审计视角对比 CEF、Electron 内嵌框架与标准独立 Chromium 的 UA、Client Hints、启动参数、编解码器与协议指纹差异。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：基于 **CEF** 或 **Electron** 的桌面内嵌壳层虽然共用 Chromium 渲染引擎，但在 `User-Agent`（如 `Electron/` 标识）、Client Hints、内核版本滞后、专有编解码器与全局对象上与正式版 Chrome 存在明显差异。可用[UA 解析器](/zh-cn/tools/user-agent-parser/)现场核验。",
				sections: [
					{
						heading: "安全审计威胁模型：内嵌壳层为何与独立浏览器不同",
						body: "不少团队习惯用 Electron 或 CEF 封装桌面登录器与管理客户端，却发现目标站点表现与普通桌面浏览器截然不同。原因在于内嵌运行时使用自定义 embedder 胶水层、滞后于正式版 Chrome 的内核里程碑、不同的默认启动开关，以及可能泄漏的 preload/IPC 全局对象。"
					},
					{
						heading: "CEF / Electron vs 独立正式版 Chromium 对比",
						body: "| 检测面 | 正式版 Chrome / Chromium | Electron | CEF |\n| --- | --- | --- | --- |\n| 默认 `User-Agent` | 标准 Chrome 标识 | 默认追加 `Electron/<ver>` | 取决于 embedder 产品标识 |\n| Node.js 集成痕迹 | 绝对不存在 | 配置不当可能暴露全局对象 | 无（纯 C++ 绑定） |\n| 内核迭代节奏 | 约 4 周一个大版本 | 通常滞后于正式版 Chrome | 跟随 CEF 分支节奏 |\n| Client Hints (`Sec-CH-UA`) | 正式版 Chrome 品牌 | 需与内嵌版本及 UA 对齐 | 由 CEF embedder 控制 |\n| 专有音视频解码器 | Chrome 默认完整 | 默认关闭（需自行编译） | 默认关闭（需自行编译） |"
					},
					{
						heading: "只读运行时差异自检脚本",
						body: "```javascript\nconsole.log({\n  ua: navigator.userAgent,\n  brands: navigator.userAgentData?.brands,\n  hasElectronToken: /Electron\\//i.test(navigator.userAgent),\n  hasProcessGlobal: typeof window.process !== 'undefined'\n});\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只把 UA 字符串里的 `Electron/` 删掉 | `Sec-CH-UA`、滞后主版本与编解码器仍暴露差异 | 用[UA 解析器](/zh-cn/tools/user-agent-parser/)联查 HTTP 头与 UA-CH |\n| 直接对远程网页开启 Node 集成 | 既有严重 XSS 安全隐患又暴露非浏览器特征 | Electron 强制 `contextIsolation: true`、`nodeIntegration: false` |\n| 长期停用几年前的 CEF/Electron 内核 | 旧版 BoringSSL/HTTP2 与未修复漏洞双重风险 | 定期跟随受支持的活跃分支升级 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "直接在目标壳层或浏览器打开[UA 解析器](/zh-cn/tools/user-agent-parser/)与[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)对比请求头与 JS 表现。多账号业务建议直接采用独立浏览器隔离环境而非自封 Electron 壳层，可参考[36+ 产品对比](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=cef-electron-vs-chromium-fingerprinting-differences)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "为什么 Electron 应用更容易被识别为非标准 Chrome？", answer: "Electron 默认在 UA 中追加 Electron/ 标识，内核版本通常滞后，且默认不含 Chrome 专有解码器，配置不当还会暴露额外全局对象。" },
					{ question: "CEF 和独立 Google Chrome 完全一样吗？", answer: "不完全一样。CEF 只嵌入了 content 层并带自定义包装、不同默认参数，更新节奏和编解码器支持也有差异。" },
					{ question: "为什么 Electron 加载远程网页必须关闭 nodeIntegration？", answer: "开启后不仅带来严重安全风险（远程代码执行），也会直接暴露非标准浏览器运行环境特征。" },
					{ question: "哪里免费对比 HTTP 头与 JS UA/Client Hints？", answer: "使用 BrowserHub 的免费 UA 解析器即可实时并排查看。" }
				]
			}
		}
	},
	{
		slug: "open-source-antidetect-browsers-mcp-landscape-2026",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "adspower", "gologin"],
		relatedTools: ["playwright", "cdp", "creepjs", "browserscan"],
		sources: [src.shardBrowser, src.aliasMode, src.aliasModeFf, src.ovoBrowser, src.easybr],
		relatedGuides: ["connect-playwright-mcp-antidetect-profile", "open-source-antidetect-browsers", "camoufox-firefox-antidetect-engine-architecture"],
		copy: {
			en: {
				title: "Open-Source Antidetect & MCP Guide (2026)",
				description: "Neutral 2026 architecture overview of open-source antidetect browsers with MCP support: ShardBrowser, AliasMode, Ovobrowser, and selection criteria.",
				category: "Chromium engineering",
				content: "TL;DR: A new wave of open-source antidetect browsers pairs source-level Chromium or Firefox C++ modifications with native **Model Context Protocol (MCP)** servers so AI agents can orchestrate isolated profiles safely. Compare **ShardBrowser**, **AliasMode**, and **Ovobrowser** neutrally below, and follow our [Connect Playwright MCP to Antidetect Profile guide](/en/guides/connect-playwright-mcp-antidetect-profile/).",
				sections: [
					{
						heading: "Ecosystem shift: why MCP matters for isolated browsers",
						body: "Traditional automation tools forced developers to choose between raw CLI Playwright scripts and closed-source commercial GUI browsers. Open-source projects in 2026 increasingly expose local HTTP APIs, loopback CDP endpoints, and native **MCP servers** so desktop AI clients (such as Claude Desktop or Cursor) can launch and interact with explicitly scoped isolated profiles rather than a single unisolated main browser."
					},
					{
						heading: "Neutral architecture overview (verified public docs only)",
						body: "| Project | Base engine | Fingerprint layer | Automation / MCP interface | Primary trade-off |\n| --- | --- | --- | --- | --- |\n| `ShardBrowser` (`ProxyShard/ShardBrowser`) | Modified Chromium build | Engine-level spoofing + bundled device profiles | HTTP API, CDP & built-in MCP server | Newer open-source ecosystem; verify releases before production |\n| `AliasMode` (`aliasmode/aliasmode`) | Open-source Firefox (`aliasmode-firefox` / Camoufox base) + Chromium support | C++ Firefox source modifications | Local mode, automation & MCP support | Firefox extensions only on Gecko engine |\n| `Ovobrowser` (`ovobrowsersupport/ovobrowser`) | Modified Chromium fork | C++ compiled source patches + companion manager UI | CLI flags, automation languages & companion GUI | Self-managed updates across Chromium milestones |\n\n*Note: BrowserHub reports only documented architectural features without inventing star counts, benchmarks, or commercial ratings.*"
					},
					{
						heading: "Security check before attaching any MCP server",
						body: "```bash\n# Verify any profile's CDP port is bound strictly to loopback (127.0.0.1)\ncurl -sS http://127.0.0.1:9222/json/version\n\n# Audit the live attached profile inside BrowserHub before agent tasks:\n# https://browserhub.co/en/tools/browserscan-alternative/\n# https://browserhub.co/en/tools/creepjs-alternative/\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Giving an AI agent direct access to your primary personal browser | Exposes banking, email, and root admin sessions to prompt injection | Always scope MCP access to dedicated, least-privilege isolated profiles |\n| Assuming open-source automatically means zero maintenance | Every fork still requires milestone updates, OS signing, and leak verification | Audit release frequency and test every upgrade in BrowserHub labs |\n| Exposing MCP / CDP ports beyond `127.0.0.1` | Anyone reaching the port controls live cookies and arbitrary JS execution | Keep all debugging and MCP bridges strictly loopback-only |"
					},
					{
						heading: "BrowserHub verification & EasyBR disclosure",
						body: "Whichever open-source or commercial stack you evaluate, follow the practical setup in [Connect Playwright MCP to Antidetect Profile](/en/guides/connect-playwright-mcp-antidetect-profile/) and audit every launched profile with [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/). If you prefer a ready-made desktop multi-account browser with dual-engine isolation instead of self-building forks, compare options in [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=open-source-antidetect-browsers-mcp-landscape-2026) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "What does native MCP support add to an antidetect browser?", answer: "Model Context Protocol (MCP) exposes scoped profile management and browser control tools directly to AI clients over a local server interface." },
					{ question: "Which open-source projects integrate Chromium/Firefox forks with MCP?", answer: "Publicly documented examples include ProxyShard/ShardBrowser (modified Chromium + built-in MCP) and aliasmode/aliasmode (open-source Firefox/Camoufox base + Chromium + MCP), alongside ovobrowsersupport/ovobrowser (C++ Chromium fork + companion manager)." },
					{ question: "Is it safe to expose an antidetect browser's CDP or MCP port to 0.0.0.0?", answer: "No. Any process reaching the debugging port can read cookies and execute arbitrary JS; always keep listeners bound to 127.0.0.1." },
					{ question: "How should I evaluate an open-source antidetect browser before adopting it?", answer: "Check recent commit activity, engine update cadence, code auditability, and test live output inside BrowserHub's BrowserScan Alternative and CreepJS Alternative." }
				]
			},
			"zh-cn": {
				title: "2026 开源指纹浏览器与原生 MCP 生态全景",
				description: "客观中立对比 ShardBrowser、AliasMode、Ovobrowser 等 2026 开源指纹浏览器与原生 MCP 架构，附安全边界与选型建议。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：2026 年新一代开源指纹浏览器开始将 C++ 源码级内核修改与原生 **MCP（Model Context Protocol）** 服务结合，让 AI 客户端可以安全调度最小权限的独立环境。下文基于公开仓库文档中立对比 **ShardBrowser**、**AliasMode** 与 **Ovobrowser**，实战接入可参考[Playwright MCP 连接隔离环境实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)。",
				sections: [
					{
						heading: "生态演进：为什么原生 MCP 成为 2026 新焦点",
						body: "过去开发者不得不在“纯命令行脚本”与“闭源商业多开客户端”之间二选一。2026 年涌现的开源项目普遍同时提供本地 HTTP API、回环 CDP 端点与原生 **MCP Server**，让桌面 AI 客户端可以直接在指定隔离环境中执行任务，避免把个人主浏览器与所有敏感登录态暴露给自动化代理。"
					},
					{
						heading: "客观架构对比（仅引用公开文档已核实特性）",
						body: "| 项目 | 内核基座 | 指纹处理层级 | 自动化 / MCP 能力 | 主要权衡 |\n| --- | --- | --- | --- | --- |\n| `ShardBrowser`（`ProxyShard/ShardBrowser`） | 定制 Chromium 分支 | 引擎级修改 + 内置设备画像 | HTTP API、CDP 与内置 MCP 服务 | 新兴生态，生产部署前需自行审计与验收 |\n| `AliasMode`（`aliasmode/aliasmode`） | 开源 Firefox（`aliasmode-firefox` / Camoufox 基础）+ Chromium 支持 | Firefox C++ 源码层修改 | 本地模式、自动化与 MCP 支持 | Gecko 路线仅兼容 Firefox 扩展 |\n| `Ovobrowser`（`ovobrowsersupport/ovobrowser`） | 定制 Chromium 分支 | C++ 编译期补丁 + 配套管理客户端 | CLI 参数、多语言自动化与配套 GUI | 需自行跟进 Chromium 里程碑更新 |\n\n*说明：BrowserHub 仅客观梳理公开仓库文档特性，不虚构 Star 数、跑分或商业评分。*"
					},
					{
						heading: "接入任意 MCP 服务前的安全基线检查",
						body: "```bash\n# 确认调试端口严格绑定在 127.0.0.1 回环地址\ncurl -sS http://127.0.0.1:9222/json/version\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何高危 | 2026 推荐做法 |\n| --- | --- | --- |\n| 直接让 AI Agent 接管日常主浏览器 | 提示词注入会危及网银、主邮箱与管理员会话 | 始终限定到最小权限的独立隔离环境 |\n| 认为开源等于零维护成本 | 分支仍需持续跟进安全更新、签名与实测验证 | 评估仓库更新频率并在每次升级后复测 |\n| 把 MCP / CDP 端口监听到 `0.0.0.0` | 同网段任意进程可直接接管 Cookie 并执行 JS | 严格限制为 `127.0.0.1` 回环监听 |"
					},
					{
						heading: "BrowserHub 实测与透明披露",
						body: "选型任意开源方案前，建议配合[Playwright MCP 连接隔离环境实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)及[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)、[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)完成核验。如果希望直接获得现成的多账号隔离环境而无需自建维护分支，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=open-source-antidetect-browsers-mcp-landscape-2026)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "原生 MCP 对指纹浏览器有什么实际价值？", answer: "MCP（Model Context Protocol）允许 AI 客户端通过标准本地协议按需启动与操作受控隔离环境，大幅降低胶水脚本维护成本。" },
					{ question: "有哪些公开开源项目支持 MCP 或源码级指纹隔离？", answer: "公开文档中可查的代表项目包括 ProxyShard/ShardBrowser（定制 Chromium + 内置 MCP）、aliasmode/aliasmode（开源 Firefox/Camoufox + Chromium + MCP）以及 ovobrowsersupport/ovobrowser（C++ Chromium 分支 + 配套管理端）。" },
					{ question: "可以把 CDP 或 MCP 端口暴露到 0.0.0.0 吗？", answer: "绝对不要。任何可访问该端口的进程都能读取会话并执行脚本，必须始终绑定到 127.0.0.1。" },
					{ question: "引入开源指纹浏览器前应重点考察哪些指标？", answer: "重点核查代码可审计性、内核里程碑更新频率、社区维护状态，并在 BrowserHub 检测工具里完成实测验收。" }
				]
			}
		}
	}
];

export const chromiumEngineeringOssBatchGuides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-oss-batch-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringOssBatchTranslations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
