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

type GeoRecord = {
	src: string;
	country: string | null;
	region: string;
	city: string;
	lat: number | null;
	lon: number | null;
	tz: string | null;
};

type PurityFactor = {
	id: string;
	delta: number;
	detail: string;
};

type ExtLink = {
	id: string;
	name: string;
	descZh: string;
	descEn: string;
	url: string;
};

type IpApiPayload = {
	ok: boolean;
	error?: string;
	ip?: string;
	ipVersion?: number;
	isSelf?: boolean;
	private?: boolean;
	geo?: GeoRecord[];
	asn?: { number: number | null; org: string } | null;
	registry?: { rir: string; country: string } | null;
	type?: string;
	native?: { value: boolean | null; registered: string | null; located: string | null };
	flags?: {
		tor: boolean;
		vpnRange: boolean;
		hosting: boolean;
		relay: boolean;
		blocklist: boolean;
	};
	blocklists?: { checked: string[]; hits: string[] };
	dbMatch?: { countryConsistent: boolean; distanceKm: number | null };
	rdns?: string | null;
	purity?: {
		score: number;
		levelKey: string;
		level: string;
		levelEn: string;
		factors: PurityFactor[];
		partial: boolean;
	} | null;
	dataVersion?: string;
	ext?: ExtLink[];
	elapsedMs?: number;
};

type EchoApiPayload = {
	ok: boolean;
	ip?: string;
	ipVersion?: number;
	cfCountry?: string | null;
	http?: {
		version: string;
		tls: string | null;
		cipher: string | null;
	};
	headers?: Array<[string, string]>;
	ts?: number;
};

const COUNTRY_LANGS: Record<string, string[]> = {
	US: ["en"], GB: ["en"], CA: ["en", "fr"], AU: ["en"], NZ: ["en"], IE: ["en"], SG: ["en", "zh", "ms", "ta"],
	CN: ["zh"], TW: ["zh"], HK: ["zh", "en"], MO: ["zh", "pt"],
	JP: ["ja"], KR: ["ko"], DE: ["de"], AT: ["de"], CH: ["de", "fr", "it"], FR: ["fr"],
	ES: ["es"], MX: ["es"], AR: ["es"], CO: ["es"], CL: ["es"],
	BR: ["pt"], PT: ["pt"], RU: ["ru"], UA: ["uk", "ru"], KZ: ["kk", "ru"],
	IT: ["it"], NL: ["nl"], BE: ["nl", "fr", "de"], SE: ["sv"], NO: ["nb", "nn", "no"],
	FI: ["fi", "sv"], DK: ["da"], PL: ["pl"], TR: ["tr"], TH: ["th"], VN: ["vi"],
	ID: ["id"], MY: ["ms", "en", "zh"], PH: ["en", "tl"], IN: ["en", "hi"], SA: ["ar"], AE: ["ar", "en"]
};

function getHeader(headers: Array<[string, string]> | undefined, name: string): string | null {
	if (!Array.isArray(headers)) return null;
	const target = name.toLowerCase();
	const hit = headers.find(([k]) => k.toLowerCase() === target);
	return hit ? hit[1] : null;
}

function primaryLang(raw: string | null | undefined): string {
	return String(raw || "").split(",")[0].split(";")[0].trim().split("-")[0].toLowerCase();
}

