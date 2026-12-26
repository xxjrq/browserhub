"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
	AlertTriangle,
	ArrowRight,
	ExternalLink,
	Globe,
	RefreshCw,
	Search,
	Server,
	ShieldAlert,
	ShieldCheck
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import { COUNTRY_LANGS, SERVICE_AVAILABILITY } from "./fp-catalog";
import { PuritySpeedometer } from "./fp-visuals";
import type { EchoApiData, IpApiData } from "./fp-engine";
import type { StandaloneToolSlug } from "@/data/standalone-tools";
import { ToolResultCta } from "./tool-result-cta";
import { trackToolRun } from "@/lib/analytics";

function getHeader(headers: Array<[string, string]> | undefined, name: string): string | null {
	if (!Array.isArray(headers)) return null;
	const hit = headers.find(([k]) => k.toLowerCase() === name.toLowerCase());
	return hit ? hit[1] : null;
}

function typeLabel(type: string | undefined, zh: boolean): string {
	switch (type) {
		case "residential": return zh ? "住宅宽带 (Residential)" : "Residential ISP";
		case "mobile": return zh ? "移动蜂窝 (Mobile)" : "Mobile Cellular";
		case "hosting": return zh ? "机房 / 云服务器 (Hosting)" : "Datacenter / Hosting";
		case "tor": return zh ? "Tor 匿名出口" : "Tor Exit Node";
		case "education": return zh ? "教育 / 科研网" : "Education / Research";
		case "private": return zh ? "内网 / 保留地址" : "Private / Reserved";
		default: return zh ? "未知类型" : "Unknown";
	}
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 4500): Promise<T | null> {
	const ctrl = new AbortController();
	const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
	try {
		const res = await fetch(url, { cache: "no-store", signal: ctrl.signal });
		if (!res.ok) return null;
		return (await res.json()) as T;
	} catch {
		return null;
	} finally {
		window.clearTimeout(timer);
	}
}

