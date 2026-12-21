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
	"zh-cn": { badge: "实时检测 · 12 套离线库", heading: "当前浏览器与出口 IP 快检", cta: "进入 7 合 1 完整工具箱", canvas: "Canvas 稳定性", webgl: "WebGL 渲染器", tz: "时区 / 语言", wd: "自动化标志", ok: "正常", warn: "需留意", loading: "正在本机读取浏览器信号…", note: "本地 JS + 实时 /fpapi/ IP 纯净度检测，不留存任何结果" },
	en: { badge: "Live check · 12 offline DBs", heading: "Instant browser & IP purity check", cta: "Open full 7-tool lab", canvas: "Canvas", webgl: "WebGL GPU", tz: "Timezone / Lang", wd: "WebDriver", ok: "Consistent", warn: "Check", loading: "Reading local browser signals…", note: "Local JS signals + live /fpapi/ IP purity check; zero logs stored" },
	ja: { badge: "ローカル即時チェック", heading: "ブラウザ信号クイック診断", cta: "7 ツール診断ラボを開く", canvas: "Canvas", webgl: "WebGL GPU", tz: "タイムゾーン", wd: "WebDriver", ok: "一致", warn: "要確認", loading: "ローカル信号を取得中…", note: "アップロード不要・ブラウザ内で完結" },
	ko: { badge: "로컬 실시간 점검", heading: "브라우저 신호 빠른 진단", cta: "7종 진단 랩 열기", canvas: "Canvas", webgl: "WebGL GPU", tz: "시간대 / 언어", wd: "WebDriver", ok: "정상", warn: "확인", loading: "로컬 신호 확인 중…", note: "업로드 없음 · 브라우저 내 로컬 실행" },
	es: { badge: "Comprobación en vivo", heading: "Diagnóstico rápido del navegador", cta: "Abrir laboratorio (7 herramientas)", canvas: "Canvas", webgl: "WebGL GPU", tz: "Zona / Idioma", wd: "WebDriver", ok: "Coherente", warn: "Revisar", loading: "Leyendo señales locales…", note: "Señales locales + comprobación IP en vivo" },
	pt: { badge: "Teste ao vivo", heading: "Verificação rápida do navegador", cta: "Abrir laboratório (7 ferramentas)", canvas: "Canvas", webgl: "WebGL GPU", tz: "Fuso / Idioma", wd: "WebDriver", ok: "Consistente", warn: "Verificar", loading: "Lendo sinais locais…", note: "Sinais locais + verificação de IP ao vivo" },
	ru: { badge: "Онлайн-проверка", heading: "Быстрая диагностика браузера", cta: "Открыть лабораторию (7 инструментов)", canvas: "Canvas", webgl: "WebGL GPU", tz: "Часовой пояс", wd: "WebDriver", ok: "Совпадает", warn: "Проверить", loading: "Чтение локальных сигналов…", note: "Локальные сигналы и онлайн-проверка IP" }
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
			setSignals({
				canvasStable: h1 === h2,
				canvasHash: h1,
				webglOk: !isBadGpu,
				webglRenderer: renderer.length > 34 ? `${renderer.slice(0, 32)}…` : renderer,
				timeZone: localTz,
				language: navigator.language || "unknown",
				webdriver: Boolean(navigator.webdriver)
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

	const pill = (ok: boolean) => (
		<span className={cn(
			"inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
			ok ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/12 text-amber-700 dark:text-amber-400"
		)}>
			{ok ? <ShieldCheck className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
			{ok ? c.ok : c.warn}
		</span>
	);

	return (
		<div className="mx-auto mt-10 w-full max-w-4xl rounded-2xl border border-primary/25 bg-card/95 p-4 text-left shadow-[0_12px_36px_-22px_rgb(37_99_235/0.35)] sm:p-5" data-testid="quick-fp-banner">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
				<div className="flex flex-wrap items-center gap-2">
					<span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
						<Activity className="h-3 w-3" />
						{c.badge}
					</span>
					<span className="text-sm font-semibold tracking-tight">{c.heading}</span>
				</div>
				<Link href={`${localePath(locale, "tools")}#interactive-lab`} className={cn(buttonVariants({ size: "sm" }), "h-8 rounded-full px-3.5 text-xs")}>
					{c.cta}
					<ArrowRight className="ml-1.5 h-3.5 w-3.5" />
				</Link>
			</div>

			{!signals ? (
				<p className="pt-3 text-xs text-muted-foreground">{c.loading}</p>
			) : (
				<div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
					<div className="rounded-xl border bg-background px-3 py-2.5">
						<div className="flex items-center justify-between gap-2">
							<span className="text-[11px] font-medium text-muted-foreground">{c.canvas}</span>
							{pill(signals.canvasStable)}
						</div>
						<p className="mt-1 truncate font-mono text-xs font-medium">{signals.canvasHash}</p>
					</div>
					<div className="rounded-xl border bg-background px-3 py-2.5">
						<div className="flex items-center justify-between gap-2">
							<span className="text-[11px] font-medium text-muted-foreground">{c.webgl}</span>
							{pill(signals.webglOk)}
						</div>
						<p className="mt-1 truncate font-mono text-xs font-medium">{signals.webglRenderer}</p>
					</div>
					<div className="rounded-xl border bg-background px-3 py-2.5">
						<span className="text-[11px] font-medium text-muted-foreground">{c.tz}</span>
						<p className="mt-1 truncate font-mono text-xs font-medium">{signals.timeZone} · {signals.language}</p>
					</div>
					<div className="rounded-xl border bg-background px-3 py-2.5">
						<div className="flex items-center justify-between gap-2">
							<span className="text-[11px] font-medium text-muted-foreground">{c.wd}</span>
							{pill(!signals.webdriver)}
						</div>
						<p className="mt-1 font-mono text-xs font-medium">{String(signals.webdriver)}</p>
					</div>
				</div>
			)}
			{liveIp && (
				<div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-primary/5 px-3 py-2 text-xs" data-testid="quick-ip-row">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
						<span className="font-semibold text-foreground">IP: {liveIp.ip}</span>
						{liveIp.country && <span className="text-muted-foreground">{liveIp.country}</span>}
						{liveIp.type && <span className="uppercase text-muted-foreground">{liveIp.type}</span>}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{liveIp.score !== null && (
							<span className={cn(
								"rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold",
								liveIp.score >= 70 ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/12 text-amber-700 dark:text-amber-400"
							)}>
								{locale === "zh-cn" ? `纯净度 ${liveIp.score}/100` : `Purity ${liveIp.score}/100`}
							</span>
						)}
						{liveIp.tzMatch !== null && (
							<span className={cn(
								"rounded-full px-2 py-0.5 text-[11px] font-medium",
								liveIp.tzMatch ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/12 text-amber-700 dark:text-amber-400"
							)}>
								{liveIp.tzMatch
									? (locale === "zh-cn" ? "IP 与时区一致" : "TZ aligned")
									: (locale === "zh-cn" ? `时区偏差 (${liveIp.ipTz})` : `TZ mismatch (${liveIp.ipTz})`)}
							</span>
						)}
					</div>
				</div>
			)}
			<p className="mt-2.5 text-[11px] text-muted-foreground">{c.note}</p>
		</div>
	);
}
