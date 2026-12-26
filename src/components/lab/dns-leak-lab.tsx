"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Globe, RefreshCw, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { COUNTRY_LANGS } from "./fp-catalog";
import type { EchoApiData, IpApiData } from "./fp-engine";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type CopyBundle = {
	rescan: string;
	scanning: string;
	exitIp: string;
	countryCity: string;
	asnType: string;
	tzCheck: string;
	langCheck: string;
	webrtcCheck: string;
	matched: string;
	mismatch: string;
	clear: string;
	leakWarn: string;
	unknown: string;
	residential: string;
	datacenter: string;
	flagsTitle: string;
	flagsDesc: string;
	copyFlags: string;
	copied: string;
	offlineHint: string;
	scopeNote: string;
	ipv6LeakWarn: string;
	tabChrome: string;
	tabCurl: string;
	tabPlaywright: string;
	tabFlush: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		rescan: "重新检测",
		scanning: "正在探测...",
		exitIp: "出口 IP",
		countryCity: "地区与时区",
		asnType: "网络类型 / ASN",
		tzCheck: "IP 时区 vs 浏览器时区",
		langCheck: "出口国家 vs 浏览器语言",
		webrtcCheck: "WebRTC IPv4/IPv6 候选核查",
		matched: "一致",
		mismatch: "不一致（易触发风控）",
		clear: "未发现异网公网泄漏",
		leakWarn: "发现多出口或与代理不一致",
		unknown: "探测中/未返回",
		residential: "住宅宽带",
		datacenter: "机房/托管代理",
		flagsTitle: "防 DNS 泄漏加固与复测命令",
		flagsDesc: "配合 SOCKS5 代理使用时，强制禁用本地 DNS 解析，将全部 DNS 查询走远程代理解析。",
		copyFlags: "复制当前命令",
		copied: "已复制",
		offlineHint: "当前环境暂无法连接 /fpapi/ 实时探测服务，仅显示浏览器本地信号。",
		scopeNote: "说明：本工具实时核查出口 IP、ASN 属性、时区/语言一致性、HTTP/TLS 回显及 WebRTC IPv4/IPv6 候选；不做权威多节点递归 DNS 回调枚举。",
		ipv6LeakWarn: "检测到额外公网 IPv6 候选（双栈泄漏风险）",
		tabChrome: "Chrome 启动参数",
		tabCurl: "curl socks5h://",
		tabPlaywright: "Playwright",
		tabFlush: "刷新本地 DNS"
	},
	en: {
		rescan: "Re-scan",
		scanning: "Probing...",
		exitIp: "Exit IP",
		countryCity: "Location & IP TZ",
		asnType: "Network Type / ASN",
		tzCheck: "IP Timezone vs Browser Timezone",
		langCheck: "Exit Country vs Browser Language",
		webrtcCheck: "WebRTC IPv4/IPv6 Candidate Check",
		matched: "Matched",
		mismatch: "Mismatch (risk signal)",
		clear: "No extra public leak found",
		leakWarn: "Multiple public IPs or mismatch detected",
		unknown: "Unavailable",
		residential: "Residential / ISP",
		datacenter: "Datacenter / Hosting",
		flagsTitle: "Anti-DNS-Leak Flags & Verification Recipes",
		flagsDesc: "When pairing Chromium or scripts with a SOCKS5 proxy, disable local DNS resolution and verify remote resolution.",
		copyFlags: "Copy snippet",
		copied: "Copied",
		offlineHint: "Live /fpapi/ endpoint is unreachable right now; showing local browser signals only.",
		scopeNote: "Scope: inspects exit IP, ASN, timezone/language parity, HTTP/TLS echo, and WebRTC IPv4/IPv6 candidates (does not run authoritative multi-resolver DNS callback subdomains).",
		ipv6LeakWarn: "Extra public IPv6 candidate exposed (dual-stack leak risk)",
		tabChrome: "Chrome Flags",
		tabCurl: "curl socks5h://",
		tabPlaywright: "Playwright",
		tabFlush: "Flush DNS"
	},
	ja: {
		rescan: "再スキャン",
		scanning: "検出中...",
		exitIp: "出口 IP",
		countryCity: "地域 / IP タイムゾーン",
		asnType: "回線種別 / ASN",
		tzCheck: "IP タイムゾーン vs ブラウザ",
		langCheck: "出口国 vs ブラウザ言語",
		webrtcCheck: "WebRTC IPv4/IPv6 確認",
		matched: "一致",
		mismatch: "不一致 (リスク)",
		clear: "別回線リークなし",
		leakWarn: "複数 IP または不一致を検出",
		unknown: "未取得",
		residential: "住宅回線 / ISP",
		datacenter: "データセンター",
		flagsTitle: "DNS リーク防止フラグ＆検証コマンド",
		flagsDesc: "SOCKS5 プロキシ使用時にローカル DNS 解決を無効化し、リモート解決を強制します。",
		copyFlags: "コピー",
		copied: "コピー済",
		offlineHint: "/fpapi/ に接続できません。ローカル情報のみ表示しています。",
		scopeNote: "範囲: 出口 IP・ASN・タイムゾーン/言語整合性・HTTP/TLS・WebRTC IPv4/IPv6 候補を確認します（権威 DNS サブドメイン列挙は行いません）。",
		ipv6LeakWarn: "追加のパブリック IPv6 候補を検出",
		tabChrome: "Chrome",
		tabCurl: "curl",
		tabPlaywright: "Playwright",
		tabFlush: "DNS フラッシュ"
	},
	ko: {
		rescan: "다시 검사",
		scanning: "검사 중...",
		exitIp: "출구 IP",
		countryCity: "위치 / IP 시간대",
		asnType: "네트워크 유형 / ASN",
		tzCheck: "IP 시간대 vs 브라우저 시간대",
		langCheck: "출구 국가 vs 브라우저 언어",
		webrtcCheck: "WebRTC IPv4/IPv6 확인",
		matched: "일치",
		mismatch: "불일치 (위험 신호)",
		clear: "추가 공인 IP 유출 없음",
		leakWarn: "다중 공인 IP 또는 불일치 감지",
		unknown: "확인 불가",
		residential: "가정용 / ISP",
		datacenter: "데이터센터 / 호스팅",
		flagsTitle: "DNS 유출 방지 플래그 및 검증 명령어",
		flagsDesc: "SOCKS5 프록시 사용 시 로컬 DNS 조회를 차단하고 원격 프록시 해석을 강제합니다.",
		copyFlags: "복사",
		copied: "복사됨",
		offlineHint: "/fpapi/ 실시간 엔드포인트에 연결할 수 없어 로컬 신호만 표시합니다.",
		scopeNote: "범위: 출구 IP, ASN, 시간대/언어 일치, HTTP/TLS 및 WebRTC IPv4/IPv6 후보를 점검합니다.",
		ipv6LeakWarn: "추가 공인 IPv6 후보 노출 감지",
		tabChrome: "Chrome",
		tabCurl: "curl",
		tabPlaywright: "Playwright",
		tabFlush: "DNS 초기화"
	},
	es: {
		rescan: "Reescanear",
		scanning: "Analizando...",
		exitIp: "IP de salida",
		countryCity: "Ubicación y zona horaria",
		asnType: "Tipo de red / ASN",
		tzCheck: "Zona horaria IP vs navegador",
		langCheck: "País de salida vs idioma",
		webrtcCheck: "Comprobación WebRTC IPv4/IPv6",
		matched: "Coincide",
		mismatch: "No coincide (riesgo)",
		clear: "Sin fuga pública extra",
		leakWarn: "Múltiples IP públicas o discrepancia",
		unknown: "No disponible",
		residential: "Residencial / ISP",
		datacenter: "Datacenter / Hosting",
		flagsTitle: "Parámetros anti-fuga DNS y comandos",
		flagsDesc: "Al usar proxy SOCKS5, desactiva la resolución DNS local para evitar fugas.",
		copyFlags: "Copiar",
		copied: "Copiado",
		offlineHint: "No se pudo conectar con /fpapi/; mostrando solo señales locales.",
		scopeNote: "Alcance: verifica IP de salida, ASN, zona horaria/idioma, HTTP/TLS y candidatos WebRTC IPv4/IPv6.",
		ipv6LeakWarn: "Candidato público IPv6 adicional expuesto",
		tabChrome: "Chrome",
		tabCurl: "curl",
		tabPlaywright: "Playwright",
		tabFlush: "Limpiar DNS"
	},
	pt: {
		rescan: "Testar novamente",
		scanning: "Verificando...",
		exitIp: "IP de saída",
		countryCity: "Localização e fuso",
		asnType: "Tipo de rede / ASN",
		tzCheck: "Fuso IP vs navegador",
		langCheck: "País de saída vs idioma",
		webrtcCheck: "Verificação WebRTC IPv4/IPv6",
		matched: "Compatível",
		mismatch: "Divergente (risco)",
		clear: "Sem vazamento público extra",
		leakWarn: "Múltiplos IPs públicos ou divergência",
		unknown: "Indisponível",
		residential: "Residencial / ISP",
		datacenter: "Datacenter / Hosting",
		flagsTitle: "Flags anti-vazamento DNS e comandos",
		flagsDesc: "Ao usar proxy SOCKS5, desative a resolução DNS local e force resolução remota.",
		copyFlags: "Copiar",
		copied: "Copiado",
		offlineHint: "Endpoint /fpapi/ indisponível; exibindo apenas sinais locais.",
		scopeNote: "Escopo: verifica IP de saída, ASN, fuso/idioma, HTTP/TLS e candidatos WebRTC IPv4/IPv6.",
		ipv6LeakWarn: "Candidato público IPv6 adicional exposto",
		tabChrome: "Chrome",
		tabCurl: "curl",
		tabPlaywright: "Playwright",
		tabFlush: "Limpar DNS"
	},
	ru: {
		rescan: "Повторить",
		scanning: "Проверка...",
		exitIp: "Выходной IP",
		countryCity: "Локация и часовой пояс",
		asnType: "Тип сети / ASN",
		tzCheck: "Часовой пояс IP vs браузер",
		langCheck: "Страна выхода vs язык",
		webrtcCheck: "Проверка WebRTC IPv4/IPv6",
		matched: "Совпадает",
		mismatch: "Несовпадение (риск)",
		clear: "Утечка публичных IP не найдена",
		leakWarn: "Найдено несколько IP или расхождение",
		unknown: "Недоступно",
		residential: "Резидентный / ISP",
		datacenter: "Датацентр / Хостинг",
		flagsTitle: "Флаги и команды против утечки DNS",
		flagsDesc: "При работе через SOCKS5 отключите локальный DNS, чтобы все запросы шли через прокси.",
		copyFlags: "Копировать",
		copied: "Скопировано",
		offlineHint: "Сервис /fpapi/ временно недоступен; показаны только локальные данные.",
		scopeNote: "Область проверки: выходной IP, ASN, пояс/язык, HTTP/TLS и кандидаты WebRTC IPv4/IPv6.",
		ipv6LeakWarn: "Обнаружен дополнительный публичный IPv6",
		tabChrome: "Chrome",
		tabCurl: "curl",
		tabPlaywright: "Playwright",
		tabFlush: "Сброс DNS"
	}
};

