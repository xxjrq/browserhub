"use client";

import { CHROME_FEATURE_MARKERS, COUNTRY_COORDS, COUNTRY_LANGS, LANG_COORDS, TZ_COORDS } from "./fp-catalog";

export type Severity = "ok" | "warn" | "fail" | "info";

export type CategoryScore = {
	key: "network" | "browser" | "hardware" | "automation" | "isolation";
	score: number;
	status: "ok" | "warn" | "fail";
};

export type DeductionItem = {
	id: string;
	severity: "fail" | "warn";
	weight: number;
	category: CategoryScore["key"];
	titleEn: string;
	titleZh: string;
	left: string;
	right: string;
	op: string;
	whyEn: string;
	whyZh: string;
	evidence: Array<[string, string]>;
};

export type ContextSnapshot = {
	name: string;
	available: boolean;
	ua: string;
	platform: string;
	timeZone: string;
	languages: string;
	cpuCores: string;
	deviceMemory: string;
	webdriver: string;
	glRenderer: string;
};

export type AntiBotShield = {
	id: string;
	labelEn: string;
	labelZh: string;
	status: "ok" | "warn" | "fail";
	detail: string;
	group: "creepjs" | "cdp" | "brotector" | "headless";
};

export type MapPin = {
	id: string;
	lon: number;
	lat: number;
	status: "ok" | "warn" | "fail" | "info";
	label: string;
	dy?: number;
};

export type IpApiData = {
	ok: boolean;
	error?: string;
	ip?: string;
	ipVersion?: number;
	private?: boolean;
	geo?: Array<{ src: string; country: string | null; region: string; city: string; lat: number | null; lon: number | null; tz: string | null }>;
	asn?: { number: number | null; org: string } | null;
	registry?: { rir: string; country: string } | null;
	type?: string;
	native?: { value: boolean | null; registered: string | null; located: string | null };
	flags?: { tor: boolean; vpnRange: boolean; hosting: boolean; relay: boolean; blocklist: boolean };
	blocklists?: { checked: string[]; hits: string[] };
	rdns?: string | null;
	purity?: { score: number; levelKey: string; level: string; levelEn: string; factors: Array<{ id: string; delta: number; detail: string }> } | null;
	dataVersion?: string;
	ext?: Array<{ id: string; name: string; descZh: string; descEn: string; url: string }>;
};

export type EchoApiData = {
	ok: boolean;
	ip?: string;
	ipVersion?: number;
	cfCountry?: string | null;
	http?: { version: string; tls: string | null; cipher: string | null };
	headers?: Array<[string, string]>;
};

export type FullScanResult = {
	visitorId: string;
	elapsedMs: number;
	scannedAt: string;
	score: number;
	categories: CategoryScore[];
	deductions: DeductionItem[];
	exitIp: string | null;
	cfTraceIp: string | null;
	cfTraceLoc: string | null;
	ipData: IpApiData | null;
	echoData: EchoApiData | null;
	webrtc: {
		supported: boolean;
		blocked: boolean;
		publicIps: string[];
		localIps: string[];
		mdnsHosts: string[];
		candidateCount: number;
	};
	canvas: {
		supported: boolean;
		hash1: string;
		hash2: string;
		stable: boolean;
		noisyPixels: number;
		dataUrl: string;
	};
	webgl: {
		supported: boolean;
		isWebGL2: boolean;
		vendor: string;
		renderer: string;
		version: string;
		extensionsCount: number;
		maxTexSize: number;
		hwAccelerated: boolean;
		softwareRenderer: boolean;
		checksum: string;
		dataUrl: string;
	};
	webgpu: {
		supported: boolean;
		available: boolean;
		vendor: string;
		architecture: string;
		description: string;
		featuresCount: number;
	};
	audio: {
		supported: boolean;
		hash1: string;
		hash2: string;
		stable: boolean;
		sampleRate: number | null;
		samples: number[];
	};
	browser: {
		ua: string;
		parsedName: string;
		parsedMajor: number | null;
		parsedOs: string;
		platform: string;
		language: string;
		languages: string[];
		engine: string;
		chromeRange: { minVer: number; maxVer: number } | null;
		clientHints: string;
		cores: string;
		memory: string;
		screen: string;
		hdr: boolean;
	};
	timezone: {
		timeZone: string;
		offsetNow: number;
		intlOffsetMin: number | null;
		tzOffsetMatch: boolean;
		dstActive: boolean;
	};
	botShields: AntiBotShield[];
	contexts: ContextSnapshot[];
	contextMismatches: string[];
	pins: MapPin[];
};

function safe<T>(fn: () => T, fallback: T): T {
	try {
		return fn();
	} catch {
		return fallback;
	}
}

function fnv1a(input: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < input.length; i++) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(16).padStart(8, "0");
}

async function sha256Short(input: string): Promise<string> {
	try {
		if (crypto?.subtle) {
			const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
			return Array.from(new Uint8Array(buf)).slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
		}
	} catch {
		// fall through
	}
	return fnv1a(input) + fnv1a(input + "bh");
}

async function fetchJsonTimeout<T>(url: string, timeoutMs = 4200): Promise<T | null> {
	const ctrl = new AbortController();
	const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
	try {
		const res = await fetch(url, { cache: "no-store", signal: ctrl.signal });
		if (!res.ok) return null;
		return (await res.json()) as T;
	} catch {
		return null;
	} finally {
		window.clearTimeout(timer);
	}
}

async function probeCloudflareTrace(): Promise<{ ip: string | null; loc: string | null }> {
	const ctrl = new AbortController();
	const timer = window.setTimeout(() => ctrl.abort(), 3200);
	try {
		const res = await fetch("https://www.cloudflare.com/cdn-cgi/trace", { cache: "no-store", signal: ctrl.signal });
		if (!res.ok) return { ip: null, loc: null };
		const text = await res.text();
		const ipMatch = text.match(/^ip=(.+)$/m);
		const locMatch = text.match(/^loc=(.+)$/m);
		return { ip: ipMatch ? ipMatch[1].trim() : null, loc: locMatch ? locMatch[1].trim() : null };
	} catch {
		return { ip: null, loc: null };
	} finally {
		window.clearTimeout(timer);
	}
}

