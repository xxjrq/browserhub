"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, ArrowRight, Check, Copy, Globe, RefreshCw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import type { EchoApiData, IpApiData } from "./fp-engine";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type WebrtcState = {
	status: "idle" | "probing" | "done";
	publicIps: string[];
	mdnsCount: number;
	privateCount: number;
	error?: boolean;
};

type LocalInfo = {
	intlTz: string;
	languages: string;
	ua: string;
	utcOffset: string;
};

type UiCopy = {
	honestNote: string;
	exitIpLabel: string;
	asnLabel: string;
	locationLabel: string;
	protoLabel: string;
	rescan: string;
	scanning: string;
	copyIp: string;
	copiedIp: string;
	copyJson: string;
	copiedJson: string;
	offlineFallback: string;
	matrixTitle: string;
	colSignal: string;
	colNetwork: string;
	colBrowser: string;
	colStatus: string;
	rowTz: string;
	rowLang: string;
	rowUa: string;
	rowWebrtc: string;
	rowDns: string;
	dnsNote: string;
	statusMatch: string;
	statusMismatch: string;
	statusUnavailable: string;
	statusManual: string;
	webrtcNone: string;
	crossHeading: string;
	webrtcLink: string;
	dnsLink: string;
	tzLink: string;
	whoerLink: string;
	speedLink: string;
	unavailable: string;
};

