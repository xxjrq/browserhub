"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Copy, ExternalLink, Globe2, RefreshCw, ShieldCheck, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type RegionSpec = {
	code: string;
	name: string;
	timezones: string[];
	defaultTz: string;
	langTags: string[];
	defaultLang: string;
};

const REGIONS: RegionSpec[] = [
	{ code: "US", name: "United States", timezones: ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Phoenix", "Pacific/Honolulu", "America/Anchorage"], defaultTz: "America/New_York", langTags: ["en"], defaultLang: "en-US" },
	{ code: "GB", name: "United Kingdom", timezones: ["Europe/London"], defaultTz: "Europe/London", langTags: ["en"], defaultLang: "en-GB" },
	{ code: "CA", name: "Canada", timezones: ["America/Toronto", "America/Vancouver", "America/Edmonton", "America/Winnipeg", "America/Halifax"], defaultTz: "America/Toronto", langTags: ["en", "fr"], defaultLang: "en-CA" },
	{ code: "DE", name: "Germany", timezones: ["Europe/Berlin", "Europe/Busingen"], defaultTz: "Europe/Berlin", langTags: ["de"], defaultLang: "de-DE" },
	{ code: "FR", name: "France", timezones: ["Europe/Paris"], defaultTz: "Europe/Paris", langTags: ["fr"], defaultLang: "fr-FR" },
	{ code: "NL", name: "Netherlands", timezones: ["Europe/Amsterdam"], defaultTz: "Europe/Amsterdam", langTags: ["nl"], defaultLang: "nl-NL" },
	{ code: "ES", name: "Spain", timezones: ["Europe/Madrid", "Atlantic/Canary"], defaultTz: "Europe/Madrid", langTags: ["es"], defaultLang: "es-ES" },
	{ code: "PT", name: "Portugal", timezones: ["Europe/Lisbon", "Atlantic/Madeira", "Atlantic/Azores"], defaultTz: "Europe/Lisbon", langTags: ["pt"], defaultLang: "pt-PT" },
	{ code: "BR", name: "Brazil", timezones: ["America/Sao_Paulo", "America/Fortaleza", "America/Manaus", "America/Recife", "America/Bahia"], defaultTz: "America/Sao_Paulo", langTags: ["pt"], defaultLang: "pt-BR" },
	{ code: "RU", name: "Russia", timezones: ["Europe/Moscow", "Asia/Yekaterinburg", "Asia/Novosibirsk", "Asia/Vladivostok", "Europe/Kaliningrad"], defaultTz: "Europe/Moscow", langTags: ["ru"], defaultLang: "ru-RU" },
	{ code: "JP", name: "Japan", timezones: ["Asia/Tokyo"], defaultTz: "Asia/Tokyo", langTags: ["ja"], defaultLang: "ja-JP" },
	{ code: "KR", name: "South Korea", timezones: ["Asia/Seoul"], defaultTz: "Asia/Seoul", langTags: ["ko"], defaultLang: "ko-KR" },
	{ code: "CN", name: "China", timezones: ["Asia/Shanghai", "Asia/Urumqi"], defaultTz: "Asia/Shanghai", langTags: ["zh"], defaultLang: "zh-CN" },
	{ code: "HK", name: "Hong Kong", timezones: ["Asia/Hong_Kong"], defaultTz: "Asia/Hong_Kong", langTags: ["zh", "en"], defaultLang: "zh-HK" },
	{ code: "TW", name: "Taiwan", timezones: ["Asia/Taipei"], defaultTz: "Asia/Taipei", langTags: ["zh"], defaultLang: "zh-TW" },
	{ code: "SG", name: "Singapore", timezones: ["Asia/Singapore"], defaultTz: "Asia/Singapore", langTags: ["en", "zh", "ms", "ta"], defaultLang: "en-SG" },
	{ code: "AU", name: "Australia", timezones: ["Australia/Sydney", "Australia/Melbourne", "Australia/Brisbane", "Australia/Perth", "Australia/Adelaide"], defaultTz: "Australia/Sydney", langTags: ["en"], defaultLang: "en-AU" },
	{ code: "IN", name: "India", timezones: ["Asia/Kolkata"], defaultTz: "Asia/Kolkata", langTags: ["en", "hi"], defaultLang: "en-IN" }
];

type BrowserEnv = {
	timeZone: string;
	offsetMinutes: number;
	offsetLabel: string;
	intlLocale: string;
	language: string;
	languages: string[];
};

type EchoGeo = {
	loaded: boolean;
	ip: string | null;
	country: string | null;
	city: string | null;
	tzFromDb: string | null;
	acceptLanguage: string | null;
	error: boolean;
};

type CopyBundle = {
	title: string;
	rerun: string;
	copyJson: string;
	copied: string;
	browserTzLabel: string;
	offsetLabel: string;
	langLabel: string;
	ipGeoLabel: string;
	acceptLangLabel: string;
	targetLabel: string;
	targetAuto: string;
	tzSourceDb: string;
	tzSourceInferred: string;
	tzSourceManual: string;
	tzSourceOffline: string;
	checksHeading: string;
	allMatch: string;
	mismatchFound: string;
	flagsHeading: string;
	copyFlags: string;
	localNote: string;
	nextHeading: string;
	nextWebrtc: string;
	nextIp: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		title: "时区、UTC 偏移、语言与出口 GeoIP 一致性检测",
		rerun: "重新检测",
		copyJson: "复制 JSON",
		copied: "已复制",
		browserTzLabel: "浏览器时区 (Intl)",
		offsetLabel: "UTC 偏移量",
		langLabel: "navigator.language / languages",
		ipGeoLabel: "出口 IP 归属（/fpapi/ip）",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "对比目标地区（可手动覆盖）",
		targetAuto: "自动（跟随出口 IP 地区）",
		tzSourceDb: "来源：GeoIP 数据库时区字段",
		tzSourceInferred: "说明：离线库未返回 tz，按国家代码参考常用 IANA 时区",
		tzSourceManual: "说明：按手动选定目标地区对比",
		tzSourceOffline: "说明：未能连上 /fpapi/ip，当前为纯客户端检测",
		checksHeading: "一致性校验明细",
		allMatch: "未检测到明显时区、UTC 偏移或语言冲突。",
		mismatchFound: "检测到时区、偏移量或语言与目标/IP 不一致。",
		flagsHeading: "可复制 Chrome 启动参数（--lang & TZ）",
		copyFlags: "复制启动参数",
		localNote: "只读取浏览器 Intl/navigator 参数与同源只读 /fpapi/ip、/fpapi/echo 回显，不存储任何记录。",
		nextHeading: "继续排查泄漏：",
		nextWebrtc: "WebRTC 泄漏检测",
		nextIp: "我的 IP 查询"
	},
	en: {
		title: "Browser Timezone, UTC Offset & Language Consistency Checker",
		rerun: "Re-run Check",
		copyJson: "Copy JSON",
		copied: "Copied",
		browserTzLabel: "Browser Timezone (Intl)",
		offsetLabel: "UTC Offset",
		langLabel: "navigator.language / languages",
		ipGeoLabel: "Exit IP Geo (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "Compare Target Region (optional override)",
		targetAuto: "Auto (follow exit IP country)",
		tzSourceDb: "Source: GeoIP database timezone field",
		tzSourceInferred: "Note: DB-IP omitted tz; inferred common IANA timezone(s) from country code",
		tzSourceManual: "Note: comparing against manually selected target region",
		tzSourceOffline: "Note: /fpapi/ip unreachable; showing client-side check only",
		checksHeading: "Consistency Checks",
		allMatch: "No obvious timezone, UTC offset, or language mismatch detected.",
		mismatchFound: "Timezone, UTC offset, or language mismatch detected.",
		flagsHeading: "Copyable Chrome Launch Flags (--lang & TZ)",
		copyFlags: "Copy Flags",
		localNote: "Reads browser Intl/navigator APIs and same-origin read-only /fpapi/ip + /fpapi/echo only; nothing is stored.",
		nextHeading: "Cross-check next:",
		nextWebrtc: "WebRTC Leak Test",
		nextIp: "My IP Lookup"
	},
	ja: {
		title: "タイムゾーン・UTC オフセット・言語・GeoIP 整合性チェック",
		rerun: "再チェック",
		copyJson: "JSON コピー",
		copied: "コピー済",
		browserTzLabel: "ブラウザタイムゾーン",
		offsetLabel: "UTC オフセット",
		langLabel: "navigator.language",
		ipGeoLabel: "出口 IP 地域 (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "比較対象地域（手動指定可）",
		targetAuto: "自動（出口 IP 国）",
		tzSourceDb: "出典: GeoIP DB タイムゾーン",
		tzSourceInferred: "注: DB が tz 未返却のため国コードから推定",
		tzSourceManual: "注: 手動選択地域と比較中",
		tzSourceOffline: "注: /fpapi/ip 未到達のためクライアント値のみ表示",
		checksHeading: "整合性チェック結果",
		allMatch: "明確なタイムゾーン・言語の不一致はありません。",
		mismatchFound: "タイムゾーン・オフセット・言語の不一致を検出しました。",
		flagsHeading: "Chrome 起動フラグ（--lang & TZ）",
		copyFlags: "フラグをコピー",
		localNote: "同源の読み取り専用 API のみ参照し、データは保存されません。",
		nextHeading: "続けて確認:",
		nextWebrtc: "WebRTC 漏洩テスト",
		nextIp: "マイ IP 確認"
	},
	ko: {
		title: "시간대·UTC 오프셋·언어 및 GeoIP 일관성 검사",
		rerun: "다시 검사",
		copyJson: "JSON 복사",
		copied: "복사됨",
		browserTzLabel: "브라우저 시간대",
		offsetLabel: "UTC 오프셋",
		langLabel: "navigator.language",
		ipGeoLabel: "출구 IP 위치 (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "비교 대상 국가 (수동 선택)",
		targetAuto: "자동 (출구 IP 국가)",
		tzSourceDb: "출처: GeoIP DB 시간대",
		tzSourceInferred: "참고: DB에 tz 값이 없어 국가 코드로 추정함",
		tzSourceManual: "참고: 수동 선택한 국가와 비교 중",
		tzSourceOffline: "참고: /fpapi/ip 연결 불가로 클라이언트 값만 표시",
		checksHeading: "일관성 검사 결과",
		allMatch: "뚜렷한 시간대 또는 언어 불일치가 없습니다.",
		mismatchFound: "시간대, 오프셋 또는 언어 불일치가 감지되었습니다.",
		flagsHeading: "Chrome 실행 플래그 (--lang & TZ)",
		copyFlags: "플래그 복사",
		localNote: "동일 출처 읽기 전용 조회만 수행하며 로그를 저장하지 않습니다.",
		nextHeading: "추가 확인:",
		nextWebrtc: "WebRTC 누출 테스트",
		nextIp: "내 IP 조회"
	},
	es: {
		title: "Verificador de zona horaria, UTC e idioma vs GeoIP",
		rerun: "Re-verificar",
		copyJson: "Copiar JSON",
		copied: "Copiado",
		browserTzLabel: "Zona horaria (Intl)",
		offsetLabel: "Desfase UTC",
		langLabel: "navigator.language",
		ipGeoLabel: "IP de salida (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "Región objetivo (opcional)",
		targetAuto: "Auto (país de la IP)",
		tzSourceDb: "Fuente: zona horaria GeoIP",
		tzSourceInferred: "Nota: sin campo tz; inferido por código de país",
		tzSourceManual: "Nota: comparando contra región manual",
		tzSourceOffline: "Nota: /fpapi/ip no disponible; solo lectura local",
		checksHeading: "Resultados de coherencia",
		allMatch: "Sin conflictos evidentes de zona horaria o idioma.",
		mismatchFound: "Se detectó discrepancia de zona horaria, UTC o idioma.",
		flagsHeading: "Parámetros de Chrome (--lang y TZ)",
		copyFlags: "Copiar parámetros",
		localNote: "Solo lectura de APIs locales y /fpapi/ip; sin almacenamiento.",
		nextHeading: "Revisar también:",
		nextWebrtc: "Prueba WebRTC",
		nextIp: "Consultar mi IP"
	},
	pt: {
		title: "Verificador de fuso horário, UTC e idioma vs GeoIP",
		rerun: "Verificar novamente",
		copyJson: "Copiar JSON",
		copied: "Copiado",
		browserTzLabel: "Fuso horário (Intl)",
		offsetLabel: "Deslocamento UTC",
		langLabel: "navigator.language",
		ipGeoLabel: "IP de saída (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "Região alvo (opcional)",
		targetAuto: "Auto (país do IP)",
		tzSourceDb: "Fonte: fuso GeoIP",
		tzSourceInferred: "Nota: sem campo tz; inferido pelo código do país",
		tzSourceManual: "Nota: comparando com região manual",
		tzSourceOffline: "Nota: /fpapi/ip indisponível; leitura local",
		checksHeading: "Verificações de consistência",
		allMatch: "Nenhuma divergência clara de fuso horário ou idioma.",
		mismatchFound: "Divergência de fuso, UTC ou idioma detectada.",
		flagsHeading: "Flags de inicialização Chrome (--lang e TZ)",
		copyFlags: "Copiar flags",
		localNote: "Apenas leitura local e /fpapi/ip; nenhum dado é salvo.",
		nextHeading: "Cruze dados em:",
		nextWebrtc: "Teste WebRTC",
		nextIp: "Meu IP"
	},
	ru: {
		title: "Проверка часового пояса, UTC и языка vs GeoIP",
		rerun: "Повторить",
		copyJson: "Копировать JSON",
		copied: "Скопировано",
		browserTzLabel: "Часовой пояс (Intl)",
		offsetLabel: "Смещение UTC",
		langLabel: "navigator.language",
		ipGeoLabel: "Выходной IP (/fpapi/ip)",
		acceptLangLabel: "HTTP Accept-Language",
		targetLabel: "Целевой регион (вручную)",
		targetAuto: "Авто (страна IP)",
		tzSourceDb: "Источник: часовой пояс GeoIP",
		tzSourceInferred: "Примечание: поле tz пусто; оценка по коду страны",
		tzSourceManual: "Примечание: сравнение с выбранным регионом",
		tzSourceOffline: "Примечание: /fpapi/ip недоступен; только локально",
		checksHeading: "Результаты проверки",
		allMatch: "Явных конфликтов часового пояса или языка не найдено.",
		mismatchFound: "Обнаружено несоответствие пояса, UTC или языка.",
		flagsHeading: "Флаги запуска Chrome (--lang и TZ)",
		copyFlags: "Копировать флаги",
		localNote: "Только локальное чтение и read-only /fpapi/ip; без сохранения логов.",
		nextHeading: "Проверить далее:",
		nextWebrtc: "Тест утечки WebRTC",
		nextIp: "Мой IP адрес"
	}
};