function renderCanvasSample() {
	try {
		const canvas = document.createElement("canvas");
		canvas.width = 300;
		canvas.height = 120;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return { supported: false, hash: "na", noisyPixels: 0, dataUrl: "" };

		const grad = ctx.createLinearGradient(0, 0, 300, 120);
		grad.addColorStop(0, "#0b1120");
		grad.addColorStop(0.5, "#0f2942");
		grad.addColorStop(1, "#1e1b4b");
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, 300, 120);

		// Deterministic solid swatch for pixel-noise inspection
		ctx.fillStyle = "rgb(24, 68, 132)";
		ctx.fillRect(0, 88, 36, 32);

		ctx.fillStyle = "#38bdf8";
		ctx.beginPath();
		ctx.arc(82, 54, 28, 0, Math.PI * 2);
		ctx.fill();

		ctx.globalCompositeOperation = "screen";
		ctx.fillStyle = "#818cf8";
		ctx.beginPath();
		ctx.arc(112, 54, 28, 0, Math.PI * 2);
		ctx.fill();

		ctx.globalCompositeOperation = "source-over";
		ctx.strokeStyle = "#10b981";
		ctx.lineWidth = 2.2;
		ctx.beginPath();
		ctx.moveTo(138, 86);
		ctx.bezierCurveTo(165, 16, 225, 102, 288, 28);
		ctx.stroke();

		ctx.font = "600 16px Georgia, serif";
		ctx.fillStyle = "#f1f5f9";
		ctx.fillText("BrowserHub Ω ◈", 142, 62);
		ctx.font = "11px monospace";
		ctx.fillStyle = "#7dd3fc";
		ctx.fillText("fp-telemetry-2026", 144, 84);

		const img = ctx.getImageData(0, 88, 36, 32).data;
		let noisyPixels = 0;
		for (let i = 0; i < img.length; i += 4) {
			if (img[i] !== 24 || img[i + 1] !== 68 || img[i + 2] !== 132) noisyPixels++;
		}
		const dataUrl = canvas.toDataURL();
		return { supported: true, hash: fnv1a(dataUrl), noisyPixels, dataUrl };
	} catch {
		return { supported: false, hash: "blocked", noisyPixels: 0, dataUrl: "" };
	}
}

function renderWebglSample() {
	try {
		const canvas = document.createElement("canvas");
		canvas.width = 240;
		canvas.height = 120;
		const gl = (canvas.getContext("webgl2", { preserveDrawingBuffer: true })
			|| canvas.getContext("webgl", { preserveDrawingBuffer: true })
			|| canvas.getContext("experimental-webgl", { preserveDrawingBuffer: true })) as WebGLRenderingContext | null;
		if (!gl) {
			return { supported: false, isWebGL2: false, vendor: "unavailable", renderer: "unavailable", version: "—", extensionsCount: 0, maxTexSize: 0, hwAccelerated: false, softwareRenderer: false, checksum: "na", dataUrl: "" };
		}
		const isWebGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		const vendor = String(ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR) || "masked");
		const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || "masked");
		const version = String(gl.getParameter(gl.VERSION) || "—");
		const extensionsCount = (gl.getSupportedExtensions() || []).length;
		const maxTexSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0);

		const vs = gl.createShader(gl.VERTEX_SHADER);
		const fs = gl.createShader(gl.FRAGMENT_SHADER);
		if (vs && fs) {
			gl.shaderSource(vs, "attribute vec2 p;attribute vec3 c;varying vec3 vc;void main(){vc=c;gl_Position=vec4(p,0.0,1.0);}");
			gl.compileShader(vs);
			gl.shaderSource(fs, "precision mediump float;varying vec3 vc;void main(){gl_FragColor=vec4(vc,1.0);}");
			gl.compileShader(fs);
			const prog = gl.createProgram();
			if (prog) {
				gl.attachShader(prog, vs);
				gl.attachShader(prog, fs);
				gl.linkProgram(prog);
				gl.useProgram(prog);
				const verts = new Float32Array([
					0.0, 0.78, 0.22, 0.74, 0.97,
					-0.72, -0.68, 0.06, 0.73, 0.51,
					0.72, -0.68, 0.51, 0.55, 0.97
				]);
				const buf = gl.createBuffer();
				gl.bindBuffer(gl.ARRAY_BUFFER, buf);
				gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
				const pLoc = gl.getAttribLocation(prog, "p");
				const cLoc = gl.getAttribLocation(prog, "c");
				gl.enableVertexAttribArray(pLoc);
				gl.vertexAttribPointer(pLoc, 2, gl.FLOAT, false, 20, 0);
				gl.enableVertexAttribArray(cLoc);
				gl.vertexAttribPointer(cLoc, 3, gl.FLOAT, false, 20, 8);
				gl.clearColor(0.03, 0.05, 0.1, 1);
				gl.clear(gl.COLOR_BUFFER_BIT);
				gl.drawArrays(gl.TRIANGLES, 0, 3);
			}
		}

		const px = new Uint8Array(240 * 120 * 4);
		gl.readPixels(0, 0, 240, 120, gl.RGBA, gl.UNSIGNED_BYTE, px);
		let checksum = 0;
		for (let i = 0; i < px.length; i += 8) checksum = (checksum * 31 + px[i] + px[i + 1] * 3 + px[i + 2] * 7) >>> 0;

		const probeCanvas = document.createElement("canvas");
		const hwAccelerated = Boolean(safe(() => probeCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }), null));
		const softwareRenderer = /swiftshader|llvmpipe|mesa offscreen|microsoft basic render/i.test(renderer);
		return {
			supported: true,
			isWebGL2,
			vendor,
			renderer,
			version,
			extensionsCount,
			maxTexSize,
			hwAccelerated,
			softwareRenderer,
			checksum: checksum.toString(16).padStart(8, "0"),
			dataUrl: safe(() => canvas.toDataURL(), "")
		};
	} catch {
		return { supported: false, isWebGL2: false, vendor: "blocked", renderer: "blocked", version: "—", extensionsCount: 0, maxTexSize: 0, hwAccelerated: false, softwareRenderer: false, checksum: "blocked", dataUrl: "" };
	}
}

async function probeWebGpu() {
	try {
		const nav = navigator as Navigator & {
			gpu?: { requestAdapter?: () => Promise<{ info?: { vendor?: string; architecture?: string; description?: string }; features?: Set<string> } | null> };
		};
		if (!nav.gpu?.requestAdapter) return { supported: false, available: false, vendor: "", architecture: "", description: "", featuresCount: 0 };
		const adapter = await nav.gpu.requestAdapter();
		if (!adapter) return { supported: true, available: false, vendor: "", architecture: "", description: "", featuresCount: 0 };
		return {
			supported: true,
			available: true,
			vendor: adapter.info?.vendor || "",
			architecture: adapter.info?.architecture || "",
			description: adapter.info?.description || "",
			featuresCount: adapter.features?.size || 0
		};
	} catch {
		return { supported: true, available: false, vendor: "", architecture: "", description: "", featuresCount: 0 };
	}
}

