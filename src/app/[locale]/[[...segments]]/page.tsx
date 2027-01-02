import { ComparisonResearch } from "@/components/comparison-research";
import { GuideSeriesIndex } from "@/components/guide-series";
import { ProductEvidence } from "@/components/product-evidence";
import { verifiedProducts } from "@/data/verified-products";
import { toolDisplay } from "@/lib/tool-display";
import { toolSectionsFor } from "@/data/tool-sections";
import { fingerprintCategoryLabel, fingerprintSectionsFor } from "@/data/fingerprint-sections";
import { browserSectionsFor } from "@/data/browser-sections";
import { browserDisplay } from "@/data/browser-editorial";
import { SectionBody } from "@/components/section-body";
import { InfoPage } from "@/components/info-page";
import { infoFaq } from "@/data/info-sections";
import { ResourceHubPage } from "@/components/resource-hub-page";
import { resourceHubCopy } from "@/data/resource-hub";
import { easybrPtFreeUrl, ptCompareDeep2027, ptCompareDeepSlugs } from "@/data/pt-compare-deep-2027";
import { easybrEnFreeUrl, ruCompareDeep2027, ruCompareDeepSlugs } from "@/data/ru-compare-deep-2027";
import { COLLECTION_HUB_FAQ, COMPARE_EXTRA_FAQ, HOME_HUB_FAQ } from "@/data/hub-faqs-2027";
import { FlagshipGuideBlock } from "@/components/lab/flagship-guide-block";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Minus, Search, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResourceIcon } from "@/components/resource-icon";
import { Rating } from "@/components/rating";
import { StatusBadge } from "@/components/status-badge";
import { browsers, comparisons, guides, technologies, tools, type BrowserResource, type ComparisonResource, type GuideResource, type TechnologyResource, type ToolResource } from "@/data/resources";
import { allLocaleParams, browserSpecLabel, comparisonApiAnswer, comparisonCopy, comparisonFaq, comparisonIsolationAnswer, comparisonPitfalls, comparisonProxyAnswer, fingerprintCopy, guideCategoryLabel, hreflangFor, isLocale, localeMeta, localePath, localizedResourceDescription, pageMeta, relatedLinks, resourceFor, t, toolCategoryLabel, toolHowToSteps, scenarioLabel, type Locale, type LocalizedKind } from "@/lib/i18n";
import { localizedGuideCopy } from "@/data/guide-translations";
import { comparisonSectionsFor } from "@/data/comparison-sections";
import { GuideArticle, guideFaq } from "@/components/guide-article";
import { browserDetailFaqs, fingerprintDetailFaqs, resourceFaqHeading, toolDetailFaqs } from "@/data/resource-faqs";
import { WorkbenchLab } from "@/components/lab/workbench-lab";
import { BrowserFingerprintLab } from "@/components/lab/browser-fingerprint-lab";
import { WebrtcLeakLab } from "@/components/lab/webrtc-leak-lab";
import { FontStackLab } from "@/components/lab/font-stack-lab";
import { Ja4TlsLab } from "@/components/lab/ja4-tls-lab";
import { StandaloneToolPage } from "@/components/lab/standalone-tool-page";
import { standaloneToolBySlug, standaloneTools } from "@/data/standalone-tools";
import { QuickFingerprintBanner } from "@/components/lab/quick-fingerprint-banner";
import { BrowserDirectoryClient } from "@/components/browser-directory-client";
import { ComparePickerClient } from "@/components/compare-picker-client";
import { contentLocales, contentPath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HomePage } from "@/app/page";

export const dynamicParams = false;

export function generateStaticParams() {
	return allLocaleParams;
}