function formatOffset(offsetMinutes: number): string {
	// JS getTimezoneOffset returns UTC - local (minutes); negate for display
	const total = -offsetMinutes;
	const sign = total >= 0 ? "+" : "-";
	const abs = Math.abs(total);
	const hh = String(Math.floor(abs / 60)).padStart(2, "0");
	const mm = String(abs % 60).padStart(2, "0");
	return `UTC${sign}${hh}:${mm}`;
}

function tzCurrentOffsetMinutes(timeZone: string): number | null {
	try {
		const now = new Date();
		const fmt = new Intl.DateTimeFormat("en-US", {
			timeZone,
			hour12: false,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		});
		const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type, p.value]));
		const asUtc = Date.UTC(
			Number(parts.year),
			Number(parts.month) - 1,
			Number(parts.day),
			Number(parts.hour === "24" ? "00" : parts.hour),
			Number(parts.minute),
			Number(parts.second)
		);
		// matches getTimezoneOffset sign convention: UTC - local
		return Math.round((now.getTime() - asUtc) / 60000);
	} catch {
		return null;
	}
}

export function TimezoneLanguageCheckerLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [env, setEnv] = useState<BrowserEnv | null>(null);
	const [geo, setGeo] = useState<EchoGeo>({ loaded: false, ip: null, country: null, city: null, tzFromDb: null, acceptLanguage: null, error: false });
	const [manualRegion, setManualRegion] = useState<string>("AUTO");
	const [flagOs, setFlagOs] = useState<"unix" | "win">("unix");
	const [copiedKind, setCopiedKind] = useState<string | null>(null);

	const runCheck = useCallback(async (isManual: boolean) => {
		if (isManual) trackToolRun("timezone-language-checker", locale);
		const opts = Intl.DateTimeFormat().resolvedOptions();
		const off = new Date().getTimezoneOffset();
		setEnv({
			timeZone: opts.timeZone || "UTC",
			offsetMinutes: off,
			offsetLabel: formatOffset(off),
			intlLocale: opts.locale || "",
			language: navigator.language || "",
			languages: Array.from(navigator.languages ?? [])
		});

		try {
			const [ipRes, echoRes] = await Promise.all([
				fetch("/fpapi/ip", { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).catch(() => null),
				fetch("/fpapi/echo", { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).catch(() => null)
			]);
			const g = ipRes?.geo?.[0];
			const hdrs: Array<[string, string]> = echoRes?.headers ?? [];
			const acceptLang = hdrs.find(([k]) => k.toLowerCase() === "accept-language")?.[1] ?? null;
			setGeo({
				loaded: true,
				ip: ipRes?.ip ?? echoRes?.ip ?? null,
				country: g?.country ?? echoRes?.cfCountry ?? null,
				city: g?.city ?? null,
				tzFromDb: g?.tz || null,
				acceptLanguage: acceptLang,
				error: !ipRes && !echoRes
			});
		} catch {
			setGeo({ loaded: true, ip: null, country: null, city: null, tzFromDb: null, acceptLanguage: null, error: true });
		}
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void runCheck(false); }, 0);
		return () => window.clearTimeout(id);
	}, [runCheck]);

	const targetCode = manualRegion !== "AUTO" ? manualRegion : (geo.country ?? "");
	const regionSpec = useMemo(() => REGIONS.find(r => r.code === targetCode.toUpperCase()) ?? null, [targetCode]);

	const expectedTimezones = useMemo(() => {
		if (manualRegion !== "AUTO" && regionSpec) return regionSpec.timezones;
		if (geo.tzFromDb) return [geo.tzFromDb];
		return regionSpec?.timezones ?? [];
	}, [geo.tzFromDb, manualRegion, regionSpec]);

	const tzSourceText = manualRegion !== "AUTO"
		? t.tzSourceManual
		: geo.tzFromDb
			? t.tzSourceDb
			: geo.error
				? t.tzSourceOffline
				: t.tzSourceInferred;

	const checks = useMemo(() => {
		const list: Array<{ label: string; status: "pass" | "warn" | "fail"; detail: string }> = [];
		if (!env) return list;

		if (expectedTimezones.length > 0) {
			const exactMatch = expectedTimezones.includes(env.timeZone);
			const targetOffsets = expectedTimezones.map(tz => tzCurrentOffsetMinutes(tz)).filter((v): v is number => v !== null);
			const offsetMatch = targetOffsets.some(off => Math.abs(off - env.offsetMinutes) <= 1);
			list.push({
				label: "Timezone vs GeoIP / Target",
				status: exactMatch ? "pass" : offsetMatch ? "warn" : "fail",
				detail: `${env.timeZone} vs expected [${expectedTimezones.slice(0, 3).join(", ")}${expectedTimezones.length > 3 ? "…" : ""}]`
			});
			list.push({
				label: "UTC Offset Parity",
				status: offsetMatch ? "pass" : "fail",
				detail: `${env.offsetLabel} vs target [${targetOffsets.slice(0, 2).map(formatOffset).join(", ") || "—"}]`
			});
		}

		if (regionSpec) {
			const primary = (env.language || "").split("-")[0].toLowerCase();
			const matchLang = regionSpec.langTags.includes(primary);
			list.push({
				label: "Language vs Country",
				status: matchLang ? "pass" : "warn",
				detail: `navigator.language=${env.language || "—"} vs expected [${regionSpec.langTags.join(", ")}]`
			});
		}

		if (geo.acceptLanguage && env.languages.length > 0) {
			const jsPrimary = (env.languages[0] || "").toLowerCase();
			const httpPrimary = (geo.acceptLanguage.split(",")[0] || "").split(";")[0].trim().toLowerCase();
			const ok = jsPrimary === httpPrimary || jsPrimary.split("-")[0] === httpPrimary.split("-")[0];
			list.push({
				label: "JS navigator.languages vs HTTP Accept-Language",
				status: ok ? "pass" : "fail",
				detail: `${env.languages[0]} vs ${httpPrimary || "—"}`
			});
		}
		return list;
	}, [env, expectedTimezones, geo.acceptLanguage, regionSpec]);

	const hasMismatch = checks.some(c => c.status === "fail" || c.status === "warn");
	const suggestedTz = regionSpec?.defaultTz ?? geo.tzFromDb ?? env?.timeZone ?? "America/New_York";
	const suggestedLang = regionSpec?.defaultLang ?? env?.language ?? "en-US";

	const flagsCmd = flagOs === "unix"
		? `TZ="${suggestedTz}" google-chrome --lang=${suggestedLang} --accept-lang=${suggestedLang}`
		: `$env:TZ="${suggestedTz}"; & "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --lang=${suggestedLang} --accept-lang=${suggestedLang}`;

	const copyText = async (text: string, kind: "json" | "chrome_flags" | "linux_tz_cmd") => {
		try {
			await navigator.clipboard.writeText(text);
			trackCopyToolOutput("timezone-language-checker", kind, locale);
			setCopiedKind(kind);
			window.setTimeout(() => setCopiedKind(null), 1600);
		} catch {
			// clipboard restricted
		}
	};

	return (
		<div className="space-y-4" data-lab="timezone-language-checker">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="flex items-center gap-2 text-sm font-semibold">
						<Globe2 className="h-4 w-4 text-primary" aria-hidden="true" />
						{t.title}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<button type="button" onClick={() => void runCheck(true)} className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-8 text-xs")}>
							<RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
							{t.rerun}
						</button>
						<button
							type="button"
							onClick={() => void copyText(JSON.stringify({ browser: env, geo, targetRegion: manualRegion, expectedTimezones, checks }, null, 2), "json")}
							disabled={!env}
							className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}
						>
							{copiedKind === "json" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
							{copiedKind === "json" ? t.copied : t.copyJson}
						</button>
					</div>
				</div>

				{/* KPI cards */}
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.browserTzLabel}</p>
						<p className="mt-1 truncate font-mono text-xs font-semibold text-foreground">{env?.timeZone ?? "—"}</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.offsetLabel}</p>
						<p className="mt-1 font-mono text-xs font-semibold text-foreground">{env?.offsetLabel ?? "—"}</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.langLabel}</p>
						<p className="mt-1 truncate font-mono text-xs font-semibold text-foreground">{env ? `${env.language} (${env.languages.slice(0, 3).join(", ")})` : "—"}</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.ipGeoLabel}</p>
						<p className="mt-1 truncate font-mono text-xs font-semibold text-foreground">
							{geo.country ? `${geo.country}${geo.city ? " · " + geo.city : ""}${geo.ip ? " (" + geo.ip + ")" : ""}` : (geo.loaded ? "Offline / N/A" : "…")}
						</p>
					</div>
				</div>

				{/* Target selector & Accept-Language */}
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/50 p-3.5">
						<label htmlFor="tz-target-region" className="text-[11px] font-medium text-muted-foreground">{t.targetLabel}</label>
						<select
							id="tz-target-region"
							value={manualRegion}
							onChange={e => { setManualRegion(e.target.value); trackToolRun("timezone-language-checker", locale); }}
							className="mt-1.5 h-9 w-full rounded-lg border border-border bg-background px-2.5 text-xs outline-none focus-visible:border-primary"
						>
							<option value="AUTO">{t.targetAuto}</option>
							{REGIONS.map(r => (
								<option key={r.code} value={r.code}>{r.code} — {r.name} ({r.defaultTz})</option>
							))}
						</select>
						<p className="mt-1.5 text-[10px] text-muted-foreground">{tzSourceText}</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/50 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.acceptLangLabel}</p>
						<p className="mt-1.5 break-all font-mono text-xs text-foreground">{geo.acceptLanguage ?? "—"}</p>
						{env?.intlLocale && <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">Intl.locale: {env.intlLocale}</p>}
					</div>
				</div>

				{/* Consistency checks */}
				<div className={cn("mt-4 rounded-xl border p-4 text-xs", hasMismatch ? "border-amber-500/35 bg-amber-500/8" : "border-emerald-500/30 bg-emerald-500/8")}>
					<p className={cn("flex items-center gap-1.5 font-semibold", hasMismatch ? "text-amber-400" : "text-emerald-400")}>
						{hasMismatch ? <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />}
						{hasMismatch ? t.mismatchFound : t.allMatch}
					</p>
					{checks.length > 0 && (
						<ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-foreground/90">
							{checks.map(c => (
								<li key={c.label} className="flex flex-wrap items-center gap-2">
									<span className={cn("rounded px-1.5 py-0.5 text-[10px] font-sans font-semibold uppercase", c.status === "pass" ? "bg-emerald-500/20 text-emerald-400" : c.status === "warn" ? "bg-amber-500/20 text-amber-400" : "bg-red-500/20 text-red-400")}>
										{c.status}
									</span>
									<span className="font-sans font-medium">{c.label}:</span>
									<span className="break-all text-muted-foreground">{c.detail}</span>
								</li>
							))}
						</ul>
					)}
				</div>

				{/* Copyable Chrome flags */}
				<div className="mt-4 rounded-xl border border-border/80 bg-background/50 p-4">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<h3 className="flex items-center gap-2 text-xs font-semibold">
							<Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
							{t.flagsHeading}
						</h3>
						<div className="flex items-center gap-1.5">
							<button type="button" onClick={() => setFlagOs("unix")} className={cn(buttonVariants({ variant: flagOs === "unix" ? "default" : "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>macOS / Linux</button>
							<button type="button" onClick={() => setFlagOs("win")} className={cn(buttonVariants({ variant: flagOs === "win" ? "default" : "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>Windows</button>
							<button type="button" onClick={() => void copyText(flagsCmd, "chrome_flags")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>
								{copiedKind === "chrome_flags" ? <Check className="mr-1 h-3 w-3 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3 w-3" aria-hidden="true" />}
								{copiedKind === "chrome_flags" ? t.copied : t.copyFlags}
							</button>
						</div>
					</div>
					<pre className="mt-2.5 overflow-x-auto rounded-lg border border-border/60 bg-background p-3 font-mono text-[11px] leading-5 text-foreground/90"><code>{flagsCmd}</code></pre>
				</div>

				{/* Copyable Linux timezone check commands */}
				<div className="mt-3 rounded-xl border border-border/80 bg-background/50 p-4">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<h3 className="flex items-center gap-2 text-xs font-semibold">
							<Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
							{locale === "zh-cn" ? "Linux 查看系统时区命令（timedatectl / date）" : "Linux Timezone Check (timedatectl / date)"}
						</h3>
						<button type="button" onClick={() => void copyText("timedatectl\ndate +%Z%z", "linux_tz_cmd")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>
							{copiedKind === "linux_tz_cmd" ? <Check className="mr-1 h-3 w-3 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3 w-3" aria-hidden="true" />}
							{copiedKind === "linux_tz_cmd" ? t.copied : t.copyFlags}
						</button>
					</div>
					<pre className="mt-2 overflow-x-auto rounded-lg border border-border/60 bg-background p-3 font-mono text-[11px] leading-5 text-foreground/90"><code>{"timedatectl\ndate +%Z%z"}</code></pre>
				</div>

				<div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
					<span className="text-muted-foreground">{t.nextHeading}</span>
					<Link href={localePath(locale, "tools/webrtc-leak-test")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{t.nextWebrtc}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
					<Link href={localePath(locale, "tools/my-ip-lookup")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{t.nextIp}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
				</div>

				<p className="mt-3 text-[11px] leading-5 text-muted-foreground/85">{t.localNote}</p>
			</section>

			<ToolResultCta slug="timezone-language-checker" locale={locale} riskDetected={hasMismatch} />
		</div>
	);
}