async function renderAudioOnce() {
	try {
		const AudioCtx = window.OfflineAudioContext || (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
		if (!AudioCtx) return { supported: false, hash: "na", samples: [] as number[], sampleRate: null as number | null };
		const ctx = new AudioCtx(1, 44100, 44100);
		const osc = ctx.createOscillator();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(10000, ctx.currentTime);
		const comp = ctx.createDynamicsCompressor();
		comp.threshold.setValueAtTime(-50, ctx.currentTime);
		comp.knee.setValueAtTime(40, ctx.currentTime);
		comp.ratio.setValueAtTime(12, ctx.currentTime);
		comp.attack.setValueAtTime(0, ctx.currentTime);
		comp.release.setValueAtTime(0.25, ctx.currentTime);
		osc.connect(comp);
		comp.connect(ctx.destination);
		osc.start(0);
		const buf = await ctx.startRendering();
		const ch = buf.getChannelData(0);
		const samples: number[] = [];
		for (let i = 0; i < 64; i++) samples.push(Number(ch[4500 + i * 6].toFixed(6)));
		return { supported: true, hash: fnv1a(samples.join(",")), samples, sampleRate: buf.sampleRate };
	} catch {
		return { supported: false, hash: "blocked", samples: [] as number[], sampleRate: null as number | null };
	}
}

function isPrivateIp(ip: string): boolean {
	return /^(10\.|127\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|fe80:|fc|fd|::1)/i.test(ip);
}

async function probeWebRtc() {
	if (typeof RTCPeerConnection === "undefined") {
		return { supported: false, blocked: true, publicIps: [] as string[], localIps: [] as string[], mdnsHosts: [] as string[], candidateCount: 0 };
	}
	return new Promise<{ supported: boolean; blocked: boolean; publicIps: string[]; localIps: string[]; mdnsHosts: string[]; candidateCount: number }>((resolve) => {
		const pub = new Set<string>();
		const loc = new Set<string>();
		const mdns = new Set<string>();
		let count = 0;
		let pc: RTCPeerConnection | null = null;
		let done = false;
		const finish = (blocked = false) => {
			if (done) return;
			done = true;
			try { pc?.close(); } catch { /* ignore */ }
			resolve({ supported: true, blocked, publicIps: [...pub], localIps: [...loc], mdnsHosts: [...mdns], candidateCount: count });
		};
		try {
			pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
			pc.createDataChannel("bh");
			pc.onicecandidate = ev => {
				if (!ev.candidate) { finish(false); return; }
				const cand = ev.candidate.candidate || "";
				count++;
				const parts = cand.trim().split(/\s+/);
				const addr = parts.length >= 5 ? parts[4] : "";
				if (addr) {
					if (/\.local$/i.test(addr)) mdns.add(addr);
					else if (addr !== "0.0.0.0") {
						if (isPrivateIp(addr)) loc.add(addr);
						else if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(addr) || (addr.includes(":") && /^[a-f0-9:]+$/i.test(addr))) pub.add(addr);
					}
				}
			};
			pc.createOffer().then(offer => pc?.setLocalDescription(offer)).catch(() => finish(true));
			window.setTimeout(() => finish(false), 2600);
		} catch {
			finish(true);
		}
	});
}