type RecipeKey = "chrome" | "curl" | "playwright" | "flush";

const RECIPES: Record<RecipeKey, string> = {
	chrome: `--host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE 127.0.0.1" \\
  --force-webrtc-ip-handling-policy=disable_non_proxied_udp \\
  --disable-features=DnsOverHttpsUpgrade`,
	curl: `# Use socks5h:// (or --socks5-hostname) so DNS resolves on the proxy side
curl --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip`,
	playwright: `const browser = await chromium.launch({
  proxy: { server: "socks5://127.0.0.1:1080" },
  args: [
    "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1",
    "--force-webrtc-ip-handling-policy=disable_non_proxied_udp"
  ]
});`,
	flush: `# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Windows (Admin PowerShell / CMD)
ipconfig /flushdns
# Linux (systemd-resolved)
sudo resolvectl flush-caches`
};

async function probePublicWebRtcIps(): Promise<{ ipv4: string[]; ipv6: string[] }> {
	if (typeof RTCPeerConnection === "undefined") return { ipv4: [], ipv6: [] };
	return new Promise(resolve => {
		const ipv4 = new Set<string>();
		const ipv6 = new Set<string>();
		let pc: RTCPeerConnection | null = null;
		const finish = () => {
			if (pc) {
				try { pc.close(); } catch { /* ignore */ }
				pc = null;
			}
			resolve({ ipv4: [...ipv4], ipv6: [...ipv6] });
		};
		const timer = window.setTimeout(finish, 3000);
		try {
			pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
			pc.createDataChannel("bh-dns-probe");
			pc.onicecandidate = evt => {
				if (!evt.candidate) {
					window.clearTimeout(timer);
					finish();
					return;
				}
				const cand = evt.candidate.candidate || "";
				const parts = cand.split(/\s+/);
				const addr = parts[4] || "";
				if (!addr || addr.endsWith(".local") || addr === "0.0.0.0" || addr === "::") return;
				if (addr.includes(":")) {
					if (!/^(fc|fd|fe80|::1)/i.test(addr)) ipv6.add(addr);
				} else if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(addr)) {
					const isPrivate = /^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(addr);
					if (!isPrivate) ipv4.add(addr);
				}
			};
			void pc.createOffer().then(o => pc?.setLocalDescription(o)).catch(() => {
				window.clearTimeout(timer);
				finish();
			});
		} catch {
			window.clearTimeout(timer);
			finish();
		}
	});
}

