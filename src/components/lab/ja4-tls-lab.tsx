"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, ShieldCheck, Search, Server } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import type { StandaloneToolSlug } from "@/data/standalone-tools";
import { ToolResultCta } from "./tool-result-cta";
import { trackToolRun } from "@/lib/analytics";

type Ja4Decoded = {
	protocol: string;
	tlsVersion: string;
	sni: string;
	cipherCount: number;
	extensionCount: number;
	alpn: string;
	hashB: string;
	hashC: string;
	warnings: string[];
};

const SAMPLE_JA4 = "t13d1516h2_8daaf6152771_e5627efa2ab1";

function decodeJa4(raw: string, zh: boolean): Ja4Decoded | null {
	const cleaned = raw.trim();
	const parts = cleaned.split("_");
	if (parts.length !== 3 || parts[0].length !== 10) return null;
	const a = parts[0];
	const protoCode = a[0];
	const tlsCode = a.slice(1, 3);
	const sniCode = a[3];
	const cipherCount = Number(a.slice(4, 6));
	const extensionCount = Number(a.slice(6, 8));
	const alpn = a.slice(8, 10);

	const protocol = protoCode === "t" ? "TCP (TLS)" : protoCode === "q" ? "QUIC (HTTP/3)" : protoCode === "d" ? "DTLS" : `Unknown (${protoCode})`;
	const tlsVersion = tlsCode === "13" ? "TLS 1.3" : tlsCode === "12" ? "TLS 1.2" : tlsCode === "11" ? "TLS 1.1" : `Code ${tlsCode}`;
	const sni = sniCode === "d" ? (zh ? "域名 SNI" : "Domain SNI") : sniCode === "i" ? (zh ? "裸 IP" : "Raw IP") : sniCode;

	const warnings: string[] = [];
	if (tlsCode !== "13") warnings.push(zh ? "未协商到 TLS 1.3，可能存在老旧代理或中间件降级。" : "TLS 1.3 not negotiated; older proxy or TLS interceptor downgrade possible.");
	if (alpn === "h1" || alpn === "00") warnings.push(zh ? "ALPN 缺少 HTTP/2 (h2)，与现代桌面 Chrome 默认行为不符。" : "ALPN lacks HTTP/2 (h2), which diverges from modern desktop Chrome defaults.");
	if (!Number.isFinite(cipherCount) || cipherCount < 10) warnings.push(zh ? "Cipher 数量偏少，可能来自非浏览器 HTTP 客户端。" : "Low cipher suite count; common in non-browser HTTP clients.");

	return { protocol, tlsVersion, sni, cipherCount, extensionCount, alpn, hashB: parts[1], hashC: parts[2], warnings };
}

type LiveEchoState = {
	ip: string;
	version: string;
	tls: string | null;
	cipher: string | null;
	headers: Array<[string, string]>;
};