const UI: Record<Locale, UiCopy> = {
	"zh-cn": {
		honestNote: "本页为综合 IP 与一致性自检工作台：仅调用本站真实 /fpapi/ip、/fpapi/echo 回显与浏览器本地 WebRTC/Intl/UA 探测，绝不伪造欺诈分或虚假风控值。",
		exitIpLabel: "公网出口 IP",
		asnLabel: "ASN 与运营商",
		locationLabel: "归属地",
		protoLabel: "协议 / TLS",
		rescan: "重新检测",
		scanning: "检测中...",
		copyIp: "复制 IP",
		copiedIp: "已复制 IP",
		copyJson: "复制 JSON 摘要",
		copiedJson: "已复制 JSON",
		offlineFallback: "当前无法连接 /fpapi/ 后端，已仅展示浏览器本地 WebRTC、时区、语言与 UA 检测项。",
		matrixTitle: "6 维 IP 与浏览器一致性核查表",
		colSignal: "核查维度",
		colNetwork: "网络 / 请求头侧",
		colBrowser: "浏览器 JS 侧",
		colStatus: "结论",
		rowTz: "时区一致性",
		rowLang: "语言一致性",
		rowUa: "User-Agent 一致性",
		rowWebrtc: "WebRTC 候选 IP",
		rowDns: "DNS 泄漏提示",
		dnsNote: "浏览器 JS 无法直接读取系统 DNS 解析器，请前往 DNS 泄漏检测页完成验证。",
		statusMatch: "一致",
		statusMismatch: "不一致",
		statusUnavailable: "待联网核对",
		statusManual: "需专项复核",
		webrtcNone: "未暴露公网候选",
		crossHeading: "继续专项检测",
		webrtcLink: "WebRTC 泄漏检测",
		dnsLink: "DNS 泄漏检测",
		tzLink: "时区与语言检测",
		whoerLink: "Whoer 替代 8 合 1",
		speedLink: "网速与延迟测试",
		unavailable: "暂无回显"
	},
	en: {
		honestNote: "Factual IP & parity workbench: combines real /fpapi/ip and /fpapi/echo responses with live browser WebRTC, Intl timezone, language, and UA probes — zero fabricated fraud or risk scores.",
		exitIpLabel: "Public Exit IP",
		asnLabel: "ASN & Organization",
		locationLabel: "Location",
		protoLabel: "HTTP / TLS",
		rescan: "Re-scan",
		scanning: "Probing...",
		copyIp: "Copy IP",
		copiedIp: "IP Copied",
		copyJson: "Copy JSON",
		copiedJson: "JSON Copied",
		offlineFallback: "Live /fpapi/ endpoint is currently unreachable; displaying local browser WebRTC, timezone, language, and UA signals only.",
		matrixTitle: "IP & Browser Parity Matrix",
		colSignal: "Signal",
		colNetwork: "Network / Header Side",
		colBrowser: "Browser JS Side",
		colStatus: "Status",
		rowTz: "Timezone Parity",
		rowLang: "Language Parity",
		rowUa: "User-Agent Parity",
		rowWebrtc: "WebRTC ICE Candidates",
		rowDns: "DNS Leak Reminder",
		dnsNote: "Browser JavaScript cannot read OS DNS resolvers directly — run the dedicated DNS Leak Test to verify resolver locations.",
		statusMatch: "Match",
		statusMismatch: "Mismatch",
		statusUnavailable: "Pending API",
		statusManual: "Check separately",
		webrtcNone: "No public IP exposed",
		crossHeading: "Run Specialized Follow-Up Checks",
		webrtcLink: "WebRTC Leak Test",
		dnsLink: "DNS Leak Test",
		tzLink: "Timezone & Language Checker",
		whoerLink: "Whoer Alternative",
		speedLink: "Speed & RTT Test",
		unavailable: "Unavailable"
	},
	ja: {
		honestNote: "実測 IP・整合性チェック台：/fpapi/ip と /fpapi/echo の実応答およびブラウザの WebRTC / Intl / UA 情報のみを使用します（架空の不正スコアは生成しません）。",
		exitIpLabel: "出口 IP",
		asnLabel: "ASN / 組織",
		locationLabel: "所在地",
		protoLabel: "HTTP / TLS",
		rescan: "再検査",
		scanning: "取得中...",
		copyIp: "IP コピー",
		copiedIp: "コピー済",
		copyJson: "JSON コピー",
		copiedJson: "JSON 済",
		offlineFallback: "/fpapi/ に接続できないため、ローカルの WebRTC・タイムゾーン・言語・UA 情報のみ表示しています。",
		matrixTitle: "IP・ブラウザ整合性チェック表",
		colSignal: "項目",
		colNetwork: "ネットワーク / ヘッダー",
		colBrowser: "ブラウザ JS",
		colStatus: "状態",
		rowTz: "タイムゾーン一致",
		rowLang: "言語一致",
		rowUa: "User-Agent 一致",
		rowWebrtc: "WebRTC 候補 IP",
		rowDns: "DNS リーク確認",
		dnsNote: "ブラウザ JS から OS の DNS リゾルバは直接取得できないため、DNS リーク検査ページで確認してください。",
		statusMatch: "一致",
		statusMismatch: "不一致",
		statusUnavailable: "API 待機中",
		statusManual: "個別確認",
		webrtcNone: "公開 IP 露出なし",
		crossHeading: "関連する詳細チェック",
		webrtcLink: "WebRTC リーク検査",
		dnsLink: "DNS リーク検査",
		tzLink: "タイムゾーンと言語",
		whoerLink: "Whoer 代替検査",
		speedLink: "速度・RTT テスト",
		unavailable: "取得不可"
	},
	ko: {
		honestNote: "실측 IP·일관성 점검 워크벤치: 실제 /fpapi/ip, /fpapi/echo 응답과 브라우저 WebRTC / Intl / UA 신호만 사용하며 가상 위험 점수를 만들지 않습니다.",
		exitIpLabel: "출구 IP",
		asnLabel: "ASN / 기관",
		locationLabel: "위치",
		protoLabel: "HTTP / TLS",
		rescan: "다시 검사",
		scanning: "확인 중...",
		copyIp: "IP 복사",
		copiedIp: "복사됨",
		copyJson: "JSON 복사",
		copiedJson: "JSON 복사됨",
		offlineFallback: "/fpapi/ 백엔드에 연결할 수 없어 로컬 WebRTC, 시간대, 언어, UA 정보만 표시합니다.",
		matrixTitle: "IP 및 브라우저 일관성 매트릭스",
		colSignal: "항목",
		colNetwork: "네트워크 / 헤더",
		colBrowser: "브라우저 JS",
		colStatus: "상태",
		rowTz: "시간대 일치",
		rowLang: "언어 일치",
		rowUa: "User-Agent 일치",
		rowWebrtc: "WebRTC 후보 IP",
		rowDns: "DNS 누출 안내",
		dnsNote: "브라우저 JS는 OS DNS 리졸버를 직접 읽을 수 없습니다. DNS 누출 테스트에서 별도로 확인하세요.",
		statusMatch: "일치",
		statusMismatch: "불일치",
		statusUnavailable: "API 대기",
		statusManual: "별도 확인",
		webrtcNone: "공인 IP 노출 없음",
		crossHeading: "추가 전문 진단",
		webrtcLink: "WebRTC 누출 테스트",
		dnsLink: "DNS 누출 테스트",
		tzLink: "시간대 및 언어",
		whoerLink: "Whoer 대안",
		speedLink: "속도 및 RTT",
		unavailable: "확인 불가"
	},
	es: {
		honestNote: "Panel real de IP y coherencia: combina respuestas /fpapi/ip y /fpapi/echo con pruebas WebRTC, Intl, idioma y UA del navegador — sin puntuaciones ficticias de fraude.",
		exitIpLabel: "IP de salida",
		asnLabel: "ASN / Organización",
		locationLabel: "Ubicación",
		protoLabel: "HTTP / TLS",
		rescan: "Reescanear",
		scanning: "Analizando...",
		copyIp: "Copiar IP",
		copiedIp: "IP copiada",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado",
		offlineFallback: "No se pudo conectar con /fpapi/; se muestran solo señales locales de WebRTC, zona horaria, idioma y UA.",
		matrixTitle: "Matriz de coherencia IP y navegador",
		colSignal: "Señal",
		colNetwork: "Red / Cabecera HTTP",
		colBrowser: "JS del navegador",
		colStatus: "Estado",
		rowTz: "Zona horaria",
		rowLang: "Idioma",
		rowUa: "User-Agent",
		rowWebrtc: "Candidatos WebRTC",
		rowDns: "Aviso fuga DNS",
		dnsNote: "JavaScript no puede leer los DNS del sistema; usa el Test de fuga DNS dedicado.",
		statusMatch: "Coincide",
		statusMismatch: "No coincide",
		statusUnavailable: "Sin API",
		statusManual: "Revisar aparte",
		webrtcNone: "Sin IP pública expuesta",
		crossHeading: "Pruebas complementarias",
		webrtcLink: "Test de fuga WebRTC",
		dnsLink: "Test de fuga DNS",
		tzLink: "Zona horaria e idioma",
		whoerLink: "Alternativa a Whoer",
		speedLink: "Test de velocidad",
		unavailable: "No disponible"
	},
	pt: {
		honestNote: "Painel real de IP e consistência: usa apenas respostas reais de /fpapi/ip e /fpapi/echo com sondas locais de WebRTC, Intl, idioma e UA — sem notas falsas de fraude.",
		exitIpLabel: "IP de saída",
		asnLabel: "ASN / Organização",
		locationLabel: "Localização",
		protoLabel: "HTTP / TLS",
		rescan: "Testar novamente",
		scanning: "Consultando...",
		copyIp: "Copiar IP",
		copiedIp: "IP copiado",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado",
		offlineFallback: "Backend /fpapi/ indisponível agora; exibindo apenas sinais locais de WebRTC, fuso horário, idioma e UA.",
		matrixTitle: "Matriz de consistência IP e navegador",
		colSignal: "Sinal",
		colNetwork: "Rede / Cabeçalho HTTP",
		colBrowser: "JS do navegador",
		colStatus: "Status",
		rowTz: "Fuso horário",
		rowLang: "Idioma",
		rowUa: "User-Agent",
		rowWebrtc: "Candidatos WebRTC",
		rowDns: "Aviso de DNS",
		dnsNote: "O JavaScript do navegador não lê o DNS do sistema diretamente — use o Teste de vazamento DNS dedicado.",
		statusMatch: "Compatível",
		statusMismatch: "Divergente",
		statusUnavailable: "Sem API",
		statusManual: "Verificar aparte",
		webrtcNone: "Sem IP público exposto",
		crossHeading: "Testes complementares",
		webrtcLink: "Teste de vazamento WebRTC",
		dnsLink: "Teste de vazamento DNS",
		tzLink: "Fuso horário e idioma",
		whoerLink: "Alternativa ao Whoer",
		speedLink: "Teste de velocidade",
		unavailable: "Indisponível"
	},
	ru: {
		honestNote: "Честная панель проверки IP и согласованности: использует реальные ответы /fpapi/ip и /fpapi/echo плюс локальные проверки WebRTC, Intl, языка и UA — без выдуманных оценок риска.",
		exitIpLabel: "Внешний IP",
		asnLabel: "ASN / Провайдер",
		locationLabel: "Локация",
		protoLabel: "HTTP / TLS",
		rescan: "Повторить",
		scanning: "Проверка...",
		copyIp: "Копировать IP",
		copiedIp: "IP скопирован",
		copyJson: "Копировать JSON",
		copiedJson: "JSON скопирован",
		offlineFallback: "Сервер /fpapi/ временно недоступен; показаны только локальные параметры WebRTC, часового пояса, языка и UA.",
		matrixTitle: "Матрица согласованности IP и браузера",
		colSignal: "Параметр",
		colNetwork: "Сеть / HTTP-заголовок",
		colBrowser: "JS браузера",
		colStatus: "Статус",
		rowTz: "Часовой пояс",
		rowLang: "Язык",
		rowUa: "User-Agent",
		rowWebrtc: "Кандидаты WebRTC",
		rowDns: "Проверка утечки DNS",
		dnsNote: "JavaScript в браузере не читает системные DNS напрямую — запустите отдельный тест утечек DNS.",
		statusMatch: "Совпадает",
		statusMismatch: "Расхождение",
		statusUnavailable: "Нет API",
		statusManual: "Проверить отдельно",
		webrtcNone: "Публичный IP не раскрыт",
		crossHeading: "Дополнительные проверки",
		webrtcLink: "Тест утечек WebRTC",
		dnsLink: "Тест утечек DNS",
		tzLink: "Часовой пояс и язык",
		whoerLink: "Альтернатива Whoer",
		speedLink: "Тест скорости",
		unavailable: "Недоступно"
	}
};