async function probeBotShields(ua: string): Promise<AntiBotShield[]> {
	const shields: AntiBotShield[] = [];
	const wd = Boolean(navigator.webdriver);
	shields.push({
		id: "webdriver",
		labelEn: "navigator.webdriver",
		labelZh: "WebDriver 标志",
		status: wd ? "fail" : "ok",
		detail: String(wd),
		group: "headless"
	});

	// Own property overrides
	const navOwn = ["webdriver", "userAgent", "platform", "languages", "hardwareConcurrency", "plugins"]
		.filter(k => Object.prototype.hasOwnProperty.call(navigator, k));
	shields.push({
		id: "own-override",
		labelEn: "Own-Property Tampering",
		labelZh: "实例属性覆盖篡改",
		status: navOwn.length ? "fail" : "ok",
		detail: navOwn.length ? navOwn.join(", ") : "Clean prototype chain",
		group: "creepjs"
	});

	// Native function toString checks
	const fnToStr = Function.prototype.toString;
	const isNative = (fn: unknown) => typeof fn === "function" && /\[native code\]/.test(safe(() => fnToStr.call(fn), ""));
	const hooked: string[] = [];
	if (!isNative(fnToStr)) hooked.push("Function.toString");
	if (typeof HTMLCanvasElement !== "undefined" && !isNative(HTMLCanvasElement.prototype.toDataURL)) hooked.push("Canvas.toDataURL");
	if (typeof WebGLRenderingContext !== "undefined" && !isNative(WebGLRenderingContext.prototype.getParameter)) hooked.push("WebGL.getParameter");
	if (!isNative(window.open)) hooked.push("window.open");
	const wdDesc = typeof Navigator !== "undefined" ? Object.getOwnPropertyDescriptor(Navigator.prototype, "webdriver") : undefined;
	if (wdDesc?.get && !isNative(wdDesc.get)) hooked.push("webdriver.get");
	shields.push({
		id: "native-tostring",
		labelEn: "Native Prototype Integrity",
		labelZh: "原型链 [native code]",
		status: hooked.length ? "fail" : "ok",
		detail: hooked.length ? `Hooked: ${hooked.join(", ")}` : "All 5 APIs native",
		group: "creepjs"
	});

	// Illegal invocation TypeError check
	let illegalFail = false;
	if (typeof Navigator !== "undefined" && Navigator.prototype) {
		for (const p of ["userAgent", "platform", "webdriver"] as const) {
			try {
				void (Navigator.prototype as unknown as Record<string, unknown>)[p];
				illegalFail = true;
			} catch (e) {
				if (!(e instanceof TypeError)) illegalFail = true;
			}
		}
	}
	shields.push({
		id: "illegal-invoc",
		labelEn: "Getter Illegal Invocation",
		labelZh: "Getter 非法调用校验",
		status: illegalFail ? "fail" : "ok",
		detail: illegalFail ? "Getter did not throw TypeError" : "Throws TypeError as expected",
		group: "creepjs"
	});

	// CDP Error.stack serialization trap
	let cdpTriggered = false;
	try {
		const err = new Error("bh-cdp");
		Object.defineProperty(err, "stack", {
			configurable: true,
			get() { cdpTriggered = true; return ""; }
		});
		console.debug(err);
	} catch { /* ignore */ }
	shields.push({
		id: "cdp-trap",
		labelEn: "CDP Runtime Trap",
		labelZh: "CDP 序列化陷阱",
		status: cdpTriggered ? "warn" : "ok",
		detail: cdpTriggered ? "Error.stack read by DevTools/CDP" : "Not triggered",
		group: "cdp"
	});

	// Automation globals & $cdc_
	const foundGlobals: string[] = [];
	const names = ["__playwright", "__pwInitScripts", "__puppeteer_evaluation_script__", "__selenium_unwrapped", "__webdriver_evaluate", "callPhantom", "__nightmare", "domAutomation"];
	for (const n of names) {
		if (n in window && (window as unknown as Record<string, unknown>)[n] !== undefined) foundGlobals.push(n);
	}
	safe(() => Object.keys(window), []).forEach(k => { if (/^(\$?cdc_)/.test(k)) foundGlobals.push(k); });
	safe(() => Object.keys(document), []).forEach(k => { if (/^(\$cdc_|__webdriver)/.test(k)) foundGlobals.push(k); });
	shields.push({
		id: "globals",
		labelEn: "Automation Globals ($cdc_)",
		labelZh: "自动化全局残留",
		status: foundGlobals.length ? "fail" : "ok",
		detail: foundGlobals.length ? foundGlobals.slice(0, 3).join(", ") : "None detected",
		group: "cdp"
	});

	// Stack trace artifacts
	const stackHits: string[] = [];
	try {
		throw new Error("bh-stack");
	} catch (e) {
		const st = String((e as Error).stack || "");
		if (/pptr:|UtilityScript|__playwright|__puppeteer/i.test(st)) stackHits.push("automation frame");
	}
	shields.push({
		id: "stack-artifacts",
		labelEn: "JS Stack Artifacts",
		labelZh: "调用栈框架痕迹",
		status: stackHits.length ? "fail" : "ok",
		detail: stackHits.length ? stackHits.join(", ") : "Clean stack",
		group: "cdp"
	});

	// Brotector window.open descriptor + PDF viewer parity
	const pdfEnabled = (navigator as Navigator & { pdfViewerEnabled?: boolean }).pdfViewerEnabled;
	const hasPdfMime = safe(() => Array.from(navigator.mimeTypes || []).some(m => m.type === "application/pdf"), false);
	const pdfMismatch = typeof pdfEnabled === "boolean" && pdfEnabled !== hasPdfMime && /Chrome|Edg/.test(ua);
	shields.push({
		id: "brotector-pdf",
		labelEn: "Brotector PDF Parity",
		labelZh: "Brotector PDF 一致性",
		status: pdfMismatch ? "warn" : "ok",
		detail: `pdfViewer=${String(pdfEnabled)} · mime=${String(hasPdfMime)}`,
		group: "brotector"
	});

	// Headless UA
	const isHeadlessUa = /HeadlessChrome/i.test(ua);
	shields.push({
		id: "headless-ua",
		labelEn: "HeadlessChrome UA",
		labelZh: "Headless UA 标志",
		status: isHeadlessUa ? "fail" : "ok",
		detail: isHeadlessUa ? "HeadlessChrome token exposed" : "Standard UA token",
		group: "headless"
	});

	// window.chrome presence
	const expectsChrome = /Chrome\//.test(ua) && !/Edg|OPR/.test(ua);
	const hasChrome = "chrome" in window;
	shields.push({
		id: "window-chrome",
		labelEn: "window.chrome Runtime",
		labelZh: "window.chrome 对象",
		status: expectsChrome && !hasChrome ? "warn" : "ok",
		detail: hasChrome ? "Present" : "Missing",
		group: "headless"
	});

	// Notification permission mismatch
	let permMismatch = false;
	try {
		if (navigator.permissions?.query && typeof Notification !== "undefined") {
			const st = await navigator.permissions.query({ name: "notifications" });
			permMismatch = Notification.permission === "denied" && st.state === "prompt";
		}
	} catch { /* ignore */ }
	shields.push({
		id: "perm-mismatch",
		labelEn: "Permissions API Parity",
		labelZh: "权限状态一致性",
		status: permMismatch ? "warn" : "ok",
		detail: permMismatch ? "Notification vs permissions mismatch" : "Consistent",
		group: "headless"
	});

	// outerWidth / plugins check
	const outerZero = window.outerWidth === 0 && window.outerHeight === 0;
	const pluginsLen = navigator.plugins ? navigator.plugins.length : 0;
	shields.push({
		id: "viewport-plugins",
		labelEn: "Viewport & Plugins",
		labelZh: "视口与插件特征",
		status: outerZero ? "fail" : (expectsChrome && pluginsLen === 0 ? "warn" : "ok"),
		detail: `outer=${window.outerWidth}×${window.outerHeight} · plugins=${pluginsLen}`,
		group: "headless"
	});

	return shields;
}

function readWinCtx(win: Window, name: string): ContextSnapshot {
	let glRenderer = "—";
	try {
		const c = win.document.createElement("canvas");
		const gl = (c.getContext("webgl") || c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
		if (gl) {
			const ext = gl.getExtension("WEBGL_debug_renderer_info");
			glRenderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || "masked");
		}
	} catch { glRenderer = "blocked"; }
	const nav = win.navigator as Navigator & { deviceMemory?: number };
	return {
		name,
		available: true,
		ua: nav.userAgent || "",
		platform: nav.platform || "",
		timeZone: safe(() => Intl.DateTimeFormat().resolvedOptions().timeZone || "", ""),
		languages: Array.isArray(nav.languages) ? nav.languages.join(",") : nav.language || "",
		cpuCores: String(nav.hardwareConcurrency ?? "—"),
		deviceMemory: nav.deviceMemory ? `${nav.deviceMemory}GB` : "—",
		webdriver: String(Boolean(nav.webdriver)),
		glRenderer
	};
}

function emptyCtx(name: string): ContextSnapshot {
	return { name, available: false, ua: "—", platform: "—", timeZone: "—", languages: "—", cpuCores: "—", deviceMemory: "—", webdriver: "—", glRenderer: "—" };
}

function probeDedicatedWorker(): Promise<ContextSnapshot> {
	return new Promise(resolve => {
		if (typeof Worker === "undefined" || typeof Blob === "undefined") { resolve(emptyCtx("Dedicated Worker")); return; }
		const code = `self.onmessage=function(){var g="—";try{if(typeof OffscreenCanvas!=="undefined"){var oc=new OffscreenCanvas(16,16);var gl=oc.getContext("webgl");if(gl){var e=gl.getExtension("WEBGL_debug_renderer_info");g=String(e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||"masked");}}}catch(x){}self.postMessage({ua:navigator.userAgent||"",platform:navigator.platform||"",timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||"",languages:Array.isArray(navigator.languages)?navigator.languages.join(","):navigator.language||"",cpuCores:String(navigator.hardwareConcurrency||"—"),deviceMemory:navigator.deviceMemory?navigator.deviceMemory+"GB":"—",webdriver:String(Boolean(navigator.webdriver)),glRenderer:g});};`;
		let url = "";
		let worker: Worker | null = null;
		let done = false;
		const finish = (snap: ContextSnapshot) => {
			if (done) return;
			done = true;
			try { worker?.terminate(); } catch { /* ignore */ }
			try { if (url) URL.revokeObjectURL(url); } catch { /* ignore */ }
			resolve(snap);
		};
		try {
			url = URL.createObjectURL(new Blob([code], { type: "application/javascript" }));
			worker = new Worker(url);
			worker.onmessage = e => finish({ name: "Dedicated Worker", available: true, ...e.data });
			worker.onerror = () => finish(emptyCtx("Dedicated Worker"));
			worker.postMessage(1);
			window.setTimeout(() => finish(emptyCtx("Dedicated Worker")), 1600);
		} catch { finish(emptyCtx("Dedicated Worker")); }
	});
}