function jsonLd(locale: Locale, path: string, title: string, description: string, type: string, item?: BrowserResource | ToolResource | TechnologyResource | GuideResource | ComparisonResource) {
	if (item && "price" in item) item = browserDisplay(item, locale);
	if (item && "pricing" in item) item = toolDisplay(item, locale);
	const url = `https://browserhub.co${contentPath(locale, path)}`;
	const graph: Record<string, unknown>[] = [
		{ "@context": "https://schema.org", "@type": type, name: title, headline: title, description, url, inLanguage: locale }
	];
	// E-E-A-T + freshness signals: AI engines and rich results use these to judge trust and recency.
	const stamp = item && "updatedAt" in item && typeof item.updatedAt === "string" ? item.updatedAt : item && "date" in item && typeof item.date === "string" ? item.date : undefined;
	if (stamp) {
				graph[0].dateModified = stamp;
	}
	if (item && "pricing" in item && item.slug === "fingerprint-playground") {
		graph[0].dateModified = "2027-01-02";
	}
	if (type === "Article" || type === "TechArticle") {
		graph[0].author = { "@type": "Organization", name: "BrowserHub", url: "https://browserhub.co/" };
		graph[0].publisher = { "@type": "Organization", name: "BrowserHub", url: "https://browserhub.co/" };
		graph[0].mainEntityOfPage = { "@type": "WebPage", "@id": url };
	}
	graph.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t(locale).home, item: `https://browserhub.co${localePath(locale)}` }, { "@type": "ListItem", position: 2, name: title, item: url }] });
	if (item && "features" in item) graph[0].featureList = item.features;
	if (item && "price" in item && verifiedProducts[item.slug]) {
		graph[0].citation = verifiedProducts[item.slug].sources.map(source => source.url);
	}
	if (item && "browsers" in item) {
		const a = browserDisplay(browsers.find(browser => browser.slug === item.browsers[0]) ?? browsers[0], locale);
		const b = browserDisplay(browsers.find(browser => browser.slug === item.browsers[1]) ?? browsers[1], locale);
		const copy = comparisonCopy(locale, a, b);
		const questions = comparisonFaq(locale, a, b, copy);
		// Comparison pages inherit freshness from the browsers they cover, bumped on 2027 editorial refresh.
		const regionalDeep = locale === "pt" ? ptCompareDeep2027[item.slug] : locale === "ru" ? ruCompareDeep2027[item.slug] : undefined;
		if (regionalDeep) {
			graph[0].dateModified = regionalDeep.updatedAt;
		} else if (!graph[0].dateModified || graph[0].dateModified < "2027-01-02") {
			graph[0].dateModified = "2027-01-02";
		}
		graph.push({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: [a, b].map((browser, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "SoftwareApplication", name: browser.name, operatingSystem: browser.platforms.join(", "), applicationCategory: "WebApplication", url: browser.website } })) });
		const regionalDeepFaq = regionalDeep?.faq ?? [];
		graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
			{ "@type": "Question", name: questions[0], acceptedAnswer: { "@type": "Answer", text: copy.verdict } },
			{ "@type": "Question", name: questions[1], acceptedAnswer: { "@type": "Answer", text: copy.source } },
			{ "@type": "Question", name: questions[2], acceptedAnswer: { "@type": "Answer", text: comparisonApiAnswer(locale, a, b) } },
			...regionalDeepFaq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } }))
		] });
	}
	if (item && "content" in item) {
		graph[0].citation = item.sources?.map(source => source.url);
		graph[0].image = "https://browserhub.co/brand/browserhub-og.png";
		const faq = guideFaq(item, locale);
		if (faq.length) graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) });
	}
	if (item && "price" in item) {
		const faq = browserDetailFaqs(locale, item);
		if (faq.length) graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) });
	}
	if (item && "pricing" in item) {
		const faq = toolDetailFaqs(locale, item);
		if (faq.length) graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) });
	}
	if (item && "doc" in item) {
		const faq = fingerprintDetailFaqs(locale, item);
		if (faq.length) graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) });
	}
	return graph;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; segments?: string[] }> }): Promise<Metadata> {
	const { locale: rawLocale, segments = [] } = await params;
	if (!isLocale(rawLocale)) return {};
	const locale = rawLocale;
	const path = segments.join("/");
	const meta = pageMeta(locale, path);
	const basePath = contentPath(locale, path);
	const translated = contentLocales(path).includes(locale);
	return {
		title: meta.title,
		description: meta.description,
		alternates: { canonical: basePath, languages: translated ? hreflangFor(path) : {} },
		...(!translated ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
		openGraph: { type: "website", locale: localeMeta[locale].ogLocale, title: meta.title, description: meta.description, url: `https://browserhub.co${basePath}`, siteName: "BrowserHub", images: [{ url: "/brand/browserhub-og.png", width: 1200, height: 630, alt: "BrowserHub" }] },
		twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/brand/browserhub-og.png"] }
	};
}

function Shell({ locale, path, related, children }: { locale: Locale; path: string; related?: React.ReactNode; children: React.ReactNode }) {
	return <div className="container py-12 md:py-16"><nav className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground" aria-label="Breadcrumb"><Link href={localePath(locale)} className="hover:text-foreground">{t(locale).home}</Link>{path && <><span>/</span>{path.split("/").map((part, index, parts) => { const isLast = index === parts.length - 1; return <span key={part} className={isLast ? "text-foreground" : undefined}>{index > 0 && <span className="px-2">/</span>}{isLast ? part.replaceAll("-", " ") : <Link href={localePath(locale, parts.slice(0, index + 1).join("/"))} className="hover:text-foreground">{part.replaceAll("-", " ")}</Link>}</span>; })}</>}</nav>{children}{related}</div>;
}

function RelatedSection({ locale, kind, item }: { locale: Locale; kind: LocalizedKind; item: BrowserResource | ToolResource | TechnologyResource | GuideResource | ComparisonResource }) {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const links = relatedLinks(locale, kind, item as any);
	if (!links.length) return null;
	return <section className="mx-auto mt-12 max-w-5xl border-t pt-8"><h2 className="text-xl font-semibold">{t(locale).related}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{links.map(entry => <Link key={entry.href} href={entry.href} className="group flex h-full flex-col rounded-xl border bg-card p-4 transition-colors hover:border-foreground/30"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold tracking-tight">{entry.title}</h3><ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" /></div><p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{entry.description}</p></Link>)}</div></section>;
}

function PageHeader({ locale, eyebrow, title, description, count }: { locale: Locale; eyebrow: string; title: string; description: string; count?: number }) {
	return <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><div className="max-w-3xl"><p className="eyebrow text-primary">{eyebrow}</p><h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1><p className="mt-4 leading-7 text-muted-foreground">{description}</p></div>{typeof count === "number" && <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{count} {t(locale).entries}</p>}</div>;
}

const HOME_REGIONAL_FAQ: Partial<Record<Locale, Array<{ q: string; a: string }>>> = {
	...HOME_HUB_FAQ,
	pt: [
		{ q: "O que é o BrowserHub e para que serve?", a: "O BrowserHub é uma plataforma gratuita que reúne laboratórios em tempo real de fingerprint, WebRTC, DNS, Canvas/WebGL e pureza de IP (11 bases offline), além de comparar mais de 36 navegadores antidetect e opções de multilogin gratuito por recursos, preços, API e suporte a proxy." },
		{ q: "Multilogin gratuito: qual a diferença entre a marca e a categoria?", a: "No Brasil, muitas pessoas pesquisam multilogin como sinônimo geral de navegador antidetect para múltiplos perfis isolados, enquanto Multilogin também é o nome de uma empresa específica do setor. No BrowserHub comparamos dezenas de alternativas com transparência sobre cotas gratuitas e recursos oficiais." },
		{ q: "Como usar proxy e multilogin com segurança em um navegador antidetect?", a: "Vincule um proxy dedicado por perfil isolado e teste antes de operar usando os laboratórios gratuitos de WebRTC, DNS, fuso horário/idioma e o teste 8-em-1 do BrowserHub para evitar vazamentos." }
	],
	es: [
		{ q: "¿Qué es BrowserHub y para qué sirve?", a: "BrowserHub es un centro gratuito de recursos y diagnóstico web para probar huellas digitales del navegador (Canvas, WebGL, Audio, TLS/JA4), fugas WebRTC/DNS y pureza de IP, además de comparar más de 36 navegadores antidetect por planes gratuitos, precios, API y soporte de proxy." },
		{ q: "¿Cómo saber si un navegador antidetect filtra mi IP o WebRTC?", a: "Abre los laboratorios gratuitos de BrowserHub dentro de cada perfil configurado y verifica la coincidencia entre IP de salida, DNS, WebRTC, zona horaria, idioma y Client Hints sin necesidad de registro." }
	]
};

const COMPARE_FAQ: Partial<Record<Locale, Array<{ q: string; a: string }>>> = {
	...COMPARE_EXTRA_FAQ,
	"zh-cn": [
		{ q: "什么是多账号指纹浏览器（Multi-Account Browser）？", a: "多账号指纹浏览器为每个账号提供独立的 Cookie、存储、代理出口及可控浏览器指纹环境，常用于跨境电商、广告投放、社媒运营与隔离 QA 测试。" },
		{ q: "免费指纹浏览器一般提供多少个永久免费环境？", a: "常见产品（如 AdsPower、GoLogin、Dolphin Anty、EasyBR 等）的免费额度通常在 2–10 个隔离环境不等，具体是否支持本地 API、团队协作和批量导入以各产品官网实时套餐为准。" },
		{ q: "Linux 或 Android 团队该如何选型指纹浏览器？", a: "若需要 Linux 桌面端或自动化部署，可重点对比 Camoufox、GoLogin、Multilogin 与 Dolphin Anty；移动或安卓环境需核对厂商是否原生支持对应平台与独立内核更新节奏。" },
		{ q: "选好指纹浏览器后怎么验证代理与环境有没有泄漏？", a: "建议依次用 BrowserHub 的 DNS 泄漏检测、WebRTC 泄漏检测、IP 纯净度查询与 Iphey 替代跨线程测试复核出口 IP、时区/语言一致性与 Worker 参数。" }
	],
	en: [
		{ q: "What is a multi account browser and how do I choose one?", a: "A multi account browser isolates cookies, storage, proxies, and browser fingerprint parameters per profile so authorized business or QA accounts do not overlap. Compare free profile quotas, local API access, engine updates, and proxy auth handling across the 36+ tools below." },
		{ q: "Which free antidetect browsers offer permanent free profiles?", a: "Free profile quotas typically range from 2 to 10 isolated environments across tools like AdsPower, GoLogin, Dolphin Anty, and EasyBR. Always verify current API, automation, and proxy limits on each vendor's pricing page." },
		{ q: "What should Linux or Android teams compare?", a: "Linux desktop and headless teams should inspect engine updates, Playwright/Puppeteer API access, and local vs cloud storage (for example Camoufox, GoLogin, or Multilogin). Android workflows require checking native mobile support rather than UA-only emulation." },
		{ q: "How do I test whether an antidetect browser leaks my proxy?", a: "After configuring a profile, run live checks with the DNS Leak Test, WebRTC Leak Test, IP Purity Check, and Iphey Alternative Lab to confirm exit IP, timezone/language parity, IPv4/IPv6 candidates, and Worker consistency." }
	],
	pt: [
		{ q: "O que é o BrowserHub e para que serve?", a: "O BrowserHub é um hub gratuito para testar fingerprint, WebRTC, DNS e pureza de IP e comparar mais de 36 navegadores antidetect (incluindo opções de multilogin gratuito) com campos padronizados." },
		{ q: "Multilogin gratuito: diferença entre categoria e marca?", a: "No Brasil, o termo multilogin é usado tanto para a marca Multilogin quanto para qualquer navegador antidetect de múltiplos perfis isolados. Aqui você compara AdsPower, GoLogin, Dolphin, Multilogin, Camoufox, EasyBR e outras opções lado a lado." },
		{ q: "Como configurar proxy e multilogin sem vazamentos?", a: "Separe um proxy por perfil e confira IP de saída, fuso horário, idioma, WebRTC e DNS nos laboratórios gratuitos do BrowserHub antes de usar em produção." }
	],
	es: [
		{ q: "¿Qué es BrowserHub y para qué sirve?", a: "BrowserHub es un directorio y laboratorio gratuito que permite auditar huellas digitales, fugas WebRTC/DNS y pureza de IP, además de comparar más de 36 navegadores antidetect por planes gratuitos, precios, API y soporte proxy." },
		{ q: "¿Cómo elegir un navegador antidetect para múltiples cuentas?", a: "Compara cuotas gratuitas, soporte de proxy, motor Chromium/Firefox, almacenamiento local o en la nube y acceso API, y valida siempre el perfil con nuestros laboratorios en vivo." }
	]
};

function Home({ locale }: { locale: Locale }) {
	const labels = t(locale);
	const coreGuideSlugs = [
		"playwright-stealth-guide-2026",
		"connect-playwright-mcp-antidetect-profile",
		"selenium-browser-fingerprint-detection-fix",
		"best-antidetect-browsers-2026",
		"free-antidetect-browser-quotas-2026",
		"antidetect-browser-for-amazon-ecommerce",
		"antidetect-browser-for-tiktok-facebook-ads",
		"antidetect-browser-for-crypto-web3-airdrops"
	];
	const homeGuides = coreGuideSlugs.map(slug => guides.find(guide => guide.slug === slug)).filter((guide): guide is (typeof guides)[number] => Boolean(guide));
	const featured = browserDisplay(browsers.find(item => item.featured) ?? browsers[0], locale);
	const featuredRest = browsers.filter(b => b.slug !== featured.slug && ["gologin", "adspower", "multilogin"].includes(b.slug)).slice(0, 3).map(b => browserDisplay(b, locale));
	const hotCompareSlugs = locale === "pt" || locale === "ru"
		? ["adspower-vs-multilogin", "gologin-vs-dolphin-anty", "incogniton-vs-gologin", "adspower-vs-gologin", "gologin-vs-multilogin", "easybr-vs-adspower"]
		: ["adspower-vs-gologin", "gologin-vs-multilogin", "adspower-vs-multilogin", "dolphin-anty-vs-octo-browser", "camoufox-vs-gologin", "easybr-vs-adspower"];
	const hotComparisons = hotCompareSlugs.map(slug => comparisons.find(c => c.slug === slug)).filter((c): c is (typeof comparisons)[number] => Boolean(c));
	const stats = [
		{ value: `${browsers.length}+`, label: labels.browsers },
		{ value: `${tools.length}+`, label: labels.tools },
		{ value: `${technologies.length}+`, label: labels.fingerprint },
		{ value: `${comparisons.length}+`, label: labels.compare }
	];
	const labLinks = standaloneTools.map(tool => {
		const copy = tool.copy[locale] ?? tool.copy.en;
		return { href: localePath(locale, `tools/${tool.slug}`), title: copy.name, desc: copy.shortDesc };
	});
	return <div className="flex flex-col">
		<section className="hero-mesh relative overflow-hidden border-b">
			<div className="bg-grid mask-fade pointer-events-none absolute inset-0" aria-hidden="true" />
			<div className="container relative flex flex-col items-center py-16 text-center md:py-24">
				<p className="eyebrow inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5">
					<span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
					BrowserHub · Anti-Detect Browser Database
				</p>
				<h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">{labels.homeTitle}</h1>
				<p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{labels.homeDescription}</p>
				<form action={localePath(locale, "browsers")} method="get" className="mt-8 flex w-full max-w-xl items-center gap-2">
					<div className="relative flex-1">
						<Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
						<input name="q" type="search" placeholder="AdsPower, GoLogin, Camoufox…" aria-label={labels.browsers} className="h-12 w-full rounded-xl border bg-card pr-3 pl-11 text-sm shadow-sm outline-none focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10" />
					</div>
					<button type="submit" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-xl px-5")}>{labels.browse}</button>
				</form>
				<dl className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-y-6 border-t pt-8 sm:grid-cols-4 sm:divide-x sm:divide-border">
					{stats.map(stat => <div key={stat.label} className="px-3"><dd className="font-mono text-2xl font-semibold tracking-tight md:text-3xl">{stat.value}</dd><dt className="mt-1 text-xs text-muted-foreground">{stat.label}</dt></div>)}
				</dl>
				<QuickFingerprintBanner locale={locale} />
			</div>
		</section>

		<div className="container py-14 space-y-14">
			<section>
				<div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">{labels.tools}</h2><Link href={localePath(locale, "tools") + "#interactive-lab"} className="text-sm text-primary hover:underline">{labels.browse} →</Link></div>
				<div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
					<Link href={localePath(locale, "tools/browserscan-alternative")} className="min-w-0 rounded-xl border border-primary/50 bg-primary/[0.08] p-4 transition-colors hover:border-primary">
						<span className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">Featured · 8-in-1</span>
						<h3 className="mt-1 text-sm font-semibold">{locale === "zh-cn" ? "BrowserScan 8 合 1 替代" : "BrowserScan Alternative"}</h3>
						<p className="mt-1 text-xs text-muted-foreground">{locale === "zh-cn" ? "免登录即时指纹得分、11 套离线 IP 库与诚实对比表。" : "Free instant 8-in-1 score, 11 IP DBs & honest comparison."}</p>
					</Link>
					<Link href={localePath(locale, "tools/creepjs-alternative")} className="min-w-0 rounded-xl border border-primary/50 bg-primary/[0.08] p-4 transition-colors hover:border-primary">
						<span className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">Featured · Lie Audit</span>
						<h3 className="mt-1 text-sm font-semibold">{locale === "zh-cn" ? "CreepJS 测谎与 CDP 检测" : "CreepJS Alternative"}</h3>
						<p className="mt-1 text-xs text-muted-foreground">{locale === "zh-cn" ? "10 项原型篡改校验、12 项 Brotector/CDP 与 5 上下文矩阵。" : "Prototype lie checks, 12 CDP probes & Worker matrix."}</p>
					</Link>
					<Link href={localePath(locale, "tools/fingerprint-playground")} className="min-w-0 rounded-xl border border-primary/50 bg-primary/[0.08] p-4 transition-colors hover:border-primary">
						<span className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">Featured · Live Demo</span>
						<h3 className="mt-1 text-sm font-semibold">Fingerprint Playground Demo</h3>
						<p className="mt-1 text-xs text-muted-foreground">{locale === "zh-cn" ? "免登录 2 秒跑完 Canvas、WebGL、Audio 与反自动化演示。" : "Instant live score — Canvas, WebGL, Audio & bots, no login."}</p>
					</Link>
				</div>
				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{labLinks.map(item => <Link key={item.href} href={item.href} className="rounded-xl border border-primary/25 bg-card p-4 transition-colors hover:border-primary"><h3 className="text-sm font-semibold">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.desc}</p></Link>)}</div>
				<div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/25 bg-primary/[0.04] p-4">
					<div className="min-w-0">
						<h3 className="text-sm font-semibold">{labels.resources}</h3>
						<p className="mt-1 text-xs text-muted-foreground">{resourceHubCopy[locale].description}</p>
					</div>
					<Link href={localePath(locale, "resources")} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10">
						{labels.browse}
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<section>
				<div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-semibold">{labels.browsers}</h2><Link href={localePath(locale, "browsers")} className="text-sm text-muted-foreground hover:text-primary">{labels.browse} →</Link></div>
				<Link href={localePath(locale, `browsers/${featured.slug}`)} className="mb-5 grid gap-5 rounded-xl border border-primary/30 bg-card p-6 transition-colors hover:border-primary/60 md:grid-cols-[auto_1fr_auto] md:items-center">
					<ResourceIcon name={featured.name} src={featured.icon} website={featured.website} size={56} />
					<div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold">{featured.name}</h3><Star className="h-4 w-4 fill-primary text-primary" /><StatusBadge status={featured.status} locale={locale} /></div><p className="mt-2 leading-7 text-muted-foreground">{localizedResourceDescription(locale, "browsers", featured)}</p></div>
					<div className="text-right"><p className="font-mono font-medium">{featured.price}</p><p className="mt-1 text-xs text-muted-foreground">{featured.free}</p></div>
				</Link>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{featuredRest.map(browser => <Link key={browser.slug} href={localePath(locale, `browsers/${browser.slug}`)} className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"><div className="flex items-start gap-3"><ResourceIcon name={browser.name} src={browser.icon} website={browser.website} size={40} /><div className="min-w-0 flex-1"><h3 className="truncate font-semibold">{browser.name}</h3><p className="truncate font-mono text-[11px] text-muted-foreground">{browser.engine}</p></div><StatusBadge status={browser.status} locale={locale} /></div><p className="mt-3 line-clamp-2 flex-1 text-sm text-muted-foreground">{localizedResourceDescription(locale, "browsers", browser)}</p><p className="mt-3 border-t pt-2.5 font-mono text-xs text-muted-foreground">{browser.price}</p></Link>)}
				</div>
			</section>

			<section>
				<div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">{labels.compare}</h2><Link href={localePath(locale, "compare")} className="text-sm text-muted-foreground hover:text-primary">{labels.browse} →</Link></div>
				<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{hotComparisons.map(comparison => {
						const [slugA, slugB] = comparison.browsers;
						const browserA = browsers.find(b => b.slug === slugA);
						const browserB = browsers.find(b => b.slug === slugB);
						return <Link key={comparison.slug} href={localePath(locale, `compare/${comparison.slug}`)} className="group flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
							<span className="flex shrink-0 -space-x-2">{browserA && <ResourceIcon name={browserA.name} src={browserA.icon} website={browserA.website} size={32} className="ring-2 ring-card" />}{browserB && <ResourceIcon name={browserB.name} src={browserB.icon} website={browserB.website} size={32} className="ring-2 ring-card" />}</span>
							<span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{comparison.title}</span><span className="mt-0.5 block truncate text-xs text-muted-foreground">{localizedResourceDescription(locale, "compare", comparison)}</span></span>
							<ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/50 group-hover:text-primary" />
						</Link>;
					})}
				</div>
				{locale === "ru" && (
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 text-xs [overflow-wrap:anywhere]">
						<p className="min-w-0 flex-1 leading-6 text-muted-foreground">Хотите проверить прокси и утечки до выбора браузера? Откройте бесплатную лабораторию 8-в-1 или оцените альтернативу с бесплатными профилями (связанный продукт: EasyBR).</p>
						<div className="flex flex-wrap gap-2">
							<Link href={localePath("ru", "tools/browserscan-alternative")} className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-card px-3 py-1.5 font-semibold text-primary hover:bg-primary/10">BrowserScan Alternative<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
							<a href={easybrEnFreeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 font-semibold hover:border-primary/40">EasyBR (бесплатные профили)<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
						</div>
					</div>
				)}
				{locale === "pt" && (
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 text-xs [overflow-wrap:anywhere]">
						<p className="min-w-0 flex-1 leading-6 text-muted-foreground">Quer testar proxy e multilogin antes de escolher? Valide seu perfil no laboratório 8-em-1 grátis ou conheça uma alternativa de navegador antidetect gratuito (produto relacionado: EasyBR).</p>
						<div className="flex flex-wrap gap-2">
							<Link href={localePath("pt", "tools/browserscan-alternative")} className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-card px-3 py-1.5 font-semibold text-primary hover:bg-primary/10">BrowserScan Alternative<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
							<a href={easybrPtFreeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 font-semibold hover:border-primary/40">Navegador antidetect grátis<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
						</div>
					</div>
				)}
			</section>

			<section>
				<div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">{labels.fingerprint}</h2><Link href={localePath(locale, "fingerprint")} className="text-sm text-muted-foreground hover:text-primary">{labels.browse} →</Link></div>
				<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
					{technologies.map(tech => <Link key={tech.slug} href={localePath(locale, `fingerprint/${tech.slug}`)} className="rounded-lg border bg-card p-3 transition-colors hover:border-primary/40"><p className="truncate font-mono text-sm font-medium">{tech.name}</p><p className="mt-0.5 truncate text-[11px] text-muted-foreground">{fingerprintCategoryLabel(locale, tech.category)}</p></Link>)}
				</div>
			</section>

			<section>
				<div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-semibold">{labels.guides}</h2><Link href={localePath(locale, "guides")} className="text-sm text-muted-foreground hover:text-primary">{labels.browse} →</Link></div>
				<div className="grid gap-4 sm:grid-cols-2">{homeGuides.map(guide => <Link key={guide.slug} href={contentPath(locale, `guides/${guide.slug}`)} className="rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"><h3 className="font-semibold">{localizedGuideCopy(locale, guide.slug, guide).title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{localizedGuideCopy(locale, guide.slug, guide).description}</p></Link>)}</div>
			</section>

			{HOME_REGIONAL_FAQ[locale] && (
				<section className="border-t pt-10" id="faq">
					<h2 className="text-xl font-semibold">{labels.faq}</h2>
					<dl className="mt-4 divide-y">
						{HOME_REGIONAL_FAQ[locale]!.map(row => (
							<div key={row.q} className="py-4">
								<dt className="font-semibold">{row.q}</dt>
								<dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.a}</dd>
							</div>
						))}
					</dl>
				</section>
			)}
		</div>
	</div>;
}

function Collection({ locale, kind }: { locale: Locale; kind: LocalizedKind }) {
	const labels = t(locale);
	const config = kind === "browsers" ? { title: labels.browsers, intro: labels.browserIntro, items: browsers, eyebrow: "Database / Browsers" } : kind === "tools" ? { title: labels.tools, intro: labels.toolIntro, items: tools, eyebrow: "Database / Tools" } : kind === "fingerprint" ? { title: labels.fingerprint, intro: labels.fingerprintIntro, items: technologies, eyebrow: "Knowledge / Fingerprint" } : kind === "guides" ? { title: labels.guides, intro: labels.guideIntro, items: guides, eyebrow: "Knowledge / Guides" } : { title: labels.compare, intro: labels.compareIntro, items: comparisons, eyebrow: "Database / Compare" };
	if (kind === "browsers") {
		const dirItems = browsers.map(raw => {
			const b = browserDisplay(raw, locale);
			return {
				slug: b.slug,
				name: b.name,
				website: b.website,
				icon: b.icon,
				status: b.status,
				type: b.type,
				description: localizedResourceDescription(locale, "browsers", b),
				free: b.free,
				price: b.price,
				platforms: b.platforms,
				engine: b.engine,
				api: b.api,
				automation: b.automation,
				href: contentPath(locale, `browsers/${b.slug}`),
				badgeLabel: b.engine,
				detailsLabel: labels.details
			};
		});
		const browserFaq = COLLECTION_HUB_FAQ.browsers[locale];
		return <Shell locale={locale} path={kind}><PageHeader locale={locale} eyebrow={config.eyebrow} title={config.title} description={config.intro} count={config.items.length} /><BrowserDirectoryClient items={dirItems} locale={locale} /><section className="mt-10 border-t pt-8" id="faq"><h2 className="text-xl font-semibold">{labels.faq}</h2><dl className="mt-4 divide-y">{browserFaq.map(row => <div key={row.q} className="py-4"><dt className="font-semibold">{row.q}</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.a}</dd></div>)}</dl></section></Shell>;
	}
	const compareOptions = kind === "compare" ? comparisons.map(c => ({
		slug: c.slug,
		title: c.title,
		left: browsers.find(b => b.slug === c.browsers[0])?.name ?? c.browsers[0],
		right: browsers.find(b => b.slug === c.browsers[1])?.name ?? c.browsers[1],
		href: contentPath(locale, `compare/${c.slug}`)
	})) : [];
	const standaloneCards = kind === "tools" ? (
		<section className="mb-10">
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{standaloneTools.map(tool => {
					const copy = tool.copy[locale] ?? tool.copy.en;
					return (
						<Link key={tool.slug} href={localePath(locale, `tools/${tool.slug}`)} className="bento-card group flex h-full flex-col rounded-xl border-primary/25 p-4 transition-colors hover:border-primary/60">
							<span className="font-mono text-[10px] tracking-wider text-primary uppercase">{copy.eyebrow}</span>
							<h2 className="mt-1.5 font-semibold tracking-tight group-hover:text-primary">{copy.name}</h2>
							<p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{copy.shortDesc}</p>
							<span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
								{labels.details}
								<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
							</span>
						</Link>
					);
				})}
			</div>
		</section>
	) : null;
	const compareLabSlugs = ["dns-leak-test", "webrtc-leak-test", "ip-purity-check", "whoer-alternative", "iphey-alternative"];
	const compareFaqItems = kind === "compare"
		? (COMPARE_FAQ[locale] ?? [])
		: (kind === "tools" || kind === "fingerprint" || kind === "guides")
			? COLLECTION_HUB_FAQ[kind][locale]
			: [];
	const hubFaqSection = compareFaqItems.length > 0 ? (
		<section className="mt-10 border-t pt-8" id="faq">
			<h2 className="text-xl font-semibold">{labels.faq}</h2>
			<dl className="mt-4 divide-y">
				{compareFaqItems.map(row => (
					<div key={row.q} className="py-4">
						<dt className="font-semibold">{row.q}</dt>
						<dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.a}</dd>
					</div>
				))}
			</dl>
		</section>
	) : null;
	const compareExtras = kind === "compare" ? (
		<section className="mt-10 rounded-xl border border-primary/25 bg-card p-5">
			<h2 className="text-base font-semibold">{locale === "zh-cn" ? "选型后立刻用免费实验室复核防泄漏" : "Verify Any Antidetect Browser With Live Leak Labs"}</h2>
			<div className="mt-3 flex flex-wrap gap-2">
				{compareLabSlugs.map(slug => {
					const tool = standaloneTools.find(item => item.slug === slug);
					if (!tool) return null;
					const toolCopy = tool.copy[locale] ?? tool.copy.en;
					return (
						<Link key={slug} href={localePath(locale, `tools/${slug}`)} className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary">
							<span>{toolCopy.name}</span>
							<ArrowRight className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
						</Link>
					);
				})}
			</div>
		</section>
	) : null;
	const ptCompareFeatured = kind === "compare" && locale === "pt" ? (
		<section className="mb-8 rounded-xl border border-primary/30 bg-primary/[0.04] p-5 [overflow-wrap:anywhere]">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="eyebrow text-primary">Brasil · 2027</p>
					<h2 className="mt-1 text-lg font-semibold">Principais comparações de multilogin e navegador antidetect</h2>
				</div>
				<a href={easybrPtFreeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">
					Multilogin gratuito (EasyBR)
					<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			</div>
			<div className="mt-4 grid gap-3 md:grid-cols-3">
				{ptCompareDeepSlugs.map(deepSlug => {
					const entry = ptCompareDeep2027[deepSlug];
					return (
						<Link key={deepSlug} href={localePath("pt", `compare/${deepSlug}`)} className="group flex min-w-0 flex-col rounded-lg border bg-card p-4 transition-colors hover:border-primary/50">
							<h3 className="text-sm font-semibold group-hover:text-primary">{entry.title}</h3>
							<p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{entry.description}</p>
							<span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">Ver guia BR<ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
						</Link>
					);
				})}
			</div>
			<p className="mt-3 text-xs leading-5 text-muted-foreground">Preços variam conforme perfis e assentos — consulte os planos oficiais de cada marca. Valide sempre seu proxy em <Link href={localePath("pt", "tools/browserscan-alternative")} className="font-medium text-primary underline underline-offset-4">BrowserScan Alternative</Link>. EasyBR é produto relacionado ao BrowserHub.</p>
		</section>
	) : null;
	const ruCompareFeatured = kind === "compare" && locale === "ru" ? (
		<section className="mb-8 rounded-xl border border-primary/30 bg-primary/[0.04] p-5 [overflow-wrap:anywhere]">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="eyebrow text-primary">Сравнения · 2027</p>
					<h2 className="mt-1 text-lg font-semibold">Ключевые сравнения антидетект-браузеров</h2>
				</div>
				<a href={easybrEnFreeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">
					EasyBR: бесплатный тест
					<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			</div>
			<div className="mt-4 grid gap-3 md:grid-cols-3">
				{ruCompareDeepSlugs.map(deepSlug => {
					const entry = ruCompareDeep2027[deepSlug];
					return (
						<Link key={deepSlug} href={localePath("ru", `compare/${deepSlug}`)} className="group flex min-w-0 flex-col rounded-lg border bg-card p-4 transition-colors hover:border-primary/50">
							<h3 className="text-sm font-semibold group-hover:text-primary">{entry.title}</h3>
							<p className="mt-1.5 flex-1 text-xs leading-5 text-muted-foreground">{entry.description}</p>
							<span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">Открыть обзор<ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
						</Link>
					);
				})}
			</div>
			<p className="mt-3 text-xs leading-5 text-muted-foreground">Условия и цены зависят от числа профилей — проверяйте актуальные тарифы на официальном сайте. Проверьте прокси в <Link href={localePath("ru", "tools/browserscan-alternative")} className="font-medium text-primary underline underline-offset-4">BrowserScan Alternative</Link>. EasyBR — связанный с BrowserHub продукт.</p>
		</section>
	) : null;
	const regionalCompareFeatured = ptCompareFeatured ?? ruCompareFeatured;
	return <Shell locale={locale} path={kind}><PageHeader locale={locale} eyebrow={config.eyebrow} title={config.title} description={config.intro} count={config.items.length} />{standaloneCards}{kind === "tools" && <WorkbenchLab locale={locale} />}{regionalCompareFeatured}{kind === "compare" && <ComparePickerClient pairs={compareOptions} locale={locale} />}{kind === "guides" && <GuideSeriesIndex locale={locale} />}<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{config.items.map(item => { const name = "content" in item ? localizedGuideCopy(locale, item.slug, item).title : "name" in item ? item.name : "title" in item ? item.title : ""; const description = localizedResourceDescription(locale, kind, item); const badgeLabel = "category" in item ? (kind === "guides" ? guideCategoryLabel(locale, item.category) : kind === "tools" && "categorySlug" in item ? (locale === "zh-cn" ? item.category : toolCategoryLabel(locale, item.categorySlug)) : item.category) : kind; return <Link key={item.slug} href={contentPath(locale, `${kind}/${item.slug}`)} className="group flex h-full flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-foreground/30"><div className="flex items-start gap-3">{"name" in item && "website" in item && <ResourceIcon name={item.name} src={item.icon} website={item.website} size={40} />}<div className="min-w-0 flex-1"><h2 className="font-semibold tracking-tight">{name}</h2><p className="mt-1 font-mono text-[11px] uppercase text-muted-foreground">{badgeLabel}</p></div>{"status" in item && <StatusBadge status={item.status} locale={locale} />}</div><p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{description}</p><span className="mt-5 inline-flex items-center gap-1 border-t pt-3 text-sm font-medium text-muted-foreground group-hover:text-primary">{labels.details}<ArrowRight className="h-3.5 w-3.5" /></span></Link>; })}</div>{compareExtras}{hubFaqSection}</Shell>;
}

function InfoRoute({ locale, kind }: { locale: Locale; kind: "about" | "contact" | "privacy" }) {
	return <Shell locale={locale} path={kind}><InfoPage locale={locale} kind={kind} /></Shell>;
}

function Detail({ locale, kind, item: rawItem }: { locale: Locale; kind: LocalizedKind; item: BrowserResource | ToolResource | TechnologyResource | GuideResource | ComparisonResource }) {
	const item = "price" in rawItem ? browserDisplay(rawItem, locale) : "pricing" in rawItem ? toolDisplay(rawItem, locale) : rawItem;
	const labels = t(locale);
	const path = `${kind}/${item.slug}`;
	const relatedSlot = <RelatedSection locale={locale} kind={kind} item={item} />;
	// Built once per render: the opening paragraph and the sections come from the
	// same catalog row, so calling browserSectionsFor twice would only duplicate work.
	const browserCopy = kind === "browsers" && "price" in item
		? browserSectionsFor({ name: item.name, slug: item.slug, status: item.status, type: item.type, platforms: item.platforms, engine: item.engine, automation: item.automation, proxyProtocols: item.proxyProtocols, storage: item.storage, bestFor: item.bestFor }, locale)
		: null;
	const renderFaqBlock = (items: Array<{ question: string; answer: string }>) => items.length > 0 ? <section className="mt-12 border-t pt-8" id="faq"><h2 className="text-xl font-semibold">{resourceFaqHeading(locale)}</h2><dl className="mt-4 divide-y">{items.map(row => <div key={row.question} className="py-4"><dt className="font-semibold">{row.question}</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.answer}</dd></div>)}</dl></section> : null;
	if (kind === "browsers" && "price" in item) return <Shell locale={locale} path={path} related={relatedSlot}><article className="mx-auto max-w-5xl"><header className="mb-10 flex flex-wrap items-center gap-4"><ResourceIcon name={item.name} src={item.icon} website={item.website} size={64} /><div><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{item.name}</h1><div className="mt-2 flex flex-wrap items-center gap-2"><StatusBadge status={item.status} locale={locale} /><Rating value={item.rating} locale={locale} /></div></div></header><p className="mb-10 max-w-3xl text-lg leading-8 text-muted-foreground">{localizedResourceDescription(locale, kind, item)}</p>{browserCopy && <p className="mb-10 max-w-3xl leading-8 text-muted-foreground">{browserCopy.opening}</p>}<div className="grid gap-5 md:grid-cols-3"><Card><CardHeader><CardTitle className="text-base">{labels.specs}</CardTitle></CardHeader><CardContent className="space-y-3 text-sm"><div className="flex justify-between gap-4"><span className="text-muted-foreground">{browserSpecLabel(locale, "free")}</span><span>{item.free}</span></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">{browserSpecLabel(locale, "price")}</span><span className="font-mono">{item.price}</span></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">{browserSpecLabel(locale, "profiles")}</span><span>{item.profiles}</span></div><div className="flex justify-between gap-4"><span className="text-muted-foreground">{browserSpecLabel(locale, "platform")}</span><span>{item.platforms.join(", ")}</span></div></CardContent></Card><Card className="md:col-span-2"><CardHeader><CardTitle className="text-base">{labels.features}</CardTitle></CardHeader><CardContent><ul className="grid gap-3 sm:grid-cols-2">{item.features.map(feature => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{feature}</li>)}</ul></CardContent></Card></div><section className="mt-10 grid gap-5 md:grid-cols-2"><Card><CardHeader><CardTitle className="text-base">{labels.bestFor}</CardTitle></CardHeader><CardContent><ul className="space-y-2 text-sm leading-7">{item.bestFor.map(value => <li key={value}>• {scenarioLabel(locale, value)}</li>)}</ul></CardContent></Card><Card><CardHeader><CardTitle className="text-base">{labels.limitations}</CardTitle></CardHeader><CardContent><ul className="space-y-2 text-sm leading-7">{item.cons.map(value => <li key={value}>• {value}</li>)}</ul></CardContent></Card></section><a data-official-link="true" href={`${item.website}${item.sponsored ? "?utm_source=browserhub&utm_medium=referral&utm_campaign=resource_hub" : ""}`} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "mt-10")}><ExternalLink className="mr-2 h-4 w-4" />{labels.official}</a>{browserCopy && <div className="mt-12 space-y-8">{browserCopy.sections.map(section => <section key={section.heading}><h2 className="text-xl font-semibold">{section.heading}</h2><SectionBody body={section.body} className="mt-4" /></section>)}</div>}<ProductEvidence slug={item.slug} locale={locale} />{renderFaqBlock(browserDetailFaqs(locale, item))}</article></Shell>;
	if (kind === "tools" && "pricing" in item) {
		const toolLabTab: Record<string, "overview" | "ip-purity" | "antibot" | "ja4"> = {
			ipqualityscore: "ip-purity",
			proxydetect: "ip-purity",
			dnsleaktest: "ip-purity",
			brotector: "antibot",
			sannysoft: "antibot",
			"rebrowser-detector": "antibot",
			"incolumitas-bot": "antibot",
			"tls-peet": "ja4",
			fingerbank: "ja4",
			browserscan: "overview",
			pixelscan: "overview",
			creepjs: "overview",
			"fingerprint-playground": "overview",
			browserleaks: "overview",
			amiunique: "overview",
			"cover-your-tracks": "overview"
		};
		const matchedTab = toolLabTab[item.slug];
		const toolHook: Record<string, { zh: string; en: string; target?: string; ctaZh?: string; ctaEn?: string }> = {
			"fingerprint-playground": {
				zh: "免登录在线演示：打开即跑 Canvas / WebGL / Audio / 字体与反自动化检测，无需注册即可获取完整得分。",
				en: "Free Live Fingerprint Playground & Demo — Instant Score, No Login. Inspect Canvas, WebGL, Audio, WebRTC, and bot checks right below.",
				target: "browserscan-alternative",
				ctaZh: "打开 8 合 1 替代实验室",
				ctaEn: "Open 8-in-1 Live Lab"
			},
			browserscan: {
				zh: "想查看 11 套公开离线 IP 库与 5 上下文跨线程对比？进入我们的 BrowserScan 免费替代实验室。",
				en: "Need disclosed 11-DB IP sources, 5-context Worker/Iframe checks, and MD/JSON export with no login?",
				target: "browserscan-alternative",
				ctaZh: "打开 BrowserScan 替代页",
				ctaEn: "Open BrowserScan Alternative"
			},
			browserleaks: {
				zh: "支持一键排查 IPv4/IPv6、WebRTC SDP、DNS 泄漏与时区一致性，免登录直出 Chrome 加固参数。",
				en: "Free BrowserLeaks & BrowserLeaks DNS alternative — instant IP, WebRTC SDP, and IPv6 checks with copy-ready Chrome flags.",
				target: "dns-leak-test",
				ctaZh: "运行 DNS / IPv6 泄漏检测",
				ctaEn: "Run DNS / IPv6 Leak Test"
			},
			creepjs: {
				zh: "内置 10 项 API 原型篡改测谎（toDataURL/getParameter）、12 项 Brotector/CDP 护盾与 5 上下文隔离矩阵。",
				en: "Catch lying APIs (toDataURL, getParameter, webdriver), 12 Brotector/CDP probes, and Window/Worker/Iframe drift free.",
				target: "creepjs-alternative",
				ctaZh: "运行 CreepJS 测谎替代",
				ctaEn: "Open CreepJS Alternative"
			},
			ipqualityscore: {
				zh: "免登录查 IPQualityScore (IPQS) & Scamalytics 替代评分：11 套公开离线库透明可核验。",
				en: "Free IPQualityScore (IPQS) & Scamalytics alternative — check hosting, Tor, VPN, and blocklist flags across 11 offline DBs.",
				target: "scamalytics-alternative",
				ctaZh: "打开 IPQS 免费替代查分",
				ctaEn: "Open IPQS / Scamalytics Alt"
			},
			dnsleaktest: {
				zh: "免费排查 DNS 泄漏、IPv6 双栈暴露与时区错配，附 Chrome socks5h:// 远程解析加固参数。",
				en: "Free DNSLeakTest & BrowserLeaks DNS alternative with IPv6 WebRTC check and copy-ready Chrome SOCKS5h flags.",
				target: "dns-leak-test",
				ctaZh: "打开 DNS 泄漏检测器",
				ctaEn: "Open DNS Leak Test"
			},
			fingerbank: {
				zh: "实时回显当前连接 HTTP/2、TLS 版本、加密套件，并支持离线解码 36 位 JA4 字符串。",
				en: "Live HTTP/2, TLS version, and header echo paired with our offline 36-char JA3/JA4 fingerprint decoder.",
				target: "ja4-fingerprint-lookup",
				ctaZh: "打开 JA4 / TLS 解码器",
				ctaEn: "Open JA4 / TLS Decoder"
			}
		};
		const hook = toolHook[item.slug];
		return <Shell locale={locale} path={path} related={relatedSlot}><article className={cn("mx-auto", matchedTab ? "max-w-6xl" : "max-w-4xl")}><header className="mb-8 flex items-center gap-4"><ResourceIcon name={item.name} src={item.icon} website={item.website} size={60} /><div><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{item.name}</h1><p className="mt-2 text-sm text-muted-foreground">{locale === "zh-cn" ? item.category : toolCategoryLabel(locale, item.categorySlug)} · {item.platforms.join(", ")}</p></div></header><p className="mb-6 text-lg leading-8 text-muted-foreground">{localizedResourceDescription(locale, kind, item)}</p>{hook && <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3 text-sm"><p className="min-w-0 flex-1 leading-6 text-foreground/90">{locale === "zh-cn" ? hook.zh : hook.en}</p>{hook.target && <Link href={localePath(locale, `tools/${hook.target}`)} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"><span>{locale === "zh-cn" ? hook.ctaZh : hook.ctaEn}</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>}</div>}{matchedTab && <WorkbenchLab locale={locale} defaultTab={matchedTab} />}{item.slug === "fingerprint-playground" && <FlagshipGuideBlock slug="fingerprint-playground" locale={locale} />}<h2 className="mt-10 text-xl font-semibold">{labels.features}</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{item.features.map(feature => <li key={feature} className="bento-card rounded-lg px-4 py-3 text-sm"><Check className="mr-2 inline h-4 w-4 text-success" />{feature}</li>)}</ul><h2 className="mt-10 text-xl font-semibold">{labels.howTo}</h2><ol className="mt-4 list-decimal space-y-3 pl-6 text-sm leading-7 text-muted-foreground">{toolHowToSteps(locale).map(step => <li key={step}>{step}</li>)}</ol><div className="mt-10 space-y-8">{toolSectionsFor({ name: item.name, slug: item.slug, categorySlug: item.categorySlug, website: item.website }, locale).map(section => <section key={section.heading}><h2 className="text-xl font-semibold">{section.heading}</h2><SectionBody body={section.body} className="mt-4" /></section>)}</div><a href={item.website} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "mt-10")}><ExternalLink className="mr-2 h-4 w-4" />{labels.official}</a>{renderFaqBlock(toolDetailFaqs(locale, item))}</article></Shell>;
	}
	if (kind === "fingerprint" && "doc" in item) {
		const fpLab = ["canvas", "webgl", "audio-context", "timezone", "language", "hardware"].includes(item.slug)
			? <BrowserFingerprintLab locale={locale} />
			: item.slug === "webrtc"
				? <WebrtcLeakLab locale={locale} />
				: item.slug === "fonts"
					? <FontStackLab locale={locale} />
					: item.slug === "ja3-ja4"
						? <Ja4TlsLab locale={locale} />
						: null;
		return <Shell locale={locale} path={path} related={relatedSlot}><article className="mx-auto max-w-4xl"><header className="mb-10"><p className="eyebrow text-primary">{fingerprintCategoryLabel(locale, item.category)}</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{item.name} · {labels.fingerprint}</h1><p className="mt-5 text-lg leading-8 text-muted-foreground">{localizedResourceDescription(locale, kind, item)}</p></header>{fpLab && <div className="mb-10">{fpLab}</div>}<div className="grid gap-5 md:grid-cols-2"><Card><CardHeader><CardTitle className="text-base">{labels.fingerprint}</CardTitle></CardHeader><CardContent><p className="text-sm leading-7 text-muted-foreground">{fingerprintCopy(locale, item.name).what}</p></CardContent></Card><Card><CardHeader><CardTitle className="text-base">{labels.detection}</CardTitle></CardHeader><CardContent><p className="text-sm leading-7 text-muted-foreground">{fingerprintCopy(locale, item.name).detection}</p></CardContent></Card></div><h2 className="mt-10 text-xl font-semibold">{labels.mitigation}</h2><p className="mt-4 leading-8 text-muted-foreground">{fingerprintCopy(locale, item.name).mitigation}</p><div className="mt-10 space-y-8">{fingerprintSectionsFor({ name: item.name, slug: item.slug, category: item.category }, locale).map(section => <section key={section.heading}><h2 className="text-xl font-semibold">{section.heading}</h2><SectionBody body={section.body} className="mt-4" /></section>)}</div><a href={item.doc} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}><ExternalLink className="mr-2 h-4 w-4" />{labels.official}</a>{renderFaqBlock(fingerprintDetailFaqs(locale, item))}</article></Shell>;
	}
	if (kind === "guides" && "content" in item) return <Shell locale={locale} path={path} related={relatedSlot}><GuideArticle guide={item} locale={locale} /></Shell>;
	if (kind === "compare" && "browsers" in item) {
		const a = browserDisplay(browsers.find(browser => browser.slug === item.browsers[0]) ?? browsers[0], locale);
		const b = browserDisplay(browsers.find(browser => browser.slug === item.browsers[1]) ?? browsers[1], locale);
		const copy = comparisonCopy(locale, a, b);
		const questions = comparisonFaq(locale, a, b, copy);
		const rows: Array<[string, string | boolean, string | boolean]> = [
			[copy.fields.free, a.free, b.free], [copy.fields.price, a.price, b.price], [copy.fields.profiles, a.profiles, b.profiles],
			[copy.fields.platform, a.platforms.join(", "), b.platforms.join(", ")], [copy.fields.engine, a.engine, b.engine],
			[copy.fields.storage, a.storage, b.storage], [copy.fields.api, a.api, b.api], [copy.fields.automation, a.automation, b.automation], [copy.fields.proxy, a.proxy, b.proxy]
		];
		const valueCell = (value: string | boolean) => typeof value === "boolean" ? value ? <Check aria-label="Supported" className="h-4 w-4 text-success" /> : <Minus aria-label="Not listed" className="h-4 w-4 text-muted-foreground" /> : value;
		const faq = [
			{ q: questions[0], a: copy.verdict },
			{ q: questions[1], a: copy.source },
			{ q: questions[2], a: comparisonApiAnswer(locale, a, b) },
			{ q: questions[3], a: comparisonProxyAnswer(locale) },
			{ q: questions[4], a: comparisonIsolationAnswer(locale) }
		];
		const ptDeep = locale === "pt" ? ptCompareDeep2027[item.slug] : undefined;
		const ruDeep = locale === "ru" ? ruCompareDeep2027[item.slug] : undefined;
		const regionalDeep = ptDeep ?? ruDeep;
		const deepUi = locale === "ru"
			? {
				criterion: "Критерий",
				browserscanCta: "Проверить в BrowserScan Alternative",
				dnsCta: "Тест утечек DNS",
				webrtcCta: "Тест утечек WebRTC",
				easybrCta: "EasyBR: бесплатные профили",
				easybrUrl: easybrEnFreeUrl,
				disclosure: "Раскрытие: EasyBR является связанным с BrowserHub продуктом. Цены конкурентов уточняйте напрямую — проверяйте актуальные тарифы на официальном сайте.",
				faqTitle: "Частые вопросы (2027)",
				dataAttr: { "data-ru-compare-deep": ruDeep?.slug }
			}
			: {
				criterion: "Critério",
				browserscanCta: "Testar no BrowserScan Alternative",
				dnsCta: "Teste de vazamento DNS",
				webrtcCta: "Teste de vazamento WebRTC",
				easybrCta: "EasyBR: navegador antidetect grátis",
				easybrUrl: easybrPtFreeUrl,
				disclosure: "Divulgação: o EasyBR é um produto relacionado ao BrowserHub. Todos os preços de concorrentes exigem verificação direta — consulte os planos oficiais.",
				faqTitle: "Perguntas frequentes no Brasil (2027)",
				dataAttr: { "data-pt-compare-deep": ptDeep?.slug }
			};
		const pitfallsHeading = { "zh-cn": "常见误区", en: "Common pitfalls", ja: "よくある誤り", ko: "흔한 실수", es: "Errores comunes", pt: "Erros comuns", ru: "Частые ошибки" }[locale];
		return <Shell locale={locale} path={path} related={relatedSlot}><article className="mx-auto max-w-6xl [overflow-wrap:anywhere]">
			<header className="mb-10"><div className="flex flex-wrap items-center gap-4"><ResourceIcon name={a.name} src={a.icon} website={a.website} size={52} /><span className="text-2xl font-semibold">{a.name}</span><span className="rounded-full border px-3 py-1 font-mono text-sm text-muted-foreground">vs</span><ResourceIcon name={b.name} src={b.icon} website={b.website} size={52} /><span className="text-2xl font-semibold">{b.name}</span></div><h1 className="mt-7 text-3xl font-semibold tracking-tight sm:text-4xl">{a.name} vs {b.name}</h1><p className="mt-5 max-w-4xl text-lg leading-8 text-muted-foreground">{regionalDeep ? regionalDeep.description : copy.overview}</p></header>
			<section className="mb-8 rounded-xl border border-primary/30 bg-primary/[0.04] p-6"><p className="eyebrow text-primary">Verdict</p><p className="mt-3 leading-8 text-muted-foreground">{regionalDeep ? regionalDeep.tldr : copy.verdict}</p></section>
			{regionalDeep && (
				<section className="mb-10 space-y-6 rounded-xl border border-primary/30 bg-card p-6 [overflow-wrap:anywhere]" {...deepUi.dataAttr}>
					<div>
						<p className="eyebrow text-primary">{regionalDeep.eyebrow}</p>
						<h2 className="mt-1.5 text-xl font-semibold">{regionalDeep.heading}</h2>
					</div>
					<div className="overflow-x-auto rounded-lg border">
						<table className="w-full min-w-[540px] text-sm">
							<thead>
								<tr className="border-b bg-muted/50 text-left">
									<th className="p-3.5">{deepUi.criterion}</th>
									<th className="p-3.5">{regionalDeep.leftLabel}</th>
									<th className="p-3.5">{regionalDeep.rightLabel}</th>
								</tr>
							</thead>
							<tbody>
								{regionalDeep.rows.map(row => (
									<tr key={row.criterion} className="border-b last:border-0">
										<td className="p-3.5 font-medium text-muted-foreground">{row.criterion}</td>
										<td className="p-3.5">{row.left}</td>
										<td className="p-3.5">{row.right}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="space-y-5">
						{regionalDeep.sections.map(sec => (
							<div key={sec.heading}>
								<h3 className="text-base font-semibold">{sec.heading}</h3>
								<p className="mt-2 text-sm leading-7 text-muted-foreground">{sec.body}</p>
							</div>
						))}
					</div>
					<div className="flex flex-wrap gap-2 border-t pt-4">
						<Link href={localePath(locale, "tools/browserscan-alternative")} className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/[0.06] px-3.5 py-2 text-xs font-semibold text-primary hover:bg-primary/10">{deepUi.browserscanCta}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
						<Link href={localePath(locale, "tools/dns-leak-test")} className="inline-flex items-center gap-1.5 rounded-lg border bg-background px-3.5 py-2 text-xs font-medium hover:border-primary/40">{deepUi.dnsCta}</Link>
						<Link href={localePath(locale, "tools/webrtc-leak-test")} className="inline-flex items-center gap-1.5 rounded-lg border bg-background px-3.5 py-2 text-xs font-medium hover:border-primary/40">{deepUi.webrtcCta}</Link>
						<a href={deepUi.easybrUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-background px-3.5 py-2 text-xs font-semibold hover:border-primary">{deepUi.easybrCta}<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
					</div>
					<p className="text-xs leading-5 text-muted-foreground">{deepUi.disclosure}</p>
					<div className="space-y-3 border-t pt-4">
						<h3 className="text-base font-semibold">{deepUi.faqTitle}</h3>
						<dl className="divide-y">
							{regionalDeep.faq.map(row => (
								<div key={row.question} className="py-3">
									<dt className="text-sm font-semibold">{row.question}</dt>
									<dd className="mt-1.5 text-sm leading-6 text-muted-foreground">{row.answer}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>
			)}
			<Card><CardHeader><CardTitle>{labels.comparisonTable}</CardTitle></CardHeader><CardContent className="overflow-x-auto p-0"><table className="w-full min-w-[680px] text-sm"><thead><tr className="border-y bg-muted/50 text-left"><th className="p-4">{copy.fields.price}</th><th className="p-4">{a.name}</th><th className="p-4">{b.name}</th></tr></thead><tbody>{rows.map(([field, va, vb]) => <tr key={field} className="border-b last:border-0"><td className="p-4 font-medium text-muted-foreground">{field}</td><td className="p-4">{valueCell(va)}</td><td className="p-4">{valueCell(vb)}</td></tr>)}</tbody></table></CardContent></Card>
			<div className="grid gap-5 md:grid-cols-2">{[a, b].map(browser => <div key={browser.slug}><p className="mt-6 font-semibold">{browser.name}</p><ProductEvidence slug={browser.slug} locale={locale} compact name={browser.name} /></div>)}</div><section className="mt-8 grid gap-5 md:grid-cols-2"><Card><CardHeader><CardTitle>{copy.strengths}</CardTitle></CardHeader><CardContent><ul className="space-y-3 text-sm leading-7">{(a.pros.length ? a.pros : a.features).slice(0, 4).map(value => <li key={value}><Check className="mr-2 inline h-4 w-4 text-success" />{value}</li>)}</ul><p className="mt-5 border-t pt-4 text-sm text-muted-foreground">{a.bestFor.slice(0, 3).join(" · ")}</p></CardContent></Card><Card><CardHeader><CardTitle>{copy.limitations}</CardTitle></CardHeader><CardContent><ul className="space-y-3 text-sm leading-7">{(b.pros.length ? b.pros : b.features).slice(0, 4).map(value => <li key={value}><Check className="mr-2 inline h-4 w-4 text-success" />{value}</li>)}</ul><p className="mt-5 border-t pt-4 text-sm text-muted-foreground">{b.bestFor.slice(0, 3).join(" · ")}</p></CardContent></Card></section>
			<section className="mt-8"><h2 className="text-xl font-semibold">{copy.scenarios}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[a, b].flatMap(browser => browser.bestFor.slice(0, 2).map(scenario => <div key={`${browser.slug}-${scenario}`} className="rounded-lg border bg-card p-4 text-sm"><p className="font-medium">{browser.name}</p><p className="mt-2 text-muted-foreground">{scenario}</p></div>))}</div></section>
			{/* These sections are generated from the same reviewed fields as the table
			    above, so they render in every locale. `comparisonSectionsFor` picks the
			    body copy by locale (zh-cn and en carry full copy; the other locales
			    fall back to the English body with localised headings) and names both
			    products, so no paragraph repeats across the whole comparison set. */}
			{comparisonSectionsFor(a, b, locale).map(section => (
				<section key={section.heading} className="mt-10">
					<h2 className="text-xl font-semibold">{section.heading}</h2>
					<SectionBody body={section.body} className="mt-4" />
				</section>
			))}
			<ComparisonResearch slug={item.slug} locale={locale} />
			<section className="mt-10">
				<h2 className="text-xl font-semibold">{pitfallsHeading}</h2>
				<ul className="mt-4 space-y-3">{comparisonPitfalls(locale).map(pitfall => <li key={pitfall} className="flex items-start gap-2.5 text-sm leading-7 text-muted-foreground"><Minus className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground/50" aria-hidden="true" /><span>{pitfall}</span></li>)}</ul>
			</section>
			<section className="mt-10"><h2 className="text-xl font-semibold">{copy.faq}</h2><div className="mt-4 space-y-3">{faq.map(entry => <Card key={entry.q}><CardHeader><CardTitle className="text-base">{entry.q}</CardTitle></CardHeader><CardContent><p className="text-sm leading-7 text-muted-foreground">{entry.a}</p></CardContent></Card>)}</div></section>
			<p className="mt-10 border-t pt-5 text-xs leading-6 text-muted-foreground">{copy.source} · {labels.updated} {regionalDeep ? regionalDeep.updatedAt : "2027-01-02"}</p>
		</article></Shell>;
	}
	notFound();
}

export default async function LocalizedPage({ params }: { params: Promise<{ locale: string; segments?: string[] }> }) {
	const { locale: rawLocale, segments = [] } = await params;
	if (!isLocale(rawLocale)) notFound();
	const locale = rawLocale;
	const path = segments.join("/");
	const [kindRaw, slug] = segments;
	if (!path) {
		const homeGraph = jsonLd(locale, path, t(locale).homeTitle, t(locale).homeDescription, "WebSite");
		homeGraph[0].dateModified = "2027-01-02";
		const regionalFaq = HOME_REGIONAL_FAQ[locale];
		if (regionalFaq) {
			homeGraph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: regionalFaq.map(row => ({ "@type": "Question", name: row.q, acceptedAnswer: { "@type": "Answer", text: row.a } })) });
		}
		return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraph) }} />{locale === "zh-cn" ? <HomePage /> : <Home locale={locale} />}</>;
	}
	if (["about", "contact", "privacy"].includes(kindRaw) && !slug) {
		const infoKind = kindRaw as "about" | "contact" | "privacy";
		const meta = pageMeta(locale, path);
		const faq = infoFaq(infoKind, locale);
		// The visible FAQ block and this structured data read from the same source,
		// so the answers can never drift apart. `audit-seo` cross-checks that every
		// question and answer appears in the rendered article text.
		const graph = jsonLd(locale, path, meta.title, meta.description, infoKind === "contact" ? "ContactPage" : "WebPage");
		graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) });
		return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><InfoRoute locale={locale} kind={infoKind} /></>;
	}
	if (kindRaw === "resources" && !slug) {
		const copy = resourceHubCopy[locale] ?? resourceHubCopy.en;
		const url = `https://browserhub.co${localePath(locale, "resources")}`;
		const graph = [
			{ "@context": "https://schema.org", "@type": "CollectionPage", name: copy.h1, description: copy.description, url, inLanguage: locale },
			{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t(locale).home, item: `https://browserhub.co${localePath(locale)}` }, { "@type": "ListItem", position: 2, name: copy.title, item: url }] },
			{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: copy.faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) }
		];
		return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><Shell locale={locale} path="resources"><ResourceHubPage locale={locale} /></Shell></>;
	}
	const kind = kindRaw as LocalizedKind;
	if (!["browsers", "tools", "fingerprint", "guides", "compare"].includes(kind)) notFound();
	if (!slug) {
		const graph = jsonLd(locale, path, pageMeta(locale, path).title, pageMeta(locale, path).description, "CollectionPage");
		graph[0].dateModified = "2027-01-02";
		const hubFaqSchema = kind === "compare"
			? COMPARE_FAQ[locale]
			: (kind === "browsers" || kind === "tools" || kind === "fingerprint" || kind === "guides")
				? COLLECTION_HUB_FAQ[kind][locale]
				: undefined;
		if (hubFaqSchema?.length) {
			graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: hubFaqSchema.map(row => ({ "@type": "Question", name: row.q, acceptedAnswer: { "@type": "Answer", text: row.a } })) });
		}
		return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><Collection locale={locale} kind={kind} /></>;
	}
	if (kind === "tools") {
		const standalone = standaloneToolBySlug(slug);
		if (standalone) {
			const copy = standalone.copy[locale] ?? standalone.copy.en;
			const url = `https://browserhub.co${localePath(locale, path)}`;
			const graph = [
				{
					"@context": "https://schema.org",
					"@type": standalone.slug === "2fa-authenticator" || standalone.slug === "whoer-alternative" || standalone.slug === "currency-converter" || standalone.slug === "speed-test" || standalone.slug === "ipcheck" || standalone.slug === "http-header-analyzer" || standalone.slug === "cidr-subnet-calculator" ? "SoftwareApplication" : "WebApplication",
					name: copy.h1,
					description: copy.description,
					url,
					inLanguage: locale,
					applicationCategory: "UtilitiesApplication",
					operatingSystem: "Any (Web Browser)",
					dateModified: standalone.updatedAt,
					featureList: copy.features,
					offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
					publisher: { "@type": "Organization", name: "BrowserHub", url: "https://browserhub.co/" }
				},
				{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [
						{ "@type": "ListItem", position: 1, name: t(locale).home, item: `https://browserhub.co${localePath(locale)}` },
						{ "@type": "ListItem", position: 2, name: t(locale).tools, item: `https://browserhub.co${localePath(locale, "tools")}` },
						{ "@type": "ListItem", position: 3, name: copy.name, item: url }
					]
				},
				{
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: copy.faq.map(row => ({
						"@type": "Question",
						name: row.question,
						acceptedAnswer: { "@type": "Answer", text: row.answer }
					}))
				}
			];
			return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><Shell locale={locale} path={path}><StandaloneToolPage tool={standalone} locale={locale} /></Shell></>;
		}
	}
	const item = resourceFor(kind, slug);
	if (!item || ("availableLocales" in item && item.availableLocales && !item.availableLocales.includes(locale))) notFound();
	const meta = pageMeta(locale, path);
	return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale, path, meta.title, meta.description, kind === "guides" || kind === "compare" ? "Article" : kind === "fingerprint" ? "TechArticle" : kind === "browsers" ? "SoftwareApplication" : "WebApplication", item)) }} /><Detail locale={locale} kind={kind} item={item} /></>;
}
