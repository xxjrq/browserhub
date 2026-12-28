/**
 * Wave 12 — Official Column #5: Chromium & Fingerprint Browser Engineering (Batch 3, 6 bilingual guides).
 * Column total after Batch 3: 18 guides / 36 pages.
 * Framed from a cybersecurity & privacy protection perspective with a consistent 5-part structure.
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
	chromiumWin: { title: "Chromium Docs: Windows build instructions", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/windows_build_instructions.md" },
	chromiumMac: { title: "Chromium Docs: macOS build instructions", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/mac_build_instructions.md" },
	gnDocs: { title: "GN meta-build system documentation", url: "https://gn.googlesource.com/gn/+/main/docs/reference.md" },
	w3cAudio: { title: "W3C Web Audio API specification", url: "https://webaudio.github.io/web-audio-api/" },
	chromiumSrc: { title: "Chromium official source repository", url: "https://chromium.googlesource.com/chromium/src/" },
	icuDocs: { title: "Unicode ICU Time Zone documentation", url: "https://unicode-org.github.io/icu/userguide/datetime/timezone/" },
	mdnIntl: { title: "MDN: Intl.DateTimeFormat reference", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat" },
	cdpPage: { title: "CDP Page domain specification", url: "https://chromedevtools.github.io/devtools-protocol/tot/Page/" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	rfc8826: { title: "RFC 8826: WebRTC Security Considerations", url: "https://www.rfc-editor.org/rfc/rfc8826" },
	w3cWebrtc: { title: "W3C WebRTC 1.0 specification", url: "https://www.w3.org/TR/webrtc/" },
	mdnStorage: { title: "MDN: State Partitioning & Storage", url: "https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/State_Partitioning" },
	mdnOpfs: { title: "MDN: Origin private file system (OPFS)", url: "https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "build-chromium-windows-macos-cross-platform",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "adspower", "gologin"],
		relatedTools: ["browserscan", "creepjs", "playwright"],
		sources: [src.chromiumWin, src.chromiumMac, src.gnDocs, src.easybr],
		relatedGuides: ["build-chromium-from-source-gn-args-guide", "chromium-source-code-navigation-guide", "chromium-profile-isolation-cookie-encryption-architecture"],
		copy: {
			en: {
				title: "Build Chromium: Windows vs macOS Guide",
				description: "Cross-platform Chromium build guide comparing Windows VS2022/Win11 SDK/mini_installer vs macOS Xcode/codesign, GN flags, and legacy build pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Cross-platform Chromium builds diverge sharply in toolchains, filesystem performance, code signing, and installer packaging (`mini_installer` on Windows vs notarized `.app`/`.dmg` on macOS). Avoid outdated `enable_nacl` assumptions and full debug links that exhaust RAM or disk. Validate every compiled binary in [Fingerprint Playground](/en/tools/fingerprint-playground/).",
				sections: [
					{
						heading: "Security & maintenance threat model for cross-platform builds",
						body: "Organizations compiling custom Chromium builds for security testing, enterprise compliance, or isolated browsing face recurring supply-chain risks: drifted SDK versions, unsigned binaries blocked by OS gatekeepers, missed four-week security milestone updates, and inconsistent privacy defaults between Windows and macOS fleets.\n\nTreating Windows and macOS build pipelines as completely separate, reproducible recipes prevents accidental discrepancies in TLS roots, codec licensing flags, and OS credential-store integration."
					},
					{
						heading: "Real Chromium build chain: Windows vs macOS",
						body: "| Dimension | Windows build chain | macOS build chain |\n| --- | --- | --- |\n| Primary IDE / SDK | Visual Studio 2022 + Win11 SDK + `clang-cl` | Xcode Command Line Tools + macOS SDK |\n| Filesystem / IO | NTFS (exclude source & `out/` from real-time AV scans) | APFS (fast copy-on-write cloning) |\n| Packaging output | `mini_installer` / `chrome.7z` | `Chromium.app` bundle + `.dmg` |\n| Trust & signing | Authenticode signing + SmartScreen reputation | `codesign` Hardened Runtime + Apple notarization |\n| Credential backend | DPAPI + `chrome/elevation_service/` | macOS Keychain (`Chrome Safe Storage`) |"
					},
					{
						heading: "Reproducible GN args & verification command",
						body: "```bash\n# Inspect real supported GN arguments for your exact checked-out milestone\ngn args --list out/Release | head -n 40\n\n# Balanced standalone release build (avoids debug symbol disk blow-up)\ngn gen out/Release --args='\n  is_debug = false\n  is_component_build = false\n  symbol_level = 0\n  dcheck_always_on = false\n'\nautoninja -C out/Release chrome\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Copying obsolete flags like `enable_nacl` or old `use_goma` blindly | Removed or deprecated across modern Chromium milestones | Verify active flags via `gn args --list` and migrate to Siso/Reclient where applicable |\n| Running full `is_debug = true` with `symbol_level = 2` on small SSDs | Massive multi-tens-of-GB artifacts and linker OOM crashes | Use `is_debug = false`, `symbol_level = 0`, and bound linker concurrency (`-j`) |\n| Ignoring Windows NTFS antivirus scanning during compilation | Multiplies compile times sharply on hundreds of thousands of small files | Follow official Chromium docs to exclude the build tree safely on dev machines |"
					},
					{
						heading: "BrowserHub lab verification & isolation options",
						body: "After packaging either a Windows or macOS build, launch it with a fresh temporary `--user-data-dir` and benchmark baseline consistency inside [Fingerprint Playground](/en/tools/fingerprint-playground/) and [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/). For teams prioritizing isolated multi-account privacy without operating dual-platform C++ build farms, compare options on [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=build-chromium-windows-macos-cross-platform) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Why do Windows and macOS Chromium builds differ so much?", answer: "They rely on separate toolchains (VS2022/Win11 SDK vs Xcode), signing models (Authenticode vs Apple notarization), and OS credential stores (DPAPI/App-Bound vs Keychain)." },
					{ question: "Why does a full Chromium debug build crash with OOM?", answer: "Linking full debug symbols (symbol_level = 2) with high parallel concurrency can exhaust workstation RAM; use symbol_level = 0 and release mode for baseline builds." },
					{ question: "Should I still copy old use_goma or enable_nacl flags?", answer: "No. Always verify flags against your checked-out milestone using gn args --list before compiling." },
					{ question: "How do I verify a freshly packaged Chromium binary?", answer: "Start it with a clean temporary --user-data-dir and inspect Canvas, WebGL, Client Hints, and WebRTC signals in BrowserHub's Fingerprint Playground." }
				]
			},
			"zh-cn": {
				title: "Chromium Windows 与 macOS 跨平台编译打包指南",
				description: "对比 Windows（VS2022/Win11 SDK/mini_installer）与 macOS（Xcode/codesign）编译打包与签名差异，并修正旧教程废弃参数与爆盘坑。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 在 Windows 与 macOS 上的工具链、文件系统 IO、签名机制与打包形态（`mini_installer` vs 公证 `.app`/`.dmg`）差异显著。避开废弃的 `enable_nacl` / `use_goma` 与全量 Debug 爆盘坑后，建议立即用[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)做基线验收。",
				sections: [
					{
						heading: "网络安全与维护视角：跨平台构建的真实风险",
						body: "团队为了隐私测试、安全研究或合规隔离自行编译 Chromium 时，最常遇到四类工程与供应链风险：SDK 版本漂移导致行为不一致、缺少官方签名被系统拦截、错过四周一次的安全里程碑同步，以及 Windows 与 macOS 默认隐私参数脱节。\n\n将双平台构建拆分为独立、可复现的脚本清单，才能保证安全补丁与运行时特性同步演进。"
					},
					{
						heading: "Chromium 真实构建链路对比（Windows vs macOS）",
						body: "| 维度 | Windows 构建链路 | macOS 构建链路 |\n| --- | --- | --- |\n| 工具链与 SDK | Visual Studio 2022 + Win11 SDK + `clang-cl` | Xcode Command Line Tools + macOS SDK |\n| 文件系统 IO | NTFS（建议将源码与 `out/` 加入杀毒排除） | APFS（支持写时复制加速） |\n| 打包产物 | `mini_installer` / `chrome.7z` | `Chromium.app` + `.dmg` |\n| 信任与签名 | Authenticode 签名 + SmartScreen | `codesign` Hardened Runtime + Apple 公证 |\n| 凭据后端 | DPAPI + `chrome/elevation_service/` | macOS Keychain（`Chrome Safe Storage`） |"
					},
					{
						heading: "可复现的 GN 参数检查与构建命令",
						body: "```bash\n# 先核对当前检出里程碑真实支持的 GN 参数\ngn args --list out/Release | head -n 40\n\n# 均衡的独立发布版构建（避免调试符号爆盘与链接 OOM）\ngn gen out/Release --args='\n  is_debug = false\n  is_component_build = false\n  symbol_level = 0\n  dcheck_always_on = false\n'\nautoninja -C out/Release chrome\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何踩坑 | 2026 推荐做法 |\n| --- | --- | --- |\n| 盲目照搬 `enable_nacl`、`use_goma` 等旧参数 | 现代里程碑中已废弃或移除 | 先跑 `gn args --list` 核实，分布式编译迁移至 Siso/Reclient |\n| 默认 `is_debug = true` + `symbol_level = 2` | 产物体积极易爆盘并在链接阶段触发 OOM | 使用 Release 配置并设 `symbol_level = 0`，必要时限制并发 `-j` |\n| 忽视 Windows NTFS 实时杀毒扫描影响 | 数十万小文件读写导致编译成倍变慢 | 按官方文档在开发机合理排除构建目录 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "双平台打包完成后，挂载全新临时 `--user-data-dir` 启动，并前往[指纹测试游乐场](/zh-cn/tools/fingerprint-playground/)与[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)核查一致性。若希望直接获得隔离环境而无需自建双平台 C++ 编译集群，可参考[36+ 产品对比](/zh-cn/compare/)或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=build-chromium-windows-macos-cross-platform)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "为什么 Windows 和 macOS 编译 Chromium 差异这么大？", answer: "两者依赖完全不同的工具链（VS2022/Win11 SDK vs Xcode）、签名体系（Authenticode vs Apple 公证）与系统密钥后端。" },
					{ question: "为什么 Debug 编译经常在链接阶段 OOM？", answer: "全量调试符号（symbol_level = 2）叠加高并发链接非常耗内存，日常基线构建建议改为 is_debug = false 与 symbol_level = 0。" },
					{ question: "还可以继续复制旧文章里的 use_goma 或 enable_nacl 吗？", answer: "不建议。每个里程碑前应先用 gn args --list 检查真实有效参数。" },
					{ question: "打包好的新二进制该如何快速做合规基线检测？", answer: "使用空 --user-data-dir 启动后打开 BrowserHub 指纹游乐场与 Canvas 检测页核对基础指标。" }
				]
			}
		}
	},
	{
		slug: "chromium-audio-context-fingerprint-architecture",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "camoufox", "gologin", "multilogin"],
		relatedTools: ["creepjs", "browserscan", "browserleaks"],
		sources: [src.w3cAudio, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-canvas-webgl-fingerprint-source-architecture", "chromium-web-worker-service-worker-fingerprint-parity", "canvas-fingerprint-test"],
		copy: {
			en: {
				title: "Chromium AudioContext Fingerprint Guide",
				description: "Privacy architecture guide to OfflineAudioContext DSP fingerprinting in Chromium (offline_audio_context.cc), float differences, and noise pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: AudioContext fingerprinting measures subtle floating-point DSP rounding when rendering `OscillatorNode → DynamicsCompressorNode → getChannelData` through Chromium's `OfflineAudioContext` (`third_party/blink/renderer/modules/webaudio/offline_audio_context.cc`). Random per-read noise breaks session determinism — audit stability with [CreepJS Alternative](/en/tools/creepjs-alternative/) and [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/).",
				sections: [
					{
						heading: "Privacy threat model: silent audio-based tracking",
						body: "Unlike microphone capture, `OfflineAudioContext` requires zero user permission prompts and outputs no audible sound through speakers. Privacy researchers and browser defenders study it because tiny differences in CPU SIMD instructions, math libraries, and sample-rate handling produce repeatable floating-point sums that help link sessions even after cookies are cleared."
					},
					{
						heading: "Real Chromium source chain in Web Audio",
						body: "The standard measurement pipeline passes through three stages:\n\n- **`third_party/blink/renderer/modules/webaudio/offline_audio_context.cc`**: Allocates the offline render buffer and dispatches `startRendering()`.\n- **`OscillatorNode → DynamicsCompressorNode`**: Synthesizes a deterministic triangle/sine wave and applies nonlinear dynamic compression.\n- **`AudioBuffer.getChannelData(0)`**: Returns raw IEEE 754 `Float32Array` samples whose subtle differences reflect architecture and Chromium audio graph math."
					},
					{
						heading: "Reproducible read-only audio check snippet",
						body: "```javascript\nasync function probeAudio() {\n  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;\n  const ctx = new Ctx(1, 44100, 44100);\n  const osc = ctx.createOscillator();\n  osc.type = 'triangle'; osc.frequency.value = 10000;\n  const comp = ctx.createDynamicsCompressor();\n  osc.connect(comp); comp.connect(ctx.destination);\n  osc.start(0);\n  const buf = await ctx.startRendering();\n  const slice = buf.getChannelData(0).slice(4500, 5000);\n  return slice.reduce((acc, v) => acc + Math.abs(v), 0);\n}\nPromise.all([probeAudio(), probeAudio()]).then(([a, b]) => console.log({ sumA: a, sumB: b, deterministic: a === b }));\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Injecting pure random jitter on every `getChannelData` read | Double-rendering yields `sumA !== sumB`, exposing unstable tampering | Keep audio outputs deterministic within a session and verify native descriptors |\n| Patching only `AudioBuffer` while ignoring `AnalyserNode` | Cross-API audio probes flag inconsistent float arrays | Audit full Web Audio surface parity in [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Assuming audio fingerprints uniquely identify every PC alone | Audio entropy is typically lower than Canvas/font stacks; it works as a combinator | Evaluate audio alongside Canvas, WebGL, and Client Hints together |"
					},
					{
						heading: "BrowserHub lab verification & isolation options",
						body: "Check your browser's audio stability, prototype integrity, and cross-context consistency inside [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) and [Canvas & WebGL Fingerprint Test](/en/tools/canvas-fingerprint-test/). For teams seeking clean profile isolation without unstable browser extensions, compare options in [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-audio-context-fingerprint-architecture) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Does AudioContext fingerprinting record my microphone?", answer: "No. OfflineAudioContext synthesizes a silent internal math waveform and requires zero microphone permissions." },
					{ question: "Which Chromium file coordinates OfflineAudioContext?", answer: "Core Web Audio offline rendering lives in third_party/blink/renderer/modules/webaudio/offline_audio_context.cc." },
					{ question: "Why does pure random audio noise get flagged?", answer: "Running the identical render twice produces different sums (sumA !== sumB), exposing unstable tampering." },
					{ question: "Where can I test audio determinism and lie checks free?", answer: "Open BrowserHub's CreepJS Lie & CDP Detector to run local prototype and cross-context audits with zero uploads." }
				]
			},
			"zh-cn": {
				title: "Chromium AudioContext 音频指纹架构与隐私防护",
				description: "从网络安全与隐私视角拆解 OfflineAudioContext DSP 浮点链路（offline_audio_context.cc），修正随机加噪破坏会话稳定性的旧误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：AudioContext 指纹通过 `OfflineAudioContext`（`third_party/blink/renderer/modules/webaudio/offline_audio_context.cc`）渲染 `OscillatorNode → DynamicsCompressorNode → getChannelData` 的细微浮点差异进行识别。纯随机加噪会破坏会话确定性，建议用[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)与[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)交叉验证。",
				sections: [
					{
						heading: "隐私威胁模型：无需麦克风权限的静默识别",
						body: "与录音不同，`OfflineAudioContext` 全程在内存里完成静音数字信号运算，不弹出任何权限提示。安全与隐私研究人员重点关注它，是因为不同 CPU 指令集、数学库与采样率实现会产生可复现的浮点累加差异，即使清除 Cookie 仍可能作为辅助特征关联会话。"
					},
					{
						heading: "Chromium Web Audio 真实源码链路",
						body: "典型音频指纹采集链路包含三个核心环节：\n\n- **`third_party/blink/renderer/modules/webaudio/offline_audio_context.cc`**：创建离线渲染上下文并调度 `startRendering()`。\n- **`OscillatorNode → DynamicsCompressorNode`**：生成固定频率波形并施加非线性动态压缩运算。\n- **`AudioBuffer.getChannelData(0)`**：输出 `Float32Array` 原始浮点样本，体现底层音频管线与平台数学特征。"
					},
					{
						heading: "合法可复现的只读自测脚本",
						body: "```javascript\nasync function probeAudio() {\n  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;\n  const ctx = new Ctx(1, 44100, 44100);\n  const osc = ctx.createOscillator();\n  osc.type = 'triangle'; osc.frequency.value = 10000;\n  const comp = ctx.createDynamicsCompressor();\n  osc.connect(comp); comp.connect(ctx.destination);\n  osc.start(0);\n  const buf = await ctx.startRendering();\n  const slice = buf.getChannelData(0).slice(4500, 5000);\n  return slice.reduce((acc, v) => acc + Math.abs(v), 0);\n}\nPromise.all([probeAudio(), probeAudio()]).then(([a, b]) => console.log({ sumA: a, sumB: b, deterministic: a === b }));\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 每次读取 `getChannelData` 叠加纯随机抖动 | 双次渲染出现 `sumA !== sumB`，瞬间暴露异常改写 | 保持单会话内输出确定稳定并核验原生描述符 |\n| 只改 `AudioBuffer` 忽略 `AnalyserNode` | 跨 API 音频校验发现数值矛盾 | 用[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查原型与多接口 |\n| 误以为单凭音频哈希就能唯一锁定设备 | 音频熵通常低于 Canvas/字体，多用于组合关联 | 与 Canvas、WebGL 与 Client Hints 协同评估 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)与[Canvas 与 WebGL 指纹检测](/zh-cn/tools/canvas-fingerprint-test/)即可本地核查音频稳定性与原型完整性。若需稳定隔离的多账号工作环境而非不稳定加噪扩展，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-audio-context-fingerprint-architecture)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "AudioContext 指纹检测会开启我的麦克风吗？", answer: "不会。OfflineAudioContext 只在内存中执行静音数学合成，不需要任何录音权限。" },
					{ question: "Chromium 哪个文件实现了 OfflineAudioContext？", answer: "核心位于 third_party/blink/renderer/modules/webaudio/offline_audio_context.cc。" },
					{ question: "为什么纯随机音频噪声插件反而容易暴露？", answer: "连续执行两次相同渲染会得到不同的浮点累加和（sumA !== sumB），暴露出人为扰动。" },
					{ question: "哪里免费测试原型篡改与跨上下文一致性？", answer: "直接使用 BrowserHub 的 CreepJS 测谎与 CDP 检测工具，纯本地零上传。" }
				]
			}
		}
	},
	{
		slug: "chromium-intl-icu-timezone-override-internals",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
		relatedTools: ["whoer", "browserleaks", "browserscan"],
		sources: [src.icuDocs, src.mdnIntl, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-client-hints-navigator-timezone-parity", "browser-timezone-language-check", "chromium-web-worker-service-worker-fingerprint-parity"],
		copy: {
			en: {
				title: "Chromium Intl & ICU Timezone Internals",
				description: "Privacy architecture guide to V8/ICU tzdata, Intl.DateTimeFormat, navigator.languages, Accept-Language alignment, and legacy getTimezoneOffset pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Chromium resolves timezone and locale formatting through V8 (`v8/src/objects/js-date-time-format.cc`) backed by ICU `tzdata` (`third_party/icu/`). Patching only `Date.prototype.getTimezoneOffset` breaks immediately when compared against `Intl.DateTimeFormat`, `navigator.languages`, and HTTP `Accept-Language`. Verify alignment live in [Timezone & Language Checker](/en/tools/timezone-language-checker/).",
				sections: [
					{
						heading: "Privacy threat model: silent timezone & locale correlation",
						body: "Even when users route traffic through a privacy-preserving VPN or proxy, leaving the browser timezone and `Accept-Language` header pointing at their home country leaks geographic correlation instantly. Zero-permission web APIs let any site compare exit IP GeoIP against local clock offset, DST transition dates, and preferred language tags within milliseconds."
					},
					{
						heading: "Real Chromium source chain: V8, ICU & HTTP headers",
						body: "- **`third_party/icu/`**: Holds bundled IANA `tzdata`, DST history, and CLDR formatting strings.\n- **`v8/src/objects/js-date-time-format.cc`**: Powers `Intl.DateTimeFormat().resolvedOptions().timeZone` and locale-aware date strings.\n- **`net/http/` / embedder prefs**: Generates the outgoing HTTP `Accept-Language` request header matching `navigator.languages`."
					},
					{
						heading: "Reproducible CLI & browser verification",
						body: "```bash\n# Check Linux host timezone & UTC offset before launching Chromium\ntimedatectl && date +%Z%z\n\n# Scoped browser launch aligning timezone and locale without altering OS clock\nTZ=\"America/New_York\" google-chrome --lang=en-US --accept-lang=en-US\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Overriding only `Date.prototype.getTimezoneOffset()` in JS | `Intl.DateTimeFormat`, DST rules, and Worker threads still expose the real host zone | Align `TZ` / ICU timezone at the process or profile level |\n| Changing `navigator.language` without `Accept-Language` | Server-side HTTP headers immediately contradict JS properties | Keep `navigator.languages` and `Accept-Language` synchronized via `--lang` / profile settings |\n| Hard-coding static UTC offsets instead of IANA zones | Breaks twice a year during Daylight Saving Time transitions | Always specify canonical IANA names like `America/New_York` or `Europe/Berlin` |"
					},
					{
						heading: "BrowserHub lab verification & isolation options",
						body: "Compare your live `Intl` timezone, UTC offset, `navigator.languages`, HTTP `Accept-Language`, and exit GeoIP inside [Timezone & Language Checker](/en/tools/timezone-language-checker/) (includes copyable `timedatectl` and Chrome `--lang` / `TZ` commands). Teams needing automatic per-profile timezone and language alignment can review [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-intl-icu-timezone-override-internals) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Why isn't overriding Date.prototype.getTimezoneOffset enough?", answer: "Intl.DateTimeFormat, ICU DST calculations, and Web Workers continue exposing the real OS timezone." },
					{ question: "Where does Chromium store its IANA timezone database?", answer: "Chromium bundles IANA tzdata and CLDR locale tables inside third_party/icu/." },
					{ question: "Why use IANA names instead of fixed UTC offsets?", answer: "Fixed offsets fail to handle Daylight Saving Time changes automatically and stand out against real regional profiles." },
					{ question: "Where can I check timezone and Accept-Language parity free?", answer: "Use BrowserHub's Timezone & Language Leak Checker to inspect live Intl values, HTTP Accept-Language, and exit GeoIP together." }
				]
			},
			"zh-cn": {
				title: "Chromium Intl 与 ICU 时区机制及对齐原理",
				description: "从隐私保护视角拆解 V8/ICU tzdata、Intl.DateTimeFormat 与 Accept-Language 对齐链路，修正只改 getTimezoneOffset 的旧误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：Chromium 的时区与本地化数据由 `third_party/icu/`（IANA `tzdata`）与 `v8/src/objects/js-date-time-format.cc` 共同驱动。只改 `Date.prototype.getTimezoneOffset` 会立刻被 `Intl`、夏令时规则与 HTTP `Accept-Language` 戳穿，建议直接用[时区与语言一致性检测](/zh-cn/tools/timezone-language-checker/)实测对齐。",
				sections: [
					{
						heading: "隐私威胁模型：静默的时区与语言关联风险",
						body: "即使开启 VPN 或绑定了住宅代理，如果浏览器暴露的时区、UTC 偏移与 `Accept-Language` 仍指向真实居住地，站点无需任何权限即可瞬间识别地理矛盾。多维度时间与语言组合也是跨站追踪的常见辅助特征。"
					},
					{
						heading: "Chromium 真实源码链路：V8、ICU 与 HTTP 头",
						body: "- **`third_party/icu/`**：打包 IANA `tzdata` 时区库、历史夏令时切换与 CLDR 语言格式表。\n- **`v8/src/objects/js-date-time-format.cc`**：实现 `Intl.DateTimeFormat().resolvedOptions().timeZone`。\n- **`net/http/` 与 embedder 配置**：生成与 `navigator.languages` 保持一致的 HTTP `Accept-Language` 请求头。"
					},
					{
						heading: "合法可复现的终端排查与启动命令",
						body: "```bash\n# 先核查 Linux 宿主系统时区与偏移\ntimedatectl && date +%Z%z\n\n# 仅对目标浏览器进程设定时区与语言，不改动整机时钟\nTZ=\"America/New_York\" google-chrome --lang=en-US --accept-lang=en-US\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 只在 JS 里改写 `Date.prototype.getTimezoneOffset()` | `Intl.DateTimeFormat`、夏令时与 Worker 仍暴露宿主时区 | 在进程级 `TZ` 或 ICU Profile 层统一对齐 |\n| 只改 `navigator.language` 漏掉 `Accept-Language` | 服务端 HTTP 请求头直接暴露真实首选语言 | 用 `--lang` 或环境配置同步 JS 与 HTTP 头 |\n| 写死固定 UTC 偏移而非 IANA 时区名 | 夏令时切换期立刻与真实地区不符 | 始终使用 `America/New_York` 等标准 IANA 名称 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开[时区与语言一致性检测](/zh-cn/tools/timezone-language-checker/)可现场核对 `Intl` 时区、UTC 偏移、出口 GeoIP 与 HTTP `Accept-Language` 并复制命令。如需按代理自动对齐多账号环境，可对比[36+ 产品](/zh-cn/compare/)或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-intl-icu-timezone-override-internals)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "为什么只改 Date.prototype.getTimezoneOffset 不够？", answer: "Intl.DateTimeFormat、ICU 夏令时逻辑和 Web Worker 线程仍会直接返回真实的操作系统时区。" },
					{ question: "Chromium 把 IANA 时区库放在哪里？", answer: "统一打包在 third_party/icu/ 目录下，供 V8 和 Blink 共同读取。" },
					{ question: "为什么不能写死固定 UTC 偏移量？", answer: "因为夏令时切换期间固定偏移会与目标地区的真实本地时间产生 1 小时偏差。" },
					{ question: "哪里免费实测时区与 Accept-Language 一致性？", answer: "使用 BrowserHub 的时区与语言一致性检测工具，可同时对比出口 GeoIP 并一键复制 Chrome 启动参数。" }
				]
			}
		}
	},
	{
		slug: "cdp-page-addscripttoevaluateonnewdocument-pitfalls",
		date: "2026-12-28",
		relatedBrowsers: ["camoufox", "easybr", "gologin", "adspower"],
		relatedTools: ["creepjs", "browserscan", "playwright"],
		sources: [src.cdpPage, src.chromiumSrc, src.patchright],
		relatedGuides: ["chrome-devtools-protocol-runtime-enable-detection-architecture", "playwright-stealth-guide-2026", "puppeteer-extra-plugin-stealth-2026-internals"],
		copy: {
			en: {
				title: "Page.addScriptToEvaluateOnNewDocument",
				description: "Security debugging guide to CDP Page.addScriptToEvaluateOnNewDocument timing, blink bindings, Worker/iframe boundaries, toString integrity, and pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: `Page.addScriptToEvaluateOnNewDocument` injects JS before target page scripts execute, but it operates strictly inside the JS realm — it cannot cover every Worker context, hide an active `Runtime.enable` session, or guarantee native `Function.prototype.toString` semantics. Verify live integrity inside [CreepJS Alternative](/en/tools/creepjs-alternative/).",
				sections: [
					{
						heading: "Security debugging threat model: injection boundaries",
						body: "Security engineers and QA teams rely on `Page.addScriptToEvaluateOnNewDocument` for instrumentation, feature flags, and test mocks. Treating it as an engine-level isolation layer creates a false sense of security because page scripts, pristine iframes, Workers, and native prototype checks can all observe differences between injected JS and genuine browser implementations."
					},
					{
						heading: "Real Chromium execution chain & timing",
						body: "- **`content/browser/devtools/`**: Registers the script payload per frame navigation.\n- **`third_party/blink/renderer/bindings/`**: Executes the injected JS in the newly created V8 context right after global setup and before author `<script>` tags run.\n- **Important boundary**: Secondary `DedicatedWorker` / `ServiceWorker` realms and out-of-process frames require careful separate handling rather than assuming one top-level call covers everything."
					},
					{
						heading: "Reproducible read-only integrity probe",
						body: "```javascript\nconst fn = Navigator.prototype.__lookupGetter__('webdriver');\nconsole.log({\n  toString: fn ? Function.prototype.toString.call(fn) : 'missing',\n  isNative: fn ? /\\{\\s*\\[native code\\]\\s*\\}/.test(Function.prototype.toString.call(fn)) : false,\n  ownPropOnInstance: Object.prototype.hasOwnProperty.call(navigator, 'webdriver')\n});\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Treating `addScriptToEvaluateOnNewDocument` as engine-level isolation | Cannot alter TLS/JA4, HTTP headers, or underlying V8 inspector side effects | Use it only for scoped QA mocks; use clean profiles/engines for isolation |\n| Defining properties directly on `navigator` instance | `hasOwnProperty(navigator, 'webdriver')` exposes non-standard placement | Understand descriptor placement on prototypes and minimize overrides |\n| Assuming injected scripts cover every Worker automatically | Workers initialize clean realms separately | Verify cross-context parity in [CreepJS Alternative](/en/tools/creepjs-alternative/) |"
					},
					{
						heading: "BrowserHub lab verification & related reading",
						body: "Run our zero-upload [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/) to audit 10 prototype lie checks, 12 CDP probes, and Window/Worker/Iframe drift. Continue with [CDP Runtime.enable Detection Architecture](/en/guides/chrome-devtools-protocol-runtime-enable-detection-architecture/) and [Chromium Worker Fingerprint Parity Guide](/en/guides/chromium-web-worker-service-worker-fingerprint-parity/)."
					}
				],
				faq: [
					{ question: "When does Page.addScriptToEvaluateOnNewDocument execute?", answer: "After Chromium initializes the new document's JS global context and before any page author scripts run." },
					{ question: "Does it automatically patch Web Workers?", answer: "No. Secondary Worker execution realms initialize separately and can expose unmodified browser values." },
					{ question: "Why does defining properties directly on navigator fail audits?", answer: "Standard WebIDL getters live on Navigator.prototype, so an own property on the navigator instance stands out immediately." },
					{ question: "Where can I test prototype integrity and CDP probes free?", answer: "Use BrowserHub's CreepJS Lie & CDP Detector directly inside the attached browser session." }
				]
			},
			"zh-cn": {
				title: "CDP Page.addScriptToEvaluateOnNewDocument 边界拆解",
				description: "从自动化安全调试视角解析 Page.addScriptToEvaluateOnNewDocument 执行时机、Worker/iframe 边界与 toString 完整性校验。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：`Page.addScriptToEvaluateOnNewDocument` 虽能在页面脚本前注入 JS，但它仍停留在 JS 世界——无法覆盖所有 Worker 线程、无法消除 `Runtime.enable` 痕迹，也容易破坏原生原型特征。建议用[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)实测验收。",
				sections: [
					{
						heading: "自动化调试安全视角：误把注入当隔离",
						body: "QA 与安全团队常用 `Page.addScriptToEvaluateOnNewDocument` 做接口 Mock 或调试埋点。但如果把它误当成“内核级隔离机制”，就会忽略原生原型描述符、纯净 iframe、Worker 线程与传输层协议仍会暴露真实运行时状态。"
					},
					{
						heading: "Chromium 真实执行链路与时机",
						body: "- **`content/browser/devtools/`**：按导航生命周期托管注入脚本。\n- **`third_party/blink/renderer/bindings/`**：在新文档 V8 全局环境初始化完成后、页面 `<script>` 执行前调用注入代码。\n- **关键边界**：新建的 `DedicatedWorker`、`ServiceWorker` 与跨进程 iframe 不会自动继承所有顶层页面补丁。"
					},
					{
						heading: "合法可复现的原型完整性探测脚本",
						body: "```javascript\nconst fn = Navigator.prototype.__lookupGetter__('webdriver');\nconsole.log({\n  toString: fn ? Function.prototype.toString.call(fn) : 'missing',\n  isNative: fn ? /\\{\\s*\\[native code\\]\\s*\\}/.test(Function.prototype.toString.call(fn)) : false,\n  ownPropOnInstance: Object.prototype.hasOwnProperty.call(navigator, 'webdriver')\n});\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 把 `addScriptToEvaluateOnNewDocument` 当成内核隔离 | 无法改变 TLS/JA4、HTTP 头或 V8 inspector 副作用 | 仅用于受控测试 Mock，隔离需求交给独立环境/引擎 |\n| 直接在 `navigator` 实例上覆盖属性 | `hasOwnProperty(navigator, ...)` 瞬间识破非标准挂载 | 理解 WebIDL 原型规范并尽量减少 JS 改写 |\n| 以为顶层注入会自动同步所有 Worker | Worker 拥有独立初始化 Realm | 用[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查跨上下文一致性 |"
					},
					{
						heading: "BrowserHub 实验室实测与延伸阅读",
						body: "在待测浏览器打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)即可核验 10 项原型测谎、12 项 CDP 探针与五上下文漂移。接续阅读：[CDP Runtime.enable 检测原理](/zh-cn/guides/chrome-devtools-protocol-runtime-enable-detection-architecture/)与[Chromium Worker 一致性指南](/zh-cn/guides/chromium-web-worker-service-worker-fingerprint-parity/)。"
					}
				],
				faq: [
					{ question: "Page.addScriptToEvaluateOnNewDocument 什么时候执行？", answer: "在页面全局 JS 环境创建后、网页自身任何 script 标签执行之前。" },
					{ question: "它会自动作用于 Web Worker 吗？", answer: "不会。Worker 线程独立初始化全局环境，可能继续返回未修改的浏览器值。" },
					{ question: "为什么直接改写 navigator 实例属性容易暴露？", answer: "标准 WebIDL 属性定义在 Navigator.prototype 上，实例上出现自有属性属于明显异常。" },
					{ question: "哪里免费测试原型完整性与 CDP 信号？", answer: "直接使用 BrowserHub 的 CreepJS 测谎与 CDP 检测工具。" }
				]
			}
		}
	},
	{
		slug: "chromium-webrtc-ice-sdp-proxy-leak-fix",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "gologin", "adspower", "octo-browser"],
		relatedTools: ["browserleaks", "dnsleaktest", "browserscan"],
		sources: [src.rfc8826, src.w3cWebrtc, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-boringssl-ja3-ja4-webrtc-leak-architecture", "webrtc-leak-check", "dns-leak-test-browser-proxy"],
		copy: {
			en: {
				title: "Chromium WebRTC ICE/SDP Leak Fix Guide",
				description: "Network security guide to WebRTC ICE/STUN/TURN proxy leaks in Chromium peerconnection/, comparing --disable-webrtc vs disable_non_proxied_udp and mDNS.",
				category: "Chromium engineering",
				content: "TL;DR: WebRTC's `RTCPeerConnection` gathers UDP STUN Server Reflexive (`srflx`) ICE candidates directly from the host network stack unless restricted (`third_party/blink/renderer/modules/peerconnection/`). Prefer `--force-webrtc-ip-handling-policy=disable_non_proxied_udp` and mDNS defaults over blunt disable hacks. Verify live inside our [WebRTC Leak Test](/en/tools/webrtc-leak-test/).",
				sections: [
					{
						heading: "Network security threat model: UDP bypassing TCP proxies",
						body: "Users frequently assume an HTTP or HTTPS browser proxy routes every packet through the remote server. Because WebRTC prioritizes low-latency UDP media transport, STUN binding requests leave through the OS default interface and reveal the true ISP IPv4 or IPv6 address inside SDP `a=candidate:` lines even while standard web pages report the proxy IP."
					},
					{
						heading: "Real Chromium source chain & ICE candidate types",
						body: "- **`third_party/blink/renderer/modules/peerconnection/`**: Exposes `RTCPeerConnection` and SDP candidate serialization to web apps.\n- **`host` candidate**: Modern Chromium masks private LAN IPs behind random `.local` mDNS hostnames.\n- **`srflx` (Server Reflexive)**: Public IP returned by a STUN server — the primary source of real-IP proxy leaks.\n- **`relay` candidate**: Routed through a TURN relay server when direct UDP paths are restricted."
					},
					{
						heading: "Reproducible Chrome hardening flags & curl DNS check",
						body: "```bash\n# Launch Chrome restricting non-proxied UDP candidates cleanly\ngoogle-chrome \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --enforce-webrtc-ip-permission-check\n\n# Cross-check remote proxy DNS resolution alongside WebRTC\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Completely stripping/disabling WebRTC via extensions | Breaks video/meet apps and looks unnatural vs normal desktop Chrome | Use Chromium's built-in `disable_non_proxied_udp` policy |\n| Panicking over `.local` mDNS host candidates | Random `.local` placeholders are Chromium's privacy protection, not a LAN leak | Focus audit strictly on unexpected public IPv4/IPv6 `srflx` candidates |\n| Checking IPv4 only and ignoring dual-stack IPv6 | Proxies covering IPv4 alone still leak ISP IPv6 addresses over UDP | Verify both IPv4 & IPv6 candidates in [WebRTC Leak Test](/en/tools/webrtc-leak-test/) |"
					},
					{
						heading: "BrowserHub lab verification & isolation options",
						body: "Run a live STUN probe or paste raw SDP logs offline inside our zero-upload [WebRTC Leak Test](/en/tools/webrtc-leak-test/) and pair with [DNS Leak Test](/en/tools/dns-leak-test/). For teams binding separate proxy exits and WebRTC policies per account, compare [36+ browsers](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-webrtc-ice-sdp-proxy-leak-fix) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Which ICE candidate type actually reveals my real public IP?", answer: "Server Reflexive (srflx) candidates returned by public STUN servers expose non-proxied public IPv4/IPv6 addresses." },
					{ question: "Are .local mDNS candidates a privacy leak?", answer: "No. Modern Chromium replaces private LAN addresses with randomized .local mDNS hostnames specifically to protect local subnets." },
					{ question: "What is better than disabling WebRTC completely?", answer: "Using --force-webrtc-ip-handling-policy=disable_non_proxied_udp prevents direct UDP leaks without breaking expected browser API presence." },
					{ question: "Where can I run a free live WebRTC leak test?", answer: "Use BrowserHub's free online WebRTC Leak Test with instant STUN probing, offline SDP parsing, and copy-ready Chrome flags." }
				]
			},
			"zh-cn": {
				title: "Chromium WebRTC ICE/SDP 代理泄漏修复指南",
				description: "网络安全防泄漏专题：拆解 RTCPeerConnection STUN/ICE 绕过代理原理与 peerconnection/ 源码，对比禁用插件与 disable_non_proxied_udp。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：普通 HTTP 代理通常只转发 TCP，而 WebRTC 的 `RTCPeerConnection`（`third_party/blink/renderer/modules/peerconnection/`）默认经由 UDP 发起 STUN 探测并产生真实 `srflx` 候选 IP。建议采用 `--force-webrtc-ip-handling-policy=disable_non_proxied_udp` 而非粗暴禁用扩展，并用[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)现场验收。",
				sections: [
					{
						heading: "网络安全威胁模型：UDP 穿透绕过 TCP 代理",
						body: "许多用户误以为挂上 HTTP/HTTPS 代理后全部流量都会经由代理出口。由于 WebRTC 优先走低延迟 UDP 通道，STUN 探测请求会直接经由本机默认网卡发出，并在 SDP `a=candidate:` 行中暴露真实的宽带 IPv4 或 IPv6 地址。"
					},
					{
						heading: "Chromium 真实源码链路与三类 ICE 候选",
						body: "- **`third_party/blink/renderer/modules/peerconnection/`**：向网页暴露 `RTCPeerConnection` 与 SDP 候选生成逻辑。\n- **`host` 候选**：现代 Chromium 已将局域网 IP 替换为随机 `.local` mDNS 占位域名。\n- **`srflx`（Server Reflexive）**：STUN 返回的公网映射地址，是真实 IP 泄漏的头号来源。\n- **`relay` 候选**：经过 TURN 中继转发的候选地址。"
					},
					{
						heading: "合法可复现的 Chrome 加固参数与核验命令",
						body: "```bash\ngoogle-chrome \\\n  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\\n  --enforce-webrtc-ip-permission-check\n\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何不推荐 | 2026 推荐做法 |\n| --- | --- | --- |\n| 用插件粗暴完全禁用 WebRTC | 破坏音视频功能且显得与正常桌面 Chrome 不同 | 使用内置 `disable_non_proxied_udp` 策略 |\n| 看到 `.local` mDNS 地址误以为内网泄漏 | 随机 `.local` 正是 Chromium 的隐私保护占位符 | 重点关注与代理出口不符的公网 IPv4/IPv6 `srflx` |\n| 只查 IPv4 忽略双栈 IPv6 | 仅代理 IPv4 时 IPv6 仍会经 UDP 裸连泄漏 | 在[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)同时核查双栈 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开零上传的[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)发起实时 STUN 探测或离线解析 Raw SDP，并联动[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)复核出口。如需为每个账号独立绑定代理与 WebRTC 策略，可对比[36+ 产品](/zh-cn/compare/)或试用关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-webrtc-ice-sdp-proxy-leak-fix)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "哪类 ICE 候选地址会暴露真实公网 IP？", answer: "STUN 服务器返回的 Server Reflexive（srflx）候选地址会暴露未走代理的公网 IPv4/IPv6。" },
					{ question: ".local mDNS 候选算不算隐私泄漏？", answer: "不算。那是现代 Chromium 用来隐藏真实内网 IP 的随机隐私占位符。" },
					{ question: "为什么不推荐用插件完全关掉 WebRTC？", answer: "完全禁用可能影响正常功能并与常规桌面浏览器特征不符，推荐改用 disable_non_proxied_udp 启动参数。" },
					{ question: "哪里免费在线测试 WebRTC 泄漏？", answer: "直接使用 BrowserHub 免费 WebRTC 泄漏检测页，支持实时探测与离线 SDP 解析。" }
				]
			}
		}
	},
	{
		slug: "chromium-indexeddb-localstorage-opfs-isolation",
		date: "2026-12-28",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserscan", "browserleaks", "creepjs"],
		sources: [src.mdnStorage, src.mdnOpfs, src.chromiumSrc, src.easybr],
		relatedGuides: ["chromium-profile-isolation-cookie-encryption-architecture", "browser-profile-storage-isolation-test", "chromium-app-bound-encryption-cookie-migration"],
		copy: {
			en: {
				title: "Chromium IndexedDB, OPFS & Storage Guide",
				description: "Browser storage security guide covering IndexedDB, LocalStorage, CacheStorage, OPFS, Storage Partitioning (storage/browser/), and cookie-only pitfalls.",
				category: "Chromium engineering",
				content: "TL;DR: Clearing cookies alone does not isolate or reset a browser profile. Sites persist identifiers across `IndexedDB`, `LocalStorage`, `CacheStorage`, and the Origin Private File System (OPFS), managed inside Chromium's `storage/browser/` subsystem. Test full profile boundaries with [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and physical `--user-data-dir` separation.",
				sections: [
					{
						heading: "Browser storage threat model: why clearing cookies isn't enough",
						body: "Users who clear cookies expecting a completely fresh browser identity often overlook half a dozen durable client-side storage buckets. If an identifier survives inside `IndexedDB`, `CacheStorage`, `ServiceWorker` state, or OPFS, sessions remain linked on the very next page load — even under a new IP address."
					},
					{
						heading: "Real Chromium storage subsystems (`storage/browser/`)",
						body: "| Storage surface | Primary use | Survives cookie clear? | Physical isolation scope |\n| --- | --- | --- | --- |\n| `LocalStorage` / `SessionStorage` | Key-value prefs & tokens | Often if not wiped together | Per `UserDataDir` |\n| `IndexedDB` | Large structured DBs & offline state | Yes | Per `UserDataDir` + Storage Partitioning |\n| `CacheStorage` / HTTP Cache | Assets, API responses, ServiceWorker caches | Yes | Per `UserDataDir` |\n| OPFS (Origin Private File System) | High-speed sandboxed binary storage | Yes | Per `UserDataDir` |"
					},
					{
						heading: "Reproducible storage audit snippet",
						body: "```javascript\n(async () => {\n  const est = await navigator.storage?.estimate?.();\n  const dbs = await indexedDB.databases?.();\n  const cachesList = await caches?.keys?.();\n  console.log({ quotaUsage: est, indexedDBs: dbs?.length ?? 'n/a', cacheBuckets: cachesList?.length ?? 0, localStorageKeys: localStorage.length });\n})();\n```"
					},
					{
						heading: "Legacy tutorial pitfalls & 2026 fixes",
						body: "| Common legacy tutorial advice | Why it breaks in 2026 | 2026 engineering approach |\n| --- | --- | --- |\n| Clearing only `Cookies` between accounts | `IndexedDB`, `CacheStorage`, OPFS, and ServiceWorkers persist residue | Isolate every account in its own physical `--user-data-dir` |\n| Running multiple profiles off one shared cache path | Risks cross-account cache bleed and SQLite/LevelDB lock errors | Never share storage roots across concurrent browser instances |\n| Ignoring Storage Partitioning in embedded iframes | Third-party storage keys are partitioned by top-level site in modern Chrome | Test actual persistence boundaries via [Storage Isolation Test](/en/guides/browser-profile-storage-isolation-test/) |"
					},
					{
						heading: "BrowserHub lab verification & isolation options",
						body: "Audit your live environment inside [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) and follow [Chrome Profile Isolation & Cookie Crypto](/en/guides/chromium-profile-isolation-cookie-encryption-architecture/). Teams needing clean, persistent per-account storage separation can review [Compare](/en/compare/) or test [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-indexeddb-localstorage-opfs-isolation) (disclosure: affiliated product; 5 free isolated profiles)."
					}
				],
				faq: [
					{ question: "Does clearing cookies wipe IndexedDB and OPFS?", answer: "No. Clearing cookies alone can leave IndexedDB, CacheStorage, ServiceWorkers, and OPFS data intact unless all site data is wiped or isolated." },
					{ question: "Which Chromium directory manages browser storage backends?", answer: "Core quota, IndexedDB, CacheStorage, and FileSystem/OPFS backends are coordinated under storage/browser/." },
					{ question: "What is Storage Partitioning in modern Chromium?", answer: "It partitions third-party storage keys by top-level site origin so embedded iframes cannot trivially track users across unrelated sites." },
					{ question: "What is the cleanest way to isolate multi-account browser storage?", answer: "Assign a dedicated physical --user-data-dir (or isolated antidetect profile) to each account rather than wiping cookies in one shared window." }
				]
			},
			"zh-cn": {
				title: "Chromium IndexedDB、OPFS 与存储隔离架构指南",
				description: "深入浏览器存储安全与 storage/browser/ 目录，拆解 IndexedDB、LocalStorage、CacheStorage、OPFS 与 Storage Partitioning，修正只清 Cookie 误区。",
				category: "Chromium 内核开发",
				content: "速答 TL;DR：只清除 Cookie 远不足以重置或隔离浏览器环境。`IndexedDB`、`LocalStorage`、`CacheStorage`、`ServiceWorker` 与 OPFS（`storage/browser/`）仍会持久化残留标识。建议结合[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与独立物理 `--user-data-dir` 隔离验收。",
				sections: [
					{
						heading: "浏览器存储安全威胁模型：只清 Cookie 为何会关联",
						body: "许多用户以为切换账号或换 IP 时删掉 Cookie 就能彻底断开关联，却忽略了浏览器本地还有多套持久化存储容器。只要旧会话标识仍留在 `IndexedDB`、`CacheStorage`、`ServiceWorker` 或 OPFS 中，下次打开页面仍可能被瞬间识别为同一环境。"
					},
					{
						heading: "Chromium 存储子系统全景（storage/browser/）",
						body: "| 存储接口 | 典型用途 | 仅清 Cookie 是否残留 | 物理隔离边界 |\n| --- | --- | --- | --- |\n| `LocalStorage` / `SessionStorage` | 键值偏好与令牌 | 经常残留 | 独立 `UserDataDir` |\n| `IndexedDB` | 结构化数据库与离线状态 | 是 | 独立 `UserDataDir` + 分区键 |\n| `CacheStorage` / HTTP 缓存 | 静态资源与 SW 缓存 | 是 | 独立 `UserDataDir` |\n| OPFS（私有文件系统） | 高性能沙盒二进制存储 | 是 | 独立 `UserDataDir` |"
					},
					{
						heading: "合法可复现的存储占用自检脚本",
						body: "```javascript\n(async () => {\n  const est = await navigator.storage?.estimate?.();\n  const dbs = await indexedDB.databases?.();\n  const cachesList = await caches?.keys?.();\n  console.log({ quotaUsage: est, indexedDBs: dbs?.length ?? 'n/a', cacheBuckets: cachesList?.length ?? 0, localStorageKeys: localStorage.length });\n})();\n```"
					},
					{
						heading: "旧教程常见误区与 2026 优化方案",
						body: "| 旧教程常见写法 | 2026 年为何失效 | 2026 推荐做法 |\n| --- | --- | --- |\n| 切换账号只清 `Cookies` | `IndexedDB`、OPFS 与缓存仍长期残留 | 为每个账号绑定完全独立的 `--user-data-dir` |\n| 多个实例共用缓存目录 | 造成数据污染以及 LevelDB/SQLite 写锁崩溃 | 严禁并发实例共享任何存储根目录 |\n| 忽视 iframe Storage Partitioning | 现代 Chrome 按顶层站点切分第三方存储键 | 配合[存储隔离测试指南](/zh-cn/guides/browser-profile-storage-isolation-test/)验证边界 |"
					},
					{
						heading: "BrowserHub 实验室实测与隔离方案",
						body: "打开[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)综合核查环境边界，并接续阅读[Chrome Profile 隔离与 Cookie 加密架构](/zh-cn/guides/chromium-profile-isolation-cookie-encryption-architecture/)。如需省心可靠的独立物理存储管理，可对比[36+ 产品](/zh-cn/compare/)或体验关联产品 [EasyBR](https://www.ebrower.com/?utm_source=browserhub&utm_medium=guide&utm_campaign=chromium-indexeddb-localstorage-opfs-isolation)（披露：关联产品，提供 5 个永久免费隔离环境）。"
					}
				],
				faq: [
					{ question: "只清除 Cookie 会顺便清空 IndexedDB 和 OPFS 吗？", answer: "通常不会。必须清除全部站点数据或直接采用独立物理 Profile，才能避免残留数据串号。" },
					{ question: "Chromium 哪个目录统一管理浏览器存储后端？", answer: "配额、IndexedDB、CacheStorage 与 OPFS 后端均收敛在 storage/browser/。" },
					{ question: "什么是现代 Chromium 的 Storage Partitioning？", answer: "它按顶层站点域切分第三方存储键，防止嵌入式 iframe 跨不同主站轻易共享追踪状态。" },
					{ question: "多账号存储隔离最稳妥的做法是什么？", answer: "按账号一对一分配独立的物理 --user-data-dir 或专业隔离浏览器环境，而非在同一窗口反复清理。" }
				]
			}
		}
	}
];

export const chromiumEngineeringBatch3Guides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: `src/data/chromium-engineering-batch3-2026-12.ts#${item.slug}`,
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

export const chromiumEngineeringBatch3Translations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
