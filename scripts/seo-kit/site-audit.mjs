#!/usr/bin/env node
/**
 * Free Semrush Site Audit alternative for BrowserHub static export (out/).
 * Computes a 0-100 Site Health Score and reports actionable SEO defects.
 *
 * Usage:
 *   node scripts/seo-kit/site-audit.mjs [--dir out] [--out docs/seo/site-health.json]
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const dirIdx = args.indexOf("--dir");
const outDir = dirIdx !== -1 && args[dirIdx + 1] ? path.resolve(ROOT, args[dirIdx + 1]) : path.resolve(ROOT, "out");
const outIdx = args.indexOf("--out");
const reportPath = outIdx !== -1 && args[outIdx + 1] ? path.resolve(ROOT, args[outIdx + 1]) : null;
const ORIGIN = "https://browserhub.co";

const CORE_FINGERPRINT_PATTERNS = [
	/antidetect/i, /fingerprint/i, /webrtc/i, /canvas/i, /webgl/i, /audio/i,
	/socks5/i, /proxy/i, /ja3|ja4|tls/i, /cookie/i, /font/i, /timezone/i,
	/multi-account/i, /adspower|gologin|multilogin|octo|dolphin|camoufox|morelogin|incogniton|kameleo|bitbrowser|dicloak|hidemyacc|easybr/i,
	/指纹|防关联|代理|泄漏|对比|多账号/
];

const AI_CONSUMER_PATTERNS = [
	/trip-planning/i, /expense-report/i, /job-application/i, /rental-listings/i,
	/used-car-recalls/i, /scholarship/i, /volunteer-opportunity/i, /degree-plan/i,
	/contractor-license/i, /laptop-dock/i, /conference-agenda/i, /subscriptions-before-cancelling/i
];

function walk(dir, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, out);
		else if (entry.name.endsWith(".html")) out.push(full);
	}
	return out;
}

function normalizeRoute(p) {
	const clean = p.split("#")[0].split("?")[0];
	if (clean.endsWith("/index.html")) return clean.slice(0, -10);
	if (/\.[a-z0-9]+$/i.test(clean)) return clean;
	return clean.endsWith("/") ? clean : `${clean}/`;
}

function stripTags(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, " ")
		.replace(/<style[\s\S]*?<\/style>/gi, " ")
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function main() {
	if (!fs.existsSync(outDir)) {
		console.error(`Missing export dir: ${outDir}`);
		process.exit(1);
	}

	const files = walk(outDir);
	const allRoutes = new Set();
	const indexableRoutes = new Set();
	const inboundCount = new Map();
	const alternatesByRoute = new Map();

	let totalIndexable = 0;
	let hasFaq = 0;
	let jsonLdErrors = 0;
	let multiH1 = 0;
	let missingDesc = 0;
	let shortDesc = 0;
	let longTitleEn = 0;
	let longTitleZh = 0;
	let enHanzi = 0;
	let brokenInternalLinks = 0;

	const enHanziSamples = [];
	const longTitleEnSamples = [];
	const shortDescSamples = [];
	const brokenLinkSamples = [];
	const focusStats = {};

	const parsed = [];

	for (const file of files) {
		const relRaw = "/" + path.relative(outDir, file).replace(/\\/g, "/");
		if (/^\/google[a-f0-9]+\.html$/i.test(relRaw)) continue;
		if (/^\/(?:404|_not-found)/.test(relRaw)) continue;
		const route = normalizeRoute(relRaw);
		const html = fs.readFileSync(file, "utf8");
		allRoutes.add(route);

		const isNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
		const canHref = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
		const canRoute = canHref ? normalizeRoute(new URL(canHref, ORIGIN).pathname) : route;
		const isSelfCanonical = canRoute === route;
		if (!isNoindex && isSelfCanonical) indexableRoutes.add(route);

		parsed.push({ route, html, isNoindex, isSelfCanonical });
	}

	for (const { route, html, isNoindex, isSelfCanonical } of parsed) {
		const links = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].map(m => m[1]);
		for (const href of links) {
			if (!href || /^(?:mailto:|tel:|javascript:|data:|#)/i.test(href)) continue;
			let target;
			try { target = new URL(href, `${ORIGIN}${route}`); } catch { continue; }
			if (target.origin !== ORIGIN) continue;
			const targetRoute = normalizeRoute(target.pathname);
			inboundCount.set(targetRoute, (inboundCount.get(targetRoute) ?? 0) + 1);
			if (!allRoutes.has(targetRoute)) {
				const diskFile = path.resolve(outDir, `.${decodeURIComponent(target.pathname)}`);
				if (!diskFile.startsWith(outDir) || !fs.existsSync(diskFile)) {
					brokenInternalLinks++;
					if (brokenLinkSamples.length < 20) brokenLinkSamples.push({ route, href });
				}
			}
		}

		if (isNoindex || !isSelfCanonical) continue;
		totalIndexable++;

		const locMatch = route.match(/^\/(zh-cn|en|ja|ko|es|pt|ru)\//);
		const loc = locMatch ? locMatch[1] : "root";

		const h1s = html.match(/<h1[\s>]/gi) ?? [];
		if (h1s.length !== 1) multiH1++;

		const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
		const title = (titleM?.[1] ?? "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").trim();
		if ((loc === "en" || loc === "root") && title.length > 68) {
			longTitleEn++;
			if (longTitleEnSamples.length < 20) longTitleEnSamples.push({ route, len: title.length, title });
		}
		if (loc === "zh-cn" && title.length > 50) longTitleZh++;

		const descM = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
		const desc = (descM?.[1] ?? "").trim();
		if (!desc) missingDesc++;
		else if (desc.length < 50) {
			shortDesc++;
			if (shortDescSamples.length < 20) shortDescSamples.push({ route, len: desc.length, desc });
		}

		if (html.includes('"FAQPage"')) hasFaq++;
		for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
			try { JSON.parse(m[1]); } catch { jsonLdErrors++; }
		}

		if (loc === "en") {
			const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
			const txt = stripTags(mainHtml);
			const cjk = txt.match(/[\u4e00-\u9fff]+/g);
			if (cjk) {
				enHanzi++;
				if (enHanziSamples.length < 20) enHanziSamples.push({ route, samples: [...new Set(cjk)].slice(0, 8) });
			}
		}

		const altMap = {};
		for (const m of html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*>/gi)) {
			const lang = m[0].match(/hreflang=["']([^"']+)["']/i)?.[1]?.toLowerCase();
			const href = m[0].match(/href=["']([^"']+)["']/i)?.[1];
			if (lang && href) altMap[lang] = normalizeRoute(new URL(href, ORIGIN).pathname);
		}
		alternatesByRoute.set(route, { htmlLang: (html.match(/<html[^>]+lang=["']([^"']+)["']/i)?.[1] ?? "").toLowerCase(), altMap });

		if (["/", "/zh-cn/", "/en/", "/zh-cn/guides/", "/en/guides/"].includes(route)) {
			const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
			const guideLinks = [...new Set([...mainHtml.matchAll(/href=["']([^"']*\/guides\/[^"'#?]+)["']/gi)].map(m => m[1]))];
			const first12 = guideLinks.slice(0, 12);
			const fpHits = first12.filter(u => CORE_FINGERPRINT_PATTERNS.some(re => re.test(u))).length;
			const consumerHits = first12.filter(u => AI_CONSUMER_PATTERNS.some(re => re.test(u))).length;
			focusStats[route] = {
				totalGuideLinks: guideLinks.length,
				first12Count: first12.length,
				first12FingerprintCore: fpHits,
				first12AiConsumer: consumerHits
			};
		}
	}

	let nonReciprocalHreflang = 0;
	for (const [route, info] of alternatesByRoute.entries()) {
		if (!info.htmlLang) continue;
		for (const [lang, target] of Object.entries(info.altMap)) {
			if (lang === "x-default") continue;
			const peer = alternatesByRoute.get(target);
			if (!peer || peer.altMap[info.htmlLang] !== route) nonReciprocalHreflang++;
		}
	}

	let orphanPages = 0;
	const orphanSamples = [];
	for (const route of indexableRoutes) {
		if (route === "/" || /^\/(zh-cn|en|ja|ko|es|pt|ru)\/$/.test(route)) continue;
		if ((inboundCount.get(route) ?? 0) === 0) {
			orphanPages++;
			if (orphanSamples.length < 15) orphanSamples.push(route);
		}
	}

	const faqCoverage = totalIndexable ? Number(((hasFaq / totalIndexable) * 100).toFixed(1)) : 0;

	// Weighted health score (0-100)
	let penalty = 0;
	penalty += Math.min(20, brokenInternalLinks * 5);
	penalty += Math.min(15, jsonLdErrors * 5);
	penalty += Math.min(15, multiH1 * 5);
	penalty += Math.min(15, enHanzi * 5);
	penalty += Math.min(15, nonReciprocalHreflang * 2);
	penalty += Math.min(10, missingDesc * 2);
	penalty += Math.min(10, orphanPages * 2);
	penalty += Math.min(8, Math.round((longTitleEn / Math.max(1, totalIndexable)) * 60));
	penalty += Math.min(6, Math.round((shortDesc / Math.max(1, totalIndexable)) * 50));
	penalty += Math.min(6, Math.round(((100 - faqCoverage) / 100) * 8));
	const healthScore = Math.max(0, Math.min(100, 100 - penalty));

	const report = {
		generatedAt: new Date().toISOString(),
		dir: outDir,
		healthScore,
		metrics: {
			totalIndexable,
			hasFaq,
			faqCoveragePct: faqCoverage,
			jsonLdErrors,
			multiH1,
			enHanzi,
			brokenInternalLinks,
			nonReciprocalHreflang,
			orphanPages,
			missingDesc,
			shortDesc,
			longTitleEn,
			longTitleZh
		},
		focusStats,
		samples: {
			enHanzi: enHanziSamples,
			longTitleEn: longTitleEnSamples,
			shortDesc: shortDescSamples,
			brokenLinks: brokenLinkSamples,
			orphans: orphanSamples
		}
	};

	if (reportPath) {
		fs.mkdirSync(path.dirname(reportPath), { recursive: true });
		fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
	}

	console.log(`=== BrowserHub Site Health Score: ${healthScore}/100 ===`);
	console.log(JSON.stringify(report.metrics, null, 2));
	console.log("Top-of-page Guide Focus:", JSON.stringify(focusStats, null, 2));
	if (reportPath) console.log(`Saved: ${reportPath}`);
}

main();
