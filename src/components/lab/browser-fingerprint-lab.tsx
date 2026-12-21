"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Download, RefreshCw, ShieldCheck, AlertTriangle, Copy, Check, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";

type CheckItem = {
	id: string;
	label: string;
	value: string;
	status: "ok" | "warn" | "info";
	note: string;
};

type FingerprintReport = {
	generatedAt: string;
	canvasHash1: string;
	canvasHash2: string;
	canvasStable: boolean;
	webglVendor: string;
	webglRenderer: string;
	webglFlag: "ok" | "warn";
	audioHash1: string;
	audioHash2: string;
	audioStable: boolean;
	webdriver: boolean;
	platform: string;
	hardwareConcurrency: string;
	deviceMemory: string;
	timeZone: string;
	timezoneOffsetMin: number;
	languages: string[];
	clientHints: string;
	userAgent: string;
	consistencyScore: number;
	nativeCanvasOk: boolean;
	nativeWebglOk: boolean;
	windowChromePresent: boolean;
	pluginsCount: number;
};

function fnv1a(input: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < input.length; i++) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(16).padStart(8, "0");
}

function renderCanvasHash(): string {
	try {
		const canvas = document.createElement("canvas");
		canvas.width = 240;
		canvas.height = 60;
		const ctx = canvas.getContext("2d");
		if (!ctx) return "unavailable";
		ctx.textBaseline = "top";
		ctx.font = "14px Arial, sans-serif";
		ctx.fillStyle = "#f60";
		ctx.fillRect(10, 4, 80, 22);
		ctx.fillStyle = "#069";
		ctx.fillText("BrowserHub FP Lab", 12, 10);
		ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
		ctx.fillText("Canvas Consistency 2026", 14, 34);
		ctx.strokeStyle = "#333";
		ctx.beginPath();
		ctx.arc(200, 30, 16, 0, Math.PI * 2);
		ctx.stroke();
		return fnv1a(canvas.toDataURL());
	} catch {
		return "blocked";
	}
}

function readWebGL(): { vendor: string; renderer: string } {
	try {
		const canvas = document.createElement("canvas");
		const gl = (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
		if (!gl) return { vendor: "unavailable", renderer: "unavailable" };
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		if (!ext) {
			return {
				vendor: String(gl.getParameter(gl.VENDOR) || "masked"),
				renderer: String(gl.getParameter(gl.RENDERER) || "masked")
			};
		}
		return {
			vendor: String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || "masked"),
			renderer: String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "masked")
		};
	} catch {
		return { vendor: "blocked", renderer: "blocked" };
	}
}