function probeSharedWorker(): Promise<ContextSnapshot> {
	return new Promise(resolve => {
		if (typeof SharedWorker === "undefined" || typeof Blob === "undefined") { resolve(emptyCtx("SharedWorker")); return; }
		const code = `self.onconnect=function(ev){var p=ev.ports[0];p.postMessage({ua:navigator.userAgent||"",platform:navigator.platform||"",timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||"",languages:Array.isArray(navigator.languages)?navigator.languages.join(","):navigator.language||"",cpuCores:String(navigator.hardwareConcurrency||"—"),deviceMemory:navigator.deviceMemory?navigator.deviceMemory+"GB":"—",webdriver:String(Boolean(navigator.webdriver)),glRenderer:"n/a"});};`;
		let url = "";
		let done = false;
		const finish = (snap: ContextSnapshot) => {
			if (done) return;
			done = true;
			try { if (url) URL.revokeObjectURL(url); } catch { /* ignore */ }
			resolve(snap);
		};
		try {
			url = URL.createObjectURL(new Blob([code], { type: "application/javascript" }));
			const sw = new SharedWorker(url);
			sw.port.onmessage = e => {
				try { sw.port.close(); } catch { /* ignore */ }
				finish({ name: "SharedWorker", available: true, ...e.data });
			};
			sw.onerror = () => finish(emptyCtx("SharedWorker"));
			sw.port.start();
			window.setTimeout(() => finish(emptyCtx("SharedWorker")), 1400);
		} catch { finish(emptyCtx("SharedWorker")); }
	});
}

function probeSameIframe(): ContextSnapshot {
	if (!document.body) return emptyCtx("Same-Origin Iframe");
	let f: HTMLIFrameElement | null = null;
	try {
		f = document.createElement("iframe");
		f.style.cssText = "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;";
		document.body.appendChild(f);
		return f.contentWindow ? readWinCtx(f.contentWindow, "Same-Origin Iframe") : emptyCtx("Same-Origin Iframe");
	} catch {
		return emptyCtx("Same-Origin Iframe");
	} finally {
		try { f?.remove(); } catch { /* ignore */ }
	}
}

function probeSandboxedIframe(): Promise<ContextSnapshot> {
	return new Promise(resolve => {
		if (!document.body) { resolve(emptyCtx("Sandboxed Iframe")); return; }
		const id = "bh-sb-" + Math.random().toString(36).slice(2);
		let f: HTMLIFrameElement | null = null;
		let done = false;
		const finish = (snap: ContextSnapshot) => {
			if (done) return;
			done = true;
			window.removeEventListener("message", onMsg);
			try { f?.remove(); } catch { /* ignore */ }
			resolve(snap);
		};
		const onMsg = (ev: MessageEvent) => {
			if (ev.data?.__bhCtxId === id) finish({ name: "Sandboxed Iframe", available: true, ...ev.data.payload });
		};
		window.addEventListener("message", onMsg);
		try {
			f = document.createElement("iframe");
			f.setAttribute("sandbox", "allow-scripts");
			f.style.cssText = "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;";
			f.srcdoc = `<script>var g="—";try{var c=document.createElement("canvas"),gl=c.getContext("webgl");if(gl){var e=gl.getExtension("WEBGL_debug_renderer_info");g=String(e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||"masked");}}catch(x){}parent.postMessage({__bhCtxId:"${id}",payload:{ua:navigator.userAgent||"",platform:navigator.platform||"",timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||"",languages:Array.isArray(navigator.languages)?navigator.languages.join(","):navigator.language||"",cpuCores:String(navigator.hardwareConcurrency||"—"),deviceMemory:navigator.deviceMemory?navigator.deviceMemory+"GB":"—",webdriver:String(Boolean(navigator.webdriver)),glRenderer:g}},"*");<\/script>`;
			document.body.appendChild(f);
			window.setTimeout(() => finish(emptyCtx("Sandboxed Iframe")), 1400);
		} catch { finish(emptyCtx("Sandboxed Iframe")); }
	});
}

function estimateChromeRange(): { minVer: number; maxVer: number } | null {
	if (!/Chrome|Edg|OPR/.test(navigator.userAgent || "")) return null;
	let minVer = 100;
	let maxVer = 200;
	for (const m of CHROME_FEATURE_MARKERS) {
		if (safe(m.check, false)) minVer = Math.max(minVer, m.minVersion);
		else maxVer = Math.min(maxVer, m.minVersion - 1);
	}
	return { minVer, maxVer };
}

function parseBrowserSummary(ua: string) {
	let parsedName = "Browser";
	let parsedMajor: number | null = null;
	const m = ua.match(/(HeadlessChrome|Edg|OPR|Chrome|Firefox|Safari)\/([\d]+)/);
	if (m) { parsedName = m[1]; parsedMajor = Number(m[2]) || null; }
	const parsedOs = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Win/.test(ua) ? "Windows" : /Mac/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown";
	return { parsedName, parsedMajor, parsedOs };
}

function getHeaderVal(headers: Array<[string, string]> | undefined, name: string): string | null {
	if (!Array.isArray(headers)) return null;
	const hit = headers.find(([k]) => k.toLowerCase() === name.toLowerCase());
	return hit ? hit[1] : null;
}

