"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Download, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";
import { runFullDiagnostic, type FullScanResult } from "./fp-engine";
import { AntiBotContextLab } from "./antibot-context-lab";
import { ToolResultCta } from "./tool-result-cta";

type LieCheck = {
	id: string;
	api: string;
	category: string;
	status: "ok" | "warn" | "fail";
	reason: string;
};

function inspectNativeFn(label: string, category: string, fn: unknown, expectedName?: string): LieCheck {
	if (typeof fn !== "function") {
		return { id: label, api: label, category, status: "warn", reason: "Unavailable in this browser" };
	}
	try {
		const src = Function.prototype.toString.call(fn);
		const isNative = /\{\s*\[native code\]\s*\}/.test(src);
		const nameMatch = !expectedName || !fn.name || fn.name === expectedName;
		if (!isNative) {
			return { id: label, api: label, category, status: "fail", reason: "Non-native wrapper detected via Function.prototype.toString" };
		}
		if (!nameMatch) {
			return { id: label, api: label, category, status: "warn", reason: `Unexpected function name: ${fn.name}` };
		}
		// Detect own-property toString override (common anti-detect spoofing mistake)
		if (Object.prototype.hasOwnProperty.call(fn, "toString")) {
			return { id: label, api: label, category, status: "fail", reason: "Custom own toString property detected" };
		}
		// Detect prototype property on native method (native methods lack .prototype)
		if ("prototype" in fn && (fn as { prototype?: unknown }).prototype !== undefined) {
			return { id: label, api: label, category, status: "fail", reason: "Non-native function exposes .prototype" };
		}
		return { id: label, api: label, category, status: "ok", reason: "Native code & descriptor intact" };
	} catch {
		return { id: label, api: label, category, status: "warn", reason: "toString trap threw an exception" };
	}
}

function inspectGetter(label: string, category: string, proto: object | undefined, prop: string): LieCheck {
	if (!proto) return { id: label, api: label, category, status: "warn", reason: "Prototype unavailable" };
	try {
		const desc = Object.getOwnPropertyDescriptor(proto, prop);
		if (!desc) return { id: label, api: label, category, status: "warn", reason: "Property descriptor missing on prototype" };
		if (typeof desc.get !== "function") {
			return { id: label, api: label, category, status: "warn", reason: "Replaced with static value descriptor" };
		}
		const src = Function.prototype.toString.call(desc.get);
		if (!/\{\s*\[native code\]\s*\}/.test(src)) {
			return { id: label, api: label, category, status: "fail", reason: "Getter overridden with JS hook" };
		}
		if (Object.prototype.hasOwnProperty.call(desc.get, "toString")) {
			return { id: label, api: label, category, status: "fail", reason: "Getter has custom own toString override" };
		}
		// Calling getter directly on prototype should throw TypeError (Illegal invocation) in real browsers
		let threw = false;
		try {
			desc.get.call(proto);
		} catch {
			threw = true;
		}
		if (!threw) {
			return { id: label, api: label, category, status: "fail", reason: "Illegal invocation check bypassed on prototype" };
		}
		return { id: label, api: label, category, status: "ok", reason: "Native getter & Illegal invocation intact" };
	} catch {
		return { id: label, api: label, category, status: "warn", reason: "Descriptor inspection blocked" };
	}
}

function runLieAudit(): LieCheck[] {
	const checks: LieCheck[] = [];
	checks.push(inspectNativeFn("HTMLCanvasElement.prototype.toDataURL", "Canvas", HTMLCanvasElement?.prototype?.toDataURL, "toDataURL"));
	checks.push(inspectNativeFn("CanvasRenderingContext2D.prototype.getImageData", "Canvas", CanvasRenderingContext2D?.prototype?.getImageData, "getImageData"));
	checks.push(inspectNativeFn("WebGLRenderingContext.prototype.getParameter", "WebGL", typeof WebGLRenderingContext !== "undefined" ? WebGLRenderingContext.prototype?.getParameter : undefined, "getParameter"));
	checks.push(inspectNativeFn("WebGL2RenderingContext.prototype.getParameter", "WebGL2", typeof WebGL2RenderingContext !== "undefined" ? WebGL2RenderingContext.prototype?.getParameter : undefined, "getParameter"));
	checks.push(inspectNativeFn("AudioBuffer.prototype.getChannelData", "Audio", typeof AudioBuffer !== "undefined" ? AudioBuffer.prototype?.getChannelData : undefined, "getChannelData"));
	checks.push(inspectNativeFn("Intl.DateTimeFormat.prototype.resolvedOptions", "Timezone", Intl?.DateTimeFormat?.prototype?.resolvedOptions, "resolvedOptions"));
	checks.push(inspectGetter("Navigator.prototype.webdriver", "Automation", typeof Navigator !== "undefined" ? Navigator.prototype : undefined, "webdriver"));
	checks.push(inspectGetter("Navigator.prototype.languages", "Locale", typeof Navigator !== "undefined" ? Navigator.prototype : undefined, "languages"));
	checks.push(inspectGetter("Navigator.prototype.hardwareConcurrency", "Hardware", typeof Navigator !== "undefined" ? Navigator.prototype : undefined, "hardwareConcurrency"));
	checks.push(inspectGetter("Navigator.prototype.userAgent", "UA", typeof Navigator !== "undefined" ? Navigator.prototype : undefined, "userAgent"));
	return checks;
}