async function computeAudioHash(): Promise<string> {
	try {
		const AudioCtx = window.OfflineAudioContext || (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
		if (!AudioCtx) return "unavailable";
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
		const buffer = await ctx.startRendering();
		const data = buffer.getChannelData(0);
		let sample = "";
		for (let i = 4500; i < 5000; i++) sample += data[i].toFixed(6);
		return fnv1a(sample);
	} catch {
		return "blocked";
	}
}

const copyFor = (locale: Locale) => {
	const zh = locale === "zh-cn";
	return {
		title: zh ? "全项浏览器指纹与一致性体检" : "Local Browser Fingerprint & Consistency Check",
		subtitle: zh
			? "100% 在当前浏览器本地运行，零数据上传。仅反映浏览器 API 当前返回值，不代表第三方平台风控结论。"
			: "Runs 100% locally in your browser with zero uploads. Reflects local API signals only, not a third-party risk verdict.",
		run: zh ? "重新检测" : "Run Full Check",
		running: zh ? "检测中…" : "Checking…",
		exportJson: zh ? "导出 JSON 报告" : "Export JSON Report",
		copyJson: zh ? "复制 JSON" : "Copy JSON",
		copied: zh ? "已复制" : "Copied",
		passed: zh ? "正常" : "Consistent",
		warn: zh ? "需留意" : "Check",
		canvasLabel: zh ? "Canvas 2D 双次渲染哈希" : "Canvas 2D Dual-Render Hash",
		webglLabel: zh ? "WebGL GPU 渲染器" : "WebGL GPU Renderer",
		audioLabel: zh ? "AudioContext 双次哈希" : "AudioContext Dual-Render Hash",
		automationLabel: zh ? "自动化标志 (navigator.webdriver)" : "Automation Flag (navigator.webdriver)",
		hardwareLabel: zh ? "平台与硬件规格" : "Platform & Hardware Specs",
		localeLabel: zh ? "时区与语言列表" : "Timezone & Languages",
		hintsLabel: zh ? "User-Agent Client Hints" : "User-Agent Client Hints",
		stableNote: zh ? "两次渲染结果一致，未发现随机 Canvas 噪点注入。" : "Two renders produced identical hashes; no random noise injection observed.",
		unstableNote: zh ? "两次哈希不一致，可能存在防指纹插件随机加噪。" : "Hashes differed across two renders; random noise spoofing may be active.",
		webglOkNote: zh ? "已读取 GPU 渲染器，请与操作系统及 UA 核对一致性。" : "Read GPU renderer string; confirm it matches your OS and UA.",
		webglWarnNote: zh ? "检测到软件渲染器或跨系统矛盾（如 MacIntel + Direct3D11）。" : "Software renderer or OS/GPU mismatch detected (e.g. MacIntel + Direct3D11).",
		audioOkNote: zh ? "两次 OfflineAudioContext 哈希一致。" : "Two OfflineAudioContext renders matched.",
		audioWarnNote: zh ? "两次音频哈希不一致，可能被随机噪声干扰。" : "Audio hashes differed between renders; noise spoofing may be active.",
		wdOkNote: zh ? "webdriver 标志为 false。" : "navigator.webdriver is false.",
		wdWarnNote: zh ? "webdriver 标志为 true，常见于未处理的自动化会话。" : "navigator.webdriver is true; common in unmodified automation sessions."
	};
};

export function BrowserFingerprintLab({ locale = "en" }: { locale?: Locale }) {
	const c = copyFor(locale);
	const [running, setRunning] = useState(false);
	const [report, setReport] = useState<FingerprintReport | null>(null);
	const [copied, setCopied] = useState(false);

	const runCheck = useCallback(async () => {
		setRunning(true);
		const canvasHash1 = renderCanvasHash();
		const canvasHash2 = renderCanvasHash();
		const canvasStable = canvasHash1 === canvasHash2;
		const { vendor: webglVendor, renderer: webglRenderer } = readWebGL();
		const audioHash1 = await computeAudioHash();
		const audioHash2 = await computeAudioHash();
		const audioStable = audioHash1 === audioHash2;

		const nav = navigator as Navigator & {
			deviceMemory?: number;
			userAgentData?: {
				brands?: Array<{ brand: string; version: string }>;
				platform?: string;
				getHighEntropyValues?: (hints: string[]) => Promise<Record<string, unknown>>;
			};
		};
		const platform = nav.platform || "unknown";
		const rendererLower = webglRenderer.toLowerCase();
		const isSoftware = /swiftshader|llvmpipe|software renderer/.test(rendererLower);
		const isOsMismatch = (/mac/.test(platform.toLowerCase()) && /direct3d|d3d11/.test(rendererLower))
			|| (/win/.test(platform.toLowerCase()) && /apple m[1-9]|apple gpu/.test(rendererLower));
		const webglFlag: "ok" | "warn" = isSoftware || isOsMismatch ? "warn" : "ok";

		let clientHints = "not supported in this browser";
		if (nav.userAgentData) {
			try {
				if (nav.userAgentData.getHighEntropyValues) {
					const vals = await nav.userAgentData.getHighEntropyValues(["platform", "platformVersion", "architecture", "bitness", "model"]);
					clientHints = `${vals.platform ?? nav.userAgentData.platform ?? "?"} ${vals.platformVersion ?? ""} (${vals.architecture ?? "?"} ${vals.bitness ?? ""}bit)`.trim();
				} else {
					clientHints = `${nav.userAgentData.platform ?? "unknown"} (${(nav.userAgentData.brands ?? []).map(b => b.brand).join(", ")})`;
				}
			} catch {
				clientHints = "permission denied or unavailable";
			}
		}

		let nativeCanvasOk = true;
		let nativeWebglOk = true;
		try {
			nativeCanvasOk = /\[native code\]/.test(Function.prototype.toString.call(HTMLCanvasElement.prototype.toDataURL));
		} catch {
			nativeCanvasOk = false;
		}
		try {
			nativeWebglOk = /\[native code\]/.test(Function.prototype.toString.call(WebGLRenderingContext.prototype.getParameter));
		} catch {
			nativeWebglOk = false;
		}
		const windowChromePresent = "chrome" in window;
		const pluginsCount = navigator.plugins ? navigator.plugins.length : 0;
		const wd = Boolean(nav.webdriver);
		let consistencyScore = 100;
		if (!canvasStable) consistencyScore -= 15;
		if (!audioStable) consistencyScore -= 12;
		if (webglFlag === "warn") consistencyScore -= 20;
		if (wd) consistencyScore -= 25;
		if (!nativeCanvasOk) consistencyScore -= 15;
		if (!nativeWebglOk) consistencyScore -= 13;
		consistencyScore = Math.max(0, consistencyScore);

		setReport({
			generatedAt: new Date().toISOString(),
			canvasHash1,
			canvasHash2,
			canvasStable,
			webglVendor,
			webglRenderer,
			webglFlag,
			audioHash1,
			audioHash2,
			audioStable,
			webdriver: wd,
			platform,
			hardwareConcurrency: String(nav.hardwareConcurrency ?? "unknown"),
			deviceMemory: nav.deviceMemory ? `${nav.deviceMemory} GB` : "not exposed",
			timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown",
			timezoneOffsetMin: new Date().getTimezoneOffset(),
			languages: Array.from(nav.languages ?? [nav.language]),
			clientHints,
			userAgent: nav.userAgent,
			consistencyScore,
			nativeCanvasOk,
			nativeWebglOk,
			windowChromePresent,
			pluginsCount
		});
		setRunning(false);
	}, []);

	useEffect(() => {
		const id = window.setTimeout(() => { void runCheck(); }, 50);
		return () => window.clearTimeout(id);
	}, [runCheck]);

	const items: CheckItem[] = report ? [
		{
			id: "canvas",
			label: c.canvasLabel,
			value: `${report.canvasHash1} / ${report.canvasHash2}`,
			status: report.canvasStable ? "ok" : "warn",
			note: report.canvasStable ? c.stableNote : c.unstableNote
		},
		{
			id: "webgl",
			label: c.webglLabel,
			value: `${report.webglVendor} · ${report.webglRenderer}`,
			status: report.webglFlag,
			note: report.webglFlag === "ok" ? c.webglOkNote : c.webglWarnNote
		},
		{
			id: "audio",
			label: c.audioLabel,
			value: `${report.audioHash1} / ${report.audioHash2}`,
			status: report.audioStable ? "ok" : "warn",
			note: report.audioStable ? c.audioOkNote : c.audioWarnNote
		},
		{
			id: "webdriver",
			label: c.automationLabel,
			value: String(report.webdriver),
			status: report.webdriver ? "warn" : "ok",
			note: report.webdriver ? c.wdWarnNote : c.wdOkNote
		},
		{
			id: "hardware",
			label: c.hardwareLabel,
			value: `${report.platform} · ${report.hardwareConcurrency} cores · ${report.deviceMemory}`,
			status: "info",
			note: report.userAgent
		},
		{
			id: "locale",
			label: c.localeLabel,
			value: `${report.timeZone} (UTC offset ${report.timezoneOffsetMin}m) · [${report.languages.join(", ")}]`,
			status: "info",
			note: report.clientHints
		},
		{
			id: "proto",
			label: locale === "zh-cn" ? "原型链防伪 (CreepJS Lie Check)" : "Prototype Integrity (Lie Check)",
			value: `toDataURL: ${report.nativeCanvasOk ? "native" : "hooked"} · getParameter: ${report.nativeWebglOk ? "native" : "hooked"}`,
			status: report.nativeCanvasOk && report.nativeWebglOk ? "ok" : "warn",
			note: `window.chrome: ${String(report.windowChromePresent)} · plugins: ${report.pluginsCount}`
		}
	] : [];

	const downloadReport = () => {
		if (!report) return;
		const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "browserhub-fingerprint-report.json";
		a.click();
		URL.revokeObjectURL(url);
	};

	const copyReport = async () => {
		if (!report) return;
		await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	};

	return (
		<div className="rounded-2xl border bg-card p-5 sm:p-6" data-lab="fingerprint">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">{c.subtitle}</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<button type="button" onClick={runCheck} disabled={running} className={cn(buttonVariants({ size: "sm" }))} data-testid="fp-run">
						<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", running && "animate-spin")} />
						{running ? c.running : c.run}
					</button>
					<button type="button" onClick={copyReport} disabled={!report} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
						{copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
						{copied ? c.copied : c.copyJson}
					</button>
					<button type="button" onClick={downloadReport} disabled={!report} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
						<Download className="mr-1.5 h-3.5 w-3.5" />
						{c.exportJson}
					</button>
				</div>
			</div>

			{report && (
				<>
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3">
						<div>
							<p className="text-[11px] font-medium text-muted-foreground">
								{locale === "zh-cn" ? "本地指纹一致性参考分" : "Local Consistency Score"}
							</p>
							<p className="font-mono text-2xl font-bold tracking-tight" data-testid="fp-consistency-score">
								{report.consistencyScore} <span className="text-xs font-normal text-muted-foreground">/ 100</span>
							</p>
						</div>
						<div className="flex flex-wrap gap-2">
							<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
								{locale === "zh-cn" ? "对比指纹浏览器" : "Compare browsers"}
							</Link>
							<Link href={localePath(locale, "browsers/easybr")} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs")}>
								{locale === "zh-cn" ? "了解 EasyBR" : "EasyBR"}
								<ArrowRight className="ml-1 h-3 w-3" />
							</Link>
						</div>
					</div>
					<div className="mt-4 grid gap-3 sm:grid-cols-2" data-testid="fp-results">
					{items.map(item => (
						<div key={item.id} className="rounded-xl border bg-background p-4">
							<div className="flex items-center justify-between gap-2">
								<span className="text-xs font-medium text-muted-foreground">{item.label}</span>
								{item.status === "ok" && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400"><ShieldCheck className="h-3 w-3" />{c.passed}</span>}
								{item.status === "warn" && <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-400"><AlertTriangle className="h-3 w-3" />{c.warn}</span>}
							</div>
							<p className="mt-2 break-all font-mono text-xs font-medium text-foreground">{item.value}</p>
							<p className="mt-1.5 break-all text-xs leading-5 text-muted-foreground">{item.note}</p>
						</div>
					))}
					</div>
				</>
			)}
		</div>
	);
}
