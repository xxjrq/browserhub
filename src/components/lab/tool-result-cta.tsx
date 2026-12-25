"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { standaloneToolCopy, type StandaloneToolSlug } from "@/data/standalone-tools";
import { localePath, type Locale } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

export function ToolResultCta({
	slug,
	locale = "en",
	riskDetected = false
}: {
	slug: StandaloneToolSlug;
	locale?: Locale;
	riskDetected?: boolean;
}) {
	const { cta } = standaloneToolCopy(slug, locale);
	const href = `https://www.ebrower.com/?utm_source=browserhub&utm_medium=tool_result&utm_campaign=${slug}`;

	return (
		<div
			data-testid={`tool-result-cta-${slug}`}
			data-risk={riskDetected ? "true" : "false"}
			className={cn(
				"mt-4 rounded-xl border p-4 sm:p-5 transition-colors",
				riskDetected
					? "border-amber-500/35 bg-amber-500/8"
					: "border-primary/25 bg-primary/8"
			)}
		>
			<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div className="min-w-0 flex-1 space-y-1.5">
					<div className="flex flex-wrap items-center gap-2">
						<span
							className={cn(
								"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
								riskDetected
									? "border-amber-500/40 bg-amber-500/12 text-amber-400"
									: "border-primary/30 bg-primary/12 text-primary"
							)}
						>
							{riskDetected ? <AlertTriangle className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
							{riskDetected ? cta.badgeRisk : cta.badge}
						</span>
					</div>
					<p className="text-sm font-semibold text-foreground">
						{riskDetected ? cta.titleRisk : cta.titleNormal}
					</p>
					<p className="text-xs leading-5 text-muted-foreground">
						{riskDetected ? cta.bodyRisk : cta.bodyNormal}
					</p>
					<p className="text-[11px] text-muted-foreground/80">{cta.disclosure}</p>
				</div>
				<div className="flex shrink-0 flex-wrap items-center gap-2">
					<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
						{cta.secondaryLabel}
					</Link>
					<a
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						data-tool-cta="true"
						data-tool-slug={slug}
						className={cn(buttonVariants({ size: "sm" }), "h-9 text-xs font-semibold")}
					>
						{cta.primaryLabel}
						<ArrowRight className="ml-1.5 h-3.5 w-3.5" />
					</a>
				</div>
			</div>
		</div>
	);
}
