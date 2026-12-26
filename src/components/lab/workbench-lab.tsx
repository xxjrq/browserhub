"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, RefreshCw, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { contentPath, localePath, type Locale } from "@/lib/locale-ui";
import { runFullDiagnostic, type FullScanResult } from "./fp-engine";
import { ConflictDeductionList, GeoTelemetryMap, HardwareSpecimens, SegmentedScoreRing } from "./fp-visuals";
import { IpPurityLab } from "./ip-purity-lab";
import { AntiBotContextLab } from "./antibot-context-lab";
import { WebrtcLeakLab } from "./webrtc-leak-lab";
import { FontStackLab } from "./font-stack-lab";
import { ProxyCidrLab } from "./proxy-cidr-lab";
import { CookieConverterLab } from "./cookie-converter-lab";
import { Ja4TlsLab } from "./ja4-tls-lab";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";
import type { StandaloneToolSlug } from "@/data/standalone-tools";

type TabId = "overview" | "ip-purity" | "antibot" | "webrtc" | "fonts" | "proxy" | "cookie" | "ja4";

const TABS: Array<{ id: TabId; zh: string; en: string }> = [
	{ id: "overview", zh: "全景指挥台", en: "Overview" },
	{ id: "ip-purity", zh: "IP 纯净度", en: "IP Purity" },
	{ id: "antibot", zh: "反自动化 & 跨线程", en: "Anti-Bot & Workers" },
	{ id: "webrtc", zh: "WebRTC 泄漏", en: "WebRTC" },
	{ id: "fonts", zh: "字体栈", en: "Fonts" },
	{ id: "proxy", zh: "代理 /24", en: "Proxy /24" },
	{ id: "cookie", zh: "Cookie 转换", en: "Cookies" },
	{ id: "ja4", zh: "TLS & JA4", en: "TLS / JA4" }
];