function getHeader(echo: EchoApiData | null, key: string): string | null {
	if (!echo?.headers) return null;
	const target = key.toLowerCase();
	const hit = echo.headers.find(([k]) => k.toLowerCase() === target);
	return hit ? hit[1] : null;
}

function readLocalInfo(): LocalInfo {
	if (typeof window === "undefined") {
		return { intlTz: "UTC", languages: "", ua: "", utcOffset: "UTC+0" };
	}
	const offsetMin = -new Date().getTimezoneOffset();
	const sign = offsetMin >= 0 ? "+" : "-";
	const absH = Math.floor(Math.abs(offsetMin) / 60);
	const absM = Math.abs(offsetMin) % 60;
	return {
		intlTz: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
		languages: (navigator.languages?.length ? navigator.languages : [navigator.language]).join(", "),
		ua: navigator.userAgent || "",
		utcOffset: `UTC${sign}${absH}${absM ? `:${String(absM).padStart(2, "0")}` : ""}`
	};
}

function probeWebrtc(): Promise<WebrtcState> {
	return new Promise(resolve => {
		if (typeof window === "undefined" || typeof RTCPeerConnection === "undefined") {
			resolve({ status: "done", publicIps: [], mdnsCount: 0, privateCount: 0, error: true });
			return;
		}
		const publicSet = new Set<string>();
		let mdnsCount = 0;
		let privateCount = 0;
		let finished = false;
		let pc: RTCPeerConnection | null = null;

		const done = (error = false) => {
			if (finished) return;
			finished = true;
			try { pc?.close(); } catch { /* ignore */ }
			resolve({ status: "done", publicIps: [...publicSet], mdnsCount, privateCount, error });
		};

		const timer = window.setTimeout(() => done(false), 2600);
		try {
			pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
			pc.createDataChannel("bh_ipcheck");
			pc.onicecandidate = evt => {
				if (!evt.candidate) {
					window.clearTimeout(timer);
					done(false);
					return;
				}
				const c = evt.candidate.candidate || "";
				if (c.includes(".local")) {
					mdnsCount++;
					return;
				}
				const ipMatch = c.match(/(?:^|\s)((?:\d{1,3}\.){3}\d{1,3}|[0-9a-fA-F:]{3,39})(?=\s+\d+\s+typ)/);
				const ip = ipMatch?.[1];
				if (!ip) return;
				if (/^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip) || /^(::1|fc|fd|fe80)/i.test(ip)) {
					privateCount++;
				} else {
					publicSet.add(ip);
				}
			};
			pc.createOffer()
				.then(offer => pc?.setLocalDescription(offer))
				.catch(() => {
					window.clearTimeout(timer);
					done(true);
				});
		} catch {
			window.clearTimeout(timer);
			done(true);
		}
	});
}

