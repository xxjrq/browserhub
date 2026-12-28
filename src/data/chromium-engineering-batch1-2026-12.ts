/**
 * Wave 10 — Official Column #5: Chromium & Fingerprint Browser Engineering (Batch 1, 6 bilingual flagship guides).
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
	chromiumGetCode: { title: "Chromium Docs: Get the Code & Build", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/linux/build_instructions.md" },
	gnDocs: { title: "GN meta-build system documentation", url: "https://gn.googlesource.com/gn/+/main/docs/reference.md" },
	chromiumSrc: { title: "Chromium official source repository", url: "https://chromium.googlesource.com/chromium/src/" },
	chromiumWinBuild: { title: "Chromium Docs: Checking out and building on Windows", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/windows_build_instructions.md" },
	angleRepo: { title: "ANGLE official repository", url: "https://chromium.googlesource.com/angle/angle/" },
	skiaDocs: { title: "Skia 2D graphics library documentation", url: "https://skia.org/docs/" },
	w3cCanvas: { title: "HTML Standard: The canvas element", url: "https://html.spec.whatwg.org/multipage/canvas.html" },
	mdnUaData: { title: "MDN: Navigator.userAgentData (Client Hints)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgentData" },
	uaReduction: { title: "Chromium User-Agent Reduction overview", url: "https://www.chromium.org/updates/ua-reduction/" },
	icuDocs: { title: "Unicode ICU Time Zone documentation", url: "https://unicode-org.github.io/icu/userguide/datetime/timezone/" },
	cdpSpec: { title: "Chrome DevTools Protocol specification", url: "https://chromedevtools.github.io/devtools-protocol/" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	nodriver: { title: "nodriver official GitHub repository", url: "https://github.com/ultrafunkamsterdam/nodriver" },
	camoufox: { title: "Camoufox official GitHub repository", url: "https://github.com/daijro/camoufox" },
	boringssl: { title: "BoringSSL official source repository", url: "https://boringssl.googlesource.com/boringssl/" },
	ja4Spec: { title: "FoxIO JA4+ network fingerprinting specification", url: "https://github.com/FoxIO-LLC/ja4" },
	rfc8826: { title: "RFC 8826: WebRTC Security Considerations", url: "https://www.rfc-editor.org/rfc/rfc8826" },
	rfc9113: { title: "RFC 9113: HTTP/2 specification", url: "https://www.rfc-editor.org/rfc/rfc9113" },
	chromeAppBound: { title: "Chromium Security Blog: App-Bound Encryption", url: "https://security.googleblog.com/2024/07/improving-security-of-chrome-cookies-on.html" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "build-chromium-from-source-gn-args-guide",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "adspower", "gologin"],
		relatedTools: ["browserscan", "creepjs", "playwright"],
		sources: [src.chromiumGetCode, src.gnDocs, src.chromiumWinBuild, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-canvas-webgl-fingerprint-source-architecture", "chromium-profile-isolation-cookie-encryption-architecture", "open-source-antidetect-browsers"],
		copy: {
			en: {
				title: "Build Chromium from Source: GN Args Guide",
				description: "Engineering guide to build Chromium from source with depot_tools and gn args, build caches (ccache/Siso/Reclient), packaging, and maintenance cost.",
				category: "Chromium engineering",
				content: "TL;DR: Building Chromium from source revolves around `depot_tools`, `build/`, and `tools/gn/`. Plan realistic SSD space, RAM, and incremental build caching (`ccache` or Siso/Reclient) before maintaining custom patches across major milestones. Test any finished build live in BrowserHub's [Fingerprint Playground](/en/tools/fingerprint-playground/).",
				sections: [
					{
						heading: "Core Chromium source layout for build engineers",
						body: "Before editing build flags or applying custom browser patches, map the core directories that govern every Chromium checkout and keep upstream syncs predictable:\n\n- **`depot_tools/`**: Provides `fetch`, `gclient`, `gn`, and `autoninja` wrappers that synchronize Chromium's pinned `DEPS` graph and prebuilt toolchain binaries.\n- **`build/` and `build/args/`**: Platform toolchains, compiler hardening flags, optimization presets, and official/release GN configuration fragments.\n- **`tools/gn/`**: Meta-build tool generating Ninja build graphs from thousands of `BUILD.gn` files across Blink, V8, `content/`, and `net/`.\n\nKeep custom browser changes isolated inside a small rebaseable git branch or quilt patch queue so every four-week upstream Chrome milestone merge remains transparent, reviewable, and easy to bisect when a regression hits."
					},
					{
						heading: "Minimal fetch & gn args workflow",
						body: "```bash\n# 1) Fetch Chromium source without hooks first when scripting or tuning mirrors\nmkdir -p ~/chromium && cd ~/chromium\nfetch --nohooks chromium\ncd src && gclient sync --with_branch_heads --no-history\n\n# 2) Generate build directory with balanced standalone release GN args\ngn gen out/Release --args='\n  is_debug = false\n  is_component_build = false\n  symbol_level = 0\n  enable_nacl = false\n  proprietary_codecs = false\n'\n\n# 3) Compile only the browser target rather than massive unit test suites\nautoninja -C out/Release chrome\n```\n\nSetting `symbol_level = 0` and `is_component_build = false` cuts link-time disk churn dramatically for verification builds while producing a standalone binary closer to retail layout. Avoid blindly pasting legacy GN flags from old blog posts — run `gn args --list out/Release` to verify every argument against the exact milestone you checked out."
					},
					{
						heading: "Build acceleration & packaging comparison",
						body: "| Option / Platform | Primary mechanism | Operational trade-off |\n| --- | --- | --- |\n| Local `ccache` | Caches preprocessed compiler outputs on disk | Simple on solo Linux/macOS workstations; limited reuse across CI agents |\n| Siso + Reclient (RBE) | Distributed build execution & remote caching | High team throughput; requires remote cache infrastructure & auth setup |\n| Windows packaging | `mini_installer` + Visual Studio / Clang toolchain | Strict signing, DPAPI/App-Bound Encryption & SmartScreen reputation notes |\n| macOS packaging | `.app` bundle + `codesign` & notarization | Hardened runtime and Keychain entitlements require Apple signing credentials |\n\nMaintaining *both* a Chromium fork and a Firefox/Camoufox fork doubles CI compute, rebase conflicts, security backports, and QA surface area. For teams that need isolated multi-account profiles rather than maintaining a custom C++ browser fork, compare options in [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=build-chromium-from-source-gn-args-guide) (disclosure: affiliated product; 5 free isolated profiles)."
					},
					{
						heading: "Common build failures & rebase hygiene",
						body: "Most failed milestone builds stem from three predictable causes: stale `DEPS` sub-repositories after a branch switch (`gclient sync -D` prunes orphaned checkouts), running out of RAM during jumbo LTO/LLD linking (throttle concurrency with `-j`), or accidentally diverging platform system SDK versions on Windows and macOS.\n\nDocument the exact upstream commit SHA, `args.gn` contents, compiler version, and signing configuration alongside every published artifact so bugs reported in production can be reproduced cleanly weeks later."
					},
					{
						heading: "Post-build validation loop",
						body: "Every milestone rebase should pass a repeatable browser check rather than ad-hoc manual clicking. Launch the compiled binary against a throwaway `--user-data-dir` and verify Canvas, WebGL, Client Hints, and WebRTC behavior inside our [Fingerprint Playground](/en/tools/fingerprint-playground/), [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/), and [User Agent Parser](/en/tools/user-agent-parser/). Capture JSON baselines before and after each milestone bump to spot unintended drift immediately."
					}
				],
				faq: [
					{ question: "How do I speed up a local Chromium build?", answer: "Use is_debug = false, symbol_level = 0, compile only the chrome target, and attach ccache on local workstations or Siso/Reclient for team CI." },
					{ question: "Why keep custom browser patches out of core GN files?", answer: "Keeping patches minimal and isolated simplifies rebasing onto new Chromium major releases every 4 weeks without breaking upstream toolchains." },
					{ question: "Is maintaining both Chromium and Firefox forks worth it?", answer: "Usually only for dedicated browser vendors. Each engine requires separate security patching, packaging, code signing, and fingerprint verification pipelines." },
					{ question: "Where can I test a newly built Chromium binary safely?", answer: "Launch it with a fresh temporary --user-data-dir and open BrowserHub's Fingerprint Playground and Canvas Fingerprint Test to confirm baseline signals." }
				]
			},
			"zh-cn": {
				title: "Chromium 源码编译与 GN Args 工程实战指南",
				description: "从源码结构（build/、tools/gn/、depot_tools）拆解 Chromium 编译流程、ccache/Siso/Reclient 加速机制、跨平台打包差异与双核维护成本。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：编译 Chromium 的核心链路围绕 `depot_tools`、`build/` 与 `tools/gn/` 展开。维护自定义补丁前需提前规划 SSD、内存、编译缓存（`ccache` / Siso / Reclient）及 4 周一次的大版本 rebase 成本。编出的二进制可直接打开[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)做基线验收。",
				sections: [
					{
						heading: "核心目录地图：先看清 build/、tools/gn/ 与 depot_tools",
						body: "在动手修改编译参数或注入定制补丁前，先把掌控整个 Chromium 工程的三大核心目录理清，才能保证后续升级和排查可预测：\n\n- **`depot_tools/`**：提供 `fetch`、`gclient`、`gn` 与 `ninja`/`autoninja` 工具链，负责拉取和管理 Chromium 庞大的 `DEPS` 依赖树及预编译工具链。\n- **`build/` 与 `build/args/`**：集中存放跨平台工具链配置、编译器安全加固参数、优化选项与官方构建预设片段。\n- **`tools/gn/`**：元构建工具，将分散在 Blink、V8、`content/` 与 `net/` 下数以千计的 `BUILD.gn` 转换成 Ninja 构建图。\n\n工程实践建议：将所有自定义指纹一致性或隔离补丁收敛在独立、最小化、可追溯的 git 分支或补丁队列中，避免直接大改上游核心构建文件，否则每次跟随官方大版本同步都会付出高昂的冲突合并代价。"
					},
					{
						heading: "最小化拉取与 gn args 编译命令",
						body: "```bash\nmkdir -p ~/chromium && cd ~/chromium\nfetch --nohooks chromium\ncd src && gclient sync --with_branch_heads --no-history\n\ngn gen out/Release --args='\n  is_debug = false\n  is_component_build = false\n  symbol_level = 0\n  enable_nacl = false\n  proprietary_codecs = false\n'\n\nautoninja -C out/Release chrome\n```\n\n其中 `symbol_level = 0` 与 `is_component_build = false` 能显著减少链接阶段的磁盘读写与内存峰值，同时产出更接近正式发行形态的独立二进制。切忌照搬多年以前的旧博客参数，每次切换里程碑分支后建议运行 `gn args --list out/Release` 核对受支持参数清单。"
					},
					{
						heading: "编译加速与跨平台打包对比",
						body: "| 维度 | 核心机制 | 工程权衡 |\n| --- | --- | --- |\n| 本地 `ccache` | 在本地磁盘缓存预处理后的编译产物 | 适合单机开发迭代；多台 CI 机器之间无法共享复用 |\n| Siso + Reclient (RBE) | 分布式远程编译与共享缓存体系 | 团队并发构建收益高；需配套远程缓存基础设施与鉴权 |\n| Windows 打包 | `mini_installer` + VS/Clang 工具链 | 需重点关注代码签名、SmartScreen 信誉与 App-Bound 加密 |\n| macOS 打包 | `.app` Bundle + `codesign` 与公证 | 需配置 Hardened Runtime 与 Keychain 权限声明 |\n\n同时维护 Chromium 与 Firefox/Camoufox 双内核会让 CI 算力、安全补丁同步、跨平台签名与回归测试成本直接翻倍。若团队核心诉求是业务多账号隔离而非长期养一支 C++ 浏览器内核研发队伍，可直接前往[36+ 款指纹浏览器对比页](/zh-cn/compare/)选型，或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=build-chromium-from-source-gn-args-guide)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					},
					{
						heading: "常见编译故障与大版本合并规范",
						body: "绝大多数大版本同步失败都源于三类可预测问题：切分支后遗留陈旧子仓依赖（执行 `gclient sync -D` 清理孤立目录）、并行链接阶段耗尽物理内存（可通过 `-j` 限制并发数缓解）、以及 Windows/macOS 本地 SDK 版本与官方锁定的工具链不一致。\n\n每次发布构建产物时，建议同步归档上游基线 commit SHA、完整的 `args.gn`、编译器版本与签名配置摘要，确保线上反馈的任何崩溃或指纹异常都能在数周后精准复现。"
					},
					{
						heading: "编译后自动化冒烟验收闭环",
						body: "每次大版本 rebase 完成后，不要只靠人工点开网页确认能上网，而应当建立可重复执行的验收闭环：使用全新临时 `--user-data-dir` 启动新编译二进制，依次打开[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)、[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)与[UA 解析器](/zh-cn/tools/user-agent-parser/)，导出 JSON 基线并与上一版本对比，及时发现渲染、Client Hints、WebRTC 或原型完整性层面的非预期漂移。"
					}
				],
				faq: [
					{ question: "如何降低 Chromium 本地编译耗时？", answer: "关闭调试符号（symbol_level = 0）、仅编译 chrome 目标，并在单机挂载 ccache 或在团队 CI 使用 Siso/Reclient 远程缓存。" },
					{ question: "为什么不建议大改上游 GN 默认文件？", answer: "Chromium 每 4 周迭代一个大版本，收敛补丁范围能大幅降低合并冲突与构建回归风险。" },
					{ question: "中小团队值得维护双内核分支吗？", answer: "通常不值得。Chromium 与 Firefox 双核意味着双倍安全补丁、打包签名与指纹测试工作量。" },
					{ question: "新编出的浏览器如何快速做指纹基线测试？", answer: "挂载空 --user-data-dir 启动，依次打开 BrowserHub 指纹游乐场与 Canvas 检测页核对基础信号。" }
				]
			}
		}
	},
	{
		slug: "chromium-canvas-webgl-fingerprint-source-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "multilogin"],
		relatedTools: ["creepjs", "browserscan", "browserleaks"],
		sources: [src.chromiumSrc, src.angleRepo, src.skiaDocs, src.w3cCanvas],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "canvas-fingerprint-test", "webgl-fingerprint-test"],
		copy: {
			en: {
				title: "Chromium Canvas & WebGL Fingerprint Source",
				description: "Source-level breakdown of Chromium Canvas 2D and WebGL pipelines (Blink, Skia, ANGLE, gpu/), dual-render noise limits, and hardware consistency.",
				category: "Chromium engineering",
				content: "TL;DR: Canvas and WebGL outputs emerge from Blink bindings (`third_party/blink/renderer/modules/canvas/`), Skia rasterization (`third_party/skia/`), ANGLE translation (`third_party/angle/`), and the GPU process (`gpu/`). Random JS pixel noise breaks under dual-render diffs — verify live with our [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/).",
				sections: [
					{
						heading: "Real Chromium rendering pipeline from JS call to pixels",
						body: "Understanding why two seemingly identical Chromium binaries produce different Canvas or WebGL hashes requires tracing the full call chain from JavaScript down to the graphics driver:\n\n1. **Blink WebIDL layer (`third_party/blink/renderer/modules/canvas/`)**: Exposes `toDataURL`, `getImageData`, `measureText`, and `OffscreenCanvas` methods to page scripts and Web Workers.\n2. **Skia 2D rasterization (`third_party/skia/`)**: Handles anti-aliasing curves, Bezier path math, blend compositing, and platform-specific font glyph hinting/subpixel rendering.\n3. **ANGLE translation (`third_party/angle/`)**: Translates WebGL API calls into native OS backends — Direct3D 11/12 on Windows, Metal on macOS, and Vulkan or OpenGL ES on Linux.\n4. **GPU process (`gpu/`)**: Executes compiled shaders out-of-process, guards renderer sandboxing, and returns `VENDOR`, `RENDERER`, and `UNMASKED_RENDERER_WEBGL` strings via `WEBGL_debug_renderer_info`."
					},
					{
						heading: "Why font stacks, DPI scaling & GPU backends cause drift",
						body: "Even without touching Chromium source code, moving a profile from Windows to macOS or from a hardware GPU to a headless Linux container immediately shifts pixel rounding across anti-aliased text and translucent gradients. Linux containers without real GPU drivers fall back to `SwiftShader` or `llvmpipe`, which both alters pixel hashes and broadcasts an unmistakable software renderer string to every site.\n\nLikewise, changing `devicePixelRatio` or installing a different CJK/serif font package shifts glyph fallback metrics inside Skia and creates a brand-new Canvas signature without any deliberate spoofing."
					},
					{
						heading: "Comparison: JS noise extensions vs engine-level consistency",
						body: "| Approach | Dual-render diff (`#1 == #2`) | `Function.prototype.toString` | GPU / shader realism | Maintenance cost |\n| --- | --- | --- | --- | --- |\n| Random JS noise plugin | Fails (pixels oscillate) | Often fails (`TAMPERED`) | Low | Very low |\n| Deterministic seeded noise | Passes same-session diff | Needs native binding care | Medium (cross-API risk) | High |\n| Real hardware-aligned profile | Passes cleanly | Passes (`native code`) | High | Medium |\n\nTest how your current browser behaves right now inside our [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) (which runs dual-render pixel diffs, measured local RGB entropy, and `toDataURL` prototype checks locally with zero uploads)."
					},
					{
						heading: "Minimal console probe to inspect Canvas & WebGL surfaces",
						body: "```javascript\nconst c = document.createElement('canvas');\nc.width = 200; c.height = 40;\nconst ctx = c.getContext('2d');\nctx.font = '14px Arial';\nctx.fillText('BH-probe-2026', 8, 24);\nconst first = c.toDataURL('image/png');\nconst second = c.toDataURL('image/png');\nconsole.log({\n  sameRender: first === second,\n  nativeToDataURL: /\\[native code\\]/.test(HTMLCanvasElement.prototype.toDataURL.toString())\n});\n```"
					},
					{
						heading: "Engineering takeaway for fingerprint browser teams",
						body: "Never patch `toDataURL` alone while leaving `getImageData`, `OffscreenCanvas`, `WebGL`, or `DedicatedWorker` contexts reporting contradictory data. Any thorough anti-fraud or QA audit checks **determinism across repeated draws**, **native prototype integrity**, and **cross-API consistency** between the declared OS, font stack, and GPU vendor. Always cross-verify builds using both [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) and [CreepJS Alternative](/en/tools/creepjs-alternative/)."
					}
				],
				faq: [
					{ question: "Which Chromium directories produce Canvas and WebGL fingerprints?", answer: "Primarily third_party/blink/renderer/modules/canvas/, third_party/skia/, third_party/angle/, and gpu/." },
					{ question: "Why do Canvas Defender extensions fail dual-render checks?", answer: "Injecting fresh random noise on every call produces different hashes across two identical draws and can break native code prototype checks." },
					{ question: "What is ANGLE's role in WebGL fingerprinting?", answer: "ANGLE translates WebGL calls to native GPU backends like D3D11/12, Metal, or Vulkan, shaping shader precision and reported renderer strings." },
					{ question: "Where can I test Canvas determinism and prototype integrity free?", answer: "Open BrowserHub's Canvas & WebGL Fingerprint Test to run dual-render SHA-256 checks, entropy measurement, and native-code verification locally." }
				]
			},
			"zh-cn": {
				title: "Chromium Canvas 与 WebGL 指纹源码架构拆解",
				description: "深入 Blink、Skia、ANGLE 与 gpu/ 源码目录解析 Canvas 2D/WebGL 指纹成因、双次渲染噪声破绽与硬件一致性工程方案。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Canvas 与 WebGL 指纹来自 Blink 绑定（`third_party/blink/renderer/modules/canvas/`）、Skia 光栅化（`third_party/skia/`）、ANGLE 转换层（`third_party/angle/`）与 GPU 进程（`gpu/`）。粗糙的 JS 随机加噪插件会在双次渲染 diff 下直接暴露，建议直接用[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)实测。",
				sections: [
					{
						heading: "从 JS 调用到像素输出的四层源码管线",
						body: "要理解为什么两台同样运行 Chromium 的设备会产生完全不同的 Canvas 与 WebGL 哈希，必须沿源码调用链逐层往下看：\n\n1. **Blink WebIDL 层（`third_party/blink/renderer/modules/canvas/`）**：向主窗口与 Web Worker 暴露 `toDataURL`、`getImageData`、`measureText` 与 `OffscreenCanvas` 接口。\n2. **Skia 二维光栅化（`third_party/skia/`）**：负责抗锯齿曲线、贝塞尔路径计算、混合合成以及与操作系统字体渲染引擎强相关的字形亚像素光栅化。\n3. **ANGLE 后端转换（`third_party/angle/`）**：把 WebGL 调用转译到 Windows Direct3D 11/12、macOS Metal 或 Linux Vulkan/OpenGL 驱动接口。\n4. **GPU 进程（`gpu/`）**：在独立沙盒进程执行着色器代码，并经由 `WEBGL_debug_renderer_info` 返回 `VENDOR`、`RENDERER` 与 `UNMASKED_RENDERER_WEBGL`。"
					},
					{
						heading: "为什么字体栈、DPI 缩放与软件 GPU 会引发漂移",
						body: "即便一行源码都不改，把环境从 Windows 迁到 macOS，或从实体显卡迁到 Linux 无头容器，抗锯齿文字与渐变色的浮点舍入都会发生细微偏移。没有实体 GPU 驱动的 Linux 容器往往会回退到 `SwiftShader` 或 `llvmpipe`，这不仅改变像素哈希，还会把极其显眼的软件渲染器名称直接暴露给目标站点。同时，增删系统字体包也会直接改变 Skia 字形回退结果。"
					},
					{
						heading: "方案对比：随机加噪扩展 vs 内核一致性",
						body: "| 方案 | 双次渲染对比 (`#1 == #2`) | 原型 `native code` | GPU 真实度 | 工程成本 |\n| --- | --- | --- | --- | --- |\n| JS 随机加噪插件 | 失败（哈希抖动） | 易失败（`TAMPERED`） | 低 | 极低 |\n| 确定性种子噪声 | 同会话稳定 | 需原生绑定处理 | 中（跨 API 风险） | 高 |\n| 硬件栈一致的独立环境 | 通过 | 通过 | 高 | 中 |"
					},
					{
						heading: "快速自测脚本（控制台只读执行）",
						body: "```javascript\nconst c = document.createElement('canvas');\nc.width = 200; c.height = 40;\nconst ctx = c.getContext('2d');\nctx.font = '14px Arial';\nctx.fillText('BH-probe-2026', 8, 24);\nconst first = c.toDataURL('image/png');\nconst second = c.toDataURL('image/png');\nconsole.log({\n  sameRender: first === second,\n  nativeToDataURL: /\\[native code\\]/.test(HTMLCanvasElement.prototype.toDataURL.toString())\n});\n```"
					},
					{
						heading: "内核研发避坑要点与交叉验证",
						body: "切忌只修改 `toDataURL` 而忽略 `getImageData`、`OffscreenCanvas`、`WebGL` 与 `Worker` 子线程上下文。任何严肃的指纹检测都会同时核验**同一会话多次绘制的确定性**、**原型函数原生标记**以及**操作系统、字体栈与显卡型号的跨 API 合理性**。完整验收请联动[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)和[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)。"
					}
				],
				faq: [
					{ question: "Chromium 中哪些源码目录影响 Canvas 与 WebGL？", answer: "核心包括 third_party/blink/renderer/modules/canvas/、third_party/skia/、third_party/angle/ 与 gpu/。" },
					{ question: "为什么加噪插件容易被双次渲染抓住？", answer: "每次读取注入随机偏移会导致同页面两次绘制哈希不同，且 JS 包装函数容易破坏 native code 检查。" },
					{ question: "ANGLE 在 WebGL 指纹里起什么作用？", answer: "ANGLE 把 WebGL 映射到 D3D/Metal/Vulkan 等底层图形接口，直接影响渲染细节与 GPU 字符串。" },
					{ question: "哪里免费测试双次渲染与原型篡改？", answer: "直接使用 BrowserHub 的 Canvas 与 WebGL 指纹检测页，纯本地完成 SHA-256 与原型校验。" }
				]
			}
		}
	},
	{
		slug: "chromium-client-hints-navigator-timezone-parity",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
		relatedTools: ["browserscan", "creepjs", "whoer"],
		sources: [src.chromiumSrc, src.mdnUaData, src.uaReduction, src.icuDocs],
		relatedGuides: ["user-agent-client-hints-check", "browser-timezone-language-check", "build-chromium-from-source-gn-args-guide"],
		copy: {
			en: {
				title: "Chromium Client Hints & Timezone Parity",
				description: "Source-level guide to Chromium User-Agent, Sec-CH-UA (user_agent_utils.cc), V8 Intl timezone (js-date-time-format.cc), ICU, and Worker parity.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium derives UA & Client Hints in `components/embedder_support/user_agent_utils.cc`, while `Intl.DateTimeFormat` reads ICU timezone data via `v8/src/objects/js-date-time-format.cc` and `third_party/icu/`. Every patch must stay synchronized across HTTP headers, main `Window`, `Worker`, and `iframe` contexts. Audit live with [User Agent Parser](/en/tools/user-agent-parser/) and [Timezone & Language Checker](/en/tools/timezone-language-checker/).",
				sections: [
					{
						heading: "Source directories behind UA-CH and Intl timezones",
						body: "Keeping browser identity headers and locale outputs coherent across HTTP, JavaScript, and secondary execution contexts requires knowing exactly where Chromium constructs each value:\n\n- **`components/embedder_support/user_agent_utils.cc`**: Centralizes Chromium's reduced `User-Agent` string alongside `Sec-CH-UA-*` high-entropy Client Hints (`architecture`, `bitness`, `model`, `platformVersion`, and `uaFullVersion`).\n- **`v8/src/objects/js-date-time-format.cc`**: Implements ECMAScript `Intl.DateTimeFormat().resolvedOptions().timeZone`, offset calculations, and locale formatting rules inside the V8 runtime.\n- **`third_party/icu/`**: Provides the underlying IANA timezone database, historical Daylight Saving Time (DST) transitions, and CLDR locale data tables consumed by both V8 and Blink."
					},
					{
						heading: "Why UA reduction increased Client Hints importance",
						body: "Under Chromium's User-Agent Reduction rollout, legacy `User-Agent` tokens freeze OS details such as `Windows NT 10.0` or `Mac OS X 10_15_7` and simplify minor browser versions. Sites now request high-entropy Client Hints over HTTPS (`Accept-CH`) or read `navigator.userAgentData.getHighEntropyValues()` directly. A profile claiming macOS in `navigator.userAgent` while advertising `Windows` inside `Sec-CH-UA-Platform` or `architecture: x86` triggers an immediate inconsistency signal."
					},
					{
						heading: "Cross-context parity matrix",
						body: "| Signal | HTTP header layer | Main `Window` JS | `DedicatedWorker` / `iframe` | BrowserHub tool |\n| --- | --- | --- | --- | --- |\n| Browser & version | `User-Agent` & `Sec-CH-UA` | `navigator.userAgent` / `userAgentData` | `WorkerNavigator` | [User Agent Parser](/en/tools/user-agent-parser/) |\n| OS platform | `Sec-CH-UA-Platform` | `navigator.platform` | `WorkerNavigator.platform` | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Timezone & DST | Inferred from exit IP GeoIP | `Intl.DateTimeFormat` / `Date` | Worker `Intl` | [Timezone & Language Checker](/en/tools/timezone-language-checker/) |\n| Language | `Accept-Language` | `navigator.languages` | `WorkerNavigator.languages` | [Timezone & Language Checker](/en/tools/timezone-language-checker/) |"
					},
					{
						heading: "Quick cross-check commands",
						body: "```bash\n# Inspect live HTTP User-Agent, Sec-CH-UA, and Accept-Language echoed by origin\ncurl -sS https://browserhub.co/fpapi/echo | jq '.headers'\n\n# Verify Linux container host timezone before starting Chromium\ntimedatectl && date +%Z%z\n```"
					},
					{
						heading: "Why partial JS overrides break instantly",
						body: "Overriding `navigator.userAgent`, `navigator.languages`, or `Intl.DateTimeFormat` strictly on the main window leaves `Sec-CH-UA`, `Accept-Language`, sandboxed iframes, and Dedicated Web Workers reporting the real host OS and timezone. Aligning values at the embedder and ICU configuration layer — or passing consistent `TZ` and `--lang` settings per isolated process — ensures all four surfaces stay identical across normal page loads, API fetches, and background worker threads."
					}
				],
				faq: [
					{ question: "Where does Chromium generate Sec-CH-UA headers?", answer: "High-entropy Client Hints and reduced User-Agent strings are coordinated inside components/embedder_support/user_agent_utils.cc." },
					{ question: "How does Intl.DateTimeFormat resolve the browser timezone?", answer: "V8 implements Intl.DateTimeFormat in v8/src/objects/js-date-time-format.cc backed by IANA timezone tables in third_party/icu/." },
					{ question: "Why must Worker contexts match the main Window?", answer: "Anti-bot scripts spawn DedicatedWorkers and iframes to catch main-thread JS spoofing extensions that forget secondary execution contexts." },
					{ question: "Where can I test UA-CH and timezone parity free?", answer: "Use BrowserHub's User Agent Parser and Timezone & Language Leak Checker to inspect HTTP headers, Client Hints, Intl timezones, and copy Chrome flags." }
				]
			},
			"zh-cn": {
				title: "Chromium Client Hints 与时区一致性架构",
				description: "基于 user_agent_utils.cc、js-date-time-format.cc 与 third_party/icu/ 源码拆解 UA-CH 高熵字段、Intl 时区与 Worker 跨上下文一致性。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 在 `components/embedder_support/user_agent_utils.cc` 统一生成 UA 与 `Sec-CH-UA` 高熵字段，V8 通过 `v8/src/objects/js-date-time-format.cc` 调用 `third_party/icu/` 解析 `Intl` 时区。任何修改都必须同步 HTTP 头、主窗口、`Worker` 与 `iframe`。可用[UA 解析器](/zh-cn/tools/user-agent-parser/)与[时区语言检测](/zh-cn/tools/timezone-language-checker/)现场核验。",
				sections: [
					{
						heading: "核心源码目录与职责分工",
						body: "想让浏览器身份信息在 HTTP、主线程 JS 与子线程上下文之间保持严丝合缝，先要认清三个关键源码模块：\n\n- **`components/embedder_support/user_agent_utils.cc`**：负责缩减版 `User-Agent` 字符串以及 `Sec-CH-UA-*` 高熵 Client Hints（包括架构、位数、系统版本与完整浏览器版本号）。\n- **`v8/src/objects/js-date-time-format.cc`**：在 V8 引擎内部实现 `Intl.DateTimeFormat().resolvedOptions().timeZone` 与区域格式化逻辑。\n- **`third_party/icu/`**：提供底层 IANA 时区数据库、历史夏令时切换规则以及 CLDR 本地化数据表，供 V8 与 Blink 共同读取。"
					},
					{
						heading: "UA 缩减策略实施后为何 Client Hints 成为核心检查点",
						body: "随着 Chromium 推行 User-Agent Reduction，传统 UA 字符串中的系统版本（如 `Windows NT 10.0` 或 `Mac OS X 10_15_7`）与次版本号已被冻结。现代站点广泛通过 `Accept-CH` 响应头或 `navigator.userAgentData.getHighEntropyValues()` 读取真实高熵信息。如果扩展只修改了 `navigator.userAgent`，却忘了同步 `Sec-CH-UA-Platform` 或架构字段，风控系统会瞬间判定为伪造。"
					},
					{
						heading: "四层一致性核验矩阵",
						body: "| 信号 | HTTP 请求头 | 主窗口 JS | `Worker` / `iframe` | 实测工具 |\n| --- | --- | --- | --- | --- |\n| 浏览器与版本 | `User-Agent` / `Sec-CH-UA` | `navigator.userAgentData` | `WorkerNavigator` | [UA 解析器](/zh-cn/tools/user-agent-parser/) |\n| 操作系统 | `Sec-CH-UA-Platform` | `navigator.platform` | `WorkerNavigator.platform` | [CreepJS 替代](/zh-cn/tools/creepjs-alternative/) |\n| 时区与偏移 | IP GeoIP 推断 | `Intl.DateTimeFormat` | Worker `Intl` | [时区语言检测](/zh-cn/tools/timezone-language-checker/) |\n| 语言 | `Accept-Language` | `navigator.languages` | `WorkerNavigator.languages` | [时区语言检测](/zh-cn/tools/timezone-language-checker/) |"
					},
					{
						heading: "常用只读排查命令",
						body: "```bash\ncurl -sS https://browserhub.co/fpapi/echo | jq '.headers'\ntimedatectl && date +%Z%z\n```"
					},
					{
						heading: "为什么主线程 JS Hook 必露馅",
						body: "只覆盖主窗口的 JS 属性无法同步服务端收到的 `Sec-CH-UA`、`Accept-Language` 请求头，也经常漏掉沙盒 `iframe` 和 `DedicatedWorker` 子线程。工程上必须在 embedder 层和 ICU 初始化配置处统一收口，或者在独立浏览器进程启动时传入匹配的 `TZ` 与 `--lang` 参数，才能让四层检测结果始终保持一致。建议结合[UA 解析器](/zh-cn/tools/user-agent-parser/)中的 JS/Python 示例代码与[时区语言检测](/zh-cn/tools/timezone-language-checker/)完成上线前复核。"
					}
				],
				faq: [
					{ question: "Sec-CH-UA 高熵字段在哪个源码文件生成？", answer: "主要由 components/embedder_support/user_agent_utils.cc 统一生成与协调。" },
					{ question: "Intl.DateTimeFormat 的时区数据来自哪里？", answer: "由 v8/src/objects/js-date-time-format.cc 读取 third_party/icu/ 中的 IANA 时区表。" },
					{ question: "为什么必须检查 Worker 与 iframe 一致性？", answer: "风控脚本常在 Worker 与沙盒 iframe 内复读平台和语言参数，专抓只覆盖主线程的伪造插件。" },
					{ question: "哪里免费实测 UA-CH 与时区对齐？", answer: "使用 BrowserHub 的 UA 解析器与时区语言一致性检测页，可一键对比 HTTP 请求头并复制启动参数。" }
				]
			}
		}
	},
	{
		slug: "chrome-devtools-protocol-runtime-enable-detection-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["creepjs", "brotector", "playwright"],
		sources: [src.cdpSpec, src.chromiumSrc, src.patchright, src.nodriver, src.camoufox],
		relatedGuides: ["playwright-stealth-guide-2026", "connect-playwright-mcp-antidetect-profile", "selenium-browser-fingerprint-detection-fix"],
		copy: {
			en: {
				title: "CDP Runtime.enable Detection Architecture",
				description: "Source-level guide to Chrome DevTools Protocol (v8/src/inspector/, content/browser/devtools/) Runtime.enable leaks vs Patchright, nodriver & Camoufox.",
				category: "Chromium engineering",
				content: "TL;DR: Standard browser automation enables `Runtime.enable` through `content/browser/devtools/` and `v8/src/inspector/`, creating console serialization side effects detectable even when `navigator.webdriver` is hidden. Compare `Patchright`, `nodriver`, and `Camoufox` below and verify live in our [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Where CDP automation signals originate in Chromium",
						body: "Automation frameworks communicate with Chromium over the Chrome DevTools Protocol (CDP). Three internal directories determine the exact observable artifacts a page can probe:\n\n- **`v8/src/inspector/`**: Implements the `Runtime` domain (`Runtime.enable`, `Runtime.consoleAPICalled`, `Runtime.evaluate`) and exception/stack inspection hooks inside V8.\n- **`content/browser/devtools/`**: Routes DevTools sessions, `Page.addScriptToEvaluateOnNewDocument`, and remote debugging WebSocket endpoints between the browser process and renderer.\n- **`third_party/blink/renderer/core/frame/navigator.cc`**: Exposes `navigator.webdriver` tied to automation launch flags."
					},
					{
						heading: "How Runtime.enable side effects are detected",
						body: "When an automation client turns on `Runtime.enable`, V8 eagerly prepares preview metadata whenever a page logs objects to the DevTools console or formats an error stack trace. For example, passing an `Error` instance with a getter on `stack` to `console.debug` triggers that getter under an active `Runtime.enable` inspector session even when DevTools UI is closed.\n\nNo amount of client-side `playwright-stealth` JS patching removes an active inspector domain at the V8 layer. That is why modern anti-bot suites detect vanilla Playwright sessions even after `navigator.webdriver`, `window.chrome`, and plugins appear completely spotless."
					},
					{
						heading: "Architecture comparison: Patchright vs nodriver vs Camoufox",
						body: "| Stack | Driver / protocol layer | `Runtime.enable` exposure | `Page.addScriptToEvaluateOnNewDocument` | Best fit |\n| --- | --- | --- | --- | --- |\n| Standard Playwright + stealth | Standard CDP + JS init script | High | Used heavily | Internal QA only |\n| `Patchright` | Patched Chromium Playwright fork | Avoids default `Runtime.enable` | Uses isolated execution contexts | Authorized Chromium automation |\n| `nodriver` | Direct async CDP client | Skips standard Playwright driver | Optional / minimal | Lightweight Python scripts |\n| `Camoufox` | Firefox C++ engine build | Not applicable (Firefox Juggler) | Engine-level patches | Firefox automation pipelines |"
					},
					{
						heading: "Read-only local CDP check snippet",
						body: "```bash\n# Inspect an existing loopback-only CDP endpoint (never bind 0.0.0.0)\ncurl -sS http://127.0.0.1:9222/json/version\n```"
					},
					{
						heading: "Operational security rule & live verification",
						body: "Treat any open `--remote-debugging-port` as equivalent to full root control over that browser profile's cookies, extensions, and authenticated sessions. Bind debugging ports strictly to `127.0.0.1`, never expose them to your LAN or public internet, and close the listener once the task finishes. Verify attached browser sessions directly inside our [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) and review practical trade-offs in our [playwright-stealth 2026 guide](/en/guides/playwright-stealth-guide-2026/) and [Connect Playwright MCP to Antidetect Profile guide](/en/guides/connect-playwright-mcp-antidetect-profile/)."
					}
				],
				faq: [
					{ question: "Which Chromium directories implement CDP Runtime.enable?", answer: "V8 inspector sessions live in v8/src/inspector/, and browser-side DevTools routing lives in content/browser/devtools/." },
					{ question: "Why can sites detect Runtime.enable even with playwright-stealth?", answer: "Because JS init scripts run inside the page while the inspector session itself triggers side effects during console or error serialization." },
					{ question: "How do Patchright and nodriver differ architecturally?", answer: "Patchright modifies the Playwright Chromium driver to avoid leaky CDP defaults, whereas nodriver connects directly over async CDP without WebDriver." },
					{ question: "Where can I test live CDP and prototype leaks?", answer: "Run BrowserHub's CreepJS Lie & CDP Detector directly inside the attached browser window." }
				]
			},
			"zh-cn": {
				title: "CDP Runtime.enable 检测原理与内核架构拆解",
				description: "基于 v8/src/inspector/ 与 content/browser/devtools/ 源码解析 Runtime.enable、navigator.webdriver 破绽及 Patchright/nodriver/Camoufox 对比。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：传统自动化框架会经由 `content/browser/devtools/` 与 `v8/src/inspector/` 开启 `Runtime.enable`，即使隐藏了 `navigator.webdriver`，控制台序列化副作用依然可被识别。请结合[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)与[playwright-stealth 2026 评测](/zh-cn/guides/playwright-stealth-guide-2026/)实测。",
				sections: [
					{
						heading: "CDP 检测信号在 Chromium 里的真实源头",
						body: "自动化工具通过 Chrome DevTools Protocol（CDP）驱动浏览器，页面能探测到的核心自动化破绽主要源于以下三个源码目录：\n\n- **`v8/src/inspector/`**：实现 V8 引擎内的 `Runtime` 域（`Runtime.enable`、`Runtime.consoleAPICalled`、`Runtime.evaluate`）以及异常调用栈采集逻辑。\n- **`content/browser/devtools/`**：管理浏览器进程与渲染进程间的 DevTools 会话、`Page.addScriptToEvaluateOnNewDocument` 注入机制与远程调试 WebSocket 端口。\n- **`third_party/blink/renderer/core/frame/navigator.cc`**：控制与自动化启动标志挂钩的 `navigator.webdriver` 属性。"
					},
					{
						heading: "为什么 Runtime.enable 副作用无法靠 JS 插件屏蔽",
						body: "当自动化驱动启用 `Runtime.enable` 后，只要网页向控制台输出对象（例如调用 `console.debug` 输出带自定义 getter 的 `Error` 实例），V8 inspector 就会主动序列化其属性 preview，从而触发常规未调试浏览中不会触发的 getter 调用。客户端注入的 `playwright-stealth` 只能在页面 JS 世界打补丁，无法关闭底层 V8 inspector 会话，这正是许多看似“指纹全绿”的脚本仍被拦截的根本原因。"
					},
					{
						heading: "主流路线架构对比（2026）",
						body: "| 方案 | 驱动与协议层 | `Runtime.enable` 暴露 | 脚本注入风险 | 适用场景 |\n| --- | --- | --- | --- | --- |\n| 标准 Playwright + stealth | 标准 CDP + JS 注入 | 高 | 高 | 内部 QA 测试 |\n| `Patchright` | 修补驱动层分支 | 规避默认开启 | 低（隔离上下文） | 授权 Chromium 自动化 |\n| `nodriver` | 直连异步 CDP | 绕开标准驱动 | 中低 | 轻量 Python 脚本 |\n| `Camoufox` | Firefox C++ 定制 | 不适用（Juggler） | 低（引擎层） | Firefox 自动化 |"
					},
					{
						heading: "只读核验本地回环 CDP 端口",
						body: "```bash\ncurl -sS http://127.0.0.1:9222/json/version\n```"
					},
					{
						heading: "安全边界与上线前验收",
						body: "任何开放的 `--remote-debugging-port` 都等价于当前浏览器环境的完全控制权（可读取全部 Cookie 并执行任意脚本）。务必将其严格绑定到 `127.0.0.1`，严禁暴露在 `0.0.0.0` 或公网；任务结束立刻关闭监听。连接后建议直接在目标窗口运行[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)，并配合[Playwright MCP 连接隔离环境实战](/zh-cn/guides/connect-playwright-mcp-antidetect-profile/)排查遗留风险。"
					}
				],
				faq: [
					{ question: "Runtime.enable 在 Chromium 哪个目录实现？", answer: "核心位于 v8/src/inspector/，浏览器端路由与会话管理位于 content/browser/devtools/。" },
					{ question: "为什么开了 playwright-stealth 仍会被检测 CDP？", answer: "JS 注入脚本无法消除底层 DevTools inspector 对 console/Error 对象序列化的副作用。" },
					{ question: "Patchright 与 nodriver 架构上有何不同？", answer: "Patchright 修补了 Playwright 驱动层的默认 CDP 行为，nodriver 则跳过 WebDriver 直接异步通信 CDP。" },
					{ question: "哪里免费实测当前会话的 CDP 泄漏？", answer: "直接在待测浏览器打开 BrowserHub 的 CreepJS 测谎与 CDP 检测工具。" }
				]
			}
		}
	},
	{
		slug: "chromium-boringssl-ja3-ja4-webrtc-leak-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "gologin", "adspower", "octo-browser"],
		relatedTools: ["browserleaks", "browserscan", "dnsleaktest"],
		sources: [src.boringssl, src.ja4Spec, src.rfc8826, src.rfc9113, src.chromiumSrc],
		relatedGuides: ["ja3-ja4-tls-fingerprint-checker-guide", "webrtc-leak-check", "dns-leak-test-browser-proxy"],
		copy: {
			en: {
				title: "Chromium BoringSSL JA3/JA4 & WebRTC Leaks",
				description: "Engineering architecture of Chromium BoringSSL TLS (ssl_client_socket_impl.cc), JA3/JA4, HTTP/2 frames (net/spdy/), and WebRTC ICE/STUN leaks.",
				category: "Chromium engineering",
				content: "TL;DR: Transport-layer fingerprints happen before JavaScript runs: Chromium negotiates TLS via `third_party/boringssl/` and `net/socket/ssl_client_socket_impl.cc`, HTTP/2 frames via `net/spdy/`, and UDP STUN probes via `third_party/webrtc/`. Test live leaks with our [WebRTC Leak Test](/en/tools/webrtc-leak-test/) and [DNS Leak Test](/en/tools/dns-leak-test/).",
				sections: [
					{
						heading: "Transport-layer directories in Chromium",
						body: "Before a single byte of HTML or JavaScript executes, edge WAFs and CDNs inspect four transport-layer surfaces implemented inside Chromium:\n\n- **`third_party/boringssl/`**: Chromium's TLS 1.3 library defining cipher suite ordering, supported curves, signature algorithms, and GREASE values hashed into JA3 and JA4 fingerprints.\n- **`net/socket/ssl_client_socket_impl.cc`**: Coordinates BoringSSL handshakes, ALPN (`h2` vs `http/1.1`), and session resumption.\n- **`net/spdy/`**: Emits HTTP/2 `SETTINGS`, `WINDOW_UPDATE`, stream priority, and pseudo-header ordering (`:method`, `:authority`, `:scheme`, `:path`).\n- **`third_party/webrtc/`**: Performs ICE candidate gathering and UDP STUN binding requests capable of bypassing TCP-only HTTP proxies."
					},
					{
						heading: "JA3 vs JA4 and why extension permutation matters",
						body: "Modern Chromium permutes TLS extension order across connections to prevent ossification, which frequently rotates legacy JA3 hashes. JA4 addresses this by sorting extension values and encoding protocol, TLS version, SNI presence, cipher count, extension count, and ALPN in a human-readable structured string. Even a perfect TLS handshake fails consistency checks if the subsequent HTTP/2 `SETTINGS` frame looks like OpenSSL/Go/Python instead of Chromium."
					},
					{
						heading: "Network fingerprint layer vs fix layer",
						body: "| Layer | Source signal | Typical mismatch | Practical audit tool |\n| --- | --- | --- | --- |\n| TLS ClientHello | Cipher order, extensions, GREASE (JA3/JA4) | Python/curl pretending to be Chrome | [JA4 / TLS Lookup](/en/tools/ja4-fingerprint-lookup/) |\n| HTTP/2 framing | `SETTINGS`, stream priority | Non-Chromium HTTP client | `/fpapi/echo` |\n| WebRTC ICE/STUN | `srflx` public IPv4/IPv6 over UDP | HTTP proxy without UDP policy | [WebRTC Leak Test](/en/tools/webrtc-leak-test/) |\n| DNS egress | Local ISP resolver / IPv6 leak | Local DNS on SOCKS5 proxy | [DNS Leak Test](/en/tools/dns-leak-test/) |"
					},
					{
						heading: "CLI verification commands",
						body: "```bash\n# Inspect live TLS, HTTP/2 version, and request headers\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http'\n\n# Launch Chrome blocking non-proxied WebRTC UDP candidates\ngoogle-chrome --force-webrtc-ip-handling-policy=disable_non_proxied_udp --enforce-webrtc-ip-permission-check\n```"
					},
					{
						heading: "Why JS spoofing cannot touch JA3, JA4, or UDP leaks",
						body: "JavaScript runs *after* the TLS ClientHello and HTTP/2 connection preface have already reached the server. Fixing JA3/JA4 contradictions requires a genuine Chromium/Firefox network stack (or a TLS-matching client such as `curl-impersonate` for authorized API work). Stopping real-IP WebRTC exposure requires browser-level UDP policy flags (`disable_non_proxied_udp`) or full proxy UDP routing — always confirm both IPv4 and IPv6 egress inside our [WebRTC Leak Test](/en/tools/webrtc-leak-test/) and [DNS Leak Test](/en/tools/dns-leak-test/)."
					}
				],
				faq: [
					{ question: "Which Chromium file drives TLS ClientHello negotiation?", answer: "net/socket/ssl_client_socket_impl.cc integrates Chromium's network stack with third_party/boringssl/." },
					{ question: "Why does HTTP/2 fingerprinting accompany JA4?", answer: "Even if TLS matches, net/spdy/ HTTP/2 SETTINGS and header ordering quickly distinguish real Chrome from scripted clients." },
					{ question: "Why does WebRTC leak through an HTTP proxy?", answer: "HTTP proxies handle TCP traffic, while WebRTC uses UDP STUN binding requests unless non-proxied UDP is restricted." },
					{ question: "Where can I test WebRTC and DNS leaks free?", answer: "Use BrowserHub's WebRTC Leak Test, DNS Leak Test, and JA4 / TLS Fingerprint Lookup together." }
				]
			},
			"zh-cn": {
				title: "Chromium BoringSSL JA3/JA4 与 WebRTC 泄漏架构",
				description: "从 third_party/boringssl/、ssl_client_socket_impl.cc、net/spdy/ 与 third_party/webrtc/ 拆解 TLS/JA4、HTTP/2 与 WebRTC 泄漏原理。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：传输层指纹发生在任何 JS 执行之前——TLS 握手由 `third_party/boringssl/` 与 `net/socket/ssl_client_socket_impl.cc` 决定，HTTP/2 帧由 `net/spdy/` 生成，UDP STUN 穿透由 `third_party/webrtc/` 发起。可用[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)与[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)现场实测。",
				sections: [
					{
						heading: "传输层四大核心源码目录",
						body: "在网页 HTML 和 JavaScript 执行之前，边缘 WAF 与 CDN 就已经在传输层完成了四项核心校验，它们对应 Chromium 以下四个目录：\n\n- **`third_party/boringssl/`**：决定 TLS 1.3 加密套件、椭圆曲线、签名算法与 GREASE 扩展，直接构成 JA3/JA4 指纹。\n- **`net/socket/ssl_client_socket_impl.cc`**：控制 ALPN（`h2` / `http/1.1`）协商、会话恢复与 BoringSSL 握手参数。\n- **`net/spdy/`**：控制 HTTP/2 `SETTINGS`、`WINDOW_UPDATE` 帧与伪头部顺序（`:method`、`:authority` 等）。\n- **`third_party/webrtc/`**：负责 ICE 候选采集与 UDP STUN 打洞探测，在未限制非代理 UDP 时会绕过普通 HTTP 代理。"
					},
					{
						heading: "JA3 与 JA4 的演进与扩展乱序机制",
						body: "现代 Chromium 会随机打乱部分 TLS 扩展顺序以防协议僵化，导致传统 JA3 哈希频繁变化。JA4 通过对扩展排序并保留协议、版本、SNI、套件数与 ALPN 的可读结构段，大幅提升了跨会话识别稳定性。此外，即便 TLS 握手高度接近 Chrome，如果紧随其后的 HTTP/2 `SETTINGS` 帧暴露出 Python 或 OpenSSL 客户端特征，同样会被网关瞬间识破。"
					},
					{
						heading: "网络层指纹与排查工具矩阵",
						body: "| 层级 | 关键特征 | 常见暴露场景 | 对应工具 |\n| --- | --- | --- | --- |\n| TLS ClientHello | 套件顺序 / GREASE（JA3/JA4） | 脚本伪装浏览器 UA | [JA4 解码器](/zh-cn/tools/ja4-fingerprint-lookup/) |\n| HTTP/2 帧 | `SETTINGS` / 优先级 | 非浏览器 HTTP 客户端 | `/fpapi/echo` |\n| WebRTC ICE/STUN | UDP `srflx` 公网 IP | 代理未接管非代理 UDP | [WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/) |\n| DNS 出口 | 本地运营商解析 / IPv6 | SOCKS5 本地解析 | [DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) |"
					},
					{
						heading: "快速验证与加固命令",
						body: "```bash\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http'\ngoogle-chrome --force-webrtc-ip-handling-policy=disable_non_proxied_udp --enforce-webrtc-ip-permission-check\n```"
					},
					{
						heading: "为什么 JS 插件无法修正 JA4 与 UDP 泄漏",
						body: "TLS ClientHello 与 HTTP/2 连接前言在任何 JS 执行之前早已发往服务器；任何浏览器扩展或脚本注入都无力篡改底层握手。修复传输层破绽必须依赖真实浏览器网络栈（或在授权测试中使用 `curl-impersonate` 等对齐 TLS 的客户端），而阻止真实公网 IP 泄漏则必须在启动参数或代理核心侧落实 `disable_non_proxied_udp` 与远程 DNS 解析，并搭配[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)和[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)复核双栈 IPv4/IPv6 出口。"
					}
				],
				faq: [
					{ question: "Chromium 哪个文件主导 TLS ClientHello？", answer: "net/socket/ssl_client_socket_impl.cc 负责把网络栈对接至 third_party/boringssl/。" },
					{ question: "为什么 JA4 检测常伴随 HTTP/2 帧校验？", answer: "因为 net/spdy/ 发出的 HTTP/2 SETTINGS 与头顺序能轻松区分真实 Chromium 与普通请求库。" },
					{ question: "挂了 HTTP 代理为什么 WebRTC 仍泄漏真实 IP？", answer: "普通 HTTP 代理只接管 TCP，而 WebRTC 通过 UDP 向 STUN 服务器发送探测请求。" },
					{ question: "哪里可以免费一站式排查 WebRTC 与 DNS 泄漏？", answer: "直接使用 BrowserHub 的 WebRTC 泄漏检测、DNS 泄漏检测与 JA4 解码器。" }
				]
			}
		}
	},
	{
		slug: "chromium-profile-isolation-cookie-encryption-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "cookie-editor"],
		sources: [src.chromiumSrc, src.chromeAppBound, src.easybr],
		relatedGuides: ["cookie-json-netscape-converter-guide", "browser-profile-storage-isolation-test", "local-vs-cloud-browser-storage"],
		copy: {
			en: {
				title: "Chrome Profile Isolation & Cookie Crypto",
				description: "Source-level guide to Chromium UserDataDir isolation, OSCrypt (components/os_crypt/), SQLite cookie store, App-Bound Encryption, and multi-account storage.",
				category: "Chromium engineering",
				content: "TL;DR: True multi-account browser isolation requires separate `--user-data-dir` directories backed by `chrome/browser/profiles/`, `net/extras/sqlite/sqlite_persistent_cookie_store.cc`, and platform-bound key storage in `components/os_crypt/`. Windows App-Bound Encryption further ties cookie keys to the elevated Chrome service. For cookie migration safety, read our [Cookie JSON & Netscape Converter Guide](/en/guides/cookie-json-netscape-converter-guide/).",
				sections: [
					{
						heading: "Key storage & isolation directories in Chromium",
						body: "Three Chromium subsystems govern how separate browser accounts persist sessions and isolate sensitive local state:\n\n- **`chrome/browser/profiles/`**: Orchestrates profile lifecycles, incognito boundaries, and per-profile preferences inside a `UserDataDir`.\n- **`net/extras/sqlite/sqlite_persistent_cookie_store.cc`**: Persists cookie rows (`encrypted_value`, `samesite`, `host_key`, `expires_utc`) inside the SQLite `Cookies` database.\n- **`components/os_crypt/`**: Encrypts cookie master keys using OS keystores — DPAPI on Windows, Keychain on macOS, and libsecret/KWallet on Linux."
					},
					{
						heading: "Why --user-data-dir beats --profile-directory for isolation",
						body: "Using `--profile-directory` merely creates another named subfolder inside one shared root `UserDataDir`. Multiple accounts continue sharing `Local State`, certain GPU/shader caches, and global browser policies. Assigning a dedicated `--user-data-dir` path per account guarantees physical separation of cookies, IndexedDB, service workers, extension storage, HTTP caches, and crash logs."
					},
					{
						heading: "OSCrypt backends & App-Bound Encryption impact",
						body: "| Platform | Legacy OSCrypt backend | Recent hardening | Multi-profile implication |\n| --- | --- | --- | --- |\n| Windows | DPAPI (user-account scoped) | App-Bound Encryption (system service bound) | Raw SQLite file copies fail across machines/binaries |\n| macOS | Keychain (`Chrome Safe Storage`) | Keychain ACL prompts | Requires matching user session or export/import flow |\n| Linux | libsecret / KWallet / fallback | Keyring scoped | Headless containers need consistent keyring args |\n\nBecause raw copying of encrypted SQLite cookie files breaks cleanly across machines (and especially under App-Bound Encryption), rely on explicit local JSON/Netscape export flows using our zero-upload [Cookie Converter](/en/tools/cookie-converter/) or managed isolated profiles like [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-profile-isolation-cookie-encryption-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					},
					{
						heading: "Isolated profile launch template",
						body: "```bash\n# Isolate every account in its own physical UserDataDir\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/account-a\" \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "Durability, backup & operational safety checklist",
						body: "Never share a single `Cookies` SQLite database across concurrent browser processes — doing so risks write locks, silent session drops, and corrupted WAL journals. Keep one dedicated `--user-data-dir` per account, shut down the browser cleanly before taking encrypted backups, never paste live session cookies into untrusted online converters, and validate storage boundaries using our [Browser Profile Storage Isolation Test](/en/guides/browser-profile-storage-isolation-test/) and [Cookie JSON & Netscape Converter Guide](/en/guides/cookie-json-netscape-converter-guide/)."
					}
				],
				faq: [
					{ question: "Where does Chromium implement cookie SQLite persistence and encryption?", answer: "Cookie persistence lives in net/extras/sqlite/sqlite_persistent_cookie_store.cc and OS key encryption lives in components/os_crypt/." },
					{ question: "Why do copied Windows Chrome Cookies databases stop working on another PC?", answer: "Cookies are encrypted via DPAPI and, in modern Chrome releases, App-Bound Encryption bound to the local machine and browser service." },
					{ question: "Is --profile-directory enough for strong multi-account isolation?", answer: "No. Separate --user-data-dir paths provide stronger physical separation of caches, extensions, permissions, and Local State." },
					{ question: "How should I migrate authorized cookies safely?", answer: "Export as JSON/Netscape format and convert locally inside BrowserHub's zero-upload Cookie Converter without pasting live sessions into unknown third-party sites." }
				]
			},
			"zh-cn": {
				title: "Chrome Profile 隔离与 Cookie 加密架构拆解",
				description: "基于 components/os_crypt/ 与 sqlite_persistent_cookie_store.cc 解析 UserDataDir 隔离、OSCrypt、App-Bound Encryption 与多账号持久化。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：真正的多账号物理隔离依赖独立 `--user-data-dir`、`chrome/browser/profiles/`、`net/extras/sqlite/sqlite_persistent_cookie_store.cc` 与 `components/os_crypt/`（DPAPI / Keychain / libsecret）。Windows App-Bound Encryption 进一步将 Cookie 密钥绑定到本机特权服务。迁移建议搭配[Cookie JSON/Netscape 转换指南](/zh-cn/guides/cookie-json-netscape-converter-guide/)。",
				sections: [
					{
						heading: "Chromium Profile 隔离与加密三大目录",
						body: "多账号浏览器的登录态持久化与物理隔离由以下三大核心子系统协同实现：\n\n- **`chrome/browser/profiles/`**：管理每个 Profile 的生命周期、无痕边界以及独立的 Preferences 配置。\n- **`net/extras/sqlite/sqlite_persistent_cookie_store.cc`**：负责将 `encrypted_value`、`samesite`、`host_key` 等字段写入 SQLite `Cookies` 数据库。\n- **`components/os_crypt/`**：对接操作系统密钥库加密主密钥，覆盖 Windows DPAPI、macOS Keychain 与 Linux libsecret/KWallet。"
					},
					{
						heading: "为何 --user-data-dir 的隔离强度远高于 --profile-directory",
						body: "仅使用 `--profile-directory` 只会在同一个根 `UserDataDir` 下新建子文件夹，多个账号依然共享同一份 `Local State`、部分显卡缓存和全局策略。只有为每个账号分配完全独立的 `--user-data-dir` 根目录，才能物理隔开 Cookie、IndexedDB、Service Worker、扩展本地存储与 HTTP 缓存，避免因共写锁或配置污染造成批量掉登。"
					},
					{
						heading: "各平台 OSCrypt 与 App-Bound 加密影响",
						body: "| 平台 | 传统加密后端 | 新增保护 | 对多开迁移的影响 |\n| --- | --- | --- | --- |\n| Windows | DPAPI（用户级） | App-Bound Encryption | 直接拷贝 SQLite 文件跨机/跨版本会失效 |\n| macOS | Keychain | ACL 授权提示 | 需匹配会话或走标准导入导出 |\n| Linux | libsecret / KWallet | Keyring 作用域 | 无头容器需稳定密钥环配置 |\n\n因此跨设备迁移请优先使用纯本地零上传的[Cookie 格式转换器](/zh-cn/tools/cookie-converter/)或带独立存储隔离的 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-profile-isolation-cookie-encryption-architecture)（披露：关联产品，5 个永久免费隔离环境）。"
					},
					{
						heading: "独立 UserDataDir 启动模板",
						body: "```bash\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/account-a\" \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "持久化备份与安全原则",
						body: "切勿让多个并发浏览器进程同时读写同一份 SQLite `Cookies` 文件，否则极易触发数据库锁冲突、会话丢失或 WAL 日志损坏。务必按账号一对一绑定独立目录，在进程正常退出后再执行加密备份，并严禁将真实活跃 Cookie 粘贴到来源不明的在线转换网站。日常巡检建议结合[存储隔离测试指南](/zh-cn/guides/browser-profile-storage-isolation-test/)与[Cookie JSON/Netscape 转换指南](/zh-cn/guides/cookie-json-netscape-converter-guide/)定期核验。"
					}
				],
				faq: [
					{ question: "Chromium 哪个目录实现 Cookie 加密与落盘？", answer: "SQLite 持久化位于 net/extras/sqlite/sqlite_persistent_cookie_store.cc，跨平台密钥加密位于 components/os_crypt/。" },
					{ question: "为什么直接复制 Windows Chrome Cookies 文件到另一台电脑无法解密？", answer: "因为主密钥受 DPAPI 与新版 App-Bound Encryption 保护，强绑定本机环境与官方服务。" },
					{ question: "多账号隔离用 --profile-directory 够吗？", answer: "不够彻底。独立 --user-data-dir 才能物理隔离扩展、缓存、权限与 Local State。" },
					{ question: "如何安全转换和迁移已授权的 Cookie？", answer: "使用 BrowserHub 纯本地零上传的 Cookie 转换器，避免将活跃会话粘贴到陌生第三方网站。" }
				]
			}
		}
	}
];

export const chromiumEngineeringBatch1Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-batch1-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringBatch1Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
