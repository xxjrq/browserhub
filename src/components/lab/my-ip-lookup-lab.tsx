"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Globe, RefreshCw, Search, Server, ShieldAlert, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { COUNTRY_LANGS } from "./fp-catalog";
import type { EchoApiData, IpApiData } from "./fp-engine";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type CopyBundle = {
	yourIp: string;
	copyIp: string;
	copiedIp: string;
	copyJson: string;
	copiedJson: string;
	rescan: string;
	scanning: string;
	lookupPlaceholder: string;
	lookupBtn: string;
	resetSelf: string;
	asnOrg: string;
	location: string;
	networkType: string;
	nativeStatus: string;
	nativeYes: string;
	nativeNo: string;
	nativeUnknown: string;
	purityScore: string;
	rdns: string;
	protocol: string;
	parityTitle: string;
	webrtcCheck: string;
	tzCheck: string;
	langCheck: string;
	uaCheck: string;
	matched: string;
	mismatch: string;
	offlineHint: string;
	invalidIp: string;
	manualTag: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		yourIp: "当前公网出口 IP",
		copyIp: "复制 IP",
		copiedIp: "已复制 IP",
		copyJson: "复制完整 JSON",
		copiedJson: "已复制 JSON",
		rescan: "重新检测",
		scanning: "正在探测...",
		lookupPlaceholder: "输入任意 IPv4 或 IPv6 查询归属与原生属性...",
		lookupBtn: "查询 IP",
		resetSelf: "回到本机 IP",
		asnOrg: "ASN 与运营商",
		location: "国家 / 地区 / 城市",
		networkType: "IP 类型",
		nativeStatus: "原生 / 广播属性",
		nativeYes: "原生 IP（注册国与定位国一致）",
		nativeNo: "广播 IP（跨区宣告）",
		nativeUnknown: "暂无 RIR 注册对比数据",
		purityScore: "11 库离线纯净度评分",
		rdns: "反向 PTR 解析",
		protocol: "HTTP / TLS 协议",
		parityTitle: "多维一致性核对（防关联关键项）",
		webrtcCheck: "WebRTC 候选 vs 出口 IP",
		tzCheck: "IP 时区 vs 浏览器时区",
		langCheck: "出口国家 vs 浏览器语言",
		uaCheck: "HTTP 请求头 UA vs JS UA",
		matched: "一致",
		mismatch: "不一致 / 存在风险",
		offlineHint: "当前无法连接 /fpapi/ 后端，仅展示浏览器本地特征。",
		invalidIp: "请输入合法的 IPv4 或 IPv6 地址。",
		manualTag: "手动查询结果"
	},
	en: {
		yourIp: "Your Public Exit IP",
		copyIp: "Copy IP",
		copiedIp: "IP Copied",
		copyJson: "Copy JSON",
		copiedJson: "JSON Copied",
		rescan: "Re-scan",
		scanning: "Probing...",
		lookupPlaceholder: "Enter any IPv4 or IPv6 address to inspect...",
		lookupBtn: "Lookup IP",
		resetSelf: "My IP",
		asnOrg: "ASN & Organization",
		location: "Country / Region / City",
		networkType: "IP Classification",
		nativeStatus: "Native vs Broadcast",
		nativeYes: "Native IP (RIR matches GeoIP)",
		nativeNo: "Broadcast IP (announced cross-region)",
		nativeUnknown: "RIR parity unavailable",
		purityScore: "11-DB Offline Purity Score",
		rdns: "Reverse DNS (PTR)",
		protocol: "HTTP / TLS Protocol",
		parityTitle: "Cross-Layer Parity Audit",
		webrtcCheck: "WebRTC Candidate vs Exit IP",
		tzCheck: "IP Timezone vs Browser Intl TZ",
		langCheck: "Exit Country vs Browser Language",
		uaCheck: "HTTP Header UA vs JS UA",
		matched: "Matched",
		mismatch: "Mismatch / Risk",
		offlineHint: "Live /fpapi/ backend is currently unreachable; showing local browser signals only.",
		invalidIp: "Please enter a valid IPv4 or IPv6 address.",
		manualTag: "Manual Lookup"
	},
	ja: {
		yourIp: "現在のパブリック出口 IP",
		copyIp: "IP コピー",
		copiedIp: "コピー済",
		copyJson: "JSON コピー",
		copiedJson: "JSON コピー済",
		rescan: "再スキャン",
		scanning: "取得中...",
		lookupPlaceholder: "任意の IPv4 / IPv6 を入力して検索...",
		lookupBtn: "IP 検索",
		resetSelf: "自分の IP",
		asnOrg: "ASN / 組織",
		location: "国 / 地域 / 都市",
		networkType: "IP 種別",
		nativeStatus: "ネイティブ / ブロードキャスト",
		nativeYes: "ネイティブ IP (RIR 一致)",
		nativeNo: "ブロードキャスト IP (越境広報)",
		nativeUnknown: "RIR データなし",
		purityScore: "11 種 DB 純度スコア",
		rdns: "逆引き PTR",
		protocol: "HTTP / TLS",
		parityTitle: "多層整合性チェック",
		webrtcCheck: "WebRTC 候補 vs 出口 IP",
		tzCheck: "IP タイムゾーン vs ブラウザ",
		langCheck: "出口国 vs ブラウザ言語",
		uaCheck: "HTTP UA vs JS UA",
		matched: "一致",
		mismatch: "不一致 / リスク",
		offlineHint: "/fpapi/ に接続できません。ローカル情報のみ表示します。",
		invalidIp: "有効な IPv4 または IPv6 を入力してください。",
		manualTag: "手動検索結果"
	},
	ko: {
		yourIp: "현재 공인 출구 IP",
		copyIp: "IP 복사",
		copiedIp: "복사됨",
		copyJson: "JSON 복사",
		copiedJson: "JSON 복사됨",
		rescan: "다시 검사",
		scanning: "조회 중...",
		lookupPlaceholder: "임의의 IPv4 또는 IPv6 주소 입력...",
		lookupBtn: "IP 조회",
		resetSelf: "내 IP",
		asnOrg: "ASN / 기관",
		location: "국가 / 지역 / 도시",
		networkType: "IP 유형",
		nativeStatus: "네이티브 / 브로드캐스트",
		nativeYes: "네이티브 IP (RIR 일치)",
		nativeNo: "브로드캐스트 IP (타 지역 광고)",
		nativeUnknown: "RIR 정보 없음",
		purityScore: "11개 DB 순수도 점수",
		rdns: "역방향 PTR",
		protocol: "HTTP / TLS",
		parityTitle: "다계층 일관성 검증",
		webrtcCheck: "WebRTC 후보 vs 출구 IP",
		tzCheck: "IP 시간대 vs 브라우저",
		langCheck: "출구 국가 vs 언어",
		uaCheck: "HTTP UA vs JS UA",
		matched: "일치",
		mismatch: "불일치 / 위험",
		offlineHint: "/fpapi/ 백엔드에 연결할 수 없어 로컬 신호만 표시합니다.",
		invalidIp: "올바른 IPv4 또는 IPv6 주소를 입력하세요.",
		manualTag: "수동 조회"
	},
	es: {
		yourIp: "Tu IP pública de salida",
		copyIp: "Copiar IP",
		copiedIp: "IP copiada",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado",
		rescan: "Reescanear",
		scanning: "Consultando...",
		lookupPlaceholder: "Introduce cualquier IPv4 o IPv6...",
		lookupBtn: "Buscar IP",
		resetSelf: "Mi IP",
		asnOrg: "ASN y organización",
		location: "País / Región / Ciudad",
		networkType: "Tipo de IP",
		nativeStatus: "Nativa vs Broadcast",
		nativeYes: "IP nativa (RIR coincide con GeoIP)",
		nativeNo: "IP broadcast (anuncio cruzado)",
		nativeUnknown: "Sin datos RIR",
		purityScore: "Pureza (11 bases offline)",
		rdns: "DNS inverso (PTR)",
		protocol: "Protocolo HTTP / TLS",
		parityTitle: "Auditoría de coherencia",
		webrtcCheck: "Candidato WebRTC vs IP de salida",
		tzCheck: "Zona horaria IP vs navegador",
		langCheck: "País IP vs idioma del navegador",
		uaCheck: "HTTP UA vs JS UA",
		matched: "Coincide",
		mismatch: "No coincide / Riesgo",
		offlineHint: "Backend /fpapi/ inaccesible; mostrando solo datos locales.",
		invalidIp: "Introduce una dirección IPv4 o IPv6 válida.",
		manualTag: "Consulta manual"
	},
	pt: {
		yourIp: "Seu IP público de saída",
		copyIp: "Copiar IP",
		copiedIp: "IP copiado",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado",
		rescan: "Testar novamente",
		scanning: "Consultando...",
		lookupPlaceholder: "Digite qualquer IPv4 ou IPv6...",
		lookupBtn: "Consultar IP",
		resetSelf: "Meu IP",
		asnOrg: "ASN e organização",
		location: "País / Região / Cidade",
		networkType: "Classificação",
		nativeStatus: "Nativo vs Broadcast",
		nativeYes: "IP nativo (RIR coincide)",
		nativeNo: "IP broadcast (anunciado fora da origem)",
		nativeUnknown: "Sem dados RIR",
		purityScore: "Pureza (11 bases offline)",
		rdns: "DNS reverso (PTR)",
		protocol: "HTTP / TLS",
		parityTitle: "Auditoria de consistência",
		webrtcCheck: "WebRTC vs IP de saída",
		tzCheck: "Fuso IP vs navegador",
		langCheck: "País vs idioma",
		uaCheck: "HTTP UA vs JS UA",
		matched: "Compatível",
		mismatch: "Divergente / Risco",
		offlineHint: "Backend /fpapi/ indisponível; exibindo dados locais.",
		invalidIp: "Digite um IPv4 ou IPv6 válido.",
		manualTag: "Consulta manual"
	},
	ru: {
		yourIp: "Ваш публичный IP",
		copyIp: "Копировать IP",
		copiedIp: "IP скопирован",
		copyJson: "Копировать JSON",
		copiedJson: "JSON скопирован",
		rescan: "Обновить",
		scanning: "Запрос...",
		lookupPlaceholder: "Введите любой IPv4 или IPv6...",
		lookupBtn: "Проверить IP",
		resetSelf: "Мой IP",
		asnOrg: "ASN и организация",
		location: "Страна / Регион / Город",
		networkType: "Тип IP",
		nativeStatus: "Native / Broadcast",
		nativeYes: "Нативный IP (RIR совпадает)",
		nativeNo: "Broadcast IP (другой регион)",
		nativeUnknown: "Нет данных RIR",
		purityScore: "Чистота (11 оффлайн-баз)",
		rdns: "Обратный PTR",
		protocol: "HTTP / TLS",
		parityTitle: "Проверка согласованности",
		webrtcCheck: "WebRTC vs выходной IP",
		tzCheck: "Часовой пояс IP vs браузер",
		langCheck: "Страна IP vs язык браузера",
		uaCheck: "HTTP UA vs JS UA",
		matched: "Совпадает",
		mismatch: "Расхождение / Риск",
		offlineHint: "Бэкенд /fpapi/ недоступен; показаны только локальные данные.",
		invalidIp: "Введите корректный IPv4 или IPv6.",
		manualTag: "Ручной запрос"
	}
};