export function Ja4TlsLab({ locale = "en", standaloneSlug }: { locale?: Locale; standaloneSlug?: StandaloneToolSlug }) {
	const zh = locale === "zh-cn";
	const [input, setInput] = useState(SAMPLE_JA4);
	const [decoded, setDecoded] = useState<Ja4Decoded | null>(null);
	const [error, setError] = useState("");
	const [liveEcho, setLiveEcho] = useState<LiveEchoState | null>(null);

	useEffect(() => {
		let cancelled = false;
		const ctrl = new AbortController();
		const timer = window.setTimeout(() => ctrl.abort(), 3500);
		fetch("/fpapi/echo", { cache: "no-store", signal: ctrl.signal })
			.then(res => (res.ok ? res.json() : null))
			.then(data => {
				if (cancelled || !data || !data.ok) return;
				setLiveEcho({
					ip: String(data.ip || ""),
					version: String(data.http?.version || ""),
					tls: data.http?.tls ? String(data.http.tls) : null,
					cipher: data.http?.cipher ? String(data.http.cipher) : null,
					headers: Array.isArray(data.headers) ? data.headers.slice(0, 14) : []
				});
			})
			.catch(() => {})
			.finally(() => window.clearTimeout(timer));
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
			ctrl.abort();
		};
	}, []);

	const handleDecode = () => {
		trackToolRun(standaloneSlug ?? "ja4-fingerprint-lookup", locale);
		const res = decodeJa4(input, zh);
		if (!res) {
			setError(zh ? "格式无效，请输入形如 t13d1516h2_8daaf6152771_e5627efa2ab1 的 36 位 JA4 指纹。" : "Invalid format. Expected a 36-char JA4 string such as t13d1516h2_8daaf6152771_e5627efa2ab1.");
			setDecoded(null);
			return;
		}
		setError("");
		setDecoded(res);
	};

	return (
		<div className="space-y-4" data-lab="ja4">
			{liveEcho && (
				<div className="bento-card rounded-2xl border-primary/25 p-5 sm:p-6" data-testid="ja4-live-echo">
					<div className="flex flex-wrap items-center gap-2">
						<Server className="h-4 w-4 text-primary" />
						<h3 className="text-base font-semibold tracking-tight">{zh ? "当前连接服务端实测（HTTP / TLS / 请求头）" : "Live Server Echo (HTTP / TLS / Headers)"}</h3>
					</div>
					<p className="mt-2 font-mono text-xs text-muted-foreground">
						IP: <span className="text-foreground">{liveEcho.ip}</span> · Protocol: <span className="text-foreground">{liveEcho.version}</span>
						{liveEcho.tls ? <> · TLS: <span className="text-foreground">{liveEcho.tls}</span></> : null}
						{liveEcho.cipher ? <> · Cipher: <span className="text-foreground">{liveEcho.cipher}</span></> : null}
					</p>
					{liveEcho.headers.length > 0 && (
						<div className="mt-3 max-h-48 overflow-auto rounded-lg border bg-background p-3 font-mono text-[11px] leading-5">
							{liveEcho.headers.map(([k, v], i) => (
								<div key={`${k}-${i}`} className="break-all">
									<span className="text-primary">{k}</span>: <span className="text-muted-foreground">{v}</span>
								</div>
							))}
						</div>
					)}
				</div>
			)}
			<div className="bento-card rounded-2xl p-5 sm:p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{zh ? "JA4 TLS 指纹解码与降级排查器" : "JA4 TLS Fingerprint Decoder"}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">
						{zh ? "离线解析 36 位 JA4_a / JA4_b / JA4_c 字段，排查 TLS 1.2 降级与缺少 h2 ALPN 异常。" : "Offline decoder for 36-character JA4_a / JA4_b / JA4_c strings to catch TLS 1.2 downgrades and missing h2 ALPN."}
					</p>
				</div>
				<button type="button" onClick={handleDecode} className={cn(buttonVariants({ size: "sm" }))} data-testid="ja4-decode">
					<Search className="mr-1.5 h-3.5 w-3.5" />
					{zh ? "解码 JA4" : "Decode JA4"}
				</button>
			</div>

			<input value={input} onChange={e => setInput(e.target.value)} className="mt-4 h-10 w-full rounded-lg border bg-background px-3 font-mono text-xs outline-none focus-visible:border-primary/50" />
			{error && <p className="mt-2 text-xs text-destructive">{error}</p>}

			{decoded && (
				<div className="mt-4 space-y-3" data-testid="ja4-results">
					<div className="grid gap-2 sm:grid-cols-3">
						<div className="rounded-lg border bg-background p-3"><p className="text-[11px] text-muted-foreground">Protocol / TLS</p><p className="mt-1 font-mono text-xs font-medium">{decoded.protocol} · {decoded.tlsVersion}</p></div>
						<div className="rounded-lg border bg-background p-3"><p className="text-[11px] text-muted-foreground">SNI / ALPN</p><p className="mt-1 font-mono text-xs font-medium">{decoded.sni} · {decoded.alpn}</p></div>
						<div className="rounded-lg border bg-background p-3"><p className="text-[11px] text-muted-foreground">Ciphers / Extensions</p><p className="mt-1 font-mono text-xs font-medium">{decoded.cipherCount} ciphers · {decoded.extensionCount} ext</p></div>
					</div>
					<div className={cn("flex items-start gap-2 rounded-xl border px-3 py-2 text-xs", decoded.warnings.length ? "border-amber-500/40 bg-amber-500/12 text-amber-400" : "border-emerald-500/40 bg-emerald-500/12 text-emerald-400")}>
						{decoded.warnings.length ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> : <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />}
						<div>
							{decoded.warnings.length
								? decoded.warnings.map(w => <p key={w}>{w}</p>)
								: <p>{zh ? "JA4 特征符合现代桌面浏览器常见的 TLS 1.3 + h2 形态（仍需配合 HTTP/2 帧与请求头综合核对）。" : "JA4 matches modern desktop TLS 1.3 + h2 traits (still verify HTTP/2 frames and headers alongside it)."}</p>}
						</div>
					</div>
				</div>
			)}
			{standaloneSlug && <ToolResultCta slug={standaloneSlug} locale={locale} riskDetected={Boolean(decoded && decoded.warnings.length > 0)} />}
			</div>
		</div>
	);
}