const LIE_HEADINGS: Record<Locale, string> = {
	"zh-cn": "核心 API 原型篡改与测谎审计（toDataURL / getParameter / Descriptor）",
	en: "Prototype Tamper & Lie Audit (toDataURL / getParameter / Descriptors)",
	ja: "主要 API プロトタイプ改ざん＆嘘検出監査（toDataURL / getParameter）",
	ko: "핵심 API 프로토타입 변조 및 거짓 탐지 감사 (toDataURL / getParameter)",
	es: "Auditoría de manipulación de prototipos (toDataURL / getParameter)",
	pt: "Auditoria de adulteração de protótipos (toDataURL / getParameter)",
	ru: "Аудит подмены прототипов API (toDataURL / getParameter)"
};

export function CreepjsAlternativeLab({ locale = "en" }: { locale?: Locale }) {
	const zh = locale === "zh-cn";
	const [scanning, setScanning] = useState(true);
	const [lies, setLies] = useState<LieCheck[]>([]);
	const [result, setResult] = useState<FullScanResult | null>(null);
	const [copied, setCopied] = useState<"json" | "md" | null>(null);

	const execute = useCallback(async (isManual = false) => {
		setScanning(true);
		if (isManual) trackToolRun("creepjs-alternative", locale);
		const lieRes = runLieAudit();
		setLies(lieRes);
		const full = await runFullDiagnostic();
		setResult(full);
		setScanning(false);
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void execute(false); }, 40);
		return () => window.clearTimeout(id);
	}, [execute]);

	const tamperedCount = lies.filter(l => l.status === "fail").length;
	const warnCount = lies.filter(l => l.status === "warn").length;
	const okCount = lies.filter(l => l.status === "ok").length;
	const botFailCount = result ? result.botShields.filter(b => b.status === "fail").length : 0;
	const ctxDriftCount = result ? result.contextMismatches.length : 0;
	const riskDetected = tamperedCount > 0 || botFailCount > 0 || ctxDriftCount > 0;

	const copyReport = async (kind: "json" | "md") => {
		const payload = {
			tool: "BrowserHub CreepJS Alternative (Lie & CDP Audit)",
			tamperedCount,
			warnCount,
			okCount,
			lies,
			botShields: result?.botShields ?? [],
			contextMismatches: result?.contextMismatches ?? [],
			visitorId: result?.visitorId ?? null
		};
		const text = kind === "json"
			? JSON.stringify(payload, null, 2)
			: [
				`# BrowserHub CreepJS Alternative Report`,
				`- Prototype Lie Checks: ${okCount} OK / ${warnCount} WARN / ${tamperedCount} TAMPERED`,
				`- Anti-Bot Shields Failed: ${botFailCount}`,
				`- Cross-Context Mismatches: ${ctxDriftCount}`,
				``,
				...lies.map(l => `- [${l.status.toUpperCase()}] ${l.api} — ${l.reason}`)
			].join("\n");
		try {
			await navigator.clipboard.writeText(text);
			trackCopyToolOutput("creepjs-alternative", kind, locale);
			setCopied(kind);
			window.setTimeout(() => setCopied(null), 1600);
		} catch {
			// clipboard restricted
		}
	};

	const downloadJson = () => {
		const payload = {
			tool: "BrowserHub CreepJS Alternative",
			lies,
			botShields: result?.botShields ?? [],
			contexts: result?.contexts ?? [],
			contextMismatches: result?.contextMismatches ?? []
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "browserhub-creepjs-audit.json";
		a.click();
		URL.revokeObjectURL(url);
		trackCopyToolOutput("creepjs-alternative", "download_json", locale);
	};

	return (
		<div className="space-y-4" data-lab="creepjs-alternative">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="flex flex-wrap items-center gap-2">
						<span className={cn(
							"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
							scanning ? "border-sky-500/35 bg-sky-500/10 text-sky-400" : riskDetected ? "border-rose-500/40 bg-rose-500/10 text-rose-400" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
						)}>
							{scanning ? <RefreshCw className="h-3 w-3 animate-spin" aria-hidden="true" /> : riskDetected ? <ShieldAlert className="h-3 w-3" aria-hidden="true" /> : <ShieldCheck className="h-3 w-3" aria-hidden="true" />}
							{scanning ? (zh ? "正在审计" : "Auditing") : riskDetected ? (zh ? "发现篡改/风险" : "Tamper / Drift") : (zh ? "原型完整" : "Native Intact")}
						</span>
						<span className="font-mono text-xs text-muted-foreground">
							{zh ? `原型校验: ${okCount} 正常 / ${warnCount} 提示 / ${tamperedCount} 篡改` : `Prototypes: ${okCount} OK / ${warnCount} Warn / ${tamperedCount} Tampered`}
						</span>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<button type="button" onClick={() => void copyReport("md")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{copied === "md" ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />}
							{copied === "md" ? (zh ? "已复制" : "Copied") : "MD"}
						</button>
						<button type="button" onClick={() => void copyReport("json")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{copied === "json" ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />}
							{copied === "json" ? (zh ? "已复制" : "Copied") : "JSON"}
						</button>
						<button type="button" onClick={downloadJson} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							<Download className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
							{zh ? "导出" : "Export"}
						</button>
						<button type="button" onClick={() => void execute(true)} disabled={scanning} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs font-semibold")}>
							<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", scanning && "animate-spin")} aria-hidden="true" />
							{zh ? "重新测谎" : "Re-audit"}
						</button>
					</div>
				</div>

				{/* Prototype Tamper Table */}
				<div className="mt-5">
					<h2 className="mb-3 text-sm font-semibold">
						{LIE_HEADINGS[locale] ?? LIE_HEADINGS.en}
					</h2>
					<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
						{lies.map(item => (
							<div
								key={item.id}
								data-testid="lie-check-item"
								className={cn(
									"min-w-0 rounded-xl border p-3.5 text-xs",
									item.status === "fail"
										? "border-rose-500/40 bg-rose-500/8"
										: item.status === "warn"
											? "border-amber-500/35 bg-amber-500/8"
											: "border-border/75 bg-background/55"
								)}
							>
								<div className="flex items-start justify-between gap-2">
									<div className="min-w-0">
										<p className="truncate font-mono text-[11px] font-semibold text-foreground">{item.api}</p>
										<p className="mt-1 text-[11px] text-muted-foreground">{item.reason}</p>
									</div>
									<span className={cn(
										"inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase",
										item.status === "fail"
											? "bg-rose-500/15 text-rose-400"
											: item.status === "warn"
												? "bg-amber-500/15 text-amber-400"
												: "bg-emerald-500/12 text-emerald-400"
									)}>
										{item.status === "fail" ? <AlertTriangle className="h-3 w-3" aria-hidden="true" /> : item.status === "ok" ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
										{item.status === "fail" ? "TAMPERED" : item.status === "warn" ? "WARN" : "PASS"}
									</span>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Brotector / CDP / Window-Worker-Iframe Matrix */}
				<div className="mt-6 border-t border-border/60 pt-5">
					{result ? (
						<AntiBotContextLab result={result} locale={locale} />
					) : (
						<div className="rounded-xl border border-dashed border-border/80 bg-background/40 px-4 py-8 text-center font-mono text-xs text-muted-foreground">
							{zh ? "正在并发运行 12 项 Brotector/CDP 护盾与 5 上下文隔离压力测试…" : "Running 12 Brotector/CDP probes and 5-context Worker/Iframe isolation checks…"}
						</div>
					)}
				</div>
			</section>

			<ToolResultCta slug="creepjs-alternative" locale={locale} riskDetected={riskDetected} />
		</div>
	);
}
