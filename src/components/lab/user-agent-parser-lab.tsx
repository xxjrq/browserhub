"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Code2, Copy, Cpu, ExternalLink, ShieldCheck, Smartphone, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type BrandItem = { brand: string; version: string };

type ClientHintsState = {
	supported: boolean;
	platform: string;
	mobile: boolean | null;
	brands: BrandItem[];
	architecture: string;
	bitness: string;
	model: string;
	platformVersion: string;
	uaFullVersion: string;
};

type ParsedUa = {
	raw: string;
	browser: string;
	browserMajor: string;
	browserFull: string;
	engine: string;
	os: string;
	device: "Mobile" | "Tablet" | "Desktop" | "Bot / Unknown";
	isBot: boolean;
};

type CopyBundle = {
	currentUaTitle: string;
	compareInputLabel: string;
	useCurrent: string;
	copyJson: string;
	copied: string;
	parsedBrowser: string;
	parsedOs: string;
	parsedEngine: string;
	deviceType: string;
	hintsHeading: string;
	hintsUnsupported: string;
	riskHeading: string;
	allClean: string;
	localNote: string;
	httpUaTitle: string;
	sampleMismatch: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		currentUaTitle: "当前浏览器实时 User-Agent 与 Client Hints",
		compareInputLabel: "粘贴任意 User-Agent 字符串与当前环境对比解析",
		useCurrent: "填入当前 UA",
		copyJson: "复制解析 JSON",
		copied: "已复制",
		parsedBrowser: "浏览器 / 版本",
		parsedOs: "操作系统",
		parsedEngine: "渲染内核",
		deviceType: "设备形态",
		hintsHeading: "Client Hints（navigator.userAgentData & Sec-CH-UA）",
		hintsUnsupported: "当前浏览器未暴露 navigator.userAgentData（常见于 Firefox / Safari 或隐私模式）",
		riskHeading: "一致性与风控风险高亮",
		allClean: "未发现操作系统、内核、版本或 HTTP/JS UA 明显冲突。",
		localNote: "纯本地零上传解析；仅当你需要比对服务端视角时，向同源 /fpapi/echo 做一次只读请求头回显。",
		httpUaTitle: "服务端收到的 HTTP User-Agent",
		sampleMismatch: "测试伪造冲突 UA"
	},
	en: {
		currentUaTitle: "Live Browser User-Agent & Client Hints",
		compareInputLabel: "Paste any User-Agent string to parse & compare against this browser",
		useCurrent: "Use current UA",
		copyJson: "Copy JSON",
		copied: "Copied",
		parsedBrowser: "Browser / Version",
		parsedOs: "Operating System",
		parsedEngine: "Engine",
		deviceType: "Device Class",
		hintsHeading: "Client Hints (navigator.userAgentData & Sec-CH-UA)",
		hintsUnsupported: "navigator.userAgentData is unavailable in this browser (normal on Firefox / Safari).",
		riskHeading: "Mismatch & Anti-Fraud Risk Highlights",
		allClean: "No obvious mismatch found across OS, engine, version, or HTTP/JS UA.",
		localNote: "100% local parsing; performs one optional read-only call to same-origin /fpapi/echo solely to compare HTTP vs JS headers.",
		httpUaTitle: "HTTP User-Agent Observed by Server",
		sampleMismatch: "Load spoofed sample"
	},
	ja: {
		currentUaTitle: "現在のブラウザ User-Agent & Client Hints",
		compareInputLabel: "任意の User-Agent を貼り付けて現在環境と比較解析",
		useCurrent: "現在の UA",
		copyJson: "JSON コピー",
		copied: "コピー済",
		parsedBrowser: "ブラウザ / バージョン",
		parsedOs: "OS",
		parsedEngine: "エンジン",
		deviceType: "デバイス種別",
		hintsHeading: "Client Hints (navigator.userAgentData)",
		hintsUnsupported: "このブラウザは navigator.userAgentData を公開していません（Firefox / Safari など）。",
		riskHeading: "不一致・リスク項目",
		allClean: "OS・エンジン・バージョン・HTTP/JS UA に明確な不一致はありません。",
		localNote: "ローカル解析・アップロードなし。HTTP と JS の比較のみ同源 /fpapi/echo を読み取り専用で参照します。",
		httpUaTitle: "サーバーが受信した HTTP User-Agent",
		sampleMismatch: "偽装サンプル"
	},
	ko: {
		currentUaTitle: "현재 브라우저 User-Agent 및 Client Hints",
		compareInputLabel: "임의의 User-Agent 문자열을 붙여넣어 현재 환경과 비교",
		useCurrent: "현재 UA 사용",
		copyJson: "JSON 복사",
		copied: "복사됨",
		parsedBrowser: "브라우저 / 버전",
		parsedOs: "운영체제",
		parsedEngine: "엔진",
		deviceType: "기기 유형",
		hintsHeading: "Client Hints (navigator.userAgentData)",
		hintsUnsupported: "이 브라우저에서는 navigator.userAgentData를 사용할 수 없습니다.",
		riskHeading: "불일치 및 탐지 위험",
		allClean: "OS, 엔진, 버전, HTTP/JS UA 간 뚜렷한 불일치가 없습니다.",
		localNote: "100% 로컬 파싱. HTTP/JS 비교를 위해 동일 출처 /fpapi/echo만 읽기 전용으로 조회합니다.",
		httpUaTitle: "서버가 수신한 HTTP User-Agent",
		sampleMismatch: "위조 샘플"
	},
	es: {
		currentUaTitle: "User-Agent y Client Hints en vivo",
		compareInputLabel: "Pega cualquier User-Agent para analizar y comparar",
		useCurrent: "Usar UA actual",
		copyJson: "Copiar JSON",
		copied: "Copiado",
		parsedBrowser: "Navegador / Versión",
		parsedOs: "Sistema operativo",
		parsedEngine: "Motor",
		deviceType: "Tipo de dispositivo",
		hintsHeading: "Client Hints (navigator.userAgentData)",
		hintsUnsupported: "navigator.userAgentData no está disponible en este navegador.",
		riskHeading: "Alertas de inconsistencia y riesgo",
		allClean: "No se detectaron conflictos evidentes entre SO, motor, versión o UA HTTP/JS.",
		localNote: "Análisis 100% local; consulta solo /fpapi/echo en modo lectura para comparar encabezados HTTP.",
		httpUaTitle: "HTTP User-Agent recibido por el servidor",
		sampleMismatch: "Ejemplo inconsistente"
	},
	pt: {
		currentUaTitle: "User-Agent e Client Hints ao vivo",
		compareInputLabel: "Cole qualquer User-Agent para analisar e comparar",
		useCurrent: "Usar UA atual",
		copyJson: "Copiar JSON",
		copied: "Copiado",
		parsedBrowser: "Navegador / Versão",
		parsedOs: "Sistema operacional",
		parsedEngine: "Engine",
		deviceType: "Dispositivo",
		hintsHeading: "Client Hints (navigator.userAgentData)",
		hintsUnsupported: "navigator.userAgentData não está disponível neste navegador.",
		riskHeading: "Destaques de inconsistência e risco",
		allClean: "Nenhuma inconsistência clara entre SO, engine, versão ou UA HTTP/JS.",
		localNote: "Análise 100% local; usa /fpapi/echo apenas para leitura comparativa de cabeçalhos HTTP.",
		httpUaTitle: "HTTP User-Agent recebido pelo servidor",
		sampleMismatch: "Exemplo divergente"
	},
	ru: {
		currentUaTitle: "Текущий User-Agent и Client Hints",
		compareInputLabel: "Вставьте любой User-Agent для разбора и сравнения",
		useCurrent: "Текущий UA",
		copyJson: "Копировать JSON",
		copied: "Скопировано",
		parsedBrowser: "Браузер / Версия",
		parsedOs: "Операционная система",
		parsedEngine: "Движок",
		deviceType: "Устройство",
		hintsHeading: "Client Hints (navigator.userAgentData)",
		hintsUnsupported: "navigator.userAgentData недоступен в этом браузере.",
		riskHeading: "Риски и несоответствия",
		allClean: "Явных конфликтов между ОС, движком, версией и HTTP/JS UA не обнаружено.",
		localNote: "100% локальный разбор; read-only запрос к /fpapi/echo используется только для сверки HTTP-заголовка.",
		httpUaTitle: "HTTP User-Agent на сервере",
		sampleMismatch: "Пример подмены"
	}
};

