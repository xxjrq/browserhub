"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, AlertTriangle, Activity } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { localePath, type Locale } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

type QuickSignals = {
	canvasStable: boolean;
	canvasHash: string;
	webglOk: boolean;
	webglRenderer: string;
	timeZone: string;
	language: string;
	webdriver: boolean;
	quickScore: number;
};

type LiveIpSnapshot = {
	ip: string;
	score: number | null;
	country: string | null;
	ipTz: string | null;
	type: string | null;
	tzMatch: boolean | null;
};

function fnv1a(input: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < input.length; i++) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(16).padStart(8, "0");
}

function quickCanvasHash(): string {
	try {
		const canvas = document.createElement("canvas");
		canvas.width = 160;
		canvas.height = 40;
		const ctx = canvas.getContext("2d");
		if (!ctx) return "na";
		ctx.font = "12px Arial, sans-serif";
		ctx.fillStyle = "#0ea5e9";
		ctx.fillRect(4, 4, 40, 14);
		ctx.fillStyle = "#0f172a";
		ctx.fillText("BH-Quick-2026", 8, 22);
		return fnv1a(canvas.toDataURL());
	} catch {
		return "blocked";
	}
}

const copyMap: Record<Locale, {
	badge: string;
	heading: string;
	cta: string;
	canvas: string;
	webgl: string;
	tz: string;
	wd: string;
	ok: string;
	warn: string;
	loading: string;
	note: string;
}> = {
	"zh-cn": { badge: "LIVE TELEMETRY · 11 套离线库", heading: "当前浏览器与出口 IP 实时遥测", cta: "打开 8 合 1 诊断指挥台", canvas: "Canvas", webgl: "WebGL GPU", tz: "时区 / 语言", wd: "WebDriver", ok: "正常", warn: "需留意", loading: "正在探测本机与出口信号…", note: "本地 9 维采集 + /fpapi/ 实时 IP 纯净度，不留存结果" },
	en: { badge: "LIVE TELEMETRY · 11 OFFLINE DBS", heading: "Real-time browser & IP telemetry", cta: "Open 8-in-1 Command Lab", canvas: "Canvas", webgl: "WebGL GPU", tz: "Timezone / Lang", wd: "WebDriver", ok: "OK", warn: "Alert", loading: "Probing local & exit signals…", note: "9-vector local scan + live /fpapi/ IP purity check; zero logs stored" },
	ja: { badge: "LIVE TELEMETRY", heading: "ブラウザ・IP リアルタイム診断", cta: "8-in-1 診断ラボを開く", canvas: "Canvas", webgl: "WebGL GPU", tz: "タイムゾーン", wd: "WebDriver", ok: "正常", warn: "要確認", loading: "ローカル信号を取得中…", note: "アップロード不要・リアルタイム判定" },
	ko: { badge: "LIVE TELEMETRY", heading: "실시간 브라우저 & IP 텔레메트리", cta: "8-in-1 진단 랩 열기", canvas: "Canvas", webgl: "WebGL GPU", tz: "시간대 / 언어", wd: "WebDriver", ok: "정상", warn: "확인", loading: "로컬 신호 확인 중…", note: "업로드 없음 · 실시간 진단" },
	es: { badge: "LIVE TELEMETRY", heading: "Telemetría en vivo de navegador e IP", cta: "Abrir lab 8 en 1", canvas: "Canvas", webgl: "WebGL GPU", tz: "Zona / Idioma", wd: "WebDriver", ok: "OK", warn: "Alerta", loading: "Sondeando señales…", note: "Diagnóstico local + pureza de IP en vivo" },
	pt: { badge: "LIVE TELEMETRY", heading: "Telemetria ao vivo de navegador e IP", cta: "Abrir lab 8 em 1", canvas: "Canvas", webgl: "WebGL GPU", tz: "Fuso / Idioma", wd: "WebDriver", ok: "OK", warn: "Alerta", loading: "Coletando sinais…", note: "Diagnóstico local + pureza de IP ao vivo" },
	ru: { badge: "LIVE TELEMETRY", heading: "Телеметрия браузера и IP в реальном времени", cta: "Открыть 8-в-1 лабораторию", canvas: "Canvas", webgl: "WebGL GPU", tz: "Часовой пояс", wd: "WebDriver", ok: "OK", warn: "Риск", loading: "Сбор сигналов…", note: "Локальные пробы + онлайн-проверка IP" }
};

