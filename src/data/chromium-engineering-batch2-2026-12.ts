/**
 * Wave 11 — Official Column #5: Chromium & Fingerprint Browser Engineering (Batch 2, 6 bilingual flagship guides).
 * Column total after Batch 2: 12 guides / 24 pages.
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
	chromiumCs: { title: "Chromium Code Search (official)", url: "https://source.chromium.org/chromium/chromium/src" },
	chromiumDocs: { title: "Chromium Docs: Multi-process & Mojo Architecture", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/mojo_and_services.md" },
	chromiumSrc: { title: "Chromium official source repository", url: "https://chromium.googlesource.com/chromium/src/" },
	angleRepo: { title: "ANGLE official repository", url: "https://chromium.googlesource.com/angle/angle/" },
	webglSpec: { title: "Khronos WebGL 1.0/2.0 Specification", url: "https://registry.khronos.org/webgl/specs/latest/2.0/" },
	mdnWorkers: { title: "MDN: Web Workers API overview", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API" },
	mdnSw: { title: "MDN: Service Worker API overview", url: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API" },
	puppeteerStealth: { title: "puppeteer-extra-plugin-stealth repository", url: "https://github.com/berstend/puppeteer-extra/tree/master/packages/puppeteer-extra-plugin-stealth" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	rfc9113: { title: "RFC 9113: HTTP/2 specification", url: "https://www.rfc-editor.org/rfc/rfc9113" },
	rfc9114: { title: "RFC 9114: HTTP/3 specification", url: "https://www.rfc-editor.org/rfc/rfc9114" },
	quicheRepo: { title: "Google QUICHE official repository", url: "https://github.com/google/quiche" },
	chromeAppBound: { title: "Chromium Security Blog: App-Bound Encryption", url: "https://security.googleblog.com/2024/07/improving-security-of-chrome-cookies-on.html" },
	chromeElevation: { title: "Chromium source: chrome/elevation_service/", url: "https://chromium.googlesource.com/chromium/src/+/main/chrome/elevation_service/" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "chromium-source-code-navigation-guide",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "adspower", "gologin"],
		relatedTools: ["browserscan", "creepjs", "playwright"],
		sources: [src.chromiumCs, src.chromiumDocs, src.chromiumSrc, src.easybr],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "chromium-canvas-webgl-fingerprint-source-architecture", "chromium-client-hints-navigator-timezone-parity"],
		copy: {
			en: {
				title: "Chromium Source Code Navigation Guide",
				description: "Modern Chromium 130–146 source code navigation guide covering Mojo IPC boundaries, cs.chromium.org, ripgrep workflows, and legacy tutorial pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Navigating modern Chromium source code (130–146+) efficiently means understanding the boundary between `chrome/` (browser UI/product glue), `content/` (multi-process sandboxing), `third_party/blink/` (web platform APIs), `v8/` (JS/Intl), and `net/` (TLS/HTTP2/HTTP3), connected through Mojo IPC. Pair source reading with live verification in [Fingerprint Playground](/en/tools/fingerprint-playground/).",
				sections: [
					{
						heading: "Modern Chromium directory map (130–146+)",
						body: "Opening a full Chromium checkout without a mental layer map wastes hours searching the wrong directory. Treat the repository as five layered subsystems:\n\n- **`chrome/`**: Desktop product integration, profiles, settings, extensions UI, and Windows `elevation_service/`.\n- **`content/`**: Multi-process browser/renderer host layer, DevTools protocol routing (`content/browser/devtools/`), and sandboxing boundaries.\n- **`third_party/blink/`**: WebIDL bindings, DOM, Canvas (`renderer/modules/canvas/`), WebGL, and Worker execution globals.\n- **`v8/`**: ECMAScript runtime, `Intl.DateTimeFormat`, and the V8 inspector (`v8/src/inspector/`).\n- **`net/` and `components/`**: Cross-embedder helpers (`components/embedder_support/`, `components/os_crypt/`), BoringSSL TLS hooks, HTTP/2 (`net/spdy/`), and HTTP/3 QUIC (`net/third_party/quiche/`)."
					},
					{
						heading: "Mojo IPC boundaries between browser & renderer",
						body: "Chromium strictly forbids renderer processes from reading OS keystores, raw sockets, or local files directly. Every privileged operation crosses an explicit Mojo interface (`.mojom` definitions) into the browser, network, or GPU utility process.\n\nWhen diagnosing why a change inside Blink never alters an HTTP header or TLS handshake, trace the `.mojom` interface upward into `content/browser/` or `services/network/` — network state lives in the network service, while JS APIs execute inside isolated renderer processes."
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it misleads on modern Chromium | 2026 engineering approach |\n| --- | --- | --- |\n| Searching inside `chrome/` for every web API | Most web APIs moved into `components/`, `services/`, and `third_party/blink/` | Start from the WebIDL interface in `third_party/blink/renderer/` and trace Mojo callers |\n| Following old `webkit/` or `content/common/` paths | Directories were renamed, split, or servicified across releases | Verify exact paths on `source.chromium.org` for your checked-out milestone |\n| Running full-repo `grep` across `third_party/` build artifacts | Slow and polluted by tests, caches, and generated files | Scope `rg` to targeted subdirs with `--glob '!*test*'` and use Code Search |\n\nUnderstanding these real architectural boundaries also explains why commercial isolated browsers such as [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-source-code-navigation-guide) (disclosure: affiliated product; 5 free isolated profiles) coordinate profile, proxy, and engine settings cleanly rather than relying on fragile UI hacks."
					},
					{
						heading: "Fast ripgrep & Code Search workflow",
						body: "```bash\n# Scope searches strictly to relevant directories and skip unit tests\nrg \"Sec-CH-UA\" components/embedder_support/ services/network/ --glob '!*unittest*'\n\n# Trace WebIDL exposure for Navigator.webdriver\nrg \"webdriver\" third_party/blink/renderer/core/frame/\n\n# Jump straight to Mojo interface definitions\nrg \"interface NetworkContext\" services/network/public/mojom/\n```"
					},
					{
						heading: "Repeatable source-to-browser verification habit",
						body: "Whenever you inspect a Chromium subsystem to reason about browser behavior or fingerprint consistency, pair the source lookup with an empirical test in a clean profile. Start with [Build Chromium from Source](/en/guides/build-chromium-from-source-gn-args-guide/) for compilation fundamentals, then confirm live browser outputs across [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/)."
					}
				],
				faq: [
					{ question: "Where should I start searching the Chromium browser source code?", answer: "Use official Chromium Code Search (source.chromium.org) or scoped ripgrep commands targeting third_party/blink/, components/, services/network/, and v8/." },
					{ question: "Why aren't network headers and TLS logic inside chrome/?", answer: "Chromium servicified networking into services/network/ and net/, while chrome/ handles desktop UI and browser product integration." },
					{ question: "What is Mojo's role in Chromium architecture?", answer: "Mojo provides typed IPC interfaces connecting sandboxed renderer processes to the browser, network, and GPU processes." },
					{ question: "Why do older Chromium directory paths fail to match modern releases?", answer: "Chromium regularly refactors and servicifies subsystems across 4-week milestones, so paths from older tutorials frequently move into components/ or services/." }
				]
			},
			"zh-cn": {
				title: "Chromium 源码导航与现代目录全景指南",
				description: "系统梳理现代 Chromium 130–146 目录架构、Mojo IPC 边界、source.chromium.org 与 ripgrep 高效检索法，并修正旧教程路径误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：高效阅读现代 Chromium（130–146+）源码的关键在于分清五层架构：`chrome/`（产品与桌面集成）、`content/`（多进程沙盒与 DevTools）、`third_party/blink/`（Web API 与渲染）、`v8/`（JS/Intl 与 inspector）以及 `net/` / `services/network/`（网络栈）。查完源码后可直接结合[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)做实测验证。",
				sections: [
					{
						heading: "现代 Chromium 五大核心目录全景（130–146+）",
						body: "面对数千万行代码的 Chromium 仓库，如果缺乏分层地图很容易浪费大量时间在错误目录里打转。建议按以下五个核心层定位：\n\n- **`chrome/`**：桌面端产品集成、Profile 管理、扩展界面与 Windows `elevation_service/`。\n- **`content/`**：多进程浏览器/渲染器宿主层、沙盒隔离与 DevTools 路由（`content/browser/devtools/`）。\n- **`third_party/blink/`**：WebIDL 绑定、DOM、Canvas（`renderer/modules/canvas/`）、WebGL 与 Worker 全局环境。\n- **`v8/`**：ECMAScript 引擎、`Intl.DateTimeFormat` 实现与 `v8/src/inspector/`。\n- **`net/`、`services/network/` 与 `components/`**：BoringSSL TLS 握手、HTTP/2（`net/spdy/`）、HTTP/3 QUIC（`net/third_party/quiche/`）以及 `components/embedder_support/`、`components/os_crypt/` 等公共组件。"
					},
					{
						heading: "Mojo IPC：浏览器进程与渲染进程的真实边界",
						body: "Chromium 出于安全隔离设计，严格禁止渲染进程直接访问系统密钥库、原始 Socket 或本地文件系统。所有受保护能力都必须通过 `.mojom` 定义的强类型 Mojo IPC 接口跨进程调用。\n\n因此在排查“为什么改了 Blink 里的属性却没改变 HTTP 请求头或 TLS 握手”时，必须顺着 `.mojom` 调用链向上追到 `content/browser/` 与 `services/network/`：JS API 运行在沙盒渲染进程，而真实网络状态驻留在独立网络服务进程中。"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 在现代 Chromium 中为何易踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 把所有 Web 功能逻辑都去 `chrome/` 里找 | 大量模块已拆至 `components/`、`services/` 与 `third_party/blink/` | 先查 `third_party/blink/renderer/` 的 WebIDL 定义再顺着 Mojo 追 |\n| 照搬早期 `webkit/` 或 `content/common/` 旧路径 | 多年重构与服务化后目录已迁移或拆分 | 以 `source.chromium.org` 对应里程碑的真实路径为准 |\n| 对整仓直接执行无过滤 `grep` | 耗时极长且被测试文件、缓存与生成代码淹没 | 用 `rg` 限定子目录并排除单测，结合官方 Code Search |\n\n理解真实的多进程与服务化边界，也能帮助你更客观地评估独立浏览器产品的设计方案（例如关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-source-code-navigation-guide)，披露：关联产品，提供 5 个永久免费隔离环境）。"
					},
					{
						heading: "高效 ripgrep 与 Code Search 检索模板",
						body: "```bash\n# 限定目录并排除单测，毫秒级定位 Client Hints\nrg \"Sec-CH-UA\" components/embedder_support/ services/network/ --glob '!*unittest*'\n\n# 追踪 Navigator.webdriver 的 WebIDL 暴露点\nrg \"webdriver\" third_party/blink/renderer/core/frame/\n\n# 快速定位网络服务 Mojo 接口\nrg \"interface NetworkContext\" services/network/public/mojom/\n```"
					},
					{
						heading: "从源码阅读到在线实测的闭环习惯",
						body: "每次阅读完某个模块源码，建议立即配合干净的测试环境做实证验证：编译入门可接续阅读[Chromium 源码编译与 GN Args 指南](/zh-cn/guides/build-chromium-from-source-gn-args-guide/)，运行时行为验证则可使用[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)留存基线对比。"
					}
				],
				faq: [
					{ question: "检索 Chromium 源码最推荐从哪里入手？", answer: "优先使用官方 Chromium Code Search（source.chromium.org）以及限定子目录的 ripgrep 命令，重点聚焦 third_party/blink/、components/、services/network/ 与 v8/。" },
					{ question: "为什么 HTTP 头和 TLS 逻辑不在 chrome/ 目录下？", answer: "Chromium 已将网络栈服务化到 services/network/ 与 net/，chrome/ 主要承担桌面端 UI 与产品集成职责。" },
					{ question: "Mojo 在 Chromium 架构中起什么作用？", answer: "Mojo 是连接沙盒渲染进程与浏览器、网络、GPU 等特权进程的强类型跨进程通信（IPC）机制。" },
					{ question: "为什么老文章里的源码路径经常找不到？", answer: "Chromium 每 4 周迭代一个大版本并持续重构拆分模块，旧路径往往已迁移到 components/ 或 services/。" }
				]
			}
		}
	},
	{
		slug: "webgl-unmasked-renderer-angle-swiftshader-guide",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "multilogin"],
		relatedTools: ["browserscan", "creepjs", "browserleaks"],
		sources: [src.angleRepo, src.webglSpec, src.chromiumSrc, src.chromiumCs],
		relatedGuides: ["chromium-canvas-webgl-fingerprint-source-architecture", "webgl-fingerprint-test", "canvas-fingerprint-test"],
		copy: {
			en: {
				title: "WebGL Renderer, ANGLE & SwiftShader Guide",
				description: "Deep dive into WebGL UNMASKED_RENDERER, ANGLE (D3D11/Metal/Vulkan) vs SwiftShader, capability limits, and legacy spoofing pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: WebGL exposes far more than `UNMASKED_RENDERER_WEBGL`. Chromium's `third_party/angle/` backend (D3D11 on Windows, Metal on macOS, Vulkan on Linux, or SwiftShader fallback in containers) shapes extension lists, shader precision formats, `MAX_TEXTURE_SIZE`, and rendered pixel hashes together. Audit your live GPU signals inside [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/).",
				sections: [
					{
						heading: "How ANGLE maps WebGL to OS graphics backends",
						body: "Rather than talking directly to raw GPU drivers from Blink, Chromium routes WebGL calls through **ANGLE** (`third_party/angle/`). ANGLE normalizes WebGL semantics onto each platform's native graphics API:\n\n- **Windows**: Typically Direct3D 11 (`ANGLE (... Direct3D11 vs_5_0 ps_5_0)`).\n- **macOS**: Apple Metal backend on Apple Silicon and Intel Macs.\n- **Linux desktop**: OpenGL or Vulkan backend when a hardware GPU driver is mounted.\n- **Headless / VM / Docker**: Often falls back to **SwiftShader** or **llvmpipe** CPU rasterizers, announcing software rendering directly in the renderer string."
					},
					{
						heading: "Why extensions, precision & limits must stay coherent",
						body: "Modern WebGL diagnostics read a cohesive vector of hardware capabilities rather than a single text string:\n\n| Surface | API / Constant | Real hardware signal |\n| --- | --- | --- |\n| Renderer string | `UNMASKED_RENDERER_WEBGL` | Vendor, chip family, ANGLE backend |\n| Extensions list | `gl.getSupportedExtensions()` | Backend-specific features (e.g., compressed texture formats) |\n| Shader precision | `gl.getShaderPrecisionFormat()` | IEEE float range & precision per shader stage |\n| Hardware limits | `MAX_TEXTURE_SIZE`, `MAX_RENDERBUFFER_SIZE`, `ALIASED_POINT_SIZE_RANGE` | Consistent ceiling for the reported GPU tier |"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Overriding only `UNMASKED_RENDERER_WEBGL` with a JS string | Leaves Windows D3D11 limits, extensions, and precision contradicting a claimed macOS Apple GPU | Keep renderer string, OS platform, extensions, precision, and texture limits mutually consistent |\n| Ignoring `SwiftShader` in Linux container testing | Containers broadcast unmistakable software GPU strings | Inspect live GPU output first; attach proper hardware backends where needed |\n| Wrapping `getParameter` via sloppy JS prototype override | Fails `Function.prototype.toString` and `Illegal invocation` checks | Verify native prototype integrity via [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) |"
					},
					{
						heading: "Quick read-only WebGL capability inspector",
						body: "```javascript\nconst gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');\nconst dbg = gl?.getExtension('WEBGL_debug_renderer_info');\nconsole.log({\n  renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER),\n  maxTexture: gl?.getParameter(gl.MAX_TEXTURE_SIZE),\n  extensions: gl?.getSupportedExtensions()?.length ?? 0,\n  fragHighp: gl?.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)\n});\n```"
					},
					{
						heading: "Testing workflow & related reading",
						body: "Run the snippet above or open our zero-upload [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/) to capture your WebGL composite SHA-256 hash, software-GPU flags, and `getParameter` native-code status alongside Canvas dual-render checks. For the broader Blink/Skia/gpu/ architecture, continue with [Chromium Canvas & WebGL Fingerprint Source](/en/guides/chromium-canvas-webgl-fingerprint-source-architecture/)."
					}
				],
				faq: [
					{ question: "Why does replacing UNMASKED_RENDERER_WEBGL alone fail?", answer: "Because extension lists, shader precision formats, texture size limits, and actual WebGL pixel hashes immediately contradict an unaligned renderer string." },
					{ question: "What is SwiftShader in WebGL reports?", answer: "SwiftShader is a CPU-based software renderer commonly used as a fallback inside headless browsers, virtual machines, or containers without GPU acceleration." },
					{ question: "How does ANGLE differ between Windows, macOS, and Linux?", answer: "ANGLE typically targets Direct3D 11 on Windows, Metal on macOS, and Vulkan or OpenGL on Linux, shaping both renderer strings and capability limits." },
					{ question: "Where can I inspect my WebGL fingerprint hash for free?", answer: "Use BrowserHub's Canvas & WebGL Fingerprint Test to view unmasked renderer details, software-GPU alerts, extension count, and SHA-256 hashes locally." }
				]
			},
			"zh-cn": {
				title: "WebGL 渲染器、ANGLE 与 SwiftShader 深度指南",
				description: "拆解 ANGLE（D3D11/Metal/Vulkan）与 SwiftShader 差异、扩展与精度一致性约束，修正只改 UNMASKED_RENDERER 字符串的旧误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：WebGL 暴露的远不止 `UNMASKED_RENDERER_WEBGL` 一行文本。Chromium 的 `third_party/angle/` 后端（Windows D3D11、macOS Metal、Linux Vulkan 或无卡容器里的 SwiftShader）会同时决定扩展列表、着色器精度、`MAX_TEXTURE_SIZE` 上限与渲染像素哈希。建议直接用[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)实测当前显卡画像。",
				sections: [
					{
						heading: "ANGLE 如何将 WebGL 映射到各平台图形后端",
						body: "Blink 不会直接调用底层裸驱动，而是统一经由 **ANGLE**（`third_party/angle/`）转译至操作系统图形接口：\n\n- **Windows**：通常走 Direct3D 11（渲染器字符串中带 `Direct3D11 vs_5_0 ps_5_0`）。\n- **macOS**：在 Apple Silicon 与 Intel Mac 上走 Metal 后端。\n- **Linux 桌面**：挂载实体显卡驱动时走 OpenGL 或 Vulkan。\n- **无头 / 虚拟机 / Docker**：往往回退至 **SwiftShader** 或 **llvmpipe** CPU 软渲染器，特征极为显眼。"
					},
					{
						heading: "为什么扩展、精度与纹理上限必须成套自洽",
						body: "现代 WebGL 校验采集的是整组硬件能力向量，而不是孤立的字符串：\n\n| 检测面 | API / 常量 | 真实硬件特征 |\n| --- | --- | --- |\n| 渲染器名称 | `UNMASKED_RENDERER_WEBGL` | 厂商、型号与 ANGLE 后端 |\n| 扩展列表 | `gl.getSupportedExtensions()` | 后端专属纹理压缩与特性扩展 |\n| 着色器精度 | `gl.getShaderPrecisionFormat()` | 浮点范围与精度位宽 |\n| 硬件上限 | `MAX_TEXTURE_SIZE`、`MAX_RENDERBUFFER_SIZE` | 与宣称显卡档次匹配的物理上限 |"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只用 JS 改写 `UNMASKED_RENDERER_WEBGL` 字符串 | 扩展列表、纹理上限和精度仍暴露原平台硬件 | 确保 OS、渲染器名称、扩展、精度与上限整体一致 |\n| 忽视 Linux 容器里的 `SwiftShader` 回退 | 无显卡环境直接广播软件渲染器特征 | 先实测 GPU 输出；必要时接入合适硬件或独立桌面环境 |\n| 用粗糙 JS 包装覆盖 `getParameter` | 被 `Function.prototype.toString` 与 `Illegal invocation` 识破 | 使用[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)核验原生标记 |"
					},
					{
						heading: "只读 WebGL 能力采集脚本",
						body: "```javascript\nconst gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');\nconst dbg = gl?.getExtension('WEBGL_debug_renderer_info');\nconsole.log({\n  renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER),\n  maxTexture: gl?.getParameter(gl.MAX_TEXTURE_SIZE),\n  extensions: gl?.getSupportedExtensions()?.length ?? 0,\n  fragHighp: gl?.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)\n});\n```"
					},
					{
						heading: "实测验收与延伸阅读",
						body: "直接打开[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)即可本地查看 Unmasked Renderer、软件 GPU 警告、扩展数、综合 SHA-256 哈希与原型完整性。欲了解 Blink/Skia/gpu/ 完整源码管线，请接着阅读[Chromium Canvas 与 WebGL 指纹源码架构](/zh-cn/guides/chromium-canvas-webgl-fingerprint-source-architecture/)。"
					}
				],
				faq: [
					{ question: "为什么只改 UNMASKED_RENDERER_WEBGL 字符串很容易暴露？", answer: "因为扩展列表、着色器精度格式、纹理尺寸上限与实际渲染像素哈希会与伪造的显卡名称产生明显矛盾。" },
					{ question: "WebGL 检测结果里的 SwiftShader 是什么？", answer: "SwiftShader 是无实体 GPU 时常用的 CPU 软件光栅化后端，常见于服务器无头浏览器、虚拟机与容器。" },
					{ question: "Windows、macOS 与 Linux 的 ANGLE 后端有何不同？", answer: "Windows 多为 Direct3D 11，macOS 为 Metal，Linux 为 OpenGL 或 Vulkan，这直接影响返回字符串与支持特性。" },
					{ question: "哪里免费检测 WebGL 指纹与原型完整性？", answer: "使用 BrowserHub 的 Canvas 与 WebGL 指纹检测页，纯本地完成哈希与原生代码校验。" }
				]
			}
		}
	},
	{
		slug: "chromium-web-worker-service-worker-fingerprint-parity",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "adspower"],
		relatedTools: ["creepjs", "browserscan", "pixelscan"],
		sources: [src.mdnWorkers, src.mdnSw, src.chromiumCs, src.chromiumSrc],
		relatedGuides: ["chromium-client-hints-navigator-timezone-parity", "user-agent-client-hints-check", "browser-timezone-language-check"],
		copy: {
			en: {
				title: "Chromium Worker Fingerprint Parity Guide",
				description: "Keep Window, DedicatedWorker, SharedWorker, ServiceWorker, and iframe browser attributes consistent — plus legacy main-thread spoofing pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Modern consistency audits compare `window.navigator` against `DedicatedWorker`, `SharedWorker`, `ServiceWorker`, and sandboxed `iframe` globals. Patching only the main `Window` leaves secondary workers reporting the real host OS, language, hardware concurrency, and timezone. Test live cross-context drift with [CreepJS Alternative](/en/tools/creepjs-alternative/) and [User Agent Parser](/en/tools/user-agent-parser/).",
				sections: [
					{
						heading: "Five JS execution contexts compared in 2026",
						body: "Browsers execute JavaScript in multiple isolated realms that share the same OS process or profile configuration. Any discrepancy across realms is a high-confidence indicator of partial JS overriding:\n\n1. **Main `Window`**: Top-level page context most users inspect in DevTools.\n2. **`DedicatedWorker`**: Spawned via `new Worker(blobUrl)` — exposes `WorkerNavigator`, `Intl`, and `OffscreenCanvas`.\n3. **`SharedWorker`**: Shared across tabs of the same origin.\n4. **`ServiceWorker`**: Runs persistently for background network interception.\n5. **Fresh / sandboxed `iframe`**: Frequently recreated cleanly (`contentWindow`) to defeat naive `window`-only property patches."
					},
					{
						heading: "Key attributes that must match across realms",
						body: "| Attribute | Main `Window` | Worker realm | Typical drift cause |\n| --- | --- | --- | --- |\n| `userAgent` & `platform` | `navigator.*` | `self.navigator.*` | Extension patched only `window` |\n| `languages` | `navigator.languages` | `self.navigator.languages` | Missing Worker override / mismatched `Accept-Language` |\n| `hardwareConcurrency` | `navigator.hardwareConcurrency` | `self.navigator.hardwareConcurrency` | Per-tab JS tweak instead of engine/profile level |\n| Timezone | `Intl.DateTimeFormat` | Worker `Intl.DateTimeFormat` | Missing `TZ` env / ICU consistency |"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Calling `Object.defineProperty(window.navigator, ...)` once on load | Fresh iframes and Blob Workers spin up clean realms reporting real values | Align configuration at the Chromium embedder / profile level so every realm inherits identical values |\n| Ignoring `WorkerNavigator.userAgentData` | Chromium exposes Client Hints inside Workers too | Verify both HTTP headers and Worker `userAgentData` via [User Agent Parser](/en/tools/user-agent-parser/) |\n| Treating `OffscreenCanvas` as out of scope | Scripts compare main-thread Canvas vs Worker `OffscreenCanvas` hashes | Confirm determinism across realms in [CreepJS Alternative](/en/tools/creepjs-alternative/) |"
					},
					{
						heading: "Minimal cross-context comparison snippet",
						body: "```javascript\nconst workerCode = `self.postMessage({ ua: navigator.userAgent, platform: navigator.platform, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });`;\nconst w = new Worker(URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' })));\nw.onmessage = e => {\n  console.log('Main vs Worker:', {\n    uaMatch: e.data.ua === navigator.userAgent,\n    platformMatch: e.data.platform === navigator.platform,\n    tzMatch: e.data.tz === Intl.DateTimeFormat().resolvedOptions().timeZone\n  });\n};\n```"
					},
					{
						heading: "Recommended verification workflow",
						body: "Always run cross-context checks after updating browser versions, extensions, or launch flags. Start with [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) for the 5-context matrix, then pair with [User Agent Parser](/en/tools/user-agent-parser/) and [Chromium Client Hints & Timezone Parity](/en/guides/chromium-client-hints-navigator-timezone-parity/)."
					}
				],
				faq: [
					{ question: "Why do browser checks spawn Blob Web Workers?", answer: "A newly spawned DedicatedWorker creates a clean execution realm that bypasses main-window JS patches and exposes the underlying browser values." },
					{ question: "What is the iframe contentWindow check?", answer: "Scripts insert a temporary iframe and inspect its pristine Window/Navigator prototypes to catch extensions modifying only the top-level document." },
					{ question: "Does OffscreenCanvas run inside Web Workers?", answer: "Yes. Chromium supports OffscreenCanvas in Workers, allowing cross-context Canvas consistency checks alongside navigator attributes." },
					{ question: "Where can I test Window vs Worker consistency free?", answer: "Run BrowserHub's CreepJS Lie & CDP Detector to compare values across Window, Workers, and Iframe contexts locally." }
				]
			},
			"zh-cn": {
				title: "Chromium Worker 与跨上下文指纹一致性指南",
				description: "解析 Window、DedicatedWorker、SharedWorker、ServiceWorker 与 iframe 五上下文一致性架构，修正只改主线程 navigator 的旧误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：2026 年的浏览器一致性检测会同时比对 `window.navigator`、`DedicatedWorker`、`SharedWorker`、`ServiceWorker` 与全新 `iframe`。只修改主窗口 `Window` 会导致子线程继续报告真实系统、语言、核心数与时区。建议直接打开[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)与[UA 解析器](/zh-cn/tools/user-agent-parser/)现场实测。",
				sections: [
					{
						heading: "2026 年常见的五大 JS 执行上下文",
						body: "浏览器在同一环境配置下会创建多个彼此隔离的 JS Realm，任意上下文之间出现字段矛盾都是极强的人为改写信号：\n\n1. **主窗口 `Window`**：绝大多数开发者只在 DevTools 里检查的顶层页面上下文。\n2. **`DedicatedWorker`**：通过 `new Worker(blobUrl)` 创建，暴露 `WorkerNavigator`、`Intl` 与 `OffscreenCanvas`。\n3. **`SharedWorker`**：同源多标签页共享的后台线程。\n4. **`ServiceWorker`**：持久化后台网络拦截线程。\n5. **全新 / 沙盒 `iframe`**：动态插入空白 `iframe` 读取纯净的 `contentWindow` 原型。"
					},
					{
						heading: "必须跨上下文保持一致的核心属性",
						body: "| 属性 | 主窗口 | Worker 线程 | 常见漂移原因 |\n| --- | --- | --- | --- |\n| `userAgent` 与 `platform` | `navigator.*` | `self.navigator.*` | 扩展只覆盖了顶层 `window` |\n| `languages` | `navigator.languages` | `self.navigator.languages` | 子线程漏配或与 HTTP `Accept-Language` 不符 |\n| `hardwareConcurrency` | `navigator.hardwareConcurrency` | `self.navigator.hardwareConcurrency` | 单页 JS 注入而非环境级配置 |\n| 时区 | `Intl.DateTimeFormat` | Worker `Intl.DateTimeFormat` | 缺少进程级 `TZ` / ICU 对齐 |"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 页面加载时只调用一次 `Object.defineProperty(window.navigator, ...)` | 新建 iframe 和 Blob Worker 会直接露出宿主真实值 | 在 Chromium embedder / Profile 进程级统一配置 |\n| 忽略 `WorkerNavigator.userAgentData` | Chromium 在 Worker 中同样暴露 Client Hints | 结合[UA 解析器](/zh-cn/tools/user-agent-parser/)同步核对 HTTP 头与 JS 值 |\n| 认为 `OffscreenCanvas` 无需对齐 | 检测脚本会比对主线程 Canvas 与 Worker `OffscreenCanvas` | 通过[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查五上下文矩阵 |"
					},
					{
						heading: "最小跨上下文比对脚本",
						body: "```javascript\nconst workerCode = `self.postMessage({ ua: navigator.userAgent, platform: navigator.platform, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });`;\nconst w = new Worker(URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' })));\nw.onmessage = e => {\n  console.log('Main vs Worker:', {\n    uaMatch: e.data.ua === navigator.userAgent,\n    platformMatch: e.data.platform === navigator.platform,\n    tzMatch: e.data.tz === Intl.DateTimeFormat().resolvedOptions().timeZone\n  });\n};\n```"
					},
					{
						heading: "推荐巡检流程",
						body: "每次升级内核、切换启动参数或调整扩展后，先跑[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)的 5 上下文矩阵，再搭配[UA 解析器](/zh-cn/tools/user-agent-parser/)与[Chromium Client Hints 与时区一致性架构](/zh-cn/guides/chromium-client-hints-navigator-timezone-parity/)交叉确认。"
					}
				],
				faq: [
					{ question: "为什么检测脚本喜欢创建 Blob Web Worker？", answer: "新创建的 DedicatedWorker 拥有独立的干净 Realm，能直接绕开只作用在主窗口的 JS 补丁并读取真实环境参数。" },
					{ question: "iframe contentWindow 检测原理是什么？", answer: "通过动态创建全新 iframe 访问未被篡改的原生 Window/Navigator 原型，识别顶层页面的改写痕迹。" },
					{ question: "Web Worker 里也能跑 OffscreenCanvas 吗？", answer: "可以。Chromium 支持在 Worker 中使用 OffscreenCanvas，因此可与主线程 Canvas 哈希交叉验证。" },
					{ question: "哪里可以免费测试 Window 与 Worker 一致性？", answer: "直接使用 BrowserHub 的 CreepJS 测谎与 CDP 检测页，纯本地展示五上下文对比矩阵。" }
				]
			}
		}
	},
	{
		slug: "puppeteer-extra-plugin-stealth-2026-internals",
		date: "2027-01-02",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["creepjs", "browserscan", "playwright"],
		sources: [src.puppeteerStealth, src.patchright, src.chromiumCs, src.easybr],
		relatedGuides: ["playwright-stealth-guide-2026", "chrome-devtools-protocol-runtime-enable-detection-architecture", "connect-playwright-mcp-antidetect-profile"],
		copy: {
			en: {
				title: "puppeteer-extra-plugin-stealth 2027 Guide",
				description: "Objective 2027 internals review of puppeteer-extra-plugin-stealth evasions, legacy headless pitfalls, and clean migration paths to Patchright or isolated profiles.",
				category: "Chromium engineering",
				content: "TL;DR: `puppeteer-extra-plugin-stealth` remains a useful reference for understanding classic browser automation tells, but its JS evasion scripts cannot eliminate CDP `Runtime.enable`, prototype descriptor forensics, or Worker drift in 2026. Test live sessions in [CreepJS Alternative](/en/tools/creepjs-alternative/) and compare modern alternatives in our [playwright-stealth 2026 guide](/en/guides/playwright-stealth-guide-2026/).",
				sections: [
					{
						heading: "How puppeteer-extra-plugin-stealth evasions work",
						body: "The plugin bundles modular JS evasion helpers injected via `Page.evaluateOnNewDocument` before target scripts run. Classic evasions adjust `navigator.webdriver`, mock `navigator.plugins` / `window.chrome`, normalize `languages`, and adjust WebGL vendor strings.\n\nHistorically, this cleanly covered basic single-check QA scripts. Because every helper runs inside the page's JavaScript world, however, it cannot change transport-layer TLS/HTTP2 framing, OS fonts, GPU rendering pipelines, or V8 inspector sessions."
					},
					{
						heading: "Architecture comparison: JS stealth vs modern stacks",
						body: "| Approach | Execution layer | CDP `Runtime.enable` | Prototype / Worker parity | Best use case |\n| --- | --- | --- | --- | --- |\n| `puppeteer-extra-plugin-stealth` | JS init script (`evaluateOnNewDocument`) | Exposed | Partial / drift-prone | Historical reference & internal QA |\n| `Patchright` | Patched Playwright driver | Reduced default exposure | Stronger real-Chromium behavior | Authorized Chromium automation |\n| Isolated antidetect profile + CDP | Dedicated profile + proxy + engine | Lower risk when verified | High per profile | Multi-account ops & AI agents |"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Using old `--headless` flag with JS stealth | Classic headless shell differs visibly from full Chrome rendering and headers | Use standard Chrome headless modes only where appropriate, and audit full UA-CH parity |\n| Stacking random `Object.defineProperty` patches | Breaks `Function.prototype.toString`, descriptors, and `Illegal invocation` checks | Minimize JS overrides; verify integrity in [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Assuming stealth fixes proxy/WebRTC/IP reputation | JS scripts never mask datacenter ASNs or unproxied UDP STUN leaks | Pair with remote DNS, WebRTC flags, and [BrowserScan Alternative](/en/tools/browserscan-alternative/) |"
					},
					{
						heading: "Quick diagnostic script to verify an automation session",
						body: "```bash\n# Inspect live CDP runtime metadata strictly on loopback\ncurl -sS http://127.0.0.1:9222/json/version\n\n# Cross-check live prototype integrity & headers in BrowserHub\n# Open https://browserhub.co/en/tools/creepjs-alternative/\n# Open https://browserhub.co/en/tools/user-agent-parser/\n```"
					},
					{
						heading: "Clean migration path (authorized automation only)",
						body: "For internal regression tests on apps you own, skip stealth plugins entirely and run clean standard Puppeteer or Playwright. For authorized multi-session workflows requiring Chromium consistency, evaluate `Patchright` (see our [playwright-stealth 2026 guide](/en/guides/playwright-stealth-guide-2026/)) or attach agents to persistent isolated profiles such as [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=puppeteer-extra-plugin-stealth-2026-internals) (disclosure: affiliated product; 5 free isolated profiles). Always respect target site terms and rate limits."
					}
				],
				faq: [
					{ question: "Is puppeteer-extra-plugin-stealth still maintained for 2026 anti-bot checks?", answer: "Its classic JS evasion modules remain informative, but JS-only overrides cannot resolve CDP Runtime.enable, TLS/JA4, or Worker parity checks on modern sites." },
					{ question: "Why do JS prototype evasions get flagged?", answer: "Wrapping built-in getters or functions in JS can break Function.prototype.toString native code checks, property descriptors, or Illegal invocation behavior." },
					{ question: "What should teams migrate to instead of legacy JS stealth?", answer: "Use clean Playwright for internal QA, Patchright for authorized Chromium automation, or dedicated isolated profiles when persistent logins and proxy separation are needed." },
					{ question: "How can I audit my Puppeteer session safely?", answer: "Open BrowserHub's CreepJS Lie & CDP Detector and User Agent Parser inside the session to inspect prototype lies, CDP probes, and Client Hints parity." }
				]
			},
			"zh-cn": {
				title: "puppeteer-extra-plugin-stealth 2027 原理与演进",
				description: "客观拆解 puppeteer-extra-plugin-stealth evasion 机制、旧版 headless 与原型链补丁失效原因，及向 Patchright 与隔离环境迁移的规范路径。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：`puppeteer-extra-plugin-stealth` 仍具学习参考价值，但它在 2026 年的纯 JS 注入方案无法消除 CDP `Runtime.enable`、原型描述符校验与 Worker 漂移。建议直接在[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)实测，并搭配[playwright-stealth 2026 评测](/zh-cn/guides/playwright-stealth-guide-2026/)对比演进路线。",
				sections: [
					{
						heading: "stealth 插件 evasion 模块的工作原理",
						body: "该插件通过 `Page.evaluateOnNewDocument` 在页面脚本执行前注入一组模块化 JS 补丁，典型动作包括调整 `navigator.webdriver`、模拟 `navigator.plugins` / `window.chrome`、补齐语言列表与改写 WebGL 字符串。\n\n在早年只做单一标志位检测的年代确实有效；但因为所有代码都运行在页面 JS 世界里，它天然无法改变传输层 TLS/HTTP2 握手、系统字体、GPU 管线或 V8 inspector 调试会话。"
					},
					{
						heading: "JS stealth 插件 vs 现代方案架构对比",
						body: "| 方案 | 执行层级 | CDP `Runtime.enable` | 原型 / Worker 一致性 | 推荐用途 |\n| --- | --- | --- | --- | --- |\n| `puppeteer-extra-plugin-stealth` | JS init 脚本注入 | 暴露 | 局部 / 易漂移 | 原理学习与内部 QA |\n| `Patchright` | 修补驱动层分支 | 规避默认开启 | 更贴近真实 Chromium | 授权 Chromium 自动化 |\n| 独立指纹环境 + 本地 CDP | 独立目录 + 代理 + 内核 | 核验后较低 | 按环境统一一致 | 多账号运营与 AI Agent |"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 沿用旧版 `--headless` 搭配 JS stealth | 老式 headless 壳层与正式版渲染及请求头差异明显 | 合理使用新版无头/有头模式并校验 UA-CH 一致性 |\n| 叠加大量 `Object.defineProperty` 补丁 | 破坏 `native code`、描述符与 `Illegal invocation` | 精简 JS 改写，用[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)实测 |\n| 误以为插件能掩盖代理或 WebRTC 问题 | JS 插件无法修复机房 IP 或 UDP STUN 泄漏 | 配合远程 DNS、WebRTC 策略与[BrowserScan 替代](/zh-cn/tools/browserscan-alternative/) |"
					},
					{
						heading: "本地自动化会话快速诊断命令",
						body: "```bash\n# 仅在本地回环检查现有调试端点（切勿监听 0.0.0.0）\ncurl -sS http://127.0.0.1:9222/json/version\n```"
					},
					{
						heading: "规范迁移建议（仅限授权场景）",
						body: "自有站点回归测试无需任何 stealth 插件，直接使用标准 Puppeteer/Playwright 即可；授权自动化场景可评估 `Patchright`（详见[playwright-stealth 2026 评测](/zh-cn/guides/playwright-stealth-guide-2026/)）；需要长期保留登录态与代理隔离的多账号工作流则建议采用独立隔离环境（如关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=puppeteer-extra-plugin-stealth-2026-internals)，披露：关联产品，5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "2026 年 puppeteer-extra-plugin-stealth 还能应付现代检测吗？", answer: "它仍适合作为学习参考，但纯 JS 注入无法解决 CDP Runtime.enable、TLS/JA4 或 Worker 一致性等底层检测。" },
					{ question: "为什么 JS 层原型链补丁容易暴露？", answer: "用 JS 覆盖原生 getter 或函数容易破坏 Function.prototype.toString、属性描述符以及 Illegal invocation 异常特征。" },
					{ question: "从旧版 JS stealth 应该迁移到什么方案？", answer: "内部 QA 用标准 Playwright，授权 Chromium 自动化可评估 Patchright，多账号登录态隔离建议使用独立指纹浏览器环境。" },
					{ question: "在哪里免费检测 Puppeteer 会话是否泄漏？", answer: "直接在待测会话打开 BrowserHub 的 CreepJS 测谎与 CDP 检测工具及 UA 解析器。" }
				]
			}
		}
	},
	{
		slug: "chromium-http2-http3-quic-fingerprint-analysis",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "gologin", "adspower", "octo-browser"],
		relatedTools: ["browserscan", "browserleaks", "ja4-fingerprint-lookup"],
		sources: [src.rfc9113, src.rfc9114, src.quicheRepo, src.chromiumSrc],
		relatedGuides: ["chromium-boringssl-ja3-ja4-webrtc-leak-architecture", "ja3-ja4-tls-fingerprint-checker-guide", "dns-leak-test-browser-proxy"],
		copy: {
			en: {
				title: "Chromium HTTP/2 & HTTP/3 QUIC Analysis",
				description: "Source-level look at Chromium net/spdy/ HTTP/2 SETTINGS frames, net/third_party/quiche/ HTTP/3 QUIC transport traits, and legacy JA3-only pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Transport-layer verification does not stop at TLS ClientHello / JA3. Chromium also emits distinct HTTP/2 `SETTINGS`, `WINDOW_UPDATE`, and pseudo-header ordering via `net/spdy/`, plus HTTP/3 QUIC transport parameters via `net/third_party/quiche/`. Inspect your live stack alongside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and our [BoringSSL JA3/JA4 guide](/en/guides/chromium-boringssl-ja3-ja4-webrtc-leak-architecture/).",
				sections: [
					{
						heading: "HTTP/2 framing inside Chromium net/spdy/",
						body: "Immediately after ALPN negotiates `h2`, Chromium transmits an HTTP/2 connection preface built inside `net/spdy/`. Gateways commonly compare four durable parameters:\n\n- **`SETTINGS` frame order & values**: `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `INITIAL_WINDOW_SIZE`, and `MAX_HEADER_LIST_SIZE`.\n- **Connection `WINDOW_UPDATE` increment**: Reflects Chromium's flow-control defaults rather than Go, Python, or Node HTTP libraries.\n- **Pseudo-header order**: Real Chrome orders `:method`, `:authority`, `:scheme`, `:path` consistently across requests.\n- **Regular header ordering & `sec-ch-*` cadence**: Differs visibly between retail browsers and minimal HTTP clients."
					},
					{
						heading: "HTTP/3 & QUIC traits inside net/third_party/quiche/",
						body: "When an origin advertises `alt-svc: h3=\":443\"`, Chromium may upgrade subsequent connections over UDP using Google's QUICHE stack (`net/third_party/quiche/`). QUIC embeds TLS 1.3 directly inside handshake packets alongside transport parameters (idle timeout, initial max data, stream limits) that create a distinct UDP transport profile.\n\nIn proxied setups where only TCP is tunneled, HTTP/3 UDP either falls back to HTTP/2 over TCP or risks bypassing TCP-only proxy rules if misconfigured."
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Looking only at TLS JA3 and ignoring HTTP/2 | Clients matching JA3 still get flagged on `SETTINGS` & pseudo-header order | Audit TLS/JA4 *and* HTTP/2 framing together |\n| Leaving HTTP/3 UDP unexamined behind a TCP proxy | UDP fallback or bypass can trigger unpredictable egress differences | Verify protocol version in `/fpapi/echo` and test [WebRTC/DNS leaks](/en/tools/webrtc-leak-test/) |\n| Assuming `curl` with a Chrome `User-Agent` matches Chrome | OpenSSL + default HTTP/2 preface diverges immediately | Use a real browser network stack or verify carefully in authorized tests |"
					},
					{
						heading: "Read-only HTTP version & TLS check",
						body: "```bash\n# Inspect live HTTP protocol, TLS version, cipher, and header ordering\ncurl -sS https://browserhub.co/fpapi/echo | jq '{http, headers}'\n```"
					},
					{
						heading: "Cross-layer validation",
						body: "Combine this guide with [Chromium BoringSSL JA3/JA4 & WebRTC Leaks](/en/guides/chromium-boringssl-ja3-ja4-webrtc-leak-architecture/) and run live diagnostics across [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and [JA4 / TLS Fingerprint Lookup](/en/tools/ja4-fingerprint-lookup/)."
					}
				],
				faq: [
					{ question: "Which Chromium directory emits HTTP/2 SETTINGS frames?", answer: "Chromium's HTTP/2 framing, flow control, and header ordering live inside net/spdy/." },
					{ question: "Where does Chromium implement HTTP/3 and QUIC?", answer: "Chromium integrates Google's QUICHE library inside net/third_party/quiche/ for UDP-based HTTP/3 connections." },
					{ question: "Why isn't matching TLS JA3 enough anymore?", answer: "Because modern gateways also check HTTP/2 SETTINGS values, WINDOW_UPDATE increments, pseudo-header order, and JA4 structured TLS traits." },
					{ question: "Can I check my live TLS and HTTP/2 protocol for free?", answer: "Yes. Open BrowserHub's BrowserScan 8-in-1 Alternative or query https://browserhub.co/fpapi/echo directly." }
				]
			},
			"zh-cn": {
				title: "Chromium HTTP/2 与 HTTP/3 QUIC 传输层特征解析",
				description: "深入 net/spdy/ HTTP/2 SETTINGS 帧与 net/third_party/quiche/ QUIC 特性，修正只看 TLS JA3 而忽略帧顺序与伪头部的旧误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：传输层识别远不止 TLS ClientHello / JA3。Chromium 还会经由 `net/spdy/` 发出特定的 HTTP/2 `SETTINGS`、`WINDOW_UPDATE` 与伪头部顺序，并经由 `net/third_party/quiche/` 发起 HTTP/3 QUIC UDP 传输。请结合[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[BoringSSL JA3/JA4 指南](/zh-cn/guides/chromium-boringssl-ja3-ja4-webrtc-leak-architecture/)交叉验证。",
				sections: [
					{
						heading: "Chromium net/spdy/ 中的 HTTP/2 帧指纹",
						body: "ALPN 协商出 `h2` 之后，Chromium 会在 `net/spdy/` 生成具有鲜明特征的 HTTP/2 连接前言，网关通常重点比对四个参数：\n\n- **`SETTINGS` 帧顺序与数值**：如 `HEADER_TABLE_SIZE`、`ENABLE_PUSH`、`INITIAL_WINDOW_SIZE` 与 `MAX_HEADER_LIST_SIZE`。\n- **连接级 `WINDOW_UPDATE` 增量**：真实 Chrome 与 Go/Python/Node 客户端库默认窗口明显不同。\n- **伪头部顺序**：Chromium 稳定遵循 `:method`、`:authority`、`:scheme`、`:path` 顺序。\n- **常规头顺序与 `sec-ch-*` 节奏**：与精简 HTTP 库差异显著。"
					},
					{
						heading: "net/third_party/quiche/ 中的 HTTP/3 QUIC 特征",
						body: "当站点响应头广播 `alt-svc: h3=\":443\"` 时，Chromium 会借助 Google QUICHE（`net/third_party/quiche/`）通过 UDP 建立 HTTP/3 连接。QUIC 把 TLS 1.3 内嵌进传输握手中，并携带流控与超时传输参数。\n\n在仅转发 TCP 的代理环境下，HTTP/3 要么回退至 TCP 上的 HTTP/2，要么需确认代理与系统防火墙策略不会导致意外直连差异。"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只盯住 TLS JA3，完全忽略 HTTP/2 帧 | 即使 JA3 接近 Chrome，`SETTINGS` 与伪头部顺序仍会露馅 | 同时核验 JA4/TLS 与 HTTP/2 帧特征 |\n| 在 TCP 代理下忽视 HTTP/3 UDP 行为 | 回退与分流异常易导致协议表现不一致 | 用 `/fpapi/echo` 核查协议并做[WebRTC/DNS 检测](/zh-cn/tools/webrtc-leak-test/) |\n| 以为给 `curl` 加上 Chrome UA 就能模拟浏览器 | OpenSSL 与默认 HTTP/2 前言瞬间暴露差异 | 使用真实浏览器网络栈或合规对齐工具 |"
					},
					{
						heading: "只读 HTTP 协议与 TLS 自检命令",
						body: "```bash\ncurl -sS https://browserhub.co/fpapi/echo | jq '{http, headers}'\n```"
					},
					{
						heading: "跨层联合验证",
						body: "建议配合[Chromium BoringSSL JA3/JA4 与 WebRTC 泄漏架构](/zh-cn/guides/chromium-boringssl-ja3-ja4-webrtc-leak-architecture/)一并阅读，并在[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[JA4 解码器](/zh-cn/tools/ja4-fingerprint-lookup/)完成端到端实测。"
					}
				],
				faq: [
					{ question: "Chromium 哪个目录负责生成 HTTP/2 SETTINGS 帧？", answer: "核心实现位于 net/spdy/，涵盖帧参数、流控窗口与伪头部顺序。" },
					{ question: "HTTP/3 和 QUIC 在 Chromium 哪个目录实现？", answer: "位于 net/third_party/quiche/，基于 Google QUICHE 库实现 UDP 传输。" },
					{ question: "为什么现在只对齐 TLS JA3 已经不够了？", answer: "现代网关会同时比对 JA4、HTTP/2 SETTINGS 数值、WINDOW_UPDATE 增量和伪头部顺序。" },
					{ question: "哪里免费实测当前浏览器的 TLS 与 HTTP/2？", answer: "打开 BrowserHub 的 BrowserScan 8 合 1 替代或直接访问 https://browserhub.co/fpapi/echo。" }
				]
			}
		}
	},
	{
		slug: "chromium-app-bound-encryption-cookie-migration",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "cookie-editor"],
		sources: [src.chromeAppBound, src.chromeElevation, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-profile-isolation-cookie-encryption-architecture", "cookie-json-netscape-converter-guide", "browser-profile-storage-isolation-test"],
		copy: {
			en: {
				title: "Chrome App-Bound Encryption & Cookies",
				description: "Technical breakdown of Chromium 127+ Windows App-Bound Encryption (chrome/elevation_service/), OSCrypt shifts, and safe cookie migration workflows.",
				category: "Chromium engineering",
				content: "TL;DR: Starting in Chromium 127 on Windows, App-Bound Encryption adds an elevated service boundary (`chrome/elevation_service/`) on top of legacy user-scoped DPAPI inside `components/os_crypt/`. Raw cross-machine copying of `Cookies` SQLite databases fails cleanly — migrate authorized sessions using local JSON/Netscape exports inside our zero-upload [Cookie Converter](/en/tools/cookie-converter/).",
				sections: [
					{
						heading: "How chrome/elevation_service/ changes cookie protection",
						body: "Historically on Windows, Chrome wrapped the AES master key stored in `Local State` using DPAPI bound solely to the current Windows user account. Any user-space process running under the same login could request DPAPI decryption.\n\nWith **App-Bound Encryption** (`chrome/elevation_service/`), Chrome routes master-key encryption/decryption through a privileged Windows system service that validates the calling executable's path and identity before releasing key material. This raises the bar significantly against unauthorized cookie theft while breaking naive file-copy migration scripts."
					},
					{
						heading: "Legacy DPAPI vs App-Bound Encryption comparison",
						body: "| Dimension | Legacy DPAPI (`v10`) | App-Bound Encryption (`v20`) | Multi-profile impact |\n| --- | --- | --- | --- |\n| Trust boundary | Any process under the same OS user | Elevated service validating Chrome binary path | Copying raw `Cookies` + `Local State` across binaries fails |\n| Cross-machine copy | Fails (machine/user DPAPI bound) | Fails (machine + service + path bound) | Use explicit authorized export/import |\n| Safe migration flow | JSON/Netscape local export | JSON/Netscape local export | Zero-upload format conversion recommended |"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Zipping `User Data/Default/Cookies` + `Local State` to move sessions | Fails decryption on another PC or non-matching binary path under App-Bound Encryption | Export authorized sessions to JSON/Netscape and re-import locally |\n| Reading `encrypted_value` with old Python DPAPI snippets | Cannot decrypt `v20` App-Bound keys without service validation | Avoid brittle DB scraping; keep clean persistent `--user-data-dir` profiles |\n| Pasting live cookies into unknown web converters | Risks instant session hijacking | Use BrowserHub's zero-upload [Cookie Converter](/en/tools/cookie-converter/) |"
					},
					{
						heading: "Safe local isolation & launch checklist",
						body: "```bash\n# Maintain one clean, durable UserDataDir per authorized account\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/work-profile-01\" \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "Recommended migration & profile strategy",
						body: "Keep sensitive authenticated profiles anchored to dedicated isolated directories or managed team workspaces such as [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-app-bound-encryption-cookie-migration) (disclosure: affiliated product; 5 free isolated profiles). When you need to reformat authorized exports between JSON and Netscape 7-column formats, use our local [Cookie Converter](/en/tools/cookie-converter/) and read [Cookie JSON & Netscape Converter Guide](/en/guides/cookie-json-netscape-converter-guide/) plus [Chrome Profile Isolation & Cookie Crypto](/en/guides/chromium-profile-isolation-cookie-encryption-architecture/)."
					}
				],
				faq: [
					{ question: "What is Chromium App-Bound Encryption on Windows?", answer: "Introduced starting in Chrome 127, it uses chrome/elevation_service/ to validate the calling Chrome executable identity before unwrapping cookie master keys." },
					{ question: "Why did copying Cookies + Local State stop working?", answer: "Raw SQLite file copies cannot be decrypted across machines, users, or mismatched binary paths once keys are bound by DPAPI and the elevation service." },
					{ question: "Does macOS or Linux use the exact same elevation_service?", answer: "No. macOS relies on Keychain (Chrome Safe Storage) and Linux uses libsecret/KWallet, each with its own OS credential boundary." },
					{ question: "What is the safest way to convert authorized cookie formats?", answer: "Use BrowserHub's zero-upload local Cookie Converter so live session tokens never leave your browser memory." }
				]
			},
			"zh-cn": {
				title: "Chrome App-Bound 加密与 Cookie 迁移指南",
				description: "深度解析 Chromium 127+ Windows App-Bound Encryption（chrome/elevation_service/）与 OSCrypt 变化，修正旧版 DPAPI 跨机解密教程误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：自 Chromium 127 起，Windows 版 Chrome 在传统 DPAPI 之上增加了特权服务校验层（`chrome/elevation_service/`，即 App-Bound Encryption），导致直接拷贝 `Cookies` SQLite 与 `Local State` 跨机/跨二进制迁移彻底失效。合规迁移请使用纯本地零上传的[Cookie 格式转换器](/zh-cn/tools/cookie-converter/)。",
				sections: [
					{
						heading: "chrome/elevation_service/ 如何改变 Cookie 保护边界",
						body: "早期 Windows 版 Chrome 使用绑定当前用户账户的 DPAPI 加密 `Local State` 中的主密钥，同一用户下的任意进程理论上都能请求解密。\n\n引入 **App-Bound Encryption**（`chrome/elevation_service/`）后，密钥加解密交由特权系统服务完成，服务会在释放密钥前验证调用方进程身份与路径。这显著提高了未授权盗取门槛，同时也使所有依赖“裸拷数据库文件”的旧迁移脚本失效。"
					},
					{
						heading: "传统 DPAPI vs App-Bound Encryption 对比",
						body: "| 维度 | 传统 DPAPI (`v10`) | App-Bound Encryption (`v20`) | 多账号迁移影响 |\n| --- | --- | --- | --- |\n| 信任边界 | 同 OS 用户任意进程 | 校验 Chrome 路径的特权服务 | 跨二进制/跨机拷贝文件无法解密 |\n| 跨机直接复制 | 失败（用户/机器绑定） | 失败（服务 + 路径双重绑定） | 需走合规显式导入导出 |\n| 推荐迁移路径 | 本地 JSON/Netscape 导出 | 本地 JSON/Netscape 导出 | 建议纯本地零上传格式转换 |"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 打包 `Cookies` + `Local State` 直接迁到新电脑 | App-Bound 绑定本机与路径，换机/换版本直接解密失败 | 使用授权导出 JSON/Netscape 后在目标环境重新导入 |\n| 用旧版 Python DPAPI 脚本读取 `encrypted_value` | 无法解开 `v20` 服务绑定密钥 | 放弃裸读 SQLite，改用稳定独立的 `--user-data-dir` |\n| 把活跃 Cookie 粘到陌生在线转换网站 | 存在极高的会话劫持风险 | 使用 BrowserHub 零上传[Cookie 转换器](/zh-cn/tools/cookie-converter/) |"
					},
					{
						heading: "独立 Profile 规范启动模板",
						body: "```bash\ngoogle-chrome \\\n  --user-data-dir=\"$HOME/.profiles/work-profile-01\" \\\n  --no-first-run \\\n  --no-default-browser-check\n```"
					},
					{
						heading: "规范迁移与多账号存储建议",
						body: "请为每个授权账号固定独立 `--user-data-dir` 目录，或使用支持独立持久化隔离的团队工具（如关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-app-bound-encryption-cookie-migration)，披露：关联产品，提供 5 个永久免费隔离环境）。需要转换 JSON 与 Netscape 7 列格式时，可直接使用[Cookie 转换器](/zh-cn/tools/cookie-converter/)，并接续阅读[Chrome Profile 隔离与 Cookie 加密架构](/zh-cn/guides/chromium-profile-isolation-cookie-encryption-architecture/)。"
					}
				],
				faq: [
					{ question: "什么是 Windows Chrome 的 App-Bound Encryption？", answer: "自 Chrome 127 引入的安全机制，通过 chrome/elevation_service/ 特权服务校验调用进程身份与路径后再解封 Cookie 主密钥。" },
					{ question: "为什么现在直接复制 Cookies 和 Local State 会失效？", answer: "受 DPAPI 与特权服务双重绑定影响，跨设备、跨用户或跨路径拷贝的加密数据库无法被直接解密。" },
					{ question: "macOS 和 Linux 也有同样的 elevation_service 吗？", answer: "没有。macOS 使用 Keychain（Chrome Safe Storage），Linux 使用 libsecret/KWallet，各自拥有独立系统密钥边界。" },
					{ question: "如何安全地转换已授权导出的 Cookie 格式？", answer: "使用 BrowserHub 纯本地零上传的 Cookie 转换器，确保活跃会话令牌不会离开你的浏览器内存。" }
				]
			}
		}
	}
];

export const chromiumEngineeringBatch2Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-batch2-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringBatch2Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
