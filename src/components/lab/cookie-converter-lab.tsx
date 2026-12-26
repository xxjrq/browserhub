"use client";

import { useState } from "react";
import { ArrowLeftRight, Copy, Check, Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import type { StandaloneToolSlug } from "@/data/standalone-tools";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type CookieItem = {
	domain: string;
	name: string;
	value: string;
	path?: string;
	secure?: boolean;
	expirationDate?: number;
	httpOnly?: boolean;
	sameSite?: string;
};

const SAMPLE_JSON = JSON.stringify([
	{ domain: ".example.com", name: "session_id", value: "demo_token_abc123", path: "/", secure: true, httpOnly: true, expirationDate: 1893456000, sameSite: "Lax" }
], null, 2);

function jsonToNetscape(text: string): string {
	const arr = JSON.parse(text) as CookieItem[];
	if (!Array.isArray(arr)) throw new Error("Expected a JSON array of cookie objects");
	const header = "# Netscape HTTP Cookie File\n# Generated locally by BrowserHub Cookie Converter";
	const rows = arr.map(c => {
		const domain = c.domain || "";
		const includeSub = domain.startsWith(".") ? "TRUE" : "FALSE";
		const p = c.path || "/";
		const secure = c.secure ? "TRUE" : "FALSE";
		const exp = Math.floor(Number(c.expirationDate ?? 0));
		return [domain, includeSub, p, secure, String(exp), c.name || "", c.value || ""].join("\t");
	});
	return [header, ...rows].join("\n");
}

function netscapeToJson(text: string): string {
	const items: CookieItem[] = [];
	for (const raw of text.split(/\r?\n/)) {
		const line = raw.trim();
		if (!line || line.startsWith("#")) continue;
		const cols = raw.split("\t");
		if (cols.length < 7) continue;
		items.push({
			domain: cols[0],
			path: cols[2] || "/",
			secure: cols[3].toUpperCase() === "TRUE",
			expirationDate: Number(cols[4]) || 0,
			name: cols[5],
			value: cols.slice(6).join("\t")
		});
	}
	return JSON.stringify(items, null, 2);
}

export function CookieConverterLab({ locale = "en", standaloneSlug }: { locale?: Locale; standaloneSlug?: StandaloneToolSlug }) {
	const zh = locale === "zh-cn";
	const [input, setInput] = useState(SAMPLE_JSON);
	const [output, setOutput] = useState("");
	const [mode, setMode] = useState<"toNetscape" | "toJson">("toNetscape");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const run = (target: "toNetscape" | "toJson") => {
		setError("");
		setMode(target);
		trackToolRun(standaloneSlug ?? "cookie-converter", locale);
		try {
			setOutput(target === "toNetscape" ? jsonToNetscape(input) : netscapeToJson(input));
		} catch (err) {
			setError(zh ? `解析失败：${String(err)}` : `Parse error: ${String(err)}`);
			setOutput("");
		}
	};

	const copyOut = async () => {
		if (!output) return;
		await navigator.clipboard.writeText(output);
		trackCopyToolOutput(standaloneSlug ?? "cookie-converter", mode, locale);
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	};

	const downloadOut = () => {
		if (!output) return;
		const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = mode === "toNetscape" ? "cookies.txt" : "cookies.json";
		a.click();
		URL.revokeObjectURL(url);
	};

	return (
		<div className="bento-card rounded-2xl p-5 sm:p-6" data-lab="cookie">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{zh ? "Cookie JSON ↔ Netscape 格式互转器" : "Cookie JSON ↔ Netscape Converter"}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">
						{zh ? "100% 本地浏览器转换，严禁将真实生产账号 Cookie 上传至陌生在线转换站。" : "Converts locally in memory so you never upload live session cookies to unknown third-party converters."}
					</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<button type="button" onClick={() => run("toNetscape")} className={cn(buttonVariants({ size: "sm" }))} data-testid="cookie-to-netscape">
						<ArrowLeftRight className="mr-1.5 h-3.5 w-3.5" />
						JSON → Netscape
					</button>
					<button type="button" onClick={() => run("toJson")} className={cn(buttonVariants({ variant: "outline", size: "sm" }))} data-testid="cookie-to-json">
						Netscape → JSON
					</button>
				</div>
			</div>

			<div className="mt-4 grid gap-3 md:grid-cols-2">
				<textarea value={input} onChange={e => setInput(e.target.value)} rows={6} className="w-full rounded-xl border border-border/70 bg-background/60 p-3 font-mono text-xs outline-none focus-visible:border-primary/60" />
				<div>
					<textarea value={output} readOnly rows={6} placeholder={zh ? "转换结果会显示在这里" : "Converted output appears here"} className="w-full rounded-xl border border-border/70 bg-background/40 p-3 font-mono text-xs outline-none" data-testid="cookie-output" />
					{error && <p className="mt-2 text-xs text-destructive">{error}</p>}
					{output && (
						<div className="mt-2 flex gap-2">
							<button type="button" onClick={copyOut} className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
								{copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
								{zh ? "复制" : "Copy"}
							</button>
							<button type="button" onClick={downloadOut} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
								<Download className="mr-1.5 h-3.5 w-3.5" />
								{mode === "toNetscape" ? "cookies.txt" : "cookies.json"}
							</button>
						</div>
					)}
				</div>
			</div>

			{standaloneSlug && <ToolResultCta slug={standaloneSlug} locale={locale} riskDetected={Boolean(output)} />}
		</div>
	);
}