function getHeader(headers: Array<[string, string]> | undefined, name: string): string | null {
	if (!Array.isArray(headers)) return null;
	const hit = headers.find(([k]) => k.toLowerCase() === name.toLowerCase());
	return hit ? hit[1] : null;
}

function isPublicIp(ip: string): boolean {
	if (ip.includes(":")) return !/^(::1|fe80:|fc|fd)/i.test(ip);
	const m = ip.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
	if (!m) return false;
	const a = Number(m[1]);
	const b = Number(m[2]);
	if (a === 10 || a === 127 || a === 0) return false;
	if (a === 192 && b === 168) return false;
	if (a === 172 && b >= 16 && b <= 31) return false;
	if (a === 169 && b === 254) return false;
	return true;
}

async function probeWebrtcIps(): Promise<string[]> {
	if (typeof RTCPeerConnection === "undefined") return [];
	return new Promise(resolve => {
		const found = new Set<string>();
		let pc: RTCPeerConnection | null = null;
		let settled = false;
		const finish = () => {
			if (settled) return;
			settled = true;
			try { pc?.close(); } catch { /* noop */ }
			resolve([...found]);
		};
		const timer = window.setTimeout(finish, 2600);
		try {
			pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] });
			pc.createDataChannel("bh-ip");
			pc.onicecandidate = ev => {
				const cand = ev.candidate?.candidate;
				if (!cand) return;
				const ipMatch = cand.match(/\s((?:\d{1,3}\.){3}\d{1,3}|[0-9a-f:]{3,})\s+\d+\s+typ\s+/i);
				if (ipMatch && isPublicIp(ipMatch[1])) found.add(ipMatch[1]);
			};
			pc.createOffer().then(offer => pc?.setLocalDescription(offer)).catch(() => {
				window.clearTimeout(timer);
				finish();
			});
		} catch {
			window.clearTimeout(timer);
			finish();
		}
	});
}