export function IpPurityLab({ locale = "en", standaloneSlug }: { locale?: Locale; standaloneSlug?: StandaloneToolSlug }) {
	const zh = locale === "zh-cn";
	const [loading, setLoading] = useState(true);
	const [offline, setOffline] = useState(false);
	const [ipData, setIpData] = useState<IpApiData | null>(null);
	const [echoData, setEchoData] = useState<EchoApiData | null>(null);
	const [queryIp, setQueryIp] = useState("");
	const [queryLoading, setQueryLoading] = useState(false);
	const [queryError, setQueryError] = useState("");
	const [queriedData, setQueriedData] = useState<IpApiData | null>(null);
	const [browserMeta, setBrowserMeta] = useState<{ tz: string; lang: string; ua: string }>({ tz: "", lang: "", ua: "" });

	const loadLive = useCallback(async () => {
		setLoading(true);
		setOffline(false);
		setBrowserMeta({
			tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
			lang: navigator.language || "",
			ua: navigator.userAgent || ""
		});
		const [ipRes, echoRes] = await Promise.all([
			fetchJsonWithTimeout<IpApiData>("/fpapi/ip"),
			fetchJsonWithTimeout<EchoApiData>("/fpapi/echo")
		]);
		if (!ipRes && !echoRes) setOffline(true);
		else { setIpData(ipRes); setEchoData(echoRes); }
		setLoading(false);
	}, []);

	useEffect(() => {
		const id = window.setTimeout(() => { void loadLive(); }, 40);
		return () => window.clearTimeout(id);
	}, [loadLive]);

	const handleLookup = async (e: React.FormEvent) => {
		e.preventDefault();
		const target = queryIp.trim();
		if (!target) { setQueriedData(null); setQueryError(""); return; }
		trackToolRun(standaloneSlug ?? "ip-purity-check", locale);
		setQueryLoading(true);
		setQueryError("");
		const res = await fetchJsonWithTimeout<IpApiData>(`/fpapi/ip?ip=${encodeURIComponent(target)}`, 5000);
		if (!res) setQueryError(zh ? "查询服务暂不可用，请稍后重试。" : "Lookup service is temporarily unavailable.");
		else if (!res.ok) setQueryError(res.error === "invalid_ip" ? (zh ? "请输入有效的 IPv4 或 IPv6 地址。" : "Enter a valid IPv4 or IPv6 address.") : (zh ? "查询失败，请稍后再试。" : "Lookup failed. Retry shortly."));
		else setQueriedData(res);
		setQueryLoading(false);
	};

	const activeIp = queriedData ?? ipData;
	const isManualLookup = Boolean(queriedData);
	const primaryGeo = activeIp?.geo?.[0] ?? null;
	const selfGeo = ipData?.geo?.[0] ?? null;
	const ipCountry = (primaryGeo?.country || echoData?.cfCountry || "").toUpperCase();
	const selfCountry = (selfGeo?.country || echoData?.cfCountry || "").toUpperCase();
	const serverUa = getHeader(echoData?.headers, "user-agent");
	const ipTz = selfGeo?.tz ?? null;
	const tzMatch = Boolean(ipTz && browserMeta.tz && ipTz.toLowerCase() === browserMeta.tz.toLowerCase());
	const expectedLangs = selfCountry ? (COUNTRY_LANGS[selfCountry] ?? null) : null;
	const userLang = (browserMeta.lang || "").split("-")[0].toLowerCase();
	const langMatch = !expectedLangs || !userLang || expectedLangs.includes(userLang);
	const uaMatch = !serverUa || !browserMeta.ua || serverUa === browserMeta.ua;

	const riskBadges = [
		{ id: "tor", label: "Tor Exit", hit: Boolean(activeIp?.flags?.tor) },
		{ id: "vpn", label: "VPN Range", hit: Boolean(activeIp?.flags?.vpnRange) },
		{ id: "hosting", label: "Datacenter", hit: Boolean(activeIp?.flags?.hosting) },
		{ id: "relay", label: "iCloud Relay", hit: Boolean(activeIp?.flags?.relay) },
		{ id: "blocklist", label: zh ? "威胁黑名单" : "Blocklists", hit: Boolean(activeIp?.flags?.blocklist) }
	];

	const ipRiskDetected = Boolean(
		activeIp && (
			(activeIp.purity?.score ?? 100) < 75
			|| activeIp.flags?.tor
			|| activeIp.flags?.vpnRange
			|| activeIp.flags?.hosting
			|| activeIp.flags?.blocklist
			|| (!isManualLookup && ((ipTz && !tzMatch) || !langMatch || !uaMatch))
		)
	);

	return (
		<div className="space-y-4" data-lab="ip-purity">
			<div className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div>
						<div className="flex flex-wrap items-center gap-2">
							<span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
								<Server className="h-3 w-3" />
								{zh ? "实时服务端 + 11 套免费离线库" : "Live Server Echo + 11 Offline DBs"}
							</span>
							{activeIp?.dataVersion && <span className="font-mono text-[11px] text-muted-foreground">DB {activeIp.dataVersion}</span>}
						</div>
						<h3 className="mt-2 text-lg font-semibold tracking-tight">{zh ? "IP 纯净度速度表 & 代理核查" : "IP Purity Gauge & Proxy Inspector"}</h3>
					</div>
					<button type="button" onClick={() => { setQueriedData(null); setQueryIp(""); setQueryError(""); void loadLive(); }} disabled={loading} className={cn(buttonVariants({ size: "sm" }))} data-testid="ip-purity-refresh">
						<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", loading && "animate-spin")} />
						{loading ? (zh ? "检测中…" : "Checking…") : (zh ? "重测本机出口" : "Recheck My IP")}
					</button>
				</div>

				<form onSubmit={handleLookup} className="mt-4 flex flex-wrap gap-2">
					<div className="relative min-w-[220px] flex-1">
						<Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
						<input
							type="text"
							value={queryIp}
							onChange={e => setQueryIp(e.target.value)}
							placeholder={zh ? "输入任意代理 IPv4 / IPv6 查纯净度（如 1.1.1.1 或 8.8.8.8）" : "Lookup any proxy IPv4 / IPv6 (e.g. 1.1.1.1 or 8.8.8.8)"}
							className="h-10 w-full rounded-xl border bg-background/80 pr-3 pl-9 font-mono text-xs outline-none focus-visible:border-primary/60"
							data-testid="ip-lookup-input"
						/>
					</div>
					<button type="submit" disabled={queryLoading} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-10 rounded-xl px-4")} data-testid="ip-lookup-submit">
						{queryLoading ? (zh ? "查询中…" : "Querying…") : (zh ? "查该 IP" : "Lookup IP")}
					</button>
					{isManualLookup && (
						<button type="button" onClick={() => { setQueriedData(null); setQueryIp(""); setQueryError(""); }} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-10 text-xs")}>
							{zh ? "返回本机" : "Back to mine"}
						</button>
					)}
				</form>
				{queryError && <p className="mt-2 text-xs text-rose-400">{queryError}</p>}

				{offline && !loading && (
					<div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-300" data-testid="ip-purity-offline">
						{zh ? "当前预览环境未连接线上 /fpapi/ 后端；部署至 browserhub.co 后可实时返回真实纯净度与请求头。" : "Live /fpapi/ backend is unreachable in this preview environment; works live on browserhub.co."}
					</div>
				)}

				{!offline && activeIp && (
					<div className="mt-5 grid gap-4 lg:grid-cols-[320px_1fr]" data-testid="ip-purity-results">
						<div className="flex flex-col items-center justify-center rounded-xl border border-border/70 bg-background/60 p-4">
							<PuritySpeedometer
								score={activeIp.purity?.score ?? 0}
								label={activeIp.purity ? (zh ? activeIp.purity.level : activeIp.purity.levelEn) : "N/A"}
							/>
							<p className="mt-2 break-all font-mono text-xs font-semibold text-foreground">{activeIp.ip}</p>
							<p className="mt-0.5 text-[11px] text-muted-foreground">{typeLabel(activeIp.type, zh)}</p>
						</div>

						<div className="space-y-3">
							<div className="grid gap-3 sm:grid-cols-2">
								<div className="rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs">
									<span className="text-muted-foreground">{zh ? "ASN 自治域 & 原生属性" : "ASN & Origin"}</span>
									<p className="mt-1.5 font-mono text-sm font-semibold">{activeIp.asn ? `AS${activeIp.asn.number ?? "?"}` : "—"}</p>
									<p className="mt-0.5 break-words text-muted-foreground">{activeIp.asn?.org || "—"}</p>
									<p className="mt-2">
										{activeIp.native?.value === true && <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-400">{zh ? "原生 IP" : "Native IP"}</span>}
										{activeIp.native?.value === false && <span className="rounded-full bg-amber-500/12 px-2 py-0.5 text-[11px] font-medium text-amber-400">{zh ? `广播 (${activeIp.native.registered}→${activeIp.native.located})` : `Broadcast (${activeIp.native.registered}→${activeIp.native.located})`}</span>}
										{activeIp.native?.value === null && <span className="text-muted-foreground">{zh ? "未确定" : "Undetermined"}</span>}
									</p>
								</div>
								<div className="rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs">
									<span className="text-muted-foreground">{zh ? "地理位置 & 反向解析" : "Geo & Reverse DNS"}</span>
									<p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold">
										<Globe className="h-3.5 w-3.5 text-primary" />
										{[primaryGeo?.country, primaryGeo?.region, primaryGeo?.city].filter(Boolean).join(" · ") || (echoData?.cfCountry ?? "—")}
									</p>
									<p className="mt-1 font-mono text-[11px] text-muted-foreground">TZ: {primaryGeo?.tz || "—"}</p>
									<p className="mt-0.5 break-all font-mono text-[11px] text-muted-foreground">PTR: {activeIp.rdns || "none"}</p>
								</div>
							</div>

							<div className="flex flex-wrap gap-2">
								{riskBadges.map(b => (
									<span key={b.id} className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium", b.hit ? "border-rose-500/40 bg-rose-500/12 text-rose-400" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400")}>
										{b.hit ? <ShieldAlert className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
										{b.label}: {b.hit ? "HIT" : "CLEAR"}
									</span>
								))}
							</div>

							{ipCountry && (
								<div className="rounded-xl border border-border/70 bg-background/60 p-3.5">
									<p className="text-[11px] font-semibold text-muted-foreground">{zh ? "常用海外服务地区可用性预估" : "Regional Service Availability (Estimated)"}</p>
									<div className="mt-2 flex flex-wrap gap-1.5">
										{SERVICE_AVAILABILITY.map(svc => {
											const blocked = svc.blocked.includes(ipCountry);
											return (
												<span key={svc.name} className={cn("rounded-md border px-2 py-0.5 font-mono text-[11px]", blocked ? "border-rose-500/30 bg-rose-500/10 text-rose-400" : "border-emerald-500/25 bg-emerald-500/8 text-emerald-400")}>
													{svc.name} {blocked ? "×" : "✓"}
												</span>
											);
										})}
									</div>
								</div>
							)}
						</div>
					</div>
				)}

				{!offline && activeIp && !isManualLookup && echoData?.ok && (
					<div className="mt-4 grid gap-3 sm:grid-cols-3">
						<div className="rounded-xl border border-border/70 bg-background/60 p-3 text-xs">
							<div className="flex items-center justify-between gap-2">
								<span className="text-muted-foreground">{zh ? "IP 时区 vs Intl 时区" : "IP TZ vs Intl TZ"}</span>
								{ipTz ? (tzMatch ? <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> : <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />) : null}
							</div>
							<p className="mt-1 font-mono text-[11px]">{ipTz || "—"} vs {browserMeta.tz || "—"}</p>
						</div>
						<div className="rounded-xl border border-border/70 bg-background/60 p-3 text-xs">
							<div className="flex items-center justify-between gap-2">
								<span className="text-muted-foreground">{zh ? "国家 vs 语言" : "Country vs Language"}</span>
								{langMatch ? <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> : <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />}
							</div>
							<p className="mt-1 font-mono text-[11px]">{selfCountry || "—"} vs {browserMeta.lang || "—"}</p>
						</div>
						<div className="rounded-xl border border-border/70 bg-background/60 p-3 text-xs">
							<div className="flex items-center justify-between gap-2">
								<span className="text-muted-foreground">HTTP UA vs JS UA</span>
								{uaMatch ? <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> : <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />}
							</div>
							<p className="mt-1 font-mono text-[11px]">{uaMatch ? "Exact match" : "Mismatch"}</p>
						</div>
					</div>
				)}

				{activeIp?.ext && activeIp.ext.length > 0 && (
					<div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
						<span className="text-muted-foreground">{zh ? "第三方交叉复查：" : "Cross-check:"}</span>
						{activeIp.ext.slice(0, 6).map(item => (
							<a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background/60 px-2 py-1 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
								{item.name}
								<ExternalLink className="h-3 w-3" />
							</a>
						))}
					</div>
				)}

				{standaloneSlug ? (
					<ToolResultCta slug={standaloneSlug} locale={locale} riskDetected={ipRiskDetected} />
				) : (
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/8 px-4 py-3 text-xs">
						<span className="text-muted-foreground">{zh ? "检测到机房 IP、广播属性或时区偏差？使用指纹浏览器自动对齐环境。" : "Flagged hosting IP or locale drift? Align each profile automatically with an anti-detect browser."}</span>
						<div className="flex flex-wrap gap-2">
							<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{zh ? "对比 36 款产品" : "Compare 36"}</Link>
							<Link href={localePath(locale, "browsers/easybr")} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs")}>
								{zh ? "EasyBR 方案" : "EasyBR"} <ArrowRight className="ml-1 h-3 w-3" />
							</Link>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