const SAMPLES = [
	{ label: "Win Chrome 134", ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36" },
	{ label: "macOS Safari 18", ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15" },
	{ label: "Android Chrome", ua: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.6943.49 Mobile Safari/537.36" },
	{ label: "Headless Bot", ua: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/132.0.0.0 Safari/537.36" }
];

function parseUa(ua: string): ParsedUa {
	const raw = ua.trim();
	const isBot = /HeadlessChrome|PhantomJS|Playwright|Puppeteer|curl\/|python-requests|bot|spider|crawler/i.test(raw);
	let browser = "Unknown";
	let browserFull = "";
	let match: RegExpMatchArray | null;

	if ((match = raw.match(/HeadlessChrome\/([\d.]+)/i))) {
		browser = "HeadlessChrome";
		browserFull = match[1];
	} else if ((match = raw.match(/Edg\/([\d.]+)/i))) {
		browser = "Edge";
		browserFull = match[1];
	} else if ((match = raw.match(/OPR\/([\d.]+)/i))) {
		browser = "Opera";
		browserFull = match[1];
	} else if ((match = raw.match(/Firefox\/([\d.]+)/i))) {
		browser = "Firefox";
		browserFull = match[1];
	} else if ((match = raw.match(/Chrome\/([\d.]+)/i))) {
		browser = "Chrome";
		browserFull = match[1];
	} else if ((match = raw.match(/Version\/([\d.]+).*Safari/i))) {
		browser = "Safari";
		browserFull = match[1];
	} else if ((match = raw.match(/(curl|python-requests)\/([\d.]+)/i))) {
		browser = match[1];
		browserFull = match[2];
	}
	const browserMajor = browserFull ? browserFull.split(".")[0] : "";

	let engine = "Unknown";
	if (/Gecko\/[\d]+/i.test(raw) && /Firefox/i.test(raw)) engine = "Gecko";
	else if (/AppleWebKit\/[\d.]+/i.test(raw) && /Chrome|Edg|OPR|Headless/i.test(raw)) engine = "Blink";
	else if (/AppleWebKit\/[\d.]+/i.test(raw)) engine = "WebKit";

	let os = "Unknown";
	if (/Windows NT 10\.0/i.test(raw)) os = "Windows 10/11";
	else if (/Windows NT 6\.3/i.test(raw)) os = "Windows 8.1";
	else if (/Windows NT 6\.1/i.test(raw)) os = "Windows 7";
	else if ((match = raw.match(/Android ([\d.]+)/i))) os = `Android ${match[1]}`;
	else if ((match = raw.match(/iPhone OS ([\d_]+)/i))) os = `iOS ${match[1].replace(/_/g, ".")}`;
	else if ((match = raw.match(/iPad.*OS ([\d_]+)/i))) os = `iPadOS ${match[1].replace(/_/g, ".")}`;
	else if ((match = raw.match(/Mac OS X ([\d_]+)/i))) os = `macOS ${match[1].replace(/_/g, ".")}`;
	else if (/CrOS/i.test(raw)) os = "ChromeOS";
	else if (/Linux/i.test(raw)) os = "Linux";

	let device: ParsedUa["device"] = "Desktop";
	if (isBot && !/Mobile/i.test(raw)) device = "Bot / Unknown";
	else if (/iPad|Tablet/i.test(raw)) device = "Tablet";
	else if (/Mobile|Android|iPhone/i.test(raw)) device = "Mobile";

	return { raw, browser, browserMajor, browserFull, engine, os, device, isBot };
}

type NavigatorWithUad = Navigator & {
	userAgentData?: {
		brands?: BrandItem[];
		mobile?: boolean;
		platform?: string;
		getHighEntropyValues?: (hints: string[]) => Promise<Record<string, unknown>>;
	};
};

export function UserAgentParserLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [currentUa, setCurrentUa] = useState("");
	const [inputUa, setInputUa] = useState("");
	const [httpUa, setHttpUa] = useState<string | null>(null);
	const [secChUa, setSecChUa] = useState<string | null>(null);
	const [platformProp, setPlatformProp] = useState("");
	const [hints, setHints] = useState<ClientHintsState>({
		supported: false,
		platform: "",
		mobile: null,
		brands: [],
		architecture: "",
		bitness: "",
		model: "",
		platformVersion: "",
		uaFullVersion: ""
	});
	const [copied, setCopied] = useState(false);
	const [snippetLang, setSnippetLang] = useState<"js" | "python">("js");
	const [snippetCopied, setSnippetCopied] = useState(false);

	useEffect(() => {
		const id = window.setTimeout(() => {
			const ua = navigator.userAgent || "";
			setCurrentUa(ua);
			setInputUa(prev => prev || ua);
			setPlatformProp(navigator.platform || "");

			const nav = navigator as NavigatorWithUad;
			if (nav.userAgentData) {
				const uad = nav.userAgentData;
				const base: ClientHintsState = {
					supported: true,
					platform: uad.platform || "",
					mobile: typeof uad.mobile === "boolean" ? uad.mobile : null,
					brands: Array.isArray(uad.brands) ? uad.brands : [],
					architecture: "",
					bitness: "",
					model: "",
					platformVersion: "",
					uaFullVersion: ""
				};
				setHints(base);
				uad.getHighEntropyValues?.(["architecture", "bitness", "model", "platformVersion", "uaFullVersion"])
					.then(vals => {
						setHints(prev => ({
							...prev,
							architecture: String(vals.architecture ?? ""),
							bitness: String(vals.bitness ?? ""),
							model: String(vals.model ?? ""),
							platformVersion: String(vals.platformVersion ?? ""),
							uaFullVersion: String(vals.uaFullVersion ?? "")
						}));
					})
					.catch(() => { /* ignored */ });
			}

			fetch("/fpapi/echo", { cache: "no-store" })
				.then(res => (res.ok ? res.json() : null))
				.then((data: { headers?: Array<[string, string]> } | null) => {
					const hdrs = data?.headers ?? [];
					const uaHdr = hdrs.find(([k]) => k.toLowerCase() === "user-agent")?.[1] ?? null;
					const chHdr = hdrs.find(([k]) => k.toLowerCase() === "sec-ch-ua")?.[1] ?? null;
					setHttpUa(uaHdr);
					setSecChUa(chHdr);
				})
				.catch(() => { /* offline fallback */ });
		}, 0);
		return () => window.clearTimeout(id);
	}, []);

	const liveParsed = useMemo(() => parseUa(currentUa), [currentUa]);
	const inputParsed = useMemo(() => parseUa(inputUa), [inputUa]);

	const mismatches = useMemo(() => {
		const list: string[] = [];
		if (inputParsed.isBot) list.push(`Automation / bot marker detected (${inputParsed.browser})`);
		if (currentUa && inputUa.trim() !== currentUa.trim()) {
			if (inputParsed.os !== liveParsed.os) list.push(`OS mismatch: target=${inputParsed.os} vs live=${liveParsed.os}`);
			if (inputParsed.engine !== liveParsed.engine) list.push(`Engine mismatch: target=${inputParsed.engine} vs live=${liveParsed.engine}`);
			if (inputParsed.browser !== liveParsed.browser) list.push(`Browser mismatch: target=${inputParsed.browser} vs live=${liveParsed.browser}`);
			else if (inputParsed.browserMajor && liveParsed.browserMajor && inputParsed.browserMajor !== liveParsed.browserMajor) {
				list.push(`Major version drift: target=${inputParsed.browserMajor} vs live=${liveParsed.browserMajor}`);
			}
			if (inputParsed.device !== liveParsed.device) list.push(`Device class mismatch: target=${inputParsed.device} vs live=${liveParsed.device}`);
		}
		if (httpUa && currentUa && httpUa !== currentUa) {
			list.push("HTTP User-Agent header differs from navigator.userAgent");
		}
		if (hints.supported && hints.platform && inputParsed.os !== "Unknown") {
			const hp = hints.platform.toLowerCase();
			const io = inputParsed.os.toLowerCase();
			if ((hp.includes("win") && !io.includes("win")) || (hp.includes("mac") && !io.includes("mac")) || (hp.includes("android") && !io.includes("android"))) {
				list.push(`Client Hints platform (${hints.platform}) conflicts with parsed UA OS (${inputParsed.os})`);
			}
		}
		if (hints.supported && hints.mobile !== null) {
			const targetMobile = inputParsed.device === "Mobile";
			if (hints.mobile !== targetMobile && inputParsed.device !== "Bot / Unknown") {
				list.push(`Client Hints mobile=${String(hints.mobile)} conflicts with parsed device=${inputParsed.device}`);
			}
		}
		return list;
	}, [currentUa, hints, httpUa, inputParsed, inputUa, liveParsed]);

	const copyJson = async () => {
		const payload = {
			liveUserAgent: currentUa,
			httpUserAgent: httpUa,
			secChUa,
			navigatorPlatform: platformProp,
			clientHints: hints,
			comparedInput: inputUa,
			parsedInput: inputParsed,
			mismatches
		};
		try {
			await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
			trackCopyToolOutput("user-agent-parser", "json", locale);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			// clipboard restricted
		}
	};

	const safeUaLiteral = JSON.stringify(inputUa.trim() || currentUa || "Mozilla/5.0");
	const parserSnippet = snippetLang === "js"
		? `// Zero-dependency JavaScript User-Agent parser + Client Hints
const ua = ${safeUaLiteral};
function parseUserAgent(raw) {
  const browser = raw.match(/(HeadlessChrome|Edg|OPR|Firefox|Chrome)\\/([\\d.]+)/i);
  const os = /Windows NT 10\\.0/i.test(raw) ? "Windows 10/11"
    : /Android ([\\d.]+)/i.test(raw) ? "Android " + raw.match(/Android ([\\d.]+)/i)[1]
    : /Mac OS X ([\\d_]+)/i.test(raw) ? "macOS " + raw.match(/Mac OS X ([\\d_]+)/i)[1].replace(/_/g, ".")
    : /Linux/i.test(raw) ? "Linux" : "Unknown";
  return { browser: browser?.[1] ?? "Unknown", version: browser?.[2] ?? "", os };
}
console.log("Parsed:", parseUserAgent(ua));
if (navigator.userAgentData?.getHighEntropyValues) {
  navigator.userAgentData.getHighEntropyValues(["architecture", "platformVersion", "uaFullVersion"]).then(console.log);
}`
		: `# Zero-dependency Python User-Agent parser
import re

ua = ${safeUaLiteral}
def parse_user_agent(raw: str) -> dict:
    m = re.search(r"(HeadlessChrome|Edg|OPR|Firefox|Chrome)/([\\d.]+)", raw, re.I)
    os_name = (
        "Windows 10/11" if re.search(r"Windows NT 10\\.0", raw, re.I)
        else "Android" if "Android" in raw
        else "macOS" if "Mac OS X" in raw
        else "Linux" if "Linux" in raw else "Unknown"
    )
    return {"browser": m.group(1) if m else "Unknown", "version": m.group(2) if m else "", "os": os_name}

print(parse_user_agent(ua))`;

	const copySnippet = async () => {
		try {
			await navigator.clipboard.writeText(parserSnippet);
			trackCopyToolOutput("user-agent-parser", snippetLang === "js" ? "js_snippet" : "py_snippet", locale);
			setSnippetCopied(true);
			window.setTimeout(() => setSnippetCopied(false), 1600);
		} catch {
			// clipboard restricted
		}
	};

	return (
		<div className="space-y-4" data-lab="user-agent-parser">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="flex items-center gap-2 text-sm font-semibold">
						<Terminal className="h-4 w-4 text-primary" aria-hidden="true" />
						{t.currentUaTitle}
					</div>
					<button type="button" onClick={() => void copyJson()} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
						{copied ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
						{copied ? t.copied : t.copyJson}
					</button>
				</div>

				{/* Input UA box */}
				<div className="mt-4">
					<div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
						<label htmlFor="ua-input" className="text-xs font-medium text-muted-foreground">{t.compareInputLabel}</label>
						<div className="flex flex-wrap items-center gap-1.5">
							<button type="button" onClick={() => setInputUa(currentUa)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>{t.useCurrent}</button>
							{SAMPLES.map(sample => (
								<button key={sample.label} type="button" onClick={() => { setInputUa(sample.ua); trackToolRun("user-agent-parser", locale); }} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-7 px-2 text-[11px] text-muted-foreground")}>
									{sample.label}
								</button>
							))}
						</div>
					</div>
					<textarea
						id="ua-input"
						rows={3}
						value={inputUa}
						onChange={e => setInputUa(e.target.value)}
						spellCheck={false}
						className="w-full rounded-xl border border-border/80 bg-background/80 p-3 font-mono text-xs leading-6 outline-none focus-visible:border-primary/60"
					/>
				</div>

				{/* Parsed Tiles */}
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.parsedBrowser}</p>
						<p data-testid="ua-browser" className="mt-1 font-mono text-sm font-semibold text-foreground">{inputParsed.browser} {inputParsed.browserFull}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.parsedOs}</p>
						<p className="mt-1 font-mono text-sm font-semibold text-foreground">{inputParsed.os}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.parsedEngine}</p>
						<p className="mt-1 font-mono text-sm font-semibold text-foreground">{inputParsed.engine}</p>
					</div>
					<div className="rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="flex items-center gap-1 text-[11px] text-muted-foreground"><Smartphone className="h-3 w-3" aria-hidden="true" />{t.deviceType}</p>
						<p className="mt-1 font-mono text-sm font-semibold text-foreground">{inputParsed.device}</p>
					</div>
				</div>

				{/* Client Hints */}
				<div className="mt-5 rounded-xl border border-border/80 bg-background/50 p-4">
					<h2 className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
						<Cpu className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
						{t.hintsHeading}
					</h2>
					{hints.supported ? (
						<div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-3 font-mono">
							<div><span className="text-muted-foreground">platform:</span> <span className="text-foreground">{hints.platform || "—"}</span></div>
							<div><span className="text-muted-foreground">platformVersion:</span> <span className="text-foreground">{hints.platformVersion || "—"}</span></div>
							<div><span className="text-muted-foreground">mobile:</span> <span className="text-foreground">{String(hints.mobile)}</span></div>
							<div><span className="text-muted-foreground">arch / bitness:</span> <span className="text-foreground">{[hints.architecture, hints.bitness].filter(Boolean).join(" / ") || "—"}</span></div>
							<div><span className="text-muted-foreground">uaFullVersion:</span> <span className="text-foreground">{hints.uaFullVersion || "—"}</span></div>
							<div><span className="text-muted-foreground">navigator.platform:</span> <span className="text-foreground">{platformProp || "—"}</span></div>
							<div className="sm:col-span-2 lg:col-span-3 break-all">
								<span className="text-muted-foreground">brands:</span>{" "}
								<span className="text-foreground">{hints.brands.map(b => `${b.brand} (${b.version})`).join(", ") || "—"}</span>
							</div>
							{secChUa && (
								<div className="sm:col-span-2 lg:col-span-3 break-all">
									<span className="text-muted-foreground">sec-ch-ua:</span>{" "}
									<span className="text-foreground">{secChUa}</span>
								</div>
							)}
						</div>
					) : (
						<p className="mt-2 text-xs text-muted-foreground">{t.hintsUnsupported}</p>
					)}
					{httpUa && (
						<div className="mt-3 border-t border-border/60 pt-3 text-xs">
							<p className="text-muted-foreground">{t.httpUaTitle}:</p>
							<p className="mt-1 break-all font-mono text-[11px] text-foreground">{httpUa}</p>
						</div>
					)}
				</div>

				{/* Risk alerts */}
				<div className={cn("mt-4 rounded-xl border p-4 text-xs", mismatches.length > 0 ? "border-amber-500/35 bg-amber-500/8" : "border-emerald-500/30 bg-emerald-500/8")}>
					<p className={cn("flex items-center gap-1.5 font-semibold", mismatches.length > 0 ? "text-amber-400" : "text-emerald-400")}>
						{mismatches.length > 0 ? <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> : <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
						{t.riskHeading}
					</p>
					{mismatches.length > 0 ? (
						<ul className="mt-2 list-disc space-y-1 pl-5 font-mono text-[11px] text-foreground/90">
							{mismatches.map(item => <li key={item}>{item}</li>)}
						</ul>
					) : (
						<p className="mt-1.5 text-muted-foreground">{t.allClean}</p>
					)}
				</div>

				<p className="mt-4 text-[11px] leading-5 text-muted-foreground/85">{t.localNote}</p>
			</section>

			{/* Copyable JS / Python parser snippet + cross-links */}
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
					<h3 className="flex items-center gap-2 text-sm font-semibold">
						<Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
						{locale === "zh-cn" ? "可复制 User-Agent 解析代码（JS / Python）" : "User-Agent Parser Code Snippet (JS / Python)"}
					</h3>
					<div className="flex items-center gap-1.5">
						<button type="button" onClick={() => setSnippetLang("js")} className={cn(buttonVariants({ variant: snippetLang === "js" ? "default" : "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>JavaScript</button>
						<button type="button" onClick={() => setSnippetLang("python")} className={cn(buttonVariants({ variant: snippetLang === "python" ? "default" : "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>Python</button>
						<button type="button" onClick={() => void copySnippet()} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>
							{snippetCopied ? <Check className="mr-1 h-3 w-3 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3 w-3" aria-hidden="true" />}
							{snippetCopied ? t.copied : (locale === "zh-cn" ? "复制代码" : "Copy code")}
						</button>
					</div>
				</div>
				<pre className="mt-3 overflow-x-auto rounded-xl border border-border/70 bg-background/80 p-3.5 font-mono text-[11px] leading-5 text-foreground/90"><code>{parserSnippet}</code></pre>
				<div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
					<span className="text-muted-foreground">{locale === "zh-cn" ? "继续深度检测：" : "Cross-check next:"}</span>
					<Link href={localePath(locale, "tools/browserscan-alternative")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{locale === "zh-cn" ? "BrowserScan 8 合 1 替代" : "BrowserScan 8-in-1 Alternative"}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
					<Link href={localePath(locale, "tools/creepjs-alternative")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{locale === "zh-cn" ? "CreepJS 测谎与 CDP 检测" : "CreepJS Lie & CDP Detector"}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
				</div>
			</section>

			<ToolResultCta slug="user-agent-parser" locale={locale} riskDetected={mismatches.length > 0} />
		</div>
	);
}