function scoreTone(score: number) {
	if (score >= 85) return { ring: "border-emerald-500/40 bg-emerald-500/8", text: "text-emerald-700 dark:text-emerald-400" };
	if (score >= 70) return { ring: "border-sky-500/40 bg-sky-500/8", text: "text-sky-700 dark:text-sky-400" };
	if (score >= 50) return { ring: "border-amber-500/40 bg-amber-500/8", text: "text-amber-700 dark:text-amber-400" };
	return { ring: "border-rose-500/40 bg-rose-500/8", text: "text-rose-700 dark:text-rose-400" };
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

export function IpPurityLab({ locale = "en" }: { locale?: Locale }) {
	const zh = locale === "zh-cn";
	const [loading, setLoading] = useState(true);
	const [offline, setOffline] = useState(false);
	const [ipData, setIpData] = useState<IpApiPayload | null>(null);
	const [echoData, setEchoData] = useState<EchoApiPayload | null>(null);
	const [queryIp, setQueryIp] = useState("");
	const [queryLoading, setQueryLoading] = useState(false);
	const [queryError, setQueryError] = useState("");
	const [queriedData, setQueriedData] = useState<IpApiPayload | null>(null);
	const [browserMeta, setBrowserMeta] = useState<{ tz: string; lang: string; ua: string }>({
		tz: "",
		lang: "",
		ua: ""
	});

	const loadLive = useCallback(async () => {
		setLoading(true);
		setOffline(false);
		setBrowserMeta({
			tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
			lang: navigator.language || "",
			ua: navigator.userAgent || ""
		});
		const [ipRes, echoRes] = await Promise.all([
			fetchJsonWithTimeout<IpApiPayload>("/fpapi/ip"),
			fetchJsonWithTimeout<EchoApiPayload>("/fpapi/echo")
		]);
		if (!ipRes && !echoRes) {
			setOffline(true);
		} else {
			setIpData(ipRes);
			setEchoData(echoRes);
		}
		setLoading(false);
	}, []);

	useEffect(() => {
		const id = window.setTimeout(() => { void loadLive(); }, 40);
		return () => window.clearTimeout(id);
	}, [loadLive]);

	const handleLookup = async (e: React.FormEvent) => {
		e.preventDefault();
		const target = queryIp.trim();
		if (!target) {
			setQueriedData(null);
			setQueryError("");
			return;
		}
		setQueryLoading(true);
		setQueryError("");
		const res = await fetchJsonWithTimeout<IpApiPayload>(`/fpapi/ip?ip=${encodeURIComponent(target)}`, 5000);
		if (!res) {
			setQueryError(zh ? "查询服务暂不可用，请稍后重试。" : "Lookup service is temporarily unavailable.");
		} else if (!res.ok) {
			setQueryError(
				res.error === "invalid_ip"
					? (zh ? "请输入有效的 IPv4 或 IPv6 地址。" : "Enter a valid IPv4 or IPv6 address.")
					: res.error === "rate_limited"
						? (zh ? "请求过于频繁，请 1 分钟后再试。" : "Rate limited. Please wait a minute and retry.")
						: (zh ? "查询失败，请确认 IP 格式。" : "Lookup failed. Please check the IP format.")
			);
		} else {
			setQueriedData(res);
		}
		setQueryLoading(false);
	};

	const activeIp = queriedData ?? ipData;
	const isManualLookup = Boolean(queriedData);
	const primaryGeo = activeIp?.geo?.[0] ?? null;
	const selfGeo = ipData?.geo?.[0] ?? null;
	const serverUa = getHeader(echoData?.headers, "user-agent");
	const serverAcceptLang = getHeader(echoData?.headers, "accept-language");
	const secChUa = getHeader(echoData?.headers, "sec-ch-ua");

	const ipTz = selfGeo?.tz ?? null;
	const tzMatch = Boolean(ipTz && browserMeta.tz && ipTz.toLowerCase() === browserMeta.tz.toLowerCase());
	const ipCountry = selfGeo?.country || echoData?.cfCountry || null;
	const expectedLangs = ipCountry ? (COUNTRY_LANGS[ipCountry.toUpperCase()] ?? null) : null;
	const userLang = primaryLang(browserMeta.lang);
	const langMatch = !expectedLangs || !userLang || expectedLangs.includes(userLang);
	const uaMatch = !serverUa || !browserMeta.ua || serverUa === browserMeta.ua;

	const tone = activeIp?.purity ? scoreTone(activeIp.purity.score) : { ring: "border-border bg-background", text: "text-foreground" };
	const flags = activeIp?.flags;
	const riskBadges = [
		{ id: "tor", label: "Tor Exit", hit: Boolean(flags?.tor) },
		{ id: "vpn", label: "VPN Range", hit: Boolean(flags?.vpnRange) },
		{ id: "hosting", label: "Datacenter", hit: Boolean(flags?.hosting) },
		{ id: "relay", label: "iCloud Relay", hit: Boolean(flags?.relay) },
		{ id: "blocklist", label: zh ? "威胁黑名单" : "Blocklists", hit: Boolean(flags?.blocklist) }
	];

	return (
		<div className="space-y-5" data-lab="ip-purity">
			<div className="rounded-2xl border bg-card p-5 sm:p-6">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div>
						<div className="flex flex-wrap items-center gap-2">
							<span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
								<Server className="h-3 w-3" />
								{zh ? "实时服务端 + 12 套离线库" : "Live Server Echo + 12 Offline DBs"}
							</span>
							{activeIp?.dataVersion && (
								<span className="font-mono text-[11px] text-muted-foreground">DB {activeIp.dataVersion}</span>
							)}
						</div>
						<h3 className="mt-2 text-lg font-semibold tracking-tight">
							{zh ? "出口 IP 纯净度与服务端一致性体检" : "Live IP Purity & Server-vs-Browser Consistency"}
						</h3>
						<p className="mt-1 text-xs leading-5 text-muted-foreground">
							{zh
								? "基于 DB-IP Lite、RIR 注册库、Tor、X4BNet、iCloud Relay、FireHOL、Spamhaus DROP、StopForumSpam 实时交叉评估，不留存任何检测结果。"
								: "Cross-checks DB-IP Lite, RIR registry, Tor, X4BNet, iCloud Relay, FireHOL, Spamhaus DROP, and StopForumSpam in real time without storing results."}
						</p>
					</div>
					<button
						type="button"
						onClick={() => { setQueriedData(null); setQueryIp(""); setQueryError(""); void loadLive(); }}
						disabled={loading}
						className={cn(buttonVariants({ size: "sm" }))}
						data-testid="ip-purity-refresh"
					>
						<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", loading && "animate-spin")} />
						{loading ? (zh ? "检测中…" : "Checking…") : (zh ? "重新检测本机出口" : "Recheck My IP")}
					</button>
				</div>

				<form onSubmit={handleLookup} className="mt-4 flex flex-wrap gap-2">
					<div className="relative min-w-[220px] flex-1">
						<Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
						<input
							type="text"
							value={queryIp}
							onChange={e => setQueryIp(e.target.value)}
							placeholder={zh ? "输入任意代理 IPv4 / IPv6 检测纯净度（如 1.1.1.1）" : "Check any proxy IPv4 / IPv6 (e.g. 1.1.1.1)"}
							className="h-9 w-full rounded-lg border bg-background pr-3 pl-9 font-mono text-xs outline-none focus-visible:border-primary/50"
							data-testid="ip-lookup-input"
						/>
					</div>
					<button
						type="submit"
						disabled={queryLoading}
						className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9")}
						data-testid="ip-lookup-submit"
					>
						{queryLoading ? (zh ? "查询中…" : "Looking up…") : (zh ? "检测该 IP" : "Lookup IP")}
					</button>
					{isManualLookup && (
						<button
							type="button"
							onClick={() => { setQueriedData(null); setQueryIp(""); setQueryError(""); }}
							className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-9 text-xs")}
						>
							{zh ? "返回本机出口" : "Back to my IP"}
						</button>
					)}
				</form>
				{queryError && <p className="mt-2 text-xs text-destructive">{queryError}</p>}

				{offline && !loading && (
					<div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 text-xs leading-5 text-amber-800 dark:text-amber-300" data-testid="ip-purity-offline">
						{zh
							? "当前环境未连接到线上 /fpapi/ 检测后端（例如本地静态预览）。部署到 browserhub.co 后可实时返回真实出口 IP、纯净度分与 HTTP 请求头回显；你仍可切换上方其余 6 个本地工具。"
							: "Live /fpapi/ backend is unreachable in this environment (e.g. local static preview). On browserhub.co it returns real exit IP, purity score, and HTTP header echo. You can still use the other 6 local tabs above."}
					</div>
				)}

				{!offline && activeIp && (
					<div className="mt-5 space-y-4" data-testid="ip-purity-results">
						<div className="grid gap-3 md:grid-cols-3">
							<div className={cn("rounded-xl border p-4", tone.ring)}>
								<div className="flex items-center justify-between gap-2">
									<span className="text-xs font-medium text-muted-foreground">
										{isManualLookup ? (zh ? "目标 IP 纯净度" : "Target IP Purity") : (zh ? "出口 IP 纯净度" : "Exit IP Purity")}
									</span>
									{activeIp.purity && (
										<span className="rounded-full bg-background/80 px-2 py-0.5 text-[11px] font-medium">
											{zh ? activeIp.purity.level : activeIp.purity.levelEn}
										</span>
									)}
								</div>
								<p className={cn("mt-2 font-mono text-3xl font-bold tracking-tight", tone.text)} data-testid="ip-purity-score">
									{activeIp.purity ? `${activeIp.purity.score}` : "—"}
									{activeIp.purity && <span className="ml-1 text-sm font-normal text-muted-foreground">/ 100</span>}
								</p>
								<p className="mt-1.5 font-mono text-xs text-foreground">{activeIp.ip}</p>
							</div>

							<div className="rounded-xl border bg-background p-4">
								<span className="text-xs font-medium text-muted-foreground">{zh ? "网络属性 & ASN" : "Network Type & ASN"}</span>
								<p className="mt-2 text-sm font-semibold">{typeLabel(activeIp.type, zh)}</p>
								<p className="mt-1 break-words font-mono text-xs text-muted-foreground">
									{activeIp.asn ? `AS${activeIp.asn.number ?? "?"} · ${activeIp.asn.org}` : (zh ? "未匹配到 ASN" : "ASN unavailable")}
								</p>
								<p className="mt-1.5 text-xs text-muted-foreground">
									{zh ? "IP 属性：" : "Origin: "}
									{activeIp.native?.value === true && <span className="font-medium text-emerald-700 dark:text-emerald-400">{zh ? "原生 IP" : "Native IP"}</span>}
									{activeIp.native?.value === false && (
										<span className="font-medium text-amber-700 dark:text-amber-400">
											{zh ? `广播 IP (${activeIp.native.registered} → ${activeIp.native.located})` : `Broadcast (${activeIp.native.registered} → ${activeIp.native.located})`}
										</span>
									)}
									{activeIp.native?.value === null && <span>{zh ? "未确定" : "Undetermined"}</span>}
								</p>
							</div>

							<div className="rounded-xl border bg-background p-4">
								<span className="text-xs font-medium text-muted-foreground">{zh ? "地理位置 & 反向解析" : "Geo & Reverse DNS"}</span>
								<p className="mt-2 flex items-center gap-1.5 text-sm font-semibold">
									<Globe className="h-3.5 w-3.5 text-primary" />
									{[primaryGeo?.country, primaryGeo?.region, primaryGeo?.city].filter(Boolean).join(" · ") || (echoData?.cfCountry ?? "—")}
								</p>
								<p className="mt-1 font-mono text-xs text-muted-foreground">
									TZ: {primaryGeo?.tz || "—"}
								</p>
								<p className="mt-1 break-all font-mono text-xs text-muted-foreground">
									PTR: {activeIp.rdns || (zh ? "无 rDNS 记录" : "none")}
								</p>
							</div>
						</div>

						<div className="flex flex-wrap gap-2">
							{riskBadges.map(badge => (
								<span
									key={badge.id}
									className={cn(
										"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
										badge.hit
											? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-400"
											: "border-emerald-500/30 bg-emerald-500/8 text-emerald-700 dark:text-emerald-400"
									)}
								>
									{badge.hit ? <ShieldAlert className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
									{badge.label}: {badge.hit ? (zh ? "命中" : "Flagged") : (zh ? "干净" : "Clear")}
								</span>
							))}
						</div>

						{activeIp.purity && activeIp.purity.factors.length > 0 && (
							<div className="rounded-xl border bg-background p-4">
								<p className="text-xs font-semibold">{zh ? "扣分因子明细" : "Deduction Breakdown"}</p>
								<ul className="mt-2 space-y-1.5 text-xs">
									{activeIp.purity.factors.map(f => (
										<li key={f.id} className="flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 last:border-b-0 last:pb-0">
											<span className="font-mono text-muted-foreground">{f.id}: {f.detail}</span>
											<span className="font-mono font-semibold text-rose-600 dark:text-rose-400">{f.delta}</span>
										</li>
									))}
								</ul>
							</div>
						)}

						{!isManualLookup && echoData?.ok && (
							<div className="rounded-xl border bg-background p-4">
								<p className="text-xs font-semibold">{zh ? "服务端回显 vs 浏览器前端交叉一致性" : "Server Echo vs Browser Consistency"}</p>
								<div className="mt-3 grid gap-2.5 sm:grid-cols-3">
									<div className="rounded-lg border p-3 text-xs">
										<div className="flex items-center justify-between gap-2">
											<span className="font-medium text-muted-foreground">{zh ? "IP 时区 vs Intl 时区" : "IP TZ vs Intl TZ"}</span>
											{ipTz ? (
												tzMatch
													? <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
													: <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
											) : null}
										</div>
										<p className="mt-1.5 break-all font-mono text-[11px]">{ipTz || "—"} vs {browserMeta.tz || "—"}</p>
									</div>
									<div className="rounded-lg border p-3 text-xs">
										<div className="flex items-center justify-between gap-2">
											<span className="font-medium text-muted-foreground">{zh ? "国家 vs 浏览器语言" : "Country vs Language"}</span>
											{langMatch
												? <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
												: <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />}
										</div>
										<p className="mt-1.5 break-all font-mono text-[11px]">{ipCountry || "—"} vs {browserMeta.lang || "—"}</p>
									</div>
									<div className="rounded-lg border p-3 text-xs">
										<div className="flex items-center justify-between gap-2">
											<span className="font-medium text-muted-foreground">{zh ? "HTTP UA vs JS UA" : "HTTP UA vs JS UA"}</span>
											{uaMatch
												? <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
												: <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />}
										</div>
										<p className="mt-1.5 break-all font-mono text-[11px]">{uaMatch ? (zh ? "完全一致" : "Exact match") : (zh ? "不一致（存在伪装痕迹）" : "Mismatch detected")}</p>
									</div>
								</div>

								<div className="mt-3 rounded-lg border bg-muted/20 p-3 text-xs">
									<p className="font-mono text-[11px] text-muted-foreground">
										Protocol: <span className="text-foreground">{echoData.http?.version || "—"}</span>
										{echoData.http?.tls ? <> · TLS: <span className="text-foreground">{echoData.http.tls}</span></> : null}
										{echoData.http?.cipher ? <> · Cipher: <span className="text-foreground">{echoData.http.cipher}</span></> : null}
									</p>
									{secChUa && <p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">Sec-CH-UA: {secChUa}</p>}
									{serverAcceptLang && <p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">Accept-Language: {serverAcceptLang}</p>}
								</div>
							</div>
						)}

						{activeIp.ext && activeIp.ext.length > 0 && (
							<div className="flex flex-wrap items-center gap-2 text-[11px]">
								<span className="text-muted-foreground">{zh ? "第三方交叉复查：" : "Cross-check externally:"}</span>
								{activeIp.ext.slice(0, 6).map(item => (
									<a
										key={item.id}
										href={item.url}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
									>
										{item.name}
										<ExternalLink className="h-3 w-3" />
									</a>
								))}
							</div>
						)}
					</div>
				)}

				<div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-xs">
					<p className="text-muted-foreground">
						{zh
							? "若时区、语言或出口网络属性不一致，使用指纹浏览器自动匹配代理环境可降低多账号关联风险。"
							: "If timezone, language, or exit network signals diverge, an anti-detect browser can align each profile to its proxy automatically."}
					</p>
					<div className="flex flex-wrap gap-2">
						<Link href={localePath(locale, "compare")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{zh ? "对比 36 款指纹浏览器" : "Compare 36 browsers"}
						</Link>
						<Link href={localePath(locale, "browsers/easybr")} className={cn(buttonVariants({ size: "sm" }), "h-8 text-xs")}>
							{zh ? "查看 EasyBR 方案" : "Explore EasyBR"}
							<ArrowRight className="ml-1 h-3 w-3" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
