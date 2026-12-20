#!/usr/bin/env node
/**
 * Free Semrush Keyword Magic Tool alternative for BrowserHub.
 * Queries Google Autocomplete, Bing Autosuggest, and DuckDuckGo Autocomplete
 * without paid API keys, then diffs results against existing site routes/titles.
 *
 * Usage:
 *   node scripts/seo-kit/keyword-miner.mjs [--out docs/seo/semrush-free-keyword-gaps-2026-12-20.json]
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const outArgIdx = args.indexOf("--out");
const outJsonPath = outArgIdx !== -1 && args[outArgIdx + 1]
	? path.resolve(ROOT, args[outArgIdx + 1])
	: path.resolve(ROOT, "docs/seo/semrush-free-keyword-gaps-2026-12-20.json");
const outMdPath = outJsonPath.replace(/\.json$/i, ".md");

const SEEDS = [
	// English core & commercial
	{ q: "antidetect browser", lang: "en" },
	{ q: "free antidetect browser", lang: "en" },
	{ q: "best antidetect browser", lang: "en" },
	{ q: "open source antidetect browser", lang: "en" },
	{ q: "adspower vs", lang: "en" },
	{ q: "gologin vs", lang: "en" },
	{ q: "multilogin vs", lang: "en" },
	{ q: "octo browser vs", lang: "en" },
	{ q: "dolphin anty vs", lang: "en" },
	{ q: "camoufox", lang: "en" },
	// English diagnostic & proxy/error
	{ q: "browser fingerprint test", lang: "en" },
	{ q: "webrtc leak test", lang: "en" },
	{ q: "canvas fingerprint test", lang: "en" },
	{ q: "font fingerprint test", lang: "en" },
	{ q: "ja4 fingerprint", lang: "en" },
	{ q: "socks5 proxy chrome", lang: "en" },
	{ q: "err_proxy_connection_failed chrome", lang: "en" },
	{ q: "cloudflare turnstile antidetect", lang: "en" },
	{ q: "cookie json to netscape", lang: "en" },
	{ q: "patchright vs nodriver", lang: "en" },
	// Chinese core
	{ q: "指纹浏览器", lang: "zh" },
	{ q: "免费指纹浏览器", lang: "zh" },
	{ q: "防关联浏览器", lang: "zh" },
	{ q: "指纹浏览器 对比", lang: "zh" },
	{ q: "webrtc 泄漏检测", lang: "zh" },
	{ q: "socks5 代理 chrome", lang: "zh" },
	{ q: "ja4 指纹", lang: "zh" },
	{ q: "cloudflare 验证 循环", lang: "zh" }
];

async function fetchJson(url, timeoutMs = 7000) {
	const ctrl = new AbortController();
	const timer = setTimeout(() => ctrl.abort(), timeoutMs);
	try {
		const res = await fetch(url, {
			signal: ctrl.signal,
			headers: { "User-Agent": "Mozilla/5.0 (compatible; BrowserHubSEOKit/1.0)" }
		});
		if (!res.ok) return null;
		return await res.json();
	} catch {
		return null;
	} finally {
		clearTimeout(timer);
	}
}

async function queryGoogle(q, lang) {
	const hl = lang === "zh" ? "zh-CN" : "en";
	const data = await fetchJson(`https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl}&q=${encodeURIComponent(q)}`);
	return Array.isArray(data?.[1]) ? data[1].map(String) : [];
}

async function queryBing(q, lang) {
	const mkt = lang === "zh" ? "zh-CN" : "en-US";
	const data = await fetchJson(`https://api.bing.com/osjson.aspx?market=${mkt}&query=${encodeURIComponent(q)}`);
	return Array.isArray(data?.[1]) ? data[1].map(String) : [];
}

async function queryDDG(q) {
	const data = await fetchJson(`https://duckduckgo.com/ac/?q=${encodeURIComponent(q)}&type=list`);
	if (Array.isArray(data?.[1])) return data[1].map(String);
	if (Array.isArray(data)) return data.map(item => item?.phrase).filter(Boolean).map(String);
	return [];
}

function classifyIntent(kw) {
	const lower = kw.toLowerCase();
	if (/\bvs\b|alternative|compare|对比|替代|哪个好/.test(lower)) return "Comparison";
	if (/\bfree\b|pricing|cheap|quota|开源|open source|免费|价格/.test(lower)) return "Free & Commercial";
	if (/test|check|checker|leak|detect|converter|format|检测|查询|泄漏|转换|解码/.test(lower)) return "Diagnostic Tool";
	if (/err_|error|fix|turnstile|cloudflare|socks5|proxy|报错|修复|代理|验证|循环/.test(lower)) return "Proxy & Error Fix";
	if (/patchright|nodriver|camoufox|playwright|puppeteer|selenium|stealth|automation|自动化/.test(lower)) return "Stealth Automation";
	return "General Antidetect";
}

function loadExistingCorpus() {
	const corpus = [];
	const outDir = path.join(ROOT, "out");
	function walk(dir) {
		if (!fs.existsSync(dir)) return;
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, entry.name);
			if (entry.isDirectory()) walk(full);
			else if (entry.name.endsWith(".html")) {
				const rel = path.relative(outDir, full).replace(/\\/g, "/");
				if (rel.includes("404") || rel.includes("_not-found")) continue;
				const html = fs.readFileSync(full, "utf8");
				const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").toLowerCase();
				corpus.push(`${rel.toLowerCase()} ${title}`);
			}
		}
	}
	walk(outDir);
	return corpus;
}

function isCovered(keyword, corpus) {
	const norm = keyword.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
	const tokens = norm.split(/\s+/).filter(t => t.length >= 2 && !["the", "for", "and", "how", "what", "with", "best", "top", "2025", "2026"].includes(t));
	if (!tokens.length) return false;
	for (const doc of corpus) {
		const hits = tokens.filter(t => doc.includes(t)).length;
		if (hits === tokens.length || (tokens.length >= 4 && hits >= tokens.length - 1)) return true;
	}
	return false;
}

async function main() {
	const corpus = loadExistingCorpus();
	const map = new Map();
	const sourceStats = { google: 0, bing: 0, ddg: 0 };

	for (const seed of SEEDS) {
		const [g, b, d] = await Promise.all([
			queryGoogle(seed.q, seed.lang),
			queryBing(seed.q, seed.lang),
			queryDDG(seed.q)
		]);
		sourceStats.google += g.length;
		sourceStats.bing += b.length;
		sourceStats.ddg += d.length;

		for (const [src, list] of [["google", g], ["bing", b], ["ddg", d]]) {
			for (const raw of list) {
				const kw = raw.trim().replace(/\s+/g, " ");
				if (!kw || kw.length < 3) continue;
				const key = kw.toLowerCase();
				const existing = map.get(key) ?? {
					keyword: kw,
					lang: seed.lang,
					intent: classifyIntent(kw),
					sources: new Set(),
					seeds: new Set(),
					covered: isCovered(kw, corpus)
				};
				existing.sources.add(src);
				existing.seeds.add(seed.q);
				map.set(key, existing);
			}
		}
	}

	const all = [...map.values()]
		.map(item => ({
			keyword: item.keyword,
			lang: item.lang,
			intent: item.intent,
			sourceCount: item.sources.size,
			sources: [...item.sources].sort(),
			seeds: [...item.seeds],
			covered: item.covered
		}))
		.sort((a, b) => (Number(a.covered) - Number(b.covered)) || (b.sourceCount - a.sourceCount) || a.intent.localeCompare(b.intent));

	const gaps = all.filter(item => !item.covered);
	const byIntent = {};
	for (const item of gaps) {
		byIntent[item.intent] = byIntent[item.intent] ?? [];
		byIntent[item.intent].push(item);
	}

	const report = {
		generatedAt: new Date().toISOString(),
		seedsCount: SEEDS.length,
		sourceHits: sourceStats,
		totalUniqueKeywords: all.length,
		coveredKeywords: all.length - gaps.length,
		gapKeywords: gaps.length,
		byIntentSummary: Object.fromEntries(Object.entries(byIntent).map(([k, v]) => [k, v.length])),
		topGaps: gaps.slice(0, 120),
		allKeywords: all
	};

	fs.mkdirSync(path.dirname(outJsonPath), { recursive: true });
	fs.writeFileSync(outJsonPath, JSON.stringify(report, null, 2));

	const mdLines = [
		`# BrowserHub 免费关键词缺口挖掘报告（Semrush Free Alternative）`,
		``,
		`- 生成时间：\`${report.generatedAt}\``,
		`- 种子词数：\`${report.seedsCount}\``,
		`- 数据源返回：Google \`${sourceStats.google}\` / Bing \`${sourceStats.bing}\` / DuckDuckGo \`${sourceStats.ddg}\``,
		`- 去重总词数：\`${report.totalUniqueKeywords}\`（已覆盖 \`${report.coveredKeywords}\` / **空白缺口 \`${report.gapKeywords}\`**）`,
		``,
		`## 按意图统计空白词`,
		``,
		...Object.entries(report.byIntentSummary).map(([intent, count]) => `- **${intent}**: ${count}`),
		``,
		`## 高优先空白词 Top 80（按跨引擎重合度排序）`,
		``,
		`| 关键词 | 语言 | 意图 | 命中引擎数 | 来源 |`,
		`| :--- | :--- | :--- | :--- | :--- |`,
		...gaps.slice(0, 80).map(g => `| ${g.keyword.replace(/\|/g, "\\|")} | ${g.lang} | ${g.intent} | ${g.sourceCount} | ${g.sources.join(", ")} |`)
	];
	fs.writeFileSync(outMdPath, mdLines.join("\n"));

	console.log(`Keyword Miner complete: ${all.length} unique (${gaps.length} gaps) | Google=${sourceStats.google} Bing=${sourceStats.bing} DDG=${sourceStats.ddg}`);
	console.log(`Saved: ${outJsonPath}`);
	console.log(`Saved: ${outMdPath}`);
}

main().catch(err => {
	console.error(err);
	process.exit(1);
});