async function fetchJson<T>(url: string, timeoutMs = 4500): Promise<T | null> {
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

export function MyIpLookupLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [loading, setLoading] = useState(true);
	const [offline, setOffline] = useState(false);
	const [ipData, setIpData] = useState<IpApiData | null>(null);
	const [echoData, setEchoData] = useState<EchoApiData | null>(null);
	const [manualData, setManualData] = useState<IpApiData | null>(null);
	const [query, setQuery] = useState("");
	const [queryError, setQueryError] = useState("");
	const [webrtcIps, setWebrtcIps] = useState<string[]>([]);
	const [browserTz, setBrowserTz] = useState("");
	const [browserLang, setBrowserLang] = useState("");
	const [browserUa, setBrowserUa] = useState("");
	const [copied, setCopied] = useState<"ip" | "json" | null>(null);

	const runScan = useCallback(async () => {
		setLoading(true);
		setOffline(false);
		trackToolRun("my-ip-lookup", locale);
		setBrowserTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
		setBrowserLang(navigator.language || "");
		setBrowserUa(navigator.userAgent || "");

		const [ipRes, echoRes, rtcIps] = await Promise.all([
			fetchJson<IpApiData>("/fpapi/ip"),
			fetchJson<EchoApiData>("/fpapi/echo"),
			probeWebrtcIps()
		]);
		if (!ipRes && !echoRes) setOffline(true);
		else {
			setIpData(ipRes);
			setEchoData(echoRes);
		}
		setWebrtcIps(rtcIps);
		setLoading(false);
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void runScan(); }, 30);
		return () => window.clearTimeout(id);
	}, [runScan]);

	const handleLookup = async (e: React.FormEvent) => {
		e.preventDefault();
		const target = query.trim();
		if (!target) {
			setManualData(null);
			setQueryError("");
			return;
		}
		setQueryError("");
		const res = await fetchJson<IpApiData>(`/fpapi/ip?ip=${encodeURIComponent(target)}`, 5000);
		if (!res || !res.ok) {
			setQueryError(res?.error === "invalid_ip" ? t.invalidIp : t.offlineHint);
			return;
		}
		setManualData(res);
	};

	const active = manualData ?? ipData;
	const displayIp = active?.ip || echoData?.ip || "—";
	const geo = active?.geo?.[0] ?? null;
	const selfGeo = ipData?.geo?.[0] ?? null;
	const selfIp = ipData?.ip || echoData?.ip || "";
	const purity = active?.purity?.score ?? null;
	const serverUa = getHeader(echoData?.headers, "user-agent");

	const webrtcMismatch = Boolean(selfIp && webrtcIps.length > 0 && webrtcIps.some(ip => ip !== selfIp));
	const tzMismatch = Boolean(selfGeo?.tz && browserTz && selfGeo.tz.toLowerCase() !== browserTz.toLowerCase());
	const selfCountry = (selfGeo?.country || echoData?.cfCountry || "").toUpperCase();
	const expectedLangs = selfCountry ? (COUNTRY_LANGS[selfCountry] ?? null) : null;
	const userLangPrefix = browserLang.split("-")[0].toLowerCase();
	const langMismatch = Boolean(expectedLangs && userLangPrefix && !expectedLangs.includes(userLangPrefix));
	const uaMismatch = Boolean(serverUa && browserUa && serverUa !== browserUa);

	const flags = [
		{ key: "tor", label: "Tor", hit: Boolean(active?.flags?.tor) },
		{ key: "vpn", label: "VPN Range", hit: Boolean(active?.flags?.vpnRange) },
		{ key: "hosting", label: "Hosting / DC", hit: Boolean(active?.flags?.hosting) },
		{ key: "relay", label: "iCloud Relay", hit: Boolean(active?.flags?.relay) },
		{ key: "blocklist", label: "Blocklist", hit: Boolean(active?.flags?.blocklist) }
	];
	const riskDetected = webrtcMismatch || tzMismatch || langMismatch || uaMismatch || flags.some(f => f.hit) || (purity !== null && purity < 70);

	const copyText = async (kind: "ip" | "json") => {
		const content = kind === "ip"
			? displayIp
			: JSON.stringify({
				ip: displayIp,
				ipVersion: active?.ipVersion ?? echoData?.ipVersion ?? null,
				geo,
				asn: active?.asn ?? null,
				registry: active?.registry ?? null,
				type: active?.type ?? null,
				native: active?.native ?? null,
				purity: active?.purity ?? null,
				flags: active?.flags ?? null,
				rdns: active?.rdns ?? null,
				http: echoData?.http ?? null,
				parity: { webrtcIps, webrtcMismatch, ipTz: selfGeo?.tz ?? null, browserTz, tzMismatch, browserLang, langMismatch, uaMismatch }
			}, null, 2);
		try {
			await navigator.clipboard.writeText(content);
			trackCopyToolOutput("my-ip-lookup", kind, locale);
			setCopied(kind);
			window.setTimeout(() => setCopied(null), 1600);
		} catch {
			// clipboard restricted
		}
	};

	return (
		<div className="space-y-4" data-lab="my-ip-lookup">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-5">
					<div className="min-w-0">
						<p className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-primary uppercase">
							<Globe className="h-3.5 w-3.5" aria-hidden="true" />
							{manualData ? t.manualTag : t.yourIp}
						</p>
						<p data-testid="my-ip-value" className="mt-2 break-all font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
							{loading ? "···" : displayIp}
						</p>
						<p className="mt-1.5 text-xs text-muted-foreground">
							{[geo?.country, geo?.region, geo?.city].filter(Boolean).join(" · ") || (offline ? t.offlineHint : "—")}
							{active?.ipVersion ? ` · IPv${active.ipVersion}` : ""}
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<button type="button" onClick={() => void copyText("ip")} disabled={displayIp === "—"} className={cn(buttonVariants({ size: "sm" }), "h-9 text-xs font-semibold")}>
							{copied === "ip" ? <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
							{copied === "ip" ? t.copiedIp : t.copyIp}
						</button>
						<button type="button" onClick={() => void copyText("json")} disabled={displayIp === "—"} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
							{copied === "json" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
							{copied === "json" ? t.copiedJson : t.copyJson}
						</button>
						<button type="button" onClick={() => { setManualData(null); void runScan(); }} disabled={loading} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
							<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", loading && "animate-spin")} aria-hidden="true" />
							{loading ? t.scanning : t.rescan}
						</button>
					</div>
				</div>

				{/* Lookup form */}
				<form onSubmit={e => void handleLookup(e)} className="mt-4 flex flex-wrap gap-2">
					<div className="relative min-w-[220px] flex-1">
						<Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
						<input
							type="text"
							value={query}
							onChange={e => setQuery(e.target.value)}
							placeholder={t.lookupPlaceholder}
							className="h-9 w-full rounded-lg border border-border/80 bg-background/70 pr-3 pl-9 font-mono text-xs outline-none focus-visible:border-primary/60"
						/>
					</div>
					<button type="submit" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>{t.lookupBtn}</button>
					{manualData && (
						<button type="button" onClick={() => { setManualData(null); setQuery(""); }} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-9 text-xs text-muted-foreground")}>{t.resetSelf}</button>
					)}
				</form>
				{queryError && <p className="mt-2 text-xs text-rose-400">{queryError}</p>}

				{/* Core details grid */}
				<div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.asnOrg}</p>
						<p className="mt-1 font-mono text-xs font-semibold text-foreground">{active?.asn?.number ? `AS${active.asn.number}` : "—"}</p>
						<p className="mt-0.5 truncate text-xs text-muted-foreground">{active?.asn?.org || "—"}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.networkType}</p>
						<p className="mt-1 font-mono text-xs font-semibold text-foreground uppercase">{active?.type || "—"}</p>
						<p className="mt-0.5 truncate text-xs text-muted-foreground">
							{active?.native?.value === true ? t.nativeYes : active?.native?.value === false ? t.nativeNo : t.nativeUnknown}
						</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.purityScore}</p>
						<p className={cn("mt-1 font-mono text-lg font-semibold", purity === null ? "text-foreground" : purity >= 80 ? "text-emerald-400" : purity >= 55 ? "text-amber-400" : "text-rose-400")}>
							{purity !== null ? `${purity} / 100` : "—"}
						</p>
						<p className="mt-0.5 text-[11px] text-muted-foreground">{active?.dataVersion ? `DB ${active.dataVersion}` : "—"}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.location}</p>
						<p className="mt-1 font-mono text-xs text-foreground">{[geo?.country, geo?.region, geo?.city].filter(Boolean).join(" / ") || "—"}</p>
						<p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{geo?.tz || "—"}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.rdns}</p>
						<p className="mt-1 truncate font-mono text-xs text-foreground">{active?.rdns || "—"}</p>
						<p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{active?.registry ? `${active.registry.rir} · ${active.registry.country}` : "—"}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] font-medium text-muted-foreground">{t.protocol}</p>
						<p className="mt-1 font-mono text-xs text-foreground">{[echoData?.http?.version, echoData?.http?.tls].filter(Boolean).join(" · ") || "—"}</p>
						<p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">{echoData?.http?.cipher || "—"}</p>
					</div>
				</div>

				{/* Risk flags */}
				<div className="mt-4 flex flex-wrap gap-2">
					{flags.map(flag => (
						<span
							key={flag.key}
							className={cn(
								"inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px]",
								flag.hit ? "border-rose-500/40 bg-rose-500/10 text-rose-400" : "border-emerald-500/25 bg-emerald-500/8 text-emerald-400"
							)}
						>
							{flag.hit ? <AlertTriangle className="h-3 w-3" aria-hidden="true" /> : <Check className="h-3 w-3" aria-hidden="true" />}
							{flag.label}: {flag.hit ? "HIT" : "CLEAN"}
						</span>
					))}
				</div>

				{/* Parity checks */}
				<div className="mt-5">
					<h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<Server className="h-4 w-4 text-primary" aria-hidden="true" />
						{t.parityTitle}
					</h2>
					<div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
						{[
							{ label: t.webrtcCheck, bad: webrtcMismatch, detail: webrtcIps.length ? webrtcIps.join(", ") : "No extra public ICE candidate" },
							{ label: t.tzCheck, bad: tzMismatch, detail: `${selfGeo?.tz || "—"} vs ${browserTz || "—"}` },
							{ label: t.langCheck, bad: langMismatch, detail: `${selfCountry || "—"} vs ${browserLang || "—"}` },
							{ label: t.uaCheck, bad: uaMismatch, detail: uaMismatch ? "Header != navigator.userAgent" : "Header == navigator.userAgent" }
						].map(row => (
							<div key={row.label} className={cn("flex items-start justify-between gap-3 rounded-xl border p-3.5 text-xs", row.bad ? "border-amber-500/35 bg-amber-500/8" : "border-border/75 bg-background/50")}>
								<div className="min-w-0">
									<p className="font-medium text-foreground">{row.label}</p>
									<p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">{row.detail}</p>
								</div>
								<span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase", row.bad ? "bg-amber-500/15 text-amber-400" : "bg-emerald-500/12 text-emerald-400")}>
									{row.bad ? <ShieldAlert className="h-3 w-3" aria-hidden="true" /> : <ShieldCheck className="h-3 w-3" aria-hidden="true" />}
									{row.bad ? t.mismatch : t.matched}
								</span>
							</div>
						))}
					</div>
				</div>
			</section>

			<ToolResultCta slug="my-ip-lookup" locale={locale} riskDetected={riskDetected} />
		</div>
	);
}
