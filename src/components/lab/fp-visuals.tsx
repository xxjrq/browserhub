"use client";

import { AlertTriangle, ChevronDown, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { DOTMAP } from "./fp-dotmap";
import type { AntiBotShield, CategoryScore, ContextSnapshot, DeductionItem, FullScanResult, MapPin } from "./fp-engine";

const STATUS_HEX: Record<string, string> = {
	ok: "#10b981",
	warn: "#f59e0b",
	fail: "#f43f5e",
	info: "#38bdf8"
};

function arcPoint(cx: number, cy: number, r: number, angleDeg: number): [number, number] {
	const rad = ((angleDeg - 90) * Math.PI) / 180;
	return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
	const [x0, y0] = arcPoint(cx, cy, r, a0);
	const [x1, y1] = arcPoint(cx, cy, r, a1);
	return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

const CAT_LABELS: Record<CategoryScore["key"], { zh: string; en: string }> = {
	network: { zh: "网络 & IP", en: "Network" },
	browser: { zh: "协议 & 语言", en: "Browser" },
	hardware: { zh: "硬件渲染", en: "Hardware" },
	automation: { zh: "反自动化", en: "Anti-Bot" },
	isolation: { zh: "跨线程隔离", en: "Isolation" }
};

export function SegmentedScoreRing({
	score,
	categories,
	zh,
	size = 196
}: {
	score: number;
	categories: CategoryScore[];
	zh: boolean;
	size?: number;
}) {
	const seg = 360 / Math.max(1, categories.length);
	const gap = 8;
	const tone = score >= 85 ? "text-emerald-400" : score >= 65 ? "text-amber-400" : "text-rose-400";
	const verdict = score >= 85
		? (zh ? "高度真实" : "Trustworthy")
		: score >= 65
			? (zh ? "存在冲突" : "Suspicious")
			: (zh ? "高危异常" : "High Risk");

	return (
		<div className="flex flex-col items-center gap-4">
			<div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
				<svg viewBox="0 0 200 200" className="h-full w-full drop-shadow-[0_0_24px_rgba(56,189,248,0.14)]" aria-label={`Authenticity score ${score} out of 100`}>
					<circle cx={100} cy={100} r={68} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} strokeDasharray="2 5" />
					{categories.map((cat, i) => {
						const a0 = i * seg + gap / 2;
						const a1 = (i + 1) * seg - gap / 2;
						const fillTo = a0 + (a1 - a0) * Math.max(0.04, Math.min(1, cat.score / 100));
						return (
							<g key={cat.key}>
								<path d={arcPath(100, 100, 84, a0, a1)} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={11} strokeLinecap="round" />
								<path d={arcPath(100, 100, 84, a0, fillTo)} fill="none" stroke={STATUS_HEX[cat.status]} strokeWidth={11} strokeLinecap="round" />
							</g>
						);
					})}
				</svg>
				<div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
					<span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{zh ? "真实度" : "SCORE"}</span>
					<span className={cn("font-mono text-5xl font-bold tracking-tight tabular-nums", tone)} data-testid="ip-purity-score">{score}</span>
					<span className={cn("mt-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold", score >= 85 ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-400" : score >= 65 ? "border-amber-500/40 bg-amber-500/12 text-amber-400" : "border-rose-500/40 bg-rose-500/12 text-rose-400")}>{verdict}</span>
				</div>
			</div>
			<div className="grid w-full gap-2">
				{categories.map(cat => (
					<div key={cat.key} className="space-y-1">
						<div className="flex items-center justify-between text-[11px]">
							<span className="text-muted-foreground">{zh ? CAT_LABELS[cat.key].zh : CAT_LABELS[cat.key].en}</span>
							<span className="font-mono font-semibold tabular-nums">{cat.score}</span>
						</div>
						<div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
							<div className="h-full rounded-full transition-all duration-500" style={{ width: `${cat.score}%`, backgroundColor: STATUS_HEX[cat.status] }} />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export function PuritySpeedometer({ score, label }: { score: number; label: string }) {
	const cx = 150;
	const cy = 148;
	const r = 118;
	const pt = (v: number, rr: number): [number, number] => {
		const a = Math.PI * (1 - v / 100);
		return [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
	};
	const arc = (v0: number, v1: number, rr: number) => {
		const p0 = pt(v0, rr);
		const p1 = pt(v1, rr);
		return `M${p0[0].toFixed(2)} ${p0[1].toFixed(2)}A${rr} ${rr} 0 0 1 ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
	};
	const zones: Array<[number, number, string]> = [
		[0, 30, "#f43f5e"],
		[30, 50, "#fb7185"],
		[50, 70, "#f59e0b"],
		[70, 85, "#38bdf8"],
		[85, 100, "#10b981"]
	];
	const clamped = Math.max(0, Math.min(100, score));
	const [mx, my] = pt(clamped, r);
	const dotColor = clamped >= 85 ? "#10b981" : clamped >= 70 ? "#38bdf8" : clamped >= 50 ? "#f59e0b" : "#f43f5e";

	return (
		<div className="relative mx-auto flex w-full max-w-[320px] flex-col items-center">
			<svg viewBox="0 0 300 170" className="w-full" aria-label={`IP purity ${clamped} out of 100`}>
				{zones.map(([a, b, col]) => (
					<g key={a}>
						<path d={arc(a + 0.8, b - 0.8, r)} stroke={col} strokeOpacity={0.2} strokeWidth={14} fill="none" strokeLinecap="round" />
						{clamped > a && (
							<path d={arc(a + 0.8, Math.min(clamped, b - 0.8), r)} stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" />
						)}
					</g>
				))}
				{Array.from({ length: 21 }, (_, idx) => {
					const t = idx * 5;
					const [x1, y1] = pt(t, r - 15);
					const [x2, y2] = pt(t, r - (t % 25 === 0 ? 25 : 20));
					return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={0.22} strokeWidth={t % 25 === 0 ? 1.5 : 1} />;
				})}
				<circle cx={mx} cy={my} r={9} fill="#070b14" stroke={dotColor} strokeWidth={3} />
			</svg>
			<div className="-mt-16 text-center">
				<p className="font-mono text-4xl font-bold tracking-tight tabular-nums" style={{ color: dotColor }}>{clamped}</p>
				<p className="mt-0.5 text-xs font-medium text-muted-foreground">{label}</p>
			</div>
		</div>
	);
}

export function GeoTelemetryMap({ pins, zh }: { pins: MapPin[]; zh: boolean }) {
	const proj = (lon: number, lat: number): [number, number] => [
		((lon + 180) / 360) * DOTMAP.W,
		((DOTMAP.LAT_MAX - lat) / (DOTMAP.LAT_MAX - DOTMAP.LAT_MIN)) * DOTMAP.H
	];

	return (
		<div className="relative overflow-hidden rounded-xl border border-border/80 bg-[#050912]">
			<div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2 text-[11px]">
				<span className="font-mono tracking-wider text-sky-400 uppercase">{zh ? "全球出口与时区一致性航线" : "Global Exit & Timezone Telemetry"}</span>
				<span className="font-mono text-slate-400">{pins.length} {zh ? "个锚点" : "anchors"}</span>
			</div>
			<svg viewBox={`0 0 ${DOTMAP.W} ${DOTMAP.H}`} className="block h-auto w-full" role="img" aria-label="World dotted telemetry map">
				<defs>
					<linearGradient id="bhScanBeam" x1="0" x2="1">
						<stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
						<stop offset="100%" stopColor="#38bdf8" stopOpacity="0.16" />
					</linearGradient>
				</defs>
				<path d={DOTMAP.d} stroke="rgba(148,163,184,0.28)" strokeWidth="3.2" strokeLinecap="round" fill="none" />
				<rect className="fp-scan-sweep" x={0} y={0} width={110} height={DOTMAP.H} fill="url(#bhScanBeam)" />
				{pins.length > 1 && (() => {
					const [ex, ey] = proj(pins[0].lon, pins[0].lat);
					return pins.slice(1).map(p => {
						const [qx, qy] = proj(p.lon, p.lat);
						const mx = (ex + qx) / 2;
						const my = Math.min(ey, qy) - Math.max(24, Math.abs(qx - ex) * 0.22);
						return (
							<path
								key={p.id}
								d={`M${ex.toFixed(1)} ${ey.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${qx.toFixed(1)} ${qy.toFixed(1)}`}
								fill="none"
								stroke={STATUS_HEX[p.status]}
								strokeWidth="1.8"
								strokeOpacity="0.82"
								strokeDasharray={p.status === "ok" ? undefined : "6 5"}
							/>
						);
					});
				})()}
				{pins.map((p, i) => {
					const [x, y] = proj(p.lon, p.lat);
					const col = STATUS_HEX[p.status];
					const anchor = x > DOTMAP.W * 0.72 ? "end" : x < DOTMAP.W * 0.25 ? "start" : "middle";
					const dx = anchor === "end" ? -10 : anchor === "start" ? 10 : 0;
					return (
						<g key={p.id}>
							<circle cx={x} cy={y} r={10} fill={col} className="fp-pulse-dot" style={{ animationDelay: `${i * 0.4}s` }} />
							<circle cx={x} cy={y} r={i === 0 ? 6.5 : 5} fill="#050912" stroke={col} strokeWidth={2.5} />
							{i === 0 && <circle cx={x} cy={y} r={2.2} fill={col} />}
							<text
								x={x + dx}
								y={y + (p.dy ?? -16)}
								textAnchor={anchor}
								fill="#e2e8f0"
								fontSize="13"
								fontWeight="600"
								fontFamily="ui-monospace, SFMono-Regular, monospace"
								paintOrder="stroke"
								stroke="#050912"
								strokeWidth="5"
								strokeLinejoin="round"
							>
								{p.label}
							</text>
						</g>
					);
				})}
			</svg>
		</div>
	);
}

export function HardwareSpecimens({ result, zh }: { result: FullScanResult; zh: boolean }) {
	const samples = result.audio.samples;
	const min = samples.length ? Math.min(...samples) : -1;
	const max = samples.length ? Math.max(...samples) : 1;
	const span = max - min || 1;

	return (
		<div className="grid gap-3 md:grid-cols-3">
			<div className="bento-card rounded-xl p-4">
				<div className="flex items-center justify-between gap-2 text-xs">
					<span className="font-semibold">Canvas 2D</span>
					<span className={cn("rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold", result.canvas.noisyPixels === 0 && result.canvas.stable ? "bg-emerald-500/12 text-emerald-400" : "bg-amber-500/12 text-amber-400")}>
						{result.canvas.noisyPixels === 0 ? (zh ? "0 噪点" : "0 noise px") : `${result.canvas.noisyPixels} px`}
					</span>
				</div>
				<div className="mt-3 overflow-hidden rounded-lg border border-border/70 bg-[#050912]">
					{result.canvas.dataUrl
						// eslint-disable-next-line @next/next/no-img-element
						? <img src={result.canvas.dataUrl} alt="Live Canvas 2D fingerprint specimen" className="block h-24 w-full object-contain" />
						: <div className="flex h-24 items-center justify-center font-mono text-xs text-muted-foreground">unavailable</div>}
				</div>
				<p className="mt-2 font-mono text-[11px] text-muted-foreground">Hash: <span className="text-foreground">{result.canvas.hash1}</span> / {result.canvas.hash2}</p>
			</div>

			<div className="bento-card rounded-xl p-4">
				<div className="flex items-center justify-between gap-2 text-xs">
					<span className="font-semibold">{result.webgl.isWebGL2 ? "WebGL2 3D" : "WebGL 3D"}</span>
					<span className={cn("rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold", !result.webgl.softwareRenderer ? "bg-emerald-500/12 text-emerald-400" : "bg-amber-500/12 text-amber-400")}>
						{result.webgl.softwareRenderer ? "Software" : (result.webgl.hwAccelerated ? "HW GPU" : "Masked")}
					</span>
				</div>
				<div className="mt-3 overflow-hidden rounded-lg border border-border/70 bg-[#050912]">
					{result.webgl.dataUrl
						// eslint-disable-next-line @next/next/no-img-element
						? <img src={result.webgl.dataUrl} alt="Live WebGL 3D shader specimen" className="block h-24 w-full object-contain" />
						: <div className="flex h-24 items-center justify-center font-mono text-xs text-muted-foreground">unavailable</div>}
				</div>
				<p className="mt-2 truncate font-mono text-[11px] text-muted-foreground" title={result.webgl.renderer}>
					CRC: <span className="text-foreground">{result.webgl.checksum}</span> · {result.webgl.extensionsCount} ext
				</p>
			</div>

			<div className="bento-card rounded-xl p-4">
				<div className="flex items-center justify-between gap-2 text-xs">
					<span className="font-semibold">AudioContext</span>
					<span className={cn("rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold", result.audio.stable ? "bg-emerald-500/12 text-emerald-400" : "bg-amber-500/12 text-amber-400")}>
						{result.audio.stable ? (zh ? "双次一致" : "Stable") : (zh ? "随机波动" : "Unstable")}
					</span>
				</div>
				<div className="mt-3 flex h-24 items-end justify-center overflow-hidden rounded-lg border border-border/70 bg-[#050912] p-2">
					{samples.length ? (
						<svg viewBox="0 0 256 72" className="h-full w-full" preserveAspectRatio="none" aria-label="Live audio fingerprint waveform">
							{samples.map((v, idx) => {
								const norm = (v - min) / span;
								const h = Math.max(4, norm * 62);
								return <rect key={idx} x={idx * 4 + 0.5} y={70 - h} width={2.8} height={h} rx={1} fill={idx % 2 === 0 ? "#38bdf8" : "#818cf8"} fillOpacity={0.9} />;
							})}
						</svg>
					) : (
						<span className="font-mono text-xs text-muted-foreground">unavailable</span>
					)}
				</div>
				<p className="mt-2 font-mono text-[11px] text-muted-foreground">Hash: <span className="text-foreground">{result.audio.hash1}</span> · {result.audio.sampleRate ?? "—"}Hz</p>
			</div>
		</div>
	);
}

export function ConflictDeductionList({ deductions, zh }: { deductions: DeductionItem[]; zh: boolean }) {
	if (!deductions.length) {
		return (
			<div className="bento-card flex items-center gap-3 rounded-xl border-emerald-500/30 bg-emerald-500/8 p-4 text-sm text-emerald-400">
				<ShieldCheck className="h-5 w-5 shrink-0" />
				<span>{zh ? "未发现明显冲突项：网络出口、时区、硬件渲染、原型链与跨线程上下文均保持自洽。" : "No conflicts detected across exit IP, timezone, hardware rendering, prototype chain, or worker contexts."}</span>
			</div>
		);
	}
	return (
		<div className="space-y-2.5">
			{deductions.map((d, idx) => (
				<details key={d.id} open={idx < 2} className={cn("bento-card group rounded-xl border", d.severity === "fail" ? "border-rose-500/35" : "border-amber-500/35")}>
					<summary className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-left">
						<div className="flex min-w-0 items-center gap-2.5">
							{d.severity === "fail" ? <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" /> : <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />}
							<span className="text-sm font-semibold">{zh ? d.titleZh : d.titleEn}</span>
						</div>
						<div className="flex items-center gap-2">
							<span className={cn("rounded-full px-2 py-0.5 font-mono text-[11px] font-bold", d.severity === "fail" ? "bg-rose-500/15 text-rose-400" : "bg-amber-500/15 text-amber-400")}>-{d.weight}</span>
							<ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
						</div>
					</summary>
					<div className="border-t border-border/70 px-4 py-3 text-xs">
						<div className="flex flex-wrap items-center gap-2 font-mono">
							<code className="rounded-md bg-rose-500/15 px-2 py-0.5 text-rose-300">{d.left}</code>
							<span className="font-bold text-muted-foreground">{d.op}</span>
							<code className="rounded-md bg-muted px-2 py-0.5 text-foreground">{d.right}</code>
						</div>
						<p className="mt-2.5 leading-5 text-muted-foreground">{zh ? d.whyZh : d.whyEn}</p>
						<div className="mt-2.5 grid gap-1.5 rounded-lg border border-border/60 bg-background/60 p-2.5 font-mono text-[11px]">
							{d.evidence.map(([k, v]) => (
								<div key={k} className="flex flex-wrap justify-between gap-2">
									<span className="text-muted-foreground">{k}</span>
									<span className="break-all text-foreground">{v}</span>
								</div>
							))}
						</div>
					</div>
				</details>
			))}
		</div>
	);
}

export function AntiBotShieldGrid({ shields, zh }: { shields: AntiBotShield[]; zh: boolean }) {
	return (
		<div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
			{shields.map(s => (
				<div key={s.id} className={cn("bento-card rounded-xl p-3.5", s.status === "fail" ? "border-rose-500/40" : s.status === "warn" ? "border-amber-500/35" : "")}>
					<div className="flex items-center justify-between gap-2">
						<span className="text-xs font-semibold">{zh ? s.labelZh : s.labelEn}</span>
						<span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase", s.status === "ok" ? "bg-emerald-500/12 text-emerald-400" : s.status === "warn" ? "bg-amber-500/12 text-amber-400" : "bg-rose-500/15 text-rose-400")}>
							{s.status === "ok" ? <ShieldCheck className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
							{s.status}
						</span>
					</div>
					<p className="mt-1.5 break-all font-mono text-[11px] text-muted-foreground">{s.detail}</p>
					<p className="mt-1 font-mono text-[10px] tracking-wider text-primary/80 uppercase">{s.group}</p>
				</div>
			))}
		</div>
	);
}

export function ContextIsolationMatrix({ contexts, mismatches, zh }: { contexts: ContextSnapshot[]; mismatches: string[]; zh: boolean }) {
	const rows: Array<{ key: keyof ContextSnapshot; label: string }> = [
		{ key: "platform", label: "platform" },
		{ key: "timeZone", label: "timeZone" },
		{ key: "languages", label: "languages" },
		{ key: "cpuCores", label: "CPU cores" },
		{ key: "deviceMemory", label: "deviceMemory" },
		{ key: "webdriver", label: "webdriver" },
		{ key: "glRenderer", label: "WebGL GPU" }
	];
	return (
		<div className="bento-card overflow-hidden rounded-xl">
			<div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
				<p className="text-xs font-semibold">{zh ? "5 执行上下文隔离一致性矩阵（Window / Worker / SharedWorker / Iframe / Sandbox）" : "5-Context Isolation Matrix (Window / Worker / SharedWorker / Iframe / Sandbox)"}</p>
				<span className={cn("rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold", mismatches.length ? "bg-rose-500/15 text-rose-400" : "bg-emerald-500/12 text-emerald-400")}>
					{mismatches.length ? `${mismatches.length} mismatch` : (zh ? "全部一致" : "All synced")}
				</span>
			</div>
			<div className="overflow-x-auto">
				<table className="w-full min-w-[680px] text-left font-mono text-[11px]">
					<thead className="bg-muted/40 text-muted-foreground">
						<tr>
							<th className="px-3.5 py-2.5 font-medium">Signal</th>
							{contexts.map(c => (
								<th key={c.name} className="px-3 py-2.5 font-medium">
									{c.name}
									{!c.available && <span className="ml-1 text-[9px] opacity-60">(n/a)</span>}
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y divide-border/60">
						{rows.map(r => {
							const bad = mismatches.includes(r.key);
							return (
								<tr key={r.key} className={bad ? "bg-rose-500/8" : undefined}>
									<td className="px-3.5 py-2 font-semibold text-foreground">{r.label}</td>
									{contexts.map(c => (
										<td key={c.name} className={cn("max-w-[160px] truncate px-3 py-2", bad ? "text-rose-300" : "text-muted-foreground")} title={String(c[r.key])}>
											{String(c[r.key])}
										</td>
									))}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
}
