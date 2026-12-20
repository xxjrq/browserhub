#!/usr/bin/env node
/**
 * Free Semrush Organic & Crawl Monitor alternative for BrowserHub.
 * Aggregates recent Nginx access logs from browserhub-deploy (read-only).
 *
 * Usage:
 *   node scripts/seo-kit/log-intel.mjs [--out docs/seo/crawl-intel-2026-12-20.json]
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const outPath = outIdx !== -1 && args[outIdx + 1]
	? path.resolve(ROOT, args[outIdx + 1])
	: path.resolve(ROOT, "docs/seo/crawl-intel-2026-12-20.json");

const REMOTE_PY = `
import glob, gzip, json, re, collections

files = sorted(glob.glob("/var/log/nginx/browserhub.co.access.log*"))
bots = collections.Counter()
status = collections.Counter()
human_paths = collections.Counter()
google_paths = collections.Counter()
bing_paths = collections.Counter()
openai_paths = collections.Counter()
real_404 = collections.Counter()
refs = collections.Counter()
search_refs = collections.Counter()
total = 0

SCAN_RE = re.compile(r"\\.(env|git|php|bak|old|save|sql|yml|yaml|ini|conf|npmrc)$|wp-login|wp-admin|wp-content|cgi-bin|phpmyadmin|xmlrpc|well-known/traffic-advice", re.I)

for f in files:
    op = gzip.open if f.endswith(".gz") else open
    try:
        with op(f, "rt", errors="ignore") as fh:
            for line in fh:
                total += 1
                m = re.search(r'"(GET|POST|HEAD) ([^ ]+) HTTP/[0-9.]+" ([0-9]{3}) [0-9]+ "([^"]*)" "([^"]*)"', line)
                if not m:
                    continue
                _, p, st, ref, ua = m.groups()
                clean_p = p.split("?")[0]
                status[st] += 1
                if st == "404" and not SCAN_RE.search(clean_p):
                    real_404[clean_p] += 1
                ual = ua.lower()
                is_static = clean_p.startswith("/_next/") or clean_p.endswith((".png",".svg",".ico",".css",".js",".woff2",".webmanifest"))
                if "googlebot" in ual:
                    bots["Googlebot"] += 1
                    if st == "200" and not is_static:
                        google_paths[clean_p] += 1
                elif "bingbot" in ual:
                    bots["Bingbot"] += 1
                    if st == "200" and not is_static:
                        bing_paths[clean_p] += 1
                elif "baiduspider" in ual:
                    bots["Baiduspider"] += 1
                elif "bytespider" in ual:
                    bots["Bytespider"] += 1
                elif "gptbot" in ual or "chatgpt" in ual or "oai-searchbot" in ual:
                    bots["OpenAI/GPT"] += 1
                    if st == "200" and not is_static:
                        openai_paths[clean_p] += 1
                elif "claudebot" in ual or "anthropic" in ual:
                    bots["ClaudeBot"] += 1
                elif "perplexity" in ual:
                    bots["Perplexity"] += 1
                elif "yandex" in ual:
                    bots["YandexBot"] += 1
                elif any(x in ual for x in ("ahrefs","semrush","mj12","dotbot")):
                    bots["SEO-Bots"] += 1
                elif any(x in ual for x in ("bot","spider","crawler","curl","python","go-http")):
                    bots["Other-Bots"] += 1
                else:
                    bots["Human/Browser"] += 1
                    if st == "200" and not is_static:
                        human_paths[clean_p] += 1
                if ref and ref != "-" and "browserhub.co" not in ref and "draxgr.cc" not in ref:
                    refs[ref[:120]] += 1
                    if any(s in ref.lower() for s in ("google.", "bing.", "baidu.", "perplexity.", "brave.", "duckduckgo.", "yandex.")):
                        search_refs[ref[:120]] += 1
    except Exception:
        pass

print(json.dumps({
    "logFiles": len(files),
    "totalRequests": total,
    "status": status.most_common(12),
    "bots": bots.most_common(15),
    "topHuman200": human_paths.most_common(30),
    "topGooglebot200": google_paths.most_common(25),
    "topBingbot200": bing_paths.most_common(25),
    "topOpenAI200": openai_paths.most_common(25),
    "topReal404": real_404.most_common(30),
    "topSearchReferrers": search_refs.most_common(25),
    "topExternalReferrers": refs.most_common(25)
}))
`;

const raw = execFileSync("ssh", ["-o", "ConnectTimeout=10", "browserhub-deploy", "python3 -"], {
	input: REMOTE_PY,
	encoding: "utf8",
	maxBuffer: 4 * 1024 * 1024
});

const data = {
	generatedAt: new Date().toISOString(),
	host: "browserhub-deploy",
	...JSON.parse(raw)
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
console.log(`Log Intel saved: ${outPath}`);
console.log(`Total 14d requests: ${data.totalRequests} | Googlebot=${Object.fromEntries(data.bots).Googlebot ?? 0} | Bingbot=${Object.fromEntries(data.bots).Bingbot ?? 0} | OpenAI=${Object.fromEntries(data.bots)["OpenAI/GPT"] ?? 0}`);
console.log("Top real (non-scanner) 404s:", data.topReal404.slice(0, 10));