export function QuickFingerprintBanner({ locale = "en" }: { locale?: Locale }) {
	const c = copyMap[locale] ?? copyMap.en;
	const [signals, setSignals] = useState<QuickSignals | null>(null);
	const [liveIp, setLiveIp] = useState<LiveIpSnapshot | null>(null);

	useEffect(() => {
		let cancelled = false;
		const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
		const id = window.setTimeout(() => {
			const h1 = quickCanvasHash();
			const h2 = quickCanvasHash();
			let renderer = "masked";
			try {
				const cv = document.createElement("canvas");
				const gl = (cv.getContext("webgl") || cv.getContext("experimental-webgl")) as WebGLRenderingContext | null;
				if (gl) {
					const ext = gl.getExtension("WEBGL_debug_renderer_info");
					renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "masked") : String(gl.getParameter(gl.RENDERER) || "masked");
				} else {
					renderer = "unavailable";
				}
			} catch {
				renderer = "blocked";
			}
			const rLower = renderer.toLowerCase();
			const platLower = (navigator.platform || "").toLowerCase();
			const isBadGpu = /swiftshader|llvmpipe/.test(rLower)
				|| (/mac/.test(platLower) && /direct3d|d3d11/.test(rLower))
				|| (/win/.test(platLower) && /apple m[1-9]|apple gpu/.test(rLower));
			const wd = Boolean(navigator.webdriver);
			const canvasStable = h1 === h2;
			let quickScore = 100;
			if (!canvasStable) quickScore -= 15;
			if (isBadGpu) quickScore -= 20;
			if (wd) quickScore -= 25;
			setSignals({
				canvasStable,
				canvasHash: h1,
				webglOk: !isBadGpu,
				webglRenderer: renderer.length > 26 ? `${renderer.slice(0, 24)}…` : renderer,
				timeZone: localTz,
				language: navigator.language || "unknown",
				webdriver: wd,
				quickScore: Math.max(0, quickScore)
			});
		}, 60);

		const ctrl = new AbortController();
		const abortTimer = window.setTimeout(() => ctrl.abort(), 3500);
		fetch("/fpapi/ip", { cache: "no-store", signal: ctrl.signal })
			.then(res => (res.ok ? res.json() : null))
			.then(data => {
				if (cancelled || !data || !data.ok || data.private || !data.ip) return;
				const g = Array.isArray(data.geo) && data.geo[0] ? data.geo[0] : null;
				const ipTz = g && g.tz ? String(g.tz) : null;
				setLiveIp({
					ip: String(data.ip),
					score: data.purity && typeof data.purity.score === "number" ? data.purity.score : null,
					country: g && g.country ? String(g.country) : null,
					ipTz,
					type: data.type ? String(data.type) : null,
					tzMatch: ipTz ? ipTz.toLowerCase() === localTz.toLowerCase() : null
				});
			})
			.catch(() => {})
			.finally(() => window.clearTimeout(abortTimer));

		return () => {
			cancelled = true;
			window.clearTimeout(id);
			window.clearTimeout(abortTimer);
			ctrl.abort();
		};
	}, []);

	const ringScore = liveIp?.score !== null && liveIp?.score !== undefined && signals
		? Math.round((signals.quickScore + liveIp.score) / 2)
		: (signals?.quickScore ?? 0);
	const ringColor = ringScore >= 85 ? "#10b981" : ringScore >= 65 ? "#f59e0b" : "#f43f5e";
	const circ = 2 * Math.PI * 26;
	const dashOffset = circ * (1 - ringScore / 100);

	const pill = (ok: boolean) => (
		<span className={cn(
			"inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold",
			ok ? "bg-emerald-500/12 text-emerald-400" : "bg-amber-500/12 text-amber-400"
		)}>
			{ok ? <ShieldCheck className="h-2.5 w-2.5" /> : <AlertTriangle className="h-2.5 w-2.5" />}
			{ok ? c.ok : c.warn}
		</span>
	);

	return (
		<div className="bento-card mx-auto mt-10 w-full max-w-5xl rounded-2xl p-4 text-left sm:p-5" data-testid="quick-fp-banner">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
				<div className="flex flex-wrap items-center gap-2">
					<span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
						<Activity className="h-3 w-3" />
						{c.badge}
					</span>
					<span className="text-sm font-semibold tracking-tight">{c.heading}</span>
				</div>
				<Link href={`${localePath(locale, "tools")}#interactive-lab`} className={cn(buttonVariants({ size: "sm" }), "h-8 rounded-full px-4 text-xs font-semibold shadow-[0_0_20px_-6px_var(--primary)]")}>
					{c.cta}
					<ArrowRight className="ml-1.5 h-3.5 w-3.5" />
				</Link>
			</div>

			{!signals ? (
				<p className="pt-4 font-mono text-xs text-muted-foreground">{c.loading}</p>
			) : (
				<div className="mt-3.5 grid items-center gap-3 md:grid-cols-[88px_1fr]">
					<div className="relative mx-auto flex h-16 w-16 items-center justify-center md:h-[72px] md:w-[72px]">
						<svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
							<circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="5" />
							<circle cx="32" cy="32" r="26" fill="none" stroke={ringColor} strokeWidth="5" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dashOffset} className="transition-all duration-500" />
						</svg>
						<span className="absolute font-mono text-base font-bold tabular-nums" style={{ color: ringColor }}>{ringScore}</span>
					</div>
					<div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
						<div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2">
							<div className="flex items-center justify-between gap-2">
								<span className="text-[10px] font-medium text-muted-foreground uppercase">{c.canvas}</span>
								{pill(signals.canvasStable)}
							</div>
							<p className="mt-1 truncate font-mono text-xs font-medium">{signals.canvasHash}</p>
						</div>
						<div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2">
							<div className="flex items-center justify-between gap-2">
								<span className="text-[10px] font-medium text-muted-foreground uppercase">{c.webgl}</span>
								{pill(signals.webglOk)}
							</div>
							<p className="mt-1 truncate font-mono text-xs font-medium">{signals.webglRenderer}</p>
						</div>
						<div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2">
							<span className="text-[10px] font-medium text-muted-foreground uppercase">{c.tz}</span>
							<p className="mt-1 truncate font-mono text-xs font-medium">{signals.timeZone} · {signals.language}</p>
						</div>
						<div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2">
							<div className="flex items-center justify-between gap-2">
								<span className="text-[10px] font-medium text-muted-foreground uppercase">{c.wd}</span>
								{pill(!signals.webdriver)}
							</div>
							<p className="mt-1 font-mono text-xs font-medium">{String(signals.webdriver)}</p>
						</div>
					</div>
				</div>
			)}

			{liveIp && (
				<div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-primary/8 px-3.5 py-2 text-xs" data-testid="quick-ip-row">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
						<span className="font-semibold text-foreground">IP: {liveIp.ip}</span>
						{liveIp.country && <span className="text-muted-foreground">{liveIp.country}</span>}
						{liveIp.type && <span className="text-primary uppercase">{liveIp.type}</span>}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{liveIp.score !== null && (
							<span className={cn("rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold", liveIp.score >= 70 ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400")}>
								{locale === "zh-cn" ? `纯净度 ${liveIp.score}/100` : `Purity ${liveIp.score}/100`}
							</span>
						)}
						{liveIp.tzMatch !== null && (
							<span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", liveIp.tzMatch ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400")}>
								{liveIp.tzMatch ? (locale === "zh-cn" ? "IP 与时区一致" : "TZ aligned") : (locale === "zh-cn" ? `时区偏差 (${liveIp.ipTz})` : `TZ mismatch (${liveIp.ipTz})`)}
							</span>
						)}
					</div>
				</div>
			)}
			<p className="mt-2.5 text-[11px] text-muted-foreground">{c.note}</p>
		</div>
	);
}
