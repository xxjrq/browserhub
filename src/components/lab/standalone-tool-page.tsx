import Link from "next/link";
import { ArrowRight, Check, Radio, ShieldCheck, ArrowLeftRight, Lock, KeyRound, Globe, Radar, ShieldAlert } from "lucide-react";
import { SectionBody } from "@/components/section-body";
import { WebrtcLeakLab } from "@/components/lab/webrtc-leak-lab";
import { IpPurityLab } from "@/components/lab/ip-purity-lab";
import { CookieConverterLab } from "@/components/lab/cookie-converter-lab";
import { Ja4TlsLab } from "@/components/lab/ja4-tls-lab";
import { Totp2faLab } from "@/components/lab/totp-2fa-lab";
import { DnsLeakLab } from "@/components/lab/dns-leak-lab";
import { WorkbenchLab } from "@/components/lab/workbench-lab";
import { standaloneTools, type StandaloneToolDef } from "@/data/standalone-tools";
import { guides, technologies, tools } from "@/data/resources";
import { localizedGuideCopy } from "@/data/guide-translations";
import { contentPath, localePath, localizedResourceDescription, type Locale } from "@/lib/i18n";

function ToolEyebrowIcon({ slug }: { slug: StandaloneToolDef["slug"] }) {
	switch (slug) {
		case "webrtc-leak-test": return <Radio className="h-3.5 w-3.5" aria-hidden="true" />;
		case "ip-purity-check": return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
		case "cookie-converter": return <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />;
		case "ja4-fingerprint-lookup": return <Lock className="h-3.5 w-3.5" aria-hidden="true" />;
		case "2fa-authenticator": return <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />;
		case "dns-leak-test": return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
		case "whoer-alternative": return <Radar className="h-3.5 w-3.5" aria-hidden="true" />;
		case "iphey-alternative": return <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />;
		case "scamalytics-alternative": return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
	}
}

export function StandaloneToolPage({ tool, locale }: { tool: StandaloneToolDef; locale: Locale }) {
	const copy = tool.copy[locale] ?? tool.copy.en;

	const otherStandalone = standaloneTools
		.filter(item => item.slug !== tool.slug)
		.map(item => ({
			href: localePath(locale, `tools/${item.slug}`),
			title: (item.copy[locale] ?? item.copy.en).name,
			description: (item.copy[locale] ?? item.copy.en).shortDesc
		}));

	const relatedGuides = tool.relatedGuideSlugs
		.map(slug => guides.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof guides)[number] => Boolean(entry))
		.map(entry => ({
			href: contentPath(locale, `guides/${entry.slug}`),
			title: localizedGuideCopy(locale, entry.slug, entry).title,
			description: localizedResourceDescription(locale, "guides", entry)
		}));

	const relatedCatalogTools = tool.relatedToolSlugs
		.map(slug => tools.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof tools)[number] => Boolean(entry))
		.slice(0, 2)
		.map(entry => ({
			href: localePath(locale, `tools/${entry.slug}`),
			title: entry.name,
			description: localizedResourceDescription(locale, "tools", entry)
		}));

	const relatedSignals = tool.relatedFingerprintSlugs
		.map(slug => technologies.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof technologies)[number] => Boolean(entry))
		.slice(0, 1)
		.map(entry => ({
			href: localePath(locale, `fingerprint/${entry.slug}`),
			title: entry.name,
			description: localizedResourceDescription(locale, "fingerprint", entry)
		}));

	const relatedCards = [...otherStandalone, ...relatedGuides.slice(0, 2), ...relatedCatalogTools, ...relatedSignals].slice(0, 6);

	return (
		<article className="mx-auto max-w-6xl" data-standalone-tool={tool.slug}>
			<header className="mb-8">
				<p className="eyebrow inline-flex items-center gap-2 text-primary">
					<ToolEyebrowIcon slug={tool.slug} />
					{copy.eyebrow}
				</p>
				<h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{copy.h1}</h1>
				<p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{copy.description}</p>
			</header>

			<div className="mb-12">
				{tool.slug === "webrtc-leak-test" && <WebrtcLeakLab locale={locale} standaloneSlug="webrtc-leak-test" />}
				{tool.slug === "ip-purity-check" && <IpPurityLab locale={locale} standaloneSlug="ip-purity-check" />}
				{tool.slug === "cookie-converter" && <CookieConverterLab locale={locale} standaloneSlug="cookie-converter" />}
				{tool.slug === "ja4-fingerprint-lookup" && <Ja4TlsLab locale={locale} standaloneSlug="ja4-fingerprint-lookup" />}
				{tool.slug === "2fa-authenticator" && <Totp2faLab locale={locale} />}
				{tool.slug === "dns-leak-test" && <DnsLeakLab locale={locale} />}
				{tool.slug === "whoer-alternative" && <WorkbenchLab locale={locale} defaultTab="overview" standaloneSlug="whoer-alternative" />}
				{tool.slug === "iphey-alternative" && <WorkbenchLab locale={locale} defaultTab="antibot" standaloneSlug="iphey-alternative" />}
				{tool.slug === "scamalytics-alternative" && <IpPurityLab locale={locale} standaloneSlug="scamalytics-alternative" />}
			</div>

			<section className="mt-10">
				<h2 className="text-xl font-semibold">{copy.featuresHeading}</h2>
				<ul className="mt-5 grid gap-3 sm:grid-cols-2">
					{copy.features.map(feature => (
						<li key={feature} className="bento-card rounded-lg px-4 py-3 text-sm leading-6">
							<Check className="mr-2 inline h-4 w-4 text-success" aria-hidden="true" />
							{feature}
						</li>
					))}
				</ul>
			</section>

			<section className="mt-10">
				<h2 className="text-xl font-semibold">{copy.stepsHeading}</h2>
				<ol className="mt-4 list-decimal space-y-3 pl-6 text-sm leading-7 text-muted-foreground">
					{copy.steps.map(step => (
						<li key={step}>{step}</li>
					))}
				</ol>
			</section>

			<div className="mt-10 space-y-8">
				{copy.sections.map(section => (
					<section key={section.heading}>
						<h2 className="text-xl font-semibold">{section.heading}</h2>
						<SectionBody body={section.body} className="mt-4" />
					</section>
				))}
			</div>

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

			<section className="mt-12 border-t pt-8">
				<h2 className="text-xl font-semibold">{copy.relatedHeading}</h2>
				<div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{relatedCards.map(entry => (
						<Link key={entry.href} href={entry.href} className="group flex h-full flex-col rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
							<div className="flex items-center justify-between gap-3">
								<h3 className="font-semibold tracking-tight">{entry.title}</h3>
								<ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
							</div>
							<p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{entry.description}</p>
						</Link>
					))}
				</div>
			</section>
		</article>
	);
}