export function IpcheckLab({ locale = "en" }: { locale?: Locale }) {
	const t = UI[locale] ?? UI.en;
	const [scanning, setScanning] = useState(false);
	const [ipData, setIpData] = useState<IpApiData | null>(null);
	const [echoData, setEchoData] = useState<EchoApiData | null>(null);
	const [apiOffline, setApiOffline] = useState(false);
	const [local, setLocal] = useState<LocalInfo>({ intlTz: "", languages: "", ua: "", utcOffset: "" });
	const [webrtc, setWebrtc] = useState<WebrtcState>({ status: "idle", publicIps: [], mdnsCount: 0, privateCount: 0 });
	const [copied, setCopied] = useState<"ip" | "json" | null>(null);

	const runScan = useCallback(async (isManual: boolean) => {
		if (isManual) trackToolRun("ipcheck", locale);
		setScanning(true);
		setLocal(readLocalInfo());
		setWebrtc({ status: "probing", publicIps: [], mdnsCount: 0, privateCount: 0 });

		const webrtcPromise = probeWebrtc();
		const [ipRes, echoRes] = await Promise.allSettled([
			fetch("/fpapi/ip", { cache: "no-store" }).then(r => (r.ok ? r.json() as Promise<IpApiData> : null)),
			fetch("/fpapi/echo", { cache: "no-store" }).then(r => (r.ok ? r.json() as Promise<EchoApiData> : null))
		]);

		const nextIp = ipRes.status === "fulfilled" && ipRes.value?.ok ? ipRes.value : null;
		const nextEcho = echoRes.status === "fulfilled" && echoRes.value?.ok ? echoRes.value : null;
		setIpData(nextIp);
		setEchoData(nextEcho);
		setApiOffline(!nextIp && !nextEcho);

		const rtc = await webrtcPromise;
		setWebrtc(rtc);
		setScanning(false);
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void runScan(false); }, 0);
		return () => window.clearTimeout(id);
	}, [runScan]);

	const exitIp = ipData?.ip || echoData?.ip || "";
	const geoPrimary = ipData?.geo?.find(g => g.country || g.city) ?? ipData?.geo?.[0] ?? null;
	const ipTz = geoPrimary?.tz || null;
	const locationText = geoPrimary
		? [geoPrimary.country, geoPrimary.region, geoPrimary.city].filter(Boolean).join(" / ") || t.unavailable
		: echoData?.cfCountry || t.unavailable;
	const asnText = ipData?.asn?.number
		? `AS${ipData.asn.number}${ipData.asn.org ? ` · ${ipData.asn.org}` : ""}`
		: t.unavailable;
	const protoText = echoData?.http
		? [echoData.http.version, echoData.http.tls].filter(Boolean).join(" · ")
		: t.unavailable;

	const headerAcceptLang = getHeader(echoData, "accept-language");
	const headerUa = getHeader(echoData, "user-agent");

	const tzStatus = !ipTz
		? "unavailable"
		: ipTz === local.intlTz
			? "match"
			: "mismatch";

	const primaryJsLang = (local.languages.split(",")[0] || "").trim().toLowerCase().split("-")[0];
	const primaryHttpLang = (headerAcceptLang?.split(",")[0] || "").trim().toLowerCase().split(";")[0].split("-")[0];
	const langStatus = !primaryHttpLang
		? "unavailable"
		: primaryJsLang === primaryHttpLang
			? "match"
			: "mismatch";

	const uaStatus = !headerUa
		? "unavailable"
		: headerUa.trim() === local.ua.trim()
			? "match"
			: "mismatch";

	const webrtcLeak = Boolean(exitIp && webrtc.publicIps.some(ip => ip !== exitIp));
	const webrtcStatus = webrtc.status === "probing"
		? "unavailable"
		: webrtcLeak
			? "mismatch"
			: "match";

	const hasMismatch = tzStatus === "mismatch" || langStatus === "mismatch" || uaStatus === "mismatch" || webrtcStatus === "mismatch";

	async function handleCopy(kind: "ip" | "json") {
		const payload = kind === "ip"
			? exitIp
			: JSON.stringify({
				exitIp: exitIp || null,
				asn: asnText !== t.unavailable ? asnText : null,
				location: locationText !== t.unavailable ? locationText : null,
				protocol: protoText !== t.unavailable ? protoText : null,
				ipTimezone: ipTz,
				browserTimezone: local.intlTz,
				utcOffset: local.utcOffset,
				acceptLanguageHeader: headerAcceptLang,
				navigatorLanguages: local.languages,
				userAgentParity: uaStatus,
				webrtcPublicIps: webrtc.publicIps,
				webrtcMdnsCount: webrtc.mdnsCount
			}, null, 2);
		if (!payload) return;
		try {
			await navigator.clipboard.writeText(payload);
		} catch {
			const el = document.createElement("textarea");
			el.value = payload;
			el.style.position = "fixed";
			el.style.opacity = "0";
			document.body.appendChild(el);
			el.select();
			document.execCommand("copy");
			document.body.removeChild(el);
		}
		trackCopyToolOutput("ipcheck", kind, locale);
		setCopied(kind);
		window.setTimeout(() => setCopied(prev => (prev === kind ? null : prev)), 2000);
	}

	const badge = (status: "match" | "mismatch" | "unavailable" | "manual") => {
		if (status === "match") return <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"><Check className="h-3 w-3" aria-hidden="true" />{t.statusMatch}</span>;
		if (status === "mismatch") return <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300"><AlertTriangle className="h-3 w-3" aria-hidden="true" />{t.statusMismatch}</span>;
		if (status === "manual") return <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{t.statusManual}</span>;
		return <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{t.statusUnavailable}</span>;
	};

	return (
		<div className="space-y-5" data-lab="ipcheck">
			<div className="flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3 text-xs leading-6 text-foreground/90">
				<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
				<span>{t.honestNote}</span>
			</div>

			{apiOffline && (
				<div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3 text-xs leading-6 text-foreground/90">
					<AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
					<span>{t.offlineFallback}</span>
				</div>
			)}

			<div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
				<div className="min-w-0">
					<p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
						<Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
						{t.exitIpLabel}
					</p>
					<p className="mt-1.5 break-all font-mono text-2xl font-semibold tracking-tight sm:text-3xl" data-ipcheck-ip>
						{exitIp || t.unavailable}
					</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						data-ipcheck-rescan
						disabled={scanning}
						onClick={() => void runScan(true)}
						className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
					>
						<RefreshCw className={cn("h-3.5 w-3.5", scanning && "animate-spin")} aria-hidden="true" />
						<span>{scanning ? t.scanning : t.rescan}</span>
					</button>
					{exitIp && (
						<button
							type="button"
							onClick={() => void handleCopy("ip")}
							className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-background px-3 text-xs font-medium hover:border-primary/50 hover:text-primary"
						>
							{copied === "ip" ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
							<span>{copied === "ip" ? t.copiedIp : t.copyIp}</span>
						</button>
					)}
					<button
						type="button"
						data-ipcheck-copy-json
						onClick={() => void handleCopy("json")}
						className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-background px-3 text-xs font-medium hover:border-primary/50 hover:text-primary"
					>
						{copied === "json" ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
						<span>{copied === "json" ? t.copiedJson : t.copyJson}</span>
					</button>
				</div>
			</div>

			<div className="grid gap-3 sm:grid-cols-3">
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.asnLabel}</p>
					<p className="mt-1 break-words font-mono text-sm font-medium">{asnText}</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.locationLabel}</p>
					<p className="mt-1 break-words text-sm font-medium">{locationText}</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.protoLabel}</p>
					<p className="mt-1 font-mono text-sm font-medium">{protoText}</p>
				</div>
			</div>

			<div className="rounded-xl border bg-card">
				<div className="border-b px-5 py-3.5">
					<h2 className="text-sm font-semibold">{t.matrixTitle}</h2>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full min-w-[600px] text-sm">
						<thead>
							<tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
								<th className="px-4 py-2.5">{t.colSignal}</th>
								<th className="px-4 py-2.5">{t.colNetwork}</th>
								<th className="px-4 py-2.5">{t.colBrowser}</th>
								<th className="px-4 py-2.5">{t.colStatus}</th>
							</tr>
						</thead>
						<tbody className="divide-y text-xs">
							<tr>
								<td className="px-4 py-3 font-medium">{t.rowTz}</td>
								<td className="px-4 py-3 font-mono text-muted-foreground">{ipTz || t.unavailable}</td>
								<td className="px-4 py-3 font-mono" data-ipcheck-tz>{local.intlTz ? `${local.intlTz} (${local.utcOffset})` : "—"}</td>
								<td className="px-4 py-3">{badge(tzStatus)}</td>
							</tr>
							<tr>
								<td className="px-4 py-3 font-medium">{t.rowLang}</td>
								<td className="px-4 py-3 font-mono text-muted-foreground break-all">{headerAcceptLang || t.unavailable}</td>
								<td className="px-4 py-3 font-mono break-all">{local.languages || "—"}</td>
								<td className="px-4 py-3">{badge(langStatus)}</td>
							</tr>
							<tr>
								<td className="px-4 py-3 font-medium">{t.rowUa}</td>
								<td className="px-4 py-3 font-mono text-muted-foreground break-all">{headerUa ? headerUa.slice(0, 88) : t.unavailable}</td>
								<td className="px-4 py-3 font-mono break-all">{local.ua ? local.ua.slice(0, 88) : "—"}</td>
								<td className="px-4 py-3">{badge(uaStatus)}</td>
							</tr>
							<tr>
								<td className="px-4 py-3 font-medium">{t.rowWebrtc}</td>
								<td className="px-4 py-3 font-mono text-muted-foreground">{exitIp || t.unavailable}</td>
								<td className="px-4 py-3 font-mono break-all">{webrtc.publicIps.length ? webrtc.publicIps.join(", ") : `${t.webrtcNone} (mDNS: ${webrtc.mdnsCount})`}</td>
								<td className="px-4 py-3">{badge(webrtcStatus)}</td>
							</tr>
							<tr>
								<td className="px-4 py-3 font-medium">{t.rowDns}</td>
								<td colSpan={2} className="px-4 py-3 text-muted-foreground">{t.dnsNote}</td>
								<td className="px-4 py-3">{badge("manual")}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>

			<div className="rounded-xl border border-primary/25 bg-primary/[0.04] p-4">
				<p className="text-sm font-semibold">{t.crossHeading}</p>
				<div className="mt-3 flex flex-wrap gap-2">
					<Link href={localePath(locale, "tools/webrtc-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.webrtcLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/dns-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.dnsLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/timezone-language-checker")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.tzLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/whoer-alternative")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.whoerLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/speed-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.speedLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
				</div>
			</div>

			<ToolResultCta slug="ipcheck" locale={locale} riskDetected={hasMismatch} />
		</div>
	);
}