export async function runFullDiagnostic(): Promise<FullScanResult> {
	const t0 = performance.now();
	const ua = navigator.userAgent || "";
	const nav = navigator as Navigator & {
		deviceMemory?: number;
		userAgentData?: { platform?: string; brands?: Array<{ brand: string; version: string }>; getHighEntropyValues?: (h: string[]) => Promise<Record<string, unknown>> };
	};

	const mainCtx = readWinCtx(window, "Main Window");
	const iframeSame = probeSameIframe();
	const canvas1 = renderCanvasSample();
	const canvas2 = renderCanvasSample();
	const webgl = renderWebglSample();

	const [
		ipData,
		echoData,
		cfTrace,
		webrtc,
		webgpu,
		audio1,
		audio2,
		botShields,
		workerCtx,
		sharedWorkerCtx,
		sandboxCtx
	] = await Promise.all([
		fetchJsonTimeout<IpApiData>("/fpapi/ip"),
		fetchJsonTimeout<EchoApiData>("/fpapi/echo"),
		probeCloudflareTrace(),
		probeWebRtc(),
		probeWebGpu(),
		renderAudioOnce(),
		renderAudioOnce(),
		probeBotShields(ua),
		probeDedicatedWorker(),
		probeSharedWorker(),
		probeSandboxedIframe()
	]);

	// High-entropy UA-CH
	let clientHints = "Not exposed";
	if (nav.userAgentData) {
		try {
			if (nav.userAgentData.getHighEntropyValues) {
				const h = await nav.userAgentData.getHighEntropyValues(["platform", "platformVersion", "architecture", "bitness"]);
				clientHints = `${h.platform ?? ""} ${h.platformVersion ?? ""} (${h.architecture ?? ""} ${h.bitness ?? ""}bit)`.trim();
			} else {
				clientHints = nav.userAgentData.platform || "Supported";
			}
		} catch {
			clientHints = "Denied";
		}
	}

	// Timezone math
	const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
	const now = new Date();
	const offsetNow = now.getTimezoneOffset();
	const janOff = new Date(now.getFullYear(), 0, 1).getTimezoneOffset();
	const julOff = new Date(now.getFullYear(), 6, 1).getTimezoneOffset();
	const dstActive = janOff !== julOff && offsetNow === Math.min(janOff, julOff);
	let intlOffsetMin: number | null = null;
	let tzOffsetMatch = true;
	if (tz) {
		try {
			const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" })
				.formatToParts(now).find(p => p.type === "timeZoneName")?.value;
			if (part === "GMT" || part === "UTC") intlOffsetMin = 0;
			else if (part) {
				const mm = part.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
				if (mm) intlOffsetMin = (mm[1] === "+" ? -1 : 1) * (Number(mm[2]) * 60 + Number(mm[3] || 0));
			}
			if (intlOffsetMin !== null) tzOffsetMatch = Math.abs(intlOffsetMin - offsetNow) <= 1;
		} catch { /* ignore */ }
	}

	const contexts = [mainCtx, workerCtx, sharedWorkerCtx, iframeSame, sandboxCtx];
	const contextMismatches: string[] = [];
	const fields: Array<keyof ContextSnapshot> = ["ua", "platform", "timeZone", "languages", "cpuCores", "webdriver"];
	for (const f of fields) {
		const vals = new Set(contexts.filter(c => c.available && c[f] !== "—" && c[f] !== "").map(c => c[f]));
		if (vals.size > 1) contextMismatches.push(f);
	}
	const glVals = new Set(contexts.filter(c => c.available && c.glRenderer !== "—" && c.glRenderer !== "n/a" && c.glRenderer !== "blocked").map(c => c.glRenderer));
	if (glVals.size > 1) contextMismatches.push("glRenderer");

	const { parsedName, parsedMajor, parsedOs } = parseBrowserSummary(ua);
	const chromeRange = estimateChromeRange();
	const primaryGeo = ipData?.geo?.[0] ?? null;
	const exitIp = ipData?.ip || echoData?.ip || null;
	const ipCountry = primaryGeo?.country || echoData?.cfCountry || null;

	// Build deductions
	const deductions: DeductionItem[] = [];
	const loss: Record<CategoryScore["key"], number> = { network: 0, browser: 0, hardware: 0, automation: 0, isolation: 0 };
	const deduct = (d: DeductionItem) => {
		deductions.push(d);
		loss[d.category] = Math.min(100, loss[d.category] + d.weight);
	};

	const rtcLeakIps = webrtc.publicIps.filter(ip => !exitIp || ip !== exitIp);
	if (exitIp && rtcLeakIps.length && !webrtc.blocked) {
		deduct({
			id: "rtc.public", severity: "fail", weight: 20, category: "network",
			titleEn: "WebRTC exposes a public IP different from HTTP exit",
			titleZh: "WebRTC 暴露了与代理出口不同的公网 IP",
			left: `STUN ${rtcLeakIps[0]}`, right: `Exit ${exitIp}`, op: "≠",
			whyEn: "UDP STUN traffic can bypass HTTP/SOCKS5 proxies and expose your real ISP IP.",
			whyZh: "WebRTC 的 UDP 请求可能绕过代理直连外网，导致网站直接看到真实公网 IP。",
			evidence: [["WebRTC Public", rtcLeakIps.join(", ")], ["HTTP Exit", exitIp]]
		});
	} else if (webrtc.localIps.length) {
		deduct({
			id: "rtc.lan", severity: "warn", weight: 6, category: "network",
			titleEn: "WebRTC exposes raw RFC1918 LAN IP instead of mDNS",
			titleZh: "WebRTC 暴露了真实局域网内网 IP（未做 mDNS 隐藏）",
			left: webrtc.localIps[0], right: "*.local", op: "vs",
			whyEn: "Exposing local subnets increases linkability across multiple browser profiles on the same LAN.",
			whyZh: "暴露原始局域网地址会增加同网络多账号的关联风险。",
			evidence: [["LAN Candidates", webrtc.localIps.join(", ")]]
		});
	}

	if (ipData?.flags?.tor) {
		deduct({
			id: "net.tor", severity: "fail", weight: 20, category: "network",
			titleEn: "Exit IP belongs to a Tor exit node",
			titleZh: "出口 IP 属于 Tor 匿名出口节点",
			left: exitIp || "IP", right: "Tor List", op: "∈",
			whyEn: "Tor exit nodes trigger strict CAPTCHAs and instant blocks on most platforms.",
			whyZh: "Tor 出口节点在电商、社媒及 Cloudflare 风控中几乎必然被拦截。",
			evidence: [["ASN", ipData.asn ? `AS${ipData.asn.number} ${ipData.asn.org}` : "n/a"]]
		});
	} else if (ipData?.type === "hosting") {
		deduct({
			id: "net.hosting", severity: "warn", weight: 8, category: "network",
			titleEn: "Exit IP is a datacenter / cloud network",
			titleZh: "出口 IP 属于机房 / 云服务器网络",
			left: ipData.asn ? `AS${ipData.asn.number}` : "Hosting", right: "Residential", op: "vs",
			whyEn: "Datacenter IPs carry lower trust than residential or mobile ISP exits.",
			whyZh: "机房 IP 的默认风控分远低于住宅宽带与移动蜂窝 IP。",
			evidence: [["Org", ipData.asn?.org || "Cloud/IDC"]]
		});
	}

	if (exitIp && cfTrace.ip && exitIp !== cfTrace.ip && !exitIp.includes(":") === !cfTrace.ip.includes(":")) {
		deduct({
			id: "net.split", severity: "warn", weight: 8, category: "network",
			titleEn: "Split-tunnel proxy exit detected (origin vs Cloudflare trace)",
			titleZh: "检测到分流代理双出口不一致（源站 vs Cloudflare）",
			left: exitIp, right: cfTrace.ip, op: "≠",
			whyEn: "Different target domains exited through different IPs, breaking session locality.",
			whyZh: "不同域名走了不同出口 IP，容易触发异常登录与风控校验。",
			evidence: [["/fpapi/", exitIp], ["cloudflare.com", cfTrace.ip]]
		});
	}

	if (ipCountry && COUNTRY_LANGS[ipCountry.toUpperCase()]) {
		const userLang = (navigator.language || "").split("-")[0].toLowerCase();
		if (userLang && !COUNTRY_LANGS[ipCountry.toUpperCase()].includes(userLang)) {
			deduct({
				id: "lang.ip", severity: "warn", weight: 7, category: "browser",
				titleEn: "Browser language does not match exit IP country",
				titleZh: "浏览器语言与出口 IP 所在国家不匹配",
				left: navigator.language, right: ipCountry, op: "≠",
				whyEn: "Common mismatch when pairing an overseas proxy with a default system locale.",
				whyZh: "海外代理搭配本地默认语言是跨境与社媒账号最常见的低级破绽。",
				evidence: [["navigator.language", navigator.language], ["IP Country", ipCountry]]
			});
		}
	}

	if (primaryGeo?.tz && tz && primaryGeo.tz.toLowerCase() !== tz.toLowerCase()) {
		deduct({
			id: "tz.ip", severity: "fail", weight: 14, category: "browser",
			titleEn: "Browser timezone conflicts with IP geolocation timezone",
			titleZh: "浏览器 Intl 时区与出口 IP 归属时区不一致",
			left: tz, right: primaryGeo.tz, op: "≠",
			whyEn: "Anti-bot systems like Cloudflare Turnstile heavily penalize timezone mismatches.",
			whyZh: "Turnstile 及电商广告风控会重点扣分“代理在海外但时区仍在本地”。",
			evidence: [["Intl TZ", tz], ["IP TZ", primaryGeo.tz]]
		});
	}

	if (!tzOffsetMatch) {
		deduct({
			id: "tz.offset", severity: "warn", weight: 6, category: "browser",
			titleEn: "Date.getTimezoneOffset() disagrees with Intl timezone",
			titleZh: "Date 时区偏移与 Intl 时区名称自相矛盾",
			left: `${offsetNow}m`, right: `${intlOffsetMin}m`, op: "≠",
			whyEn: "Partial timezone spoofing often patches Intl without overriding Date methods.",
			whyZh: "劣质插件常只改 Intl 时区却漏改 Date 偏移，被一眼识破。",
			evidence: [["getTimezoneOffset", String(offsetNow)], ["Intl shortOffset", String(intlOffsetMin)]]
		});
	}

	const httpUa = getHeaderVal(echoData?.headers, "user-agent");
	if (httpUa && httpUa !== ua) {
		deduct({
			id: "ua.mismatch", severity: "fail", weight: 14, category: "browser",
			titleEn: "HTTP User-Agent header differs from navigator.userAgent",
			titleZh: "服务端收到的 HTTP UA 与前端 JS UA 不一致",
			left: "HTTP UA", right: "JS UA", op: "≠",
			whyEn: "Classic giveaway of JS-only User-Agent spoofing extensions.",
			whyZh: "只用扩展修改前端 JS UA 而未同步网络请求头，会被服务端直接捕获。",
			evidence: [["HTTP", httpUa.slice(0, 60)], ["JS", ua.slice(0, 60)]]
		});
	}

	if (chromeRange && parsedMajor && parsedName === "Chrome" && (parsedMajor < chromeRange.minVer || parsedMajor > chromeRange.maxVer)) {
		deduct({
			id: "ua.engine", severity: "warn", weight: 8, category: "browser",
			titleEn: "Claimed Chrome version conflicts with detected JS API features",
			titleZh: "UA 声称的 Chrome 版本与真实 V8/Blink 特征不符",
			left: `Chrome ${parsedMajor}`, right: `API ${chromeRange.minVer}-${chromeRange.maxVer}`, op: "∉",
			whyEn: "Feature probing exposes outdated kernels masked with newer UA strings.",
			whyZh: "通过原生 API 特性可反推真实内核版本，识破单纯改 UA 的伪装。",
			evidence: [["Claimed UA", `Chrome ${parsedMajor}`], ["Detected Range", `${chromeRange.minVer}–${chromeRange.maxVer}`]]
		});
	}

	if (canvas1.hash !== canvas2.hash || canvas1.noisyPixels > 0) {
		deduct({
			id: "cv.noise", severity: "warn", weight: 10, category: "hardware",
			titleEn: "Canvas 2D pixel noise or non-deterministic hashing detected",
			titleZh: "检测到 Canvas 2D 随机加噪或纯色块像素篡改",
			left: canvas1.noisyPixels > 0 ? `${canvas1.noisyPixels} px altered` : canvas1.hash,
			right: canvas1.noisyPixels > 0 ? "0 px noise" : canvas2.hash,
			op: "≠",
			whyEn: "Pure-color swatch tampering immediately betrays naive canvas noise spoofing.",
			whyZh: "左下角纯色检测块被改动像素，说明存在低质量的 Canvas 噪点注入。",
			evidence: [["Hash 1 / 2", `${canvas1.hash} / ${canvas2.hash}`], ["Noisy Pixels", String(canvas1.noisyPixels)]]
		});
	}

	if (webgl.softwareRenderer) {
		deduct({
			id: "gl.sw", severity: "warn", weight: 10, category: "hardware",
			titleEn: "WebGL uses a software renderer (SwiftShader / llvmpipe)",
			titleZh: "WebGL 检测到软件渲染器（常见于无头/云端浏览器）",
			left: webgl.renderer.slice(0, 28), right: "Hardware GPU", op: "vs",
			whyEn: "Software rasterizers are strongly correlated with headless bots and virtual machines.",
			whyZh: "真实消费级电脑几乎不会回退到 SwiftShader 软件渲染，风控高度敏感。",
			evidence: [["Renderer", webgl.renderer]]
		});
	}

	if (audio1.supported && audio1.hash !== audio2.hash) {
		deduct({
			id: "audio.noise", severity: "warn", weight: 8, category: "hardware",
			titleEn: "AudioContext hash differs across consecutive renders",
			titleZh: "AudioContext 两次渲染哈希不一致（存在随机噪声）",
			left: audio1.hash, right: audio2.hash, op: "≠",
			whyEn: "Random audio noise is easily detected by comparing repeated offline renders.",
			whyZh: "真实声卡在同一会话中两次 OfflineAudio 渲染哈希应当完全一致。",
			evidence: [["Render 1", audio1.hash], ["Render 2", audio2.hash]]
		});
	}

	const botFails = botShields.filter(b => b.status === "fail");
	const botWarns = botShields.filter(b => b.status === "warn");
	if (botFails.length) {
		deduct({
			id: "bot.fail", severity: "fail", weight: Math.min(35, botFails.length * 14), category: "automation",
			titleEn: `${botFails.length} automation / prototype integrity check(s) failed`,
			titleZh: `发现 ${botFails.length} 项反自动化或原型链篡改异常`,
			left: botFails[0].labelEn, right: "Native / Human", op: "≠",
			whyEn: "Hooked prototypes, webdriver flags, or $cdc_ globals are immediate bot signals.",
			whyZh: "webdriver、原型链 Hook 或 $cdc_ 全局变量会被反爬虫系统直接判定为脚本。",
			evidence: botFails.map(b => [b.labelEn, b.detail])
		});
	} else if (botWarns.length) {
		deduct({
			id: "bot.warn", severity: "warn", weight: Math.min(18, botWarns.length * 6), category: "automation",
			titleEn: `${botWarns.length} soft headless / anti-bot heuristic warning(s)`,
			titleZh: `存在 ${botWarns.length} 项无头特征或软风控警告`,
			left: botWarns[0].labelEn, right: "Clean Browser", op: "vs",
			whyEn: "Missing window.chrome, 0 plugins, or CDP stack probes raise suspicion scores.",
			whyZh: "缺少 window.chrome、无插件或触发 CDP 陷阱会抬高整体可疑度。",
			evidence: botWarns.map(b => [b.labelEn, b.detail])
		});
	}

	if (contextMismatches.length) {
		deduct({
			id: "ctx.mismatch", severity: "fail", weight: 20, category: "isolation",
			titleEn: "Cross-context mismatch between Window, Worker, or Iframe",
			titleZh: "主线程 / Worker / Iframe 跨上下文指纹不一致",
			left: contextMismatches.join(", "), right: "Synced Contexts", op: "≠",
			whyEn: "Spoofing only the main window without patching Workers/Iframes is caught immediately.",
			whyZh: "只修改主窗口而遗漏 Web Worker 或沙盒 Iframe，会被专业风控瞬间抓包。",
			evidence: contextMismatches.map(f => [f, "Diverges across contexts"])
		});
	}

	const cats: CategoryScore[] = (["network", "browser", "hardware", "automation", "isolation"] as const).map(k => {
		const s = Math.max(0, 100 - loss[k]);
		return { key: k, score: s, status: s >= 85 ? "ok" : s >= 65 ? "warn" : "fail" };
	});
	const totalScore = Math.max(0, Math.round(
		cats[0].score * 0.24 +
		cats[1].score * 0.22 +
		cats[2].score * 0.16 +
		cats[3].score * 0.22 +
		cats[4].score * 0.16
	));

	// Map pins
	const shortIp = (ip: string | null) => {
		if (!ip) return "Exit";
		if (ip.length <= 18) return ip;
		const segs = ip.split(":");
		return segs.length > 3 ? `${segs[0]}:${segs[1]}:…:${segs[segs.length - 1]}` : `${ip.slice(0, 15)}…`;
	};
	const pins: MapPin[] = [];
	if (primaryGeo && typeof primaryGeo.lat === "number" && typeof primaryGeo.lon === "number") {
		pins.push({ id: "exit", lon: primaryGeo.lon, lat: primaryGeo.lat, status: "ok", label: `${shortIp(exitIp)} · ${primaryGeo.city || primaryGeo.country || ""}`, dy: -16 });
	} else if (ipCountry && COUNTRY_COORDS[ipCountry]) {
		const [lon, lat] = COUNTRY_COORDS[ipCountry];
		pins.push({ id: "exit", lon, lat, status: "ok", label: `${shortIp(exitIp)} · ${ipCountry}`, dy: -16 });
	}
	if (tz && TZ_COORDS[tz]) {
		const [lon, lat] = TZ_COORDS[tz];
		const tzBad = deductions.some(d => d.id === "tz.ip");
		pins.push({ id: "tz", lon, lat, status: tzBad ? "fail" : "ok", label: tz, dy: 20 });
	}
	const langTag = (navigator.language || "").split("-")[0].toLowerCase();
	if (langTag && LANG_COORDS[langTag]) {
		const [lon, lat] = LANG_COORDS[langTag];
		const langBad = deductions.some(d => d.id === "lang.ip");
		pins.push({ id: "lang", lon: lon - 2, lat: lat + 2, status: langBad ? "warn" : "info", label: navigator.language, dy: -14 });
	}

	const visitorId = await sha256Short(`${canvas1.hash}|${webgl.checksum}|${audio1.hash}|${ua}|${navigator.platform}|${tz}|${screen.width}x${screen.height}`);
	const elapsedMs = Math.round(performance.now() - t0);

	return {
		visitorId,
		elapsedMs,
		scannedAt: new Date().toISOString(),
		score: totalScore,
		categories: cats,
		deductions,
		exitIp,
		cfTraceIp: cfTrace.ip,
		cfTraceLoc: cfTrace.loc,
		ipData,
		echoData,
		webrtc,
		canvas: { supported: canvas1.supported, hash1: canvas1.hash, hash2: canvas2.hash, stable: canvas1.hash === canvas2.hash, noisyPixels: canvas1.noisyPixels, dataUrl: canvas1.dataUrl },
		webgl,
		webgpu,
		audio: { supported: audio1.supported, hash1: audio1.hash, hash2: audio2.hash, stable: audio1.hash === audio2.hash, sampleRate: audio1.sampleRate, samples: audio1.samples },
		browser: {
			ua,
			parsedName,
			parsedMajor,
			parsedOs,
			platform: nav.platform || "unknown",
			language: nav.language || "unknown",
			languages: Array.from(nav.languages || [nav.language]),
			engine: /Gecko/.test(ua) && !/like Gecko/.test(ua) ? "Gecko" : /Chrome|Edg|OPR/.test(ua) ? "Blink / V8" : "WebKit",
			chromeRange,
			clientHints,
			cores: String(nav.hardwareConcurrency ?? "—"),
			memory: nav.deviceMemory ? `${nav.deviceMemory} GB` : "not exposed",
			screen: `${screen.width}×${screen.height} @${window.devicePixelRatio || 1}x`,
			hdr: safe(() => window.matchMedia("(dynamic-range: high)").matches, false)
		},
		timezone: { timeZone: tz, offsetNow, intlOffsetMin, tzOffsetMatch, dstActive },
		botShields,
		contexts,
		contextMismatches,
		pins
	};
}
