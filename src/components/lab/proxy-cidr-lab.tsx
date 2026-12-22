"use client";

import { useState } from "react";
import { AlertTriangle, Check, Copy, RefreshCw, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";

type ParsedProxy = {
	raw: string;
	scheme: string;
	host: string;
	port: string;
	user?: string;
	pass?: string;
	slash24?: string;
};

function parseProxyLine(line: string, defaultScheme: string): ParsedProxy | null {
	const raw = line.trim();
	if (!raw) return null;
	let scheme = defaultScheme;
	let rest = raw;
	const schemeMatch = rest.match(/^(socks5h?|https?):\/\//i);
	if (schemeMatch) {
		scheme = schemeMatch[1].toLowerCase();
		rest = rest.slice(schemeMatch[0].length);
	}
	let user: string | undefined;
	let pass: string | undefined;
	let hostPort = rest;

	if (rest.includes("@")) {
		const [auth, hp] = rest.split("@");
		hostPort = hp;
		const idx = auth.indexOf(":");
		if (idx !== -1) {
			user = auth.slice(0, idx);
			pass = auth.slice(idx + 1);
		} else {
			user = auth;
		}
	} else {
		const parts = rest.split(":");
		if (parts.length === 4) {
			hostPort = `${parts[0]}:${parts[1]}`;
			user = parts[2];
			pass = parts[3];
		}
	}

	const hpMatch = hostPort.match(/^([^:/\s]+):(\d{1,5})/);
	if (!hpMatch) return null;
	const host = hpMatch[1];
	const port = hpMatch[2];
	const ipv4Match = host.match(/^(\d{1,3}\.\d{1,3}\.\d{1,3})\.(\d{1,3})$/);
	const slash24 = ipv4Match ? `${ipv4Match[1]}.0/24` : undefined;
	return { raw, scheme, host, port, user, pass, slash24 };
}

const SAMPLE_PROXIES = [
	"198.51.100.12:1080:demoUser1:demoPass1",
	"198.51.100.44:1080:demoUser2:demoPass2",
	"socks5://demoUser3:demoPass3@203.0.113.19:10808"
].join("\n");

export function ProxyCidrLab({ locale = "en" }: { locale?: Locale }) {
	const zh = locale === "zh-cn";
	const [input, setInput] = useState(SAMPLE_PROXIES);
	const [scheme, setScheme] = useState("socks5");
	const [format, setFormat] = useState<"url" | "colon" | "at">("url");
	const [output, setOutput] = useState("");
	const [overlaps, setOverlaps] = useState<Array<[string, number]>>([]);
	const [cliSnippet, setCliSnippet] = useState("");
	const [hasSocksAuth, setHasSocksAuth] = useState(false);
	const [copied, setCopied] = useState(false);

	const convert = () => {
		const parsed = input.split(/\r?\n/).map(line => parseProxyLine(line, scheme)).filter((p): p is ParsedProxy => Boolean(p));
		const converted = parsed.map(p => {
			if (format === "colon") return p.user ? `${p.host}:${p.port}:${p.user}:${p.pass ?? ""}` : `${p.host}:${p.port}`;
			if (format === "at") return p.user ? `${p.user}:${p.pass ?? ""}@${p.host}:${p.port}` : `${p.host}:${p.port}`;
			return p.user ? `${p.scheme}://${encodeURIComponent(p.user)}:${encodeURIComponent(p.pass ?? "")}@${p.host}:${p.port}` : `${p.scheme}://${p.host}:${p.port}`;
		});
		setOutput(converted.join("\n"));

		const subnets = new Map<string, number>();
		for (const p of parsed) {
			if (p.slash24) subnets.set(p.slash24, (subnets.get(p.slash24) ?? 0) + 1);
		}
		setOverlaps([...subnets.entries()].filter(([, c]) => c > 1));

		const first = parsed[0];
		setHasSocksAuth(Boolean(first && first.scheme.startsWith("socks") && first.user));
		if (first) {
			setCliSnippet(
				`google-chrome --user-data-dir=/tmp/bh-profile-1 --proxy-server="${first.scheme}://${first.host}:${first.port}" --host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE ${first.host}" --force-webrtc-ip-handling-policy=disable_non_proxied_udp`
			);
		} else {
			setCliSnippet("");
		}
	};

	const copyOut = async () => {
		if (!output) return;
		await navigator.clipboard.writeText(output);
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	};

	return (
		<div className="bento-card rounded-2xl p-5 sm:p-6" data-lab="proxy-cidr">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{zh ? "代理格式转换 + /24 C 段重叠检测 + 启动参数" : "Proxy Formatter, /24 CIDR Overlap & Chrome Flags"}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">
						{zh ? "批量互转代理格式，自动标记同 /24 C 段聚集风险，并生成 Chrome CLI 启动命令（100% 本地处理）。" : "Batch-convert proxy formats, flag shared /24 subnets across accounts, and generate Chrome CLI flags locally."}
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-2">
					<select value={scheme} onChange={e => setScheme(e.target.value)} className="h-8 rounded-md border bg-background px-2 text-xs">
						<option value="socks5">socks5</option>
						<option value="http">http</option>
						<option value="https">https</option>
					</select>
					<select value={format} onChange={e => setFormat(e.target.value as "url" | "colon" | "at")} className="h-8 rounded-md border bg-background px-2 text-xs">
						<option value="url">scheme://user:pass@host:port</option>
						<option value="colon">host:port:user:pass</option>
						<option value="at">user:pass@host:port</option>
					</select>
					<button type="button" onClick={convert} className={cn(buttonVariants({ size: "sm" }))} data-testid="proxy-convert">
						<RefreshCw className="mr-1.5 h-3.5 w-3.5" />
						{zh ? "转换并检测" : "Convert & Check"}
					</button>
				</div>
			</div>

			<div className="mt-4 grid gap-3 md:grid-cols-2">
				<textarea value={input} onChange={e => setInput(e.target.value)} rows={4} className="w-full rounded-xl border border-border/70 bg-background/60 p-3 font-mono text-xs outline-none focus-visible:border-primary/60" />
				<div className="relative">
					<textarea value={output} readOnly rows={4} placeholder={zh ? "点击「转换并检测」生成标准结果" : "Click Convert & Check to view normalized proxies"} className="w-full rounded-lg border bg-muted/40 p-3 font-mono text-xs outline-none" data-testid="proxy-output" />
					{output && (
						<button type="button" onClick={copyOut} className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mt-2")}>
							{copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
							{zh ? "复制结果" : "Copy Output"}
						</button>
					)}
				</div>
			</div>

			{output && (
				<div className="mt-4 space-y-2.5" data-testid="proxy-cidr-results">
					<div className={cn("flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium", overlaps.length ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300" : "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300")}>
						{overlaps.length ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <ShieldCheck className="h-4 w-4 shrink-0" />}
						<span>
							{overlaps.length
								? (zh ? `发现同 /24 C 段重叠：${overlaps.map(([s, c]) => `${s} (${c} 条)`).join("、")}` : `Shared /24 subnet overlap detected: ${overlaps.map(([s, c]) => `${s} (${c} IPs)`).join(", ")}`)
								: (zh ? "未检测到同 /24 C 段 IPv4 聚集。" : "No shared /24 IPv4 subnets detected.")}
						</span>
					</div>
					{hasSocksAuth && (
						<p className="text-xs leading-5 text-amber-700 dark:text-amber-400">
							{zh ? "提示：原生 Chromium --proxy-server 不支持直接带 SOCKS5 用户名/密码，需使用本地中转或指纹浏览器内核注入。" : "Note: stock Chromium --proxy-server does not accept inline SOCKS5 credentials; use a local relay or an antidetect browser engine."}
						</p>
					)}
					{cliSnippet && (
						<pre className="overflow-x-auto rounded-lg border bg-background p-3 font-mono text-[11px] leading-5">{cliSnippet}</pre>
					)}
				</div>
			)}
		</div>
	);
}
