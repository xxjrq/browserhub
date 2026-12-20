"use client";

import { useState } from "react";
import { Download, Search, AlertTriangle, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";

const OS_FONT_PROBES: Array<{ name: string; os: "Windows" | "macOS" | "Linux" }> = [
	{ name: "Segoe UI", os: "Windows" },
	{ name: "Calibri", os: "Windows" },
	{ name: "Consolas", os: "Windows" },
	{ name: "Cambria", os: "Windows" },
	{ name: "Microsoft YaHei", os: "Windows" },
	{ name: "Tahoma", os: "Windows" },
	{ name: "Bahnschrift", os: "Windows" },
	{ name: "Malgun Gothic", os: "Windows" },
	{ name: "PingFang SC", os: "macOS" },
	{ name: "Helvetica Neue", os: "macOS" },
	{ name: "Menlo", os: "macOS" },
	{ name: "Monaco", os: "macOS" },
	{ name: "Avenir Next", os: "macOS" },
	{ name: "SF Pro Text", os: "macOS" },
	{ name: "Hiragino Sans", os: "macOS" },
	{ name: "Apple Color Emoji", os: "macOS" },
	{ name: "Liberation Sans", os: "Linux" },
	{ name: "DejaVu Sans", os: "Linux" },
	{ name: "Ubuntu", os: "Linux" },
	{ name: "Noto Sans CJK SC", os: "Linux" },
	{ name: "Cantarell", os: "Linux" },
	{ name: "FreeSans", os: "Linux" },
	{ name: "Droid Sans", os: "Linux" },
	{ name: "WenQuanYi Micro Hei", os: "Linux" },
	{ name: "Fira Sans", os: "Linux" }
];

function detectInstalledFonts(): Array<{ name: string; os: "Windows" | "macOS" | "Linux" }> {
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	if (!ctx) return [];
	const baseFonts = ["monospace", "sans-serif", "serif"];
	const testText = "mmmmmmmmmmlli1234567890W@%";
	const size = "72px";
	const baselines = Object.fromEntries(baseFonts.map(base => {
		ctx.font = `${size} ${base}`;
		return [base, ctx.measureText(testText).width];
	}));
	return OS_FONT_PROBES.filter(probe => baseFonts.some(base => {
		ctx.font = `${size} "${probe.name}", ${base}`;
		return ctx.measureText(testText).width !== baselines[base];
	}));
}

export function FontStackLab({ locale = "en" }: { locale?: Locale }) {
	const zh = locale === "zh-cn";
	const [scanned, setScanned] = useState(false);
	const [detected, setDetected] = useState<Array<{ name: string; os: "Windows" | "macOS" | "Linux" }>>([]);
	const [platform, setPlatform] = useState("");

	const runScan = () => {
		setPlatform(navigator.platform || "unknown");
		setDetected(detectInstalledFonts());
		setScanned(true);
	};

	const counts = {
		Windows: detected.filter(f => f.os === "Windows").length,
		macOS: detected.filter(f => f.os === "macOS").length,
		Linux: detected.filter(f => f.os === "Linux").length
	};

	const platLower = platform.toLowerCase();
	const mismatch = scanned && (
		(/win/.test(platLower) && counts.macOS >= 2 && counts.Windows === 0) ||
		(/mac/.test(platLower) && counts.Windows >= 2 && counts.macOS === 0) ||
		(/linux/.test(platLower) && (counts.Windows >= 2 || counts.macOS >= 2))
	);

	const exportJson = () => {
		const blob = new Blob([JSON.stringify({ platform, counts, detected }, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "browserhub-font-stack-report.json";
		a.click();
		URL.revokeObjectURL(url);
	};

	return (
		<div className="rounded-2xl border bg-card p-5 sm:p-6" data-lab="fonts">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{zh ? "跨 OS 系统字体栈泄漏检测器" : "Cross-OS Font Stack Leak Tester"}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">
						{zh ? "通过本地 Canvas measureText 探测 25 种 Windows/macOS/Linux 标志字体，检查是否存在仅改 UA 造成的字体穿帮。" : "Uses local Canvas measureText to probe 25 Windows, macOS and Linux marker fonts and flag OS/UA mismatches."}
					</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<button type="button" onClick={runScan} className={cn(buttonVariants({ size: "sm" }))} data-testid="fonts-scan">
						<Search className="mr-1.5 h-3.5 w-3.5" />
						{zh ? "扫描本机标志字体" : "Scan Marker Fonts"}
					</button>
					<button type="button" onClick={exportJson} disabled={!scanned} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
						<Download className="mr-1.5 h-3.5 w-3.5" />
						{zh ? "导出 JSON" : "Export JSON"}
					</button>
				</div>
			</div>

			{scanned && (
				<div className="mt-4 space-y-3" data-testid="fonts-results">
					<div className={cn("flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium", mismatch ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300" : "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300")}>
						{mismatch ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <ShieldCheck className="h-4 w-4 shrink-0" />}
						<span>
							{zh
								? `Platform: ${platform} · 检出 ${detected.length}/25（Windows ${counts.Windows} / macOS ${counts.macOS} / Linux ${counts.Linux}）${mismatch ? " — 疑似跨系统字体冲突" : " — 未见明显跨系统冲突"}`
								: `Platform: ${platform} · Detected ${detected.length}/25 (Windows ${counts.Windows} / macOS ${counts.macOS} / Linux ${counts.Linux})${mismatch ? " — Possible OS font mismatch" : " — No obvious OS font conflict"}`}
						</span>
					</div>
					<div className="flex flex-wrap gap-2">
						{detected.map(f => (
							<span key={f.name} className="rounded-md border bg-background px-2.5 py-1 font-mono text-xs">{f.name} <span className="text-muted-foreground">({f.os})</span></span>
						))}
						{detected.length === 0 && <span className="text-xs text-muted-foreground">{zh ? "未命中任何标志字体（可能已启用字体隔离或处于精简环境）。" : "No marker fonts matched (strict font blocking or minimal container)."}</span>}
					</div>
				</div>
			)}
		</div>
	);
}