export function WorkbenchLab({ locale = "en", defaultTab = "overview", standaloneSlug }: { locale?: Locale; defaultTab?: TabId; standaloneSlug?: StandaloneToolSlug }) {
	const zh = locale === "zh-cn";
	const [tab, setTab] = useState<TabId>(defaultTab);
	const [scanning, setScanning] = useState(true);
	const [result, setResult] = useState<FullScanResult | null>(null);
	const [copiedMd, setCopiedMd] = useState(false);

	const runScan = useCallback(async () => {
		setScanning(true);
		trackToolRun(standaloneSlug ?? "workbench-lab", locale);
		const data = await runFullDiagnostic();
		setResult(data);
		setScanning(false);
	}, [locale, standaloneSlug]);

	useEffect(() => {
		const id = window.setTimeout(() => { void runScan(); }, 40);
		return () => window.clearTimeout(id);
	}, [runScan]);

	const exportJson = () => {
		if (!result) return;
		const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `browserhub-report-${result.visitorId}.json`;
		a.click();
		URL.revokeObjectURL(url);
		trackCopyToolOutput(standaloneSlug ?? "workbench-lab", "download_json", locale);
	};

	const copyMarkdown = async () => {
		if (!result) return;
		const md = [
			`# BrowserHub Diagnostic Report (${result.visitorId})`,
			`- Score: **${result.score}/100**`,
			`- Exit IP: \`${result.exitIp ?? "n/a"}\` (${result.ipData?.type ?? "—"}, purity ${result.ipData?.purity?.score ?? "—"})`,
			`- Browser: ${result.browser.parsedName} ${result.browser.parsedMajor ?? ""} · ${result.browser.parsedOs} · ${result.browser.engine}`,
			`- Timezone: ${result.timezone.timeZone}`,
			`- Canvas: \`${result.canvas.hash1}\` (noisy pixels: ${result.canvas.noisyPixels})`,
			`- WebGL: \`${result.webgl.renderer}\` (CRC \`${result.webgl.checksum}\`)`,
			`- Conflicts: ${result.deductions.length}`
		].join("\n");
		await navigator.clipboard.writeText(md);
		trackCopyToolOutput(standaloneSlug ?? "workbench-lab", "markdown", locale);
		setCopiedMd(true);
		setTimeout(() => setCopiedMd(false), 1800);
	};

	const tileList = result ? [
		{ k: zh ? "出口 IP" : "Exit IP", v: result.exitIp || "Offline", s: result.ipData?.asn ? `AS${result.ipData.asn.number}` : "", st: result.ipData?.flags?.tor ? "fail" : result.ipData?.type === "hosting" ? "warn" : "ok" },
		{ k: zh ? "IP 纯净度" : "IP Purity", v: result.ipData?.purity ? `${result.ipData.purity.score}/100` : "—", s: result.ipData?.type || "", st: (result.ipData?.purity?.score ?? 100) >= 75 ? "ok" : "warn" },
		{ k: zh ? "WebRTC 泄漏" : "WebRTC", v: result.webrtc.blocked ? "Blocked" : result.webrtc.publicIps.filter(ip => ip !== result.exitIp).length ? "Leaked" : "Clean", s: `${result.webrtc.candidateCount} ICE`, st: result.webrtc.publicIps.filter(ip => ip !== result.exitIp).length && result.exitIp ? "fail" : "ok" },
		{ k: zh ? "时区一致" : "Timezone", v: result.timezone.timeZone || "—", s: result.timezone.tzOffsetMatch ? "Intl=Date" : "Offset drift", st: result.deductions.some(d => d.id === "tz.ip") ? "fail" : "ok" },
		{ k: zh ? "语言 / UA" : "Lang / OS", v: result.browser.language, s: result.browser.parsedOs, st: result.deductions.some(d => d.id === "lang.ip") ? "warn" : "ok" },
		{ k: zh ? "JS 内核" : "Engine", v: result.browser.engine, s: result.browser.chromeRange ? `API ${result.browser.chromeRange.minVer}–${result.browser.chromeRange.maxVer}` : result.browser.parsedName, st: result.deductions.some(d => d.id === "ua.engine") ? "warn" : "ok" },
		{ k: "Canvas 2D", v: result.canvas.hash1, s: `${result.canvas.noisyPixels} noise px`, st: result.canvas.noisyPixels > 0 || !result.canvas.stable ? "warn" : "ok" },
		{ k: "WebGL / GPU", v: result.webgl.softwareRenderer ? "Software" : "Hardware", s: result.webgl.checksum, st: result.webgl.softwareRenderer ? "warn" : "ok" },
		{ k: "WebGPU", v: result.webgpu.available ? (result.webgpu.vendor || "Active") : "Unavailable", s: result.webgpu.architecture || "", st: "info" },
		{ k: "Audio Hash", v: result.audio.hash1, s: result.audio.stable ? "Stable" : "Jitter", st: result.audio.stable ? "ok" : "warn" },
		{ k: zh ? "反自动化" : "Anti-Bot", v: `${result.botShields.filter(b => b.status === "ok").length}/${result.botShields.length}`, s: "CreepJS+CDP", st: result.botShields.some(b => b.status === "fail") ? "fail" : result.botShields.some(b => b.status === "warn") ? "warn" : "ok" },
		{ k: zh ? "跨线程隔离" : "Contexts", v: result.contextMismatches.length ? `${result.contextMismatches.length} drift` : "5 Synced", s: "Win/Wkr/Ifrm", st: result.contextMismatches.length ? "fail" : "ok" }
	] : [];

	const dotCls = (st: string) => st === "fail" ? "bg-rose-400" : st === "warn" ? "bg-amber-400" : st === "info" ? "bg-sky-400" : "bg-emerald-400";
	const workbenchRisk = Boolean(result && (result.score < 80 || result.deductions.length > 0 || result.botShields.some(b => b.status !== "ok") || result.contextMismatches.length > 0));

	return (
		<section id="interactive-lab" className="bento-card mb-12 scroll-mt-20 overflow-hidden rounded-2xl">
			{/* Top Command Bar */}
			<div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/35 px-4 py-3 sm:px-6">
				<div className="flex flex-wrap items-center gap-3">
					<span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
						<span className={cn("h-1.5 w-1.5 rounded-full bg-emerald-400", scanning && "animate-pulse")} />
						{scanning ? (zh ? "正在扫描" : "Scanning") : (zh ? "实时就绪" : "Live")}
					</span>
					<h2 className="text-sm font-semibold tracking-tight sm:text-base">
						{zh ? "BrowserHub 精密指纹与 IP 诊断指挥台" : "BrowserHub Fingerprint & IP Telemetry Suite"}
					</h2>
					{result && (
						<span className="hidden rounded-md border bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
							ID: {result.visitorId} · {result.elapsedMs}ms
						</span>
					)}
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<button type="button" onClick={runScan} disabled={scanning} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs")} data-testid="lab-rescan">
						<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", scanning && "animate-spin")} />
						{zh ? "重新扫描" : "Rescan"}
					</button>
					<button type="button" onClick={copyMarkdown} disabled={!result} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
						{copiedMd ? <Check className="mr-1 h-3.5 w-3.5" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
						{copiedMd ? (zh ? "已复制" : "Copied") : "MD"}
					</button>
					<button type="button" onClick={exportJson} disabled={!result} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
						<Download className="mr-1 h-3.5 w-3.5" />
						JSON
					</button>
				</div>
			</div>

			{/* Segmented Tab Strip */}
			<div className="flex flex-wrap items-center justify-between gap-3 border-b bg-background/40 px-4 py-2.5 sm:px-6">
				<div className="flex flex-wrap gap-1.5" role="tablist" aria-label={zh ? "诊断模块" : "Diagnostic modules"}>
					{TABS.map(item => (
						<button
							key={item.id}
							type="button"
							role="tab"
							aria-selected={tab === item.id}
							data-testid={`lab-tab-${item.id}`}
							onClick={() => setTab(item.id)}
							className={cn(
								"rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
								tab === item.id
									? "border-primary bg-primary text-primary-foreground shadow-[0_0_16px_-6px_var(--primary)]"
									: "border-transparent bg-muted/40 text-muted-foreground hover:border-border hover:text-foreground"
							)}
						>
							{zh ? item.zh : item.en}
						</button>
					))}
				</div>
				<div className="hidden items-center gap-3 text-[11px] xl:flex">
					<Link href={localePath(locale, "compare")} className="text-primary hover:underline">{zh ? "对比 36 款产品" : "Compare browsers"}</Link>
					<Link href={contentPath(locale, "guides/free-antidetect-browser-quotas-2026")} className="text-muted-foreground hover:text-foreground">{zh ? "免费额度" : "Free quotas"}</Link>
				</div>
			</div>

			<div className="p-4 sm:p-6">
				{tab === "overview" && (
					!result ? (
						<div className="flex min-h-[260px] flex-col items-center justify-center gap-3 text-center">
							<ShieldCheck className="h-8 w-8 animate-pulse text-primary" />
							<p className="font-mono text-xs text-muted-foreground">
								{zh ? "正在并发探测 11 套离线 IP 库、WebRTC、Canvas/WebGL/Audio、12 项反自动化与 5 大执行上下文…" : "Running 9-vector telemetry: 11 IP DBs, WebRTC, Canvas/WebGL/Audio, 12 anti-bot probes & 5 contexts…"}
							</p>
						</div>
					) : (
						<div className="space-y-5" data-lab="overview">
							{/* Hero Bento: Score Ring + World Map */}
							<div className="grid gap-4 lg:grid-cols-[290px_1fr]">
								<div className="bento-card flex flex-col justify-between rounded-xl p-5">
									<SegmentedScoreRing score={result.score} categories={result.categories} zh={zh} />
								</div>
								<div className="flex flex-col gap-3">
									<GeoTelemetryMap pins={result.pins} zh={zh} />
									<div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
										{tileList.slice(0, 4).map(t => (
											<div key={t.k} className="bento-card rounded-xl px-3 py-2.5">
												<div className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
													<span className={cn("h-1.5 w-1.5 rounded-full", dotCls(t.st))} />
													{t.k}
												</div>
												<p className="mt-1 truncate font-mono text-xs font-semibold">{t.v}</p>
												{t.s && <p className="truncate font-mono text-[10px] text-muted-foreground">{t.s}</p>}
											</div>
										))}
									</div>
								</div>
							</div>

							{/* Remaining 8 Bento Telemetry Tiles */}
							<div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
								{tileList.slice(4).map(t => (
									<div key={t.k} className="bento-card rounded-xl px-3.5 py-3">
										<div className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
											<span className={cn("h-1.5 w-1.5 rounded-full", dotCls(t.st))} />
											{t.k}
										</div>
										<p className="mt-1 truncate font-mono text-xs font-semibold">{t.v}</p>
										{t.s && <p className="truncate font-mono text-[10px] text-muted-foreground">{t.s}</p>}
									</div>
								))}
							</div>

							{/* Conflicts */}
							<div>
								<div className="mb-2.5 flex items-center justify-between gap-2">
									<h3 className="text-sm font-semibold">{zh ? `冲突诊断明细（${result.deductions.length} 项）` : `Discrepancy Findings (${result.deductions.length})`}</h3>
									<span className="font-mono text-[11px] text-muted-foreground">{zh ? "按严重程度排序" : "Sorted by impact"}</span>
								</div>
								<ConflictDeductionList deductions={result.deductions} zh={zh} />
							</div>

							{/* Real Hardware Specimens */}
							<div>
								<h3 className="mb-2.5 text-sm font-semibold">{zh ? "硬件渲染实拍与波形样本" : "Live Hardware Render Specimens"}</h3>
								<HardwareSpecimens result={result} zh={zh} />
							</div>

							{/* Conversion CTA */}
							{!standaloneSlug && (
								<div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/8 px-4 py-3.5 text-xs">
									<div>
										<p className="font-semibold text-foreground">{zh ? "希望一键让每个账号自动匹配独立指纹、时区、WebGL 与代理？" : "Want isolated fingerprints, timezone & proxy alignment per profile?"}</p>
										<p className="mt-0.5 text-muted-foreground">{zh ? "横向对比 36 款主流反检测浏览器，或体验永久免费 5 环境的 EasyBR。" : "Compare 36 anti-detect browsers side by side, or explore EasyBR with 5 free profiles."}</p>
									</div>
									<div className="flex flex-wrap gap-2">
										<button type="button" onClick={() => setTab("antibot")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{zh ? "查看 5 上下文矩阵" : "Inspect Workers"}</button>
										<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{zh ? "对比 36 款" : "Compare 36"}</Link>
										<Link href={localePath(locale, "browsers/easybr")} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs")}>
											{zh ? "免费体验 EasyBR" : "Explore EasyBR"} <ArrowRight className="ml-1 h-3 w-3" />
										</Link>
									</div>
								</div>
							)}
						</div>
					)
				)}

				{tab === "ip-purity" && <IpPurityLab locale={locale} />}
				{tab === "antibot" && result && <AntiBotContextLab result={result} locale={locale} />}
				{tab === "webrtc" && <WebrtcLeakLab locale={locale} />}
				{tab === "fonts" && <FontStackLab locale={locale} />}
				{tab === "proxy" && <ProxyCidrLab locale={locale} />}
				{tab === "cookie" && <CookieConverterLab locale={locale} />}
				{tab === "ja4" && <Ja4TlsLab locale={locale} />}
				{standaloneSlug && <ToolResultCta slug={standaloneSlug} locale={locale} riskDetected={workbenchRisk} />}
			</div>
		</section>
	);
}
