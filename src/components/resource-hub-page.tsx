"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ExternalLink, Search, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { resourceHubCategories, resourceHubCopy } from "@/data/resource-hub";
import { contentPath, localePath, type Locale } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

export function ResourceHubPage({ locale = "en" }: { locale?: Locale }) {
	const copy = resourceHubCopy[locale] ?? resourceHubCopy.en;
	const [query, setQuery] = useState("");
	const [activeCat, setActiveCat] = useState<string>("all");

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return resourceHubCategories
			.filter(cat => activeCat === "all" || cat.id === activeCat)
			.map(cat => {
				if (!q) return cat;
				const catHit = (cat.title[locale] ?? cat.title.en).toLowerCase().includes(q) || (cat.subtitle[locale] ?? cat.subtitle.en).toLowerCase().includes(q);
				if (catHit) return cat;
				const items = cat.items.filter(item =>
					item.name.toLowerCase().includes(q) ||
					(item.summary[locale] ?? item.summary.en).toLowerCase().includes(q) ||
					(item.badge[locale] ?? item.badge.en).toLowerCase().includes(q) ||
					(item.verificationNote[locale] ?? item.verificationNote.en).toLowerCase().includes(q)
				);
				return { ...cat, items };
			})
			.filter(cat => cat.items.length > 0);
	}, [activeCat, locale, query]);

	const resolveHref = (item: (typeof resourceHubCategories)[number]["items"][number]) => {
		if (item.external) return item.href;
		if (item.href.startsWith("guides/")) return contentPath(locale, item.href);
		return item.internalLocaleAware ? localePath(locale, item.href) : `/${item.href}/`;
	};

	const ctaHref = `https://www.ebrower.com/?utm_source=browserhub&utm_medium=resources_hub&utm_campaign=resources_${locale}`;

	return (
		<article className="mx-auto max-w-6xl" data-resource-hub="true">
			<header className="mb-8">
				<p className="eyebrow inline-flex items-center gap-2 text-primary">
					<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
					{copy.eyebrow}
				</p>
				<h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{copy.h1}</h1>
				<p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{copy.description}</p>
				<p className="mt-4 rounded-xl border border-border/80 bg-card/70 px-4 py-3 text-xs leading-6 text-muted-foreground">
					{copy.disclosure}
				</p>
			</header>

			{/* Search & Anchor Filter */}
			<div className="mb-8 space-y-3">
				<div className="relative max-w-xl">
					<Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
					<input
						type="search"
						value={query}
						onChange={e => setQuery(e.target.value)}
						placeholder={copy.searchPlaceholder}
						aria-label={copy.searchPlaceholder}
						className="h-11 w-full rounded-xl border border-border/80 bg-card pr-4 pl-10 text-sm outline-none focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/20"
					/>
				</div>
				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						onClick={() => setActiveCat("all")}
						className={cn(
							"rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
							activeCat === "all" ? "border-primary/60 bg-primary/15 text-primary" : "border-border/80 bg-card text-muted-foreground hover:text-foreground"
						)}
					>
						{copy.filterAll}
					</button>
					{resourceHubCategories.map(cat => (
						<button
							key={cat.id}
							type="button"
							onClick={() => setActiveCat(cat.id)}
							className={cn(
								"rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
								activeCat === cat.id ? "border-primary/60 bg-primary/15 text-primary" : "border-border/80 bg-card text-muted-foreground hover:text-foreground"
							)}
						>
							{cat.title[locale] ?? cat.title.en}
						</button>
					))}
				</div>
			</div>

			{/* 6 Sections */}
			{filtered.length === 0 ? (
				<div className="rounded-xl border border-dashed border-border/80 bg-card/50 px-6 py-12 text-center text-sm text-muted-foreground">
					{copy.noMatch}
				</div>
			) : (
				<div className="space-y-12">
					{filtered.map(cat => (
						<section key={cat.id} id={cat.id} className="scroll-mt-20">
							<div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-border/70 pb-3">
								<div>
									<h2 className="text-xl font-semibold tracking-tight">{cat.title[locale] ?? cat.title.en}</h2>
									<p className="mt-1 text-sm text-muted-foreground">{cat.subtitle[locale] ?? cat.subtitle.en}</p>
								</div>
								<span className="font-mono text-xs text-muted-foreground">{cat.items.length}</span>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
								{cat.items.map(item => {
									const href = resolveHref(item);
									const body = (
										<>
											<span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium text-primary">
												{item.badge[locale] ?? item.badge.en}
											</span>
											<h3 className="mt-2.5 text-sm font-semibold tracking-tight text-foreground group-hover:text-primary">{item.name}</h3>
											<p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{item.summary[locale] ?? item.summary.en}</p>
											<p className="mt-3 border-t border-border/60 pt-2.5 font-mono text-[11px] text-muted-foreground/85">{item.verificationNote[locale] ?? item.verificationNote.en}</p>
											<span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
												{item.external ? copy.visitLabel : copy.openToolLabel}
												{item.external ? <ExternalLink className="h-3 w-3" aria-hidden="true" /> : <ArrowRight className="h-3 w-3" aria-hidden="true" />}
											</span>
										</>
									);
									return item.external ? (
										<a key={item.id} href={href} target="_blank" rel="noopener noreferrer" className="bento-card group flex h-full flex-col rounded-xl p-4 transition-colors hover:border-primary/50">
											{body}
										</a>
									) : (
										<Link key={item.id} href={href} className="bento-card group flex h-full flex-col rounded-xl p-4 transition-colors hover:border-primary/50">
											{body}
										</Link>
									);
								})}
							</div>

							<div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-xs">
								<p className="flex items-center gap-1.5 font-semibold text-amber-400">
									<AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
									{cat.pitfallsTitle[locale] ?? cat.pitfallsTitle.en}
								</p>
								<ul className="mt-2 grid grid-cols-1 gap-1.5 text-muted-foreground sm:grid-cols-3">
									{(cat.pitfalls[locale] ?? cat.pitfalls.en).map(tip => (
										<li key={tip} className="leading-5">• {tip}</li>
									))}
								</ul>
							</div>
						</section>
					))}
				</div>
			)}

			{/* Single Primary CTA */}
			<section className="mt-12 rounded-2xl border border-primary/30 bg-primary/[0.07] p-5 sm:p-6">
				<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
					<div className="min-w-0 flex-1 space-y-1.5">
						<span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
							<ShieldCheck className="h-3 w-3" aria-hidden="true" />
							{copy.ctaBadge}
						</span>
						<p className="text-base font-semibold text-foreground">{copy.ctaTitle}</p>
						<p className="text-xs leading-6 text-muted-foreground">{copy.ctaBody}</p>
						<p className="text-[11px] text-muted-foreground/80">{copy.ctaDisclosure}</p>
					</div>
					<div className="flex shrink-0 flex-wrap items-center gap-2">
						<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
							{copy.ctaSecondary}
						</Link>
						<a
							href={ctaHref}
							target="_blank"
							rel="noopener noreferrer"
							data-tool-cta="true"
							data-tool-slug="resources-hub"
							className={cn(buttonVariants({ size: "sm" }), "h-9 text-xs font-semibold")}
						>
							{copy.ctaPrimary}
							<ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
						</a>
					</div>
				</div>
			</section>

			{/* FAQ */}
			<section className="mt-12 border-t pt-8" id="faq">
				<h2 className="text-xl font-semibold">{copy.faqHeading}</h2>
				<dl className="mt-4 divide-y">
					{copy.faq.map(row => (
						<div key={row.question} className="py-4">
							<dt className="font-semibold">{row.question}</dt>
							<dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.answer}</dd>
						</div>
					))}
				</dl>
			</section>
		</article>
	);
}