export function DnsLeakLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [loading, setLoading] = useState(true);
	const [ipData, setIpData] = useState<IpApiData | null>(null);
	const [echoData, setEchoData] = useState<EchoApiData | null>(null);
	const [webrtcV4, setWebrtcV4] = useState<string[]>([]);
	const [webrtcV6, setWebrtcV6] = useState<string[]>([]);
	const [activeRecipe, setActiveRecipe] = useState<RecipeKey>("chrome");
	const [browserTz, setBrowserTz] = useState("");
	const [browserLang, setBrowserLang] = useState("");
	const [offline, setOffline] = useState(false);
	const [copied, setCopied] = useState(false);

	const runProbe = useCallback(async () => {
		setLoading(true);
		setOffline(false);
		trackToolRun("dns-leak-test", locale);
		setBrowserTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
		setBrowserLang((navigator.languages?.[0] || navigator.language || "").toLowerCase());
		try {
			const [ipRes, echoRes, rtcRes] = await Promise.all([
				fetch("/fpapi/ip", { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).catch(() => null),
				fetch("/fpapi/echo", { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).catch(() => null),
				probePublicWebRtcIps()
			]);
			if (!ipRes) setOffline(true);
			setIpData(ipRes as IpApiData | null);
			setEchoData(echoRes as EchoApiData | null);
			setWebrtcV4(rtcRes.ipv4);
			setWebrtcV6(rtcRes.ipv6);
		} catch {
			setOffline(true);
		} finally {
			setLoading(false);
		}
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void runProbe(); }, 30);
		return () => window.clearTimeout(id);
	}, [runProbe]);

	const primaryGeo = ipData?.geo?.find(g => g.city || g.country) || ipData?.geo?.[0];
	const ipTz = ipData?.geo?.find(g => g.tz)?.tz || "";
	const ipCountry = (ipData?.geo?.find(g => g.country)?.country || echoData?.cfCountry || "").toUpperCase();
	const ipCity = primaryGeo?.city || "";
	const tzComparable = Boolean(ipTz && browserTz);
	const tzMatch = tzComparable ? ipTz === browserTz : true;
	const expectedLangs = COUNTRY_LANGS[ipCountry] || [];
	const langPrefix = browserLang.split("-")[0];
	const langMatch = ipCountry && expectedLangs.length > 0 ? expectedLangs.includes(langPrefix) : true;
	const webrtcV4Mismatch = Boolean(ipData?.ip && webrtcV4.some(ip => ip !== ipData.ip));
	const webrtcV6Mismatch = Boolean(ipData?.ip && webrtcV6.some(ip => ip !== ipData.ip));
	const webrtcMismatch = webrtcV4Mismatch || webrtcV6Mismatch;
	const allWebrtcIps = [...webrtcV4, ...webrtcV6];
	const isDc = Boolean(ipData?.flags?.hosting || ipData?.type === "hosting" || ipData?.type === "datacenter");
	const hasRisk = (tzComparable && !tzMatch) || !langMatch || webrtcMismatch || isDc;

	const currentSnippet = RECIPES[activeRecipe];

	const handleCopyFlags = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(currentSnippet);
			trackCopyToolOutput("dns-leak-test", activeRecipe, locale);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1500);
		} catch {
			// ignore
		}
	}, [activeRecipe, currentSnippet, locale]);

	return (
		<div className="space-y-4">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="flex items-center gap-2 text-sm font-semibold">
						<Globe className="h-4 w-4 text-primary" aria-hidden="true" />
						<span>{t.exitIp}: <span className="font-mono">{loading ? t.scanning : (ipData?.ip || t.unknown)}</span></span>
					</div>
					<button
						type="button"
						onClick={() => void runProbe()}
						disabled={loading}
						className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}
					>
						<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", loading && "animate-spin")} aria-hidden="true" />
						{loading ? t.scanning : t.rescan}
					</button>
				</div>

				{offline && (
					<div className="mt-4 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
						{t.offlineHint}
					</div>
				)}

				<div className="mt-5 grid gap-3 sm:grid-cols-3">
					<div className="rounded-xl border border-border/70 bg-background/70 p-4">
						<p className="text-[11px] font-medium text-muted-foreground">{t.countryCity}</p>
						<p className="mt-1.5 font-mono text-sm font-semibold">{[ipCountry, ipCity].filter(Boolean).join(" · ") || "—"}</p>
						<p className="mt-1 font-mono text-[11px] text-muted-foreground">{ipTz || "—"}</p>
					</div>
					<div className="rounded-xl border border-border/70 bg-background/70 p-4">
						<p className="text-[11px] font-medium text-muted-foreground">{t.asnType}</p>
						<p className="mt-1.5 text-sm font-semibold">{isDc ? t.datacenter : (ipData?.ip ? t.residential : "—")}</p>
						<p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">
							{ipData?.asn?.number ? `AS${ipData.asn.number} · ${ipData.asn.org || ""}` : "—"}
						</p>
					</div>
					<div className="rounded-xl border border-border/70 bg-background/70 p-4">
						<p className="text-[11px] font-medium text-muted-foreground">HTTP / TLS</p>
						<p className="mt-1.5 font-mono text-sm font-semibold">{echoData?.http?.version || echoData?.http?.tls || "—"}</p>
						<p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">{echoData?.http?.cipher || echoData?.http?.tls || "—"}</p>
					</div>
				</div>

				<div className="mt-4 grid gap-3 sm:grid-cols-3">
					<div className={cn("rounded-xl border p-4 text-xs", !tzComparable ? "border-border/70 bg-background/70" : (tzMatch ? "border-emerald-500/30 bg-emerald-500/8" : "border-amber-500/40 bg-amber-500/10"))}>
						<div className="flex items-center justify-between gap-2 font-medium">
							<span>{t.tzCheck}</span>
							{!tzComparable ? <Globe className="h-4 w-4 text-muted-foreground" /> : (tzMatch ? <ShieldCheck className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className="h-4 w-4 text-amber-400" />)}
						</div>
						<p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{ipTz || "—"} / {browserTz || "—"}</p>
						<p className={cn("mt-1 font-medium", !tzComparable ? "text-muted-foreground" : (tzMatch ? "text-emerald-400" : "text-amber-400"))}>{!tzComparable ? t.unknown : (tzMatch ? t.matched : t.mismatch)}</p>
					</div>

					<div className={cn("rounded-xl border p-4 text-xs", langMatch ? "border-emerald-500/30 bg-emerald-500/8" : "border-amber-500/40 bg-amber-500/10")}>
						<div className="flex items-center justify-between gap-2 font-medium">
							<span>{t.langCheck}</span>
							{langMatch ? <ShieldCheck className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className="h-4 w-4 text-amber-400" />}
						</div>
						<p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{ipCountry || "—"} / {browserLang || "—"}</p>
						<p className={cn("mt-1 font-medium", langMatch ? "text-emerald-400" : "text-amber-400")}>{langMatch ? t.matched : t.mismatch}</p>
					</div>

					<div className={cn("rounded-xl border p-4 text-xs", webrtcMismatch ? "border-rose-500/40 bg-rose-500/10" : "border-emerald-500/30 bg-emerald-500/8")}>
						<div className="flex items-center justify-between gap-2 font-medium">
							<span>{t.webrtcCheck}</span>
							{webrtcMismatch ? <ShieldAlert className="h-4 w-4 text-rose-400" /> : <ShieldCheck className="h-4 w-4 text-emerald-400" />}
						</div>
						<p className="mt-1.5 break-all font-mono text-[11px] text-muted-foreground">
							{allWebrtcIps.length > 0 ? allWebrtcIps.join(", ") : "mDNS / none"}
						</p>
						<p className={cn("mt-1 font-medium", webrtcMismatch ? "text-rose-400" : "text-emerald-400")}>
							{webrtcV6Mismatch ? t.ipv6LeakWarn : (webrtcMismatch ? t.leakWarn : t.clear)}
						</p>
					</div>
				</div>

				<div className="mt-5 rounded-xl border border-border/80 bg-background/60 p-4">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<div className="flex items-center gap-2 text-xs font-semibold">
							<Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
							<span>{t.flagsTitle}</span>
						</div>
						<button type="button" onClick={() => void handleCopyFlags()} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{copied ? <Check className="mr-1 h-3.5 w-3.5 text-emerald-400" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
							{copied ? t.copied : t.copyFlags}
						</button>
					</div>
					<p className="mt-1 text-xs text-muted-foreground">{t.flagsDesc}</p>
					<div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label={t.flagsTitle}>
						{([
							["chrome", t.tabChrome],
							["curl", t.tabCurl],
							["playwright", t.tabPlaywright],
							["flush", t.tabFlush]
						] as const).map(([key, label]) => (
							<button
								key={key}
								type="button"
								role="tab"
								aria-selected={activeRecipe === key}
								onClick={() => { setActiveRecipe(key); setCopied(false); }}
								className={cn(
									"rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors",
									activeRecipe === key
										? "border-primary/60 bg-primary/15 text-primary"
										: "border-border/70 bg-background/70 text-muted-foreground hover:text-foreground"
								)}
							>
								{label}
							</button>
						))}
					</div>
					<pre className="mt-2.5 overflow-x-auto rounded-lg border border-border/60 bg-black/30 p-3 font-mono text-[11px] leading-5 text-emerald-300">{currentSnippet}</pre>
					<p className="mt-2.5 text-[11px] leading-5 text-muted-foreground">{t.scopeNote}</p>
				</div>
			</section>

			<ToolResultCta slug="dns-leak-test" locale={locale} riskDetected={hasRisk} />
		</div>
	);
}
