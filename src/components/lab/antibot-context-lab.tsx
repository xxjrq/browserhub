"use client";

import { Cpu, ShieldCheck, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import type { FullScanResult } from "./fp-engine";
import { AntiBotShieldGrid, ContextIsolationMatrix } from "./fp-visuals";

export function AntiBotContextLab({ result, locale = "en" }: { result: FullScanResult; locale?: Locale }) {
	const zh = locale === "zh-cn";
	const passed = result.botShields.filter(s => s.status === "ok").length;
	const failed = result.botShields.filter(s => s.status === "fail").length;
	const chromeRange = result.browser.chromeRange;

	return (
		<div className="space-y-4" data-lab="antibot">
			<div className="grid gap-3 md:grid-cols-3">
				<div className="bento-card rounded-xl p-4">
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<ShieldCheck className="h-4 w-4 text-primary" />
						<span>{zh ? "反自动化护盾通过率" : "Anti-Bot Shield Pass Rate"}</span>
					</div>
					<p className="mt-2 font-mono text-2xl font-bold tabular-nums">
						{passed} / {result.botShields.length}
						{failed > 0 && <span className="ml-2 text-xs font-medium text-rose-400">{failed} fail</span>}
					</p>
				</div>
				<div className="bento-card rounded-xl p-4">
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<Layers className="h-4 w-4 text-primary" />
						<span>{zh ? "跨上下文隔离检测" : "Cross-Context Parity"}</span>
					</div>
					<p className={cn("mt-2 font-mono text-2xl font-bold tabular-nums", result.contextMismatches.length ? "text-rose-400" : "text-emerald-400")}>
						{result.contextMismatches.length ? `${result.contextMismatches.length} drift` : (zh ? "完全同步" : "Synced")}
					</p>
				</div>
				<div className="bento-card rounded-xl p-4">
					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<Cpu className="h-4 w-4 text-primary" />
						<span>{zh ? "真实 JS 内核版本反推" : "JS Engine Version Probe"}</span>
					</div>
					<p className="mt-2 font-mono text-lg font-bold">
						{result.browser.engine}
						{chromeRange && <span className="ml-2 text-xs font-normal text-muted-foreground">API {chromeRange.minVer}–{chromeRange.maxVer}</span>}
					</p>
				</div>
			</div>

			<div>
				<h3 className="mb-2.5 text-sm font-semibold">{zh ? "12 项 CreepJS / CDP / Brotector 深度压力测试" : "12 CreepJS / CDP / Brotector Stress Tests"}</h3>
				<AntiBotShieldGrid shields={result.botShields} zh={zh} />
			</div>

			<ContextIsolationMatrix contexts={result.contexts} mismatches={result.contextMismatches} zh={zh} />
		</div>
	);
}
