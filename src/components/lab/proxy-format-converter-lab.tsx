"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ArrowLeftRight, Check, Copy, Download, Eye, EyeOff, ShieldCheck, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type OutputFormat = "colon" | "at" | "socks5" | "http" | "csv" | "json" | "clash";

type ParsedRow = {
	lineNo: number;
	raw: string;
	protocol: "socks5" | "socks5h" | "http" | "https";
	host: string;
	port: number;
	username: string;
	password: string;
	slash24: string | null;
	error?: string;
};

type CopyBundle = {
	inputLabel: string;
	outputLabel: string;
	defaultProto: string;
	targetFormat: string;
	dedupe: string;
	maskPw: string;
	copyBtn: string;
	copiedBtn: string;
	downloadBtn: string;
	clearBtn: string;
	loadSample: string;
	localBadge: string;
	validLabel: string;
	invalidLabel: string;
	dupesLabel: string;
	subnetWarn: string;
	securityNote: string;
	prefixLabel: string;
	errHeading: string;
	noErrors: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		inputLabel: "粘贴待转换代理列表（自动识别多种混排格式）",
		outputLabel: "转换结果预览",
		defaultProto: "默认协议",
		targetFormat: "目标输出格式",
		dedupe: "自动去重",
		maskPw: "掩码隐藏密码",
		copyBtn: "一键复制",
		copiedBtn: "已复制",
		downloadBtn: "导出文件",
		clearBtn: "清空",
		loadSample: "填入示例",
		localBadge: "纯本地零上传 · 内存转换",
		validLabel: "有效代理",
		invalidLabel: "格式异常",
		dupesLabel: "已去重",
		subnetWarn: "检测到同 /24 C 段重叠",
		securityNote: "安全提示：代理密码包含敏感凭证，本工具 100% 在当前浏览器本地内存解析，不发送任何请求。导出后请妥善保管 CSV/YAML。",
		prefixLabel: "环境命名前缀",
		errHeading: "逐行校验错误",
		noErrors: "全部行校验通过"
	},
	en: {
		inputLabel: "Paste proxy list (auto-detects mixed formats)",
		outputLabel: "Converted output preview",
		defaultProto: "Default scheme",
		targetFormat: "Output format",
		dedupe: "Deduplicate",
		maskPw: "Mask passwords",
		copyBtn: "Copy output",
		copiedBtn: "Copied",
		downloadBtn: "Download file",
		clearBtn: "Clear",
		loadSample: "Load sample",
		localBadge: "100% local · Zero upload",
		validLabel: "Valid proxies",
		invalidLabel: "Invalid lines",
		dupesLabel: "Duplicates removed",
		subnetWarn: "Shared /24 subnet overlap detected",
		securityNote: "Security notice: proxy credentials stay strictly inside your browser memory and are never uploaded. Store exported CSV/YAML files securely.",
		prefixLabel: "Profile prefix",
		errHeading: "Line validation errors",
		noErrors: "All lines validated cleanly"
	},
	ja: {
		inputLabel: "プロキシ一覧を貼り付け（混在フォーマット自動判別）",
		outputLabel: "変換結果プレビュー",
		defaultProto: "既定プロトコル",
		targetFormat: "出力フォーマット",
		dedupe: "重複除去",
		maskPw: "パスワードを隠す",
		copyBtn: "コピー",
		copiedBtn: "コピー済",
		downloadBtn: "ファイル保存",
		clearBtn: "クリア",
		loadSample: "サンプル",
		localBadge: "100% ローカル処理 · 送信なし",
		validLabel: "有効",
		invalidLabel: "エラー",
		dupesLabel: "重複除外",
		subnetWarn: "同一 /24 サブネット重複を検出",
		securityNote: "注意: プロキシの認証情報はブラウザ内メモリでのみ処理され外部送信されません。保存ファイルの管理にご注意ください。",
		prefixLabel: "プロファイル接頭辞",
		errHeading: "検証エラー",
		noErrors: "すべて正常です"
	},
	ko: {
		inputLabel: "프록시 목록 붙여넣기 (혼합 형식 자동 인식)",
		outputLabel: "변환 결과 미리보기",
		defaultProto: "기본 프로토콜",
		targetFormat: "출력 형식",
		dedupe: "중복 제거",
		maskPw: "비밀번호 가리기",
		copyBtn: "복사",
		copiedBtn: "복사됨",
		downloadBtn: "파일 다운로드",
		clearBtn: "지우기",
		loadSample: "샘플",
		localBadge: "100% 로컬 · 업로드 없음",
		validLabel: "유효",
		invalidLabel: "오류",
		dupesLabel: "중복 제거됨",
		subnetWarn: "동일 /24 서브넷 중첩 감지",
		securityNote: "보안 안내: 프록시 비밀번호는 브라우저 메모리에서만 처리되며 전송되지 않습니다. 내보낸 파일을 안전하게 보관하세요.",
		prefixLabel: "프로필 접두사",
		errHeading: "줄별 검증 오류",
		noErrors: "모든 줄이 유효합니다"
	},
	es: {
		inputLabel: "Pega tu lista de proxies (autodetección de formatos)",
		outputLabel: "Vista previa del resultado",
		defaultProto: "Protocolo por defecto",
		targetFormat: "Formato de salida",
		dedupe: "Deduplicar",
		maskPw: "Ocultar contraseñas",
		copyBtn: "Copiar",
		copiedBtn: "Copiado",
		downloadBtn: "Descargar archivo",
		clearBtn: "Limpiar",
		loadSample: "Cargar ejemplo",
		localBadge: "100% local · Sin subidas",
		validLabel: "Válidos",
		invalidLabel: "Inválidos",
		dupesLabel: "Duplicados quitados",
		subnetWarn: "Solapamiento de subred /24 detectado",
		securityNote: "Seguridad: las credenciales permanecen solo en memoria del navegador y no se suben a ningún servidor.",
		prefixLabel: "Prefijo de perfil",
		errHeading: "Errores por línea",
		noErrors: "Todas las líneas son válidas"
	},
	pt: {
		inputLabel: "Cole sua lista de proxies (detecção automática)",
		outputLabel: "Prévia convertida",
		defaultProto: "Protocolo padrão",
		targetFormat: "Formato de saída",
		dedupe: "Remover duplicados",
		maskPw: "Ocultar senhas",
		copyBtn: "Copiar",
		copiedBtn: "Copiado",
		downloadBtn: "Baixar arquivo",
		clearBtn: "Limpar",
		loadSample: "Exemplo",
		localBadge: "100% local · Sem envio",
		validLabel: "Válidos",
		invalidLabel: "Inválidos",
		dupesLabel: "Duplicados removidos",
		subnetWarn: "Sobreposição de sub-rede /24 detectada",
		securityNote: "Segurança: suas credenciais ficam apenas na memória do navegador e nunca são enviadas.",
		prefixLabel: "Prefixo do perfil",
		errHeading: "Erros de validação",
		noErrors: "Todas as linhas são válidas"
	},
	ru: {
		inputLabel: "Вставьте список прокси (автоопределение форматов)",
		outputLabel: "Предпросмотр результата",
		defaultProto: "Протокол по умолчанию",
		targetFormat: "Формат вывода",
		dedupe: "Удалить дубли",
		maskPw: "Скрыть пароли",
		copyBtn: "Копировать",
		copiedBtn: "Скопировано",
		downloadBtn: "Скачать файл",
		clearBtn: "Очистить",
		loadSample: "Пример",
		localBadge: "100% локально · Без загрузки",
		validLabel: "Валидных",
		invalidLabel: "Ошибок",
		dupesLabel: "Удалено дублей",
		subnetWarn: "Обнаружено пересечение подсети /24",
		securityNote: "Безопасность: пароли обрабатываются только в памяти браузера и не передаются на сервер.",
		prefixLabel: "Префикс профиля",
		errHeading: "Ошибки проверки строк",
		noErrors: "Все строки корректны"
	}
};

const SAMPLE_LIST = [
	"198.51.100.10:1080:shop_us_01:DemoPass#01",
	"198.51.100.28:1080:shop_us_02:DemoPass#02",
	"socks5://ads_eu_01:DemoPass#03@203.0.113.45:10808",
	"http://media_jp_01:DemoPass#04@192.0.2.88:8080",
	"media_jp_01:DemoPass#04@192.0.2.88:8080"
].join("\n");

function parseLine(rawLine: string, lineNo: number, defaultProto: ParsedRow["protocol"]): ParsedRow | null {
	const raw = rawLine.trim();
	if (!raw || raw.startsWith("#")) return null;
	let protocol: ParsedRow["protocol"] = defaultProto;
	let rest = raw;

	const schemeMatch = rest.match(/^(socks5h?|https?):\/\//i);
	if (schemeMatch) {
		protocol = schemeMatch[1].toLowerCase() as ParsedRow["protocol"];
		rest = rest.slice(schemeMatch[0].length);
	}
	// Strip trailing path if pasted from URL
	rest = rest.split("/")[0];

	let username = "";
	let password = "";
	let host = "";
	let portStr = "";

	if (rest.includes("@")) {
		const atIdx = rest.lastIndexOf("@");
		const auth = rest.slice(0, atIdx);
		const hp = rest.slice(atIdx + 1);
		const colonIdx = auth.indexOf(":");
		if (colonIdx !== -1) {
			username = decodeURIComponentSafe(auth.slice(0, colonIdx));
			password = decodeURIComponentSafe(auth.slice(colonIdx + 1));
		} else {
			username = decodeURIComponentSafe(auth);
		}
		const hpParsed = splitHostPort(hp);
		if (!hpParsed) {
			return { lineNo, raw, protocol, host: "", port: 0, username, password, slash24: null, error: "Invalid host:port" };
		}
		host = hpParsed.host;
		portStr = hpParsed.port;
	} else if (rest.startsWith("[")) {
		const m = rest.match(/^\[([^\]]+)\]:(\d+)(?::([^:]*):(.*))?$/);
		if (!m) {
			return { lineNo, raw, protocol, host: "", port: 0, username: "", password: "", slash24: null, error: "Invalid IPv6 proxy syntax" };
		}
		host = `[${m[1]}]`;
		portStr = m[2];
		username = m[3] ?? "";
		password = m[4] ?? "";
	} else {
		const parts = rest.split(":");
		if (parts.length === 2) {
			[host, portStr] = parts;
		} else if (parts.length >= 4) {
			host = parts[0];
			portStr = parts[1];
			username = parts[2];
			password = parts.slice(3).join(":");
		} else {
			return { lineNo, raw, protocol, host: "", port: 0, username: "", password: "", slash24: null, error: "Expected host:port[:user:pass]" };
		}
	}

	const port = Number(portStr);
	if (!host || !/^\d+$/.test(portStr) || port < 1 || port > 65535) {
		return { lineNo, raw, protocol, host, port: 0, username, password, slash24: null, error: `Invalid port (${portStr || "empty"}); must be 1–65535` };
	}

	const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
	let slash24: string | null = null;
	if (ipv4) {
		const nums = [ipv4[1], ipv4[2], ipv4[3], ipv4[4]].map(Number);
		if (nums.some(n => n > 255)) {
			return { lineNo, raw, protocol, host, port, username, password, slash24: null, error: `Invalid IPv4 octet in ${host}` };
		}
		slash24 = `${nums[0]}.${nums[1]}.${nums[2]}.0/24`;
	}

	return { lineNo, raw, protocol, host, port, username, password, slash24 };
}

function decodeURIComponentSafe(v: string): string {
	try {
		return decodeURIComponent(v);
	} catch {
		return v;
	}
}

function splitHostPort(hp: string): { host: string; port: string } | null {
	const v6 = hp.match(/^\[([^\]]+)\]:(\d+)$/);
	if (v6) return { host: `[${v6[1]}]`, port: v6[2] };
	const idx = hp.lastIndexOf(":");
	if (idx === -1) return null;
	return { host: hp.slice(0, idx), port: hp.slice(idx + 1) };
}

function csvEscape(v: string): string {
	return /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

function formatRows(rows: ParsedRow[], format: OutputFormat, prefix: string, maskPassword: boolean): string {
	const pw = (s: string) => (maskPassword && s ? "••••••••" : s);
	if (format === "colon") {
		return rows.map(r => (r.username || r.password ? `${r.host}:${r.port}:${r.username}:${pw(r.password)}` : `${r.host}:${r.port}`)).join("\n");
	}
	if (format === "at") {
		return rows.map(r => (r.username || r.password ? `${r.username}:${pw(r.password)}@${r.host}:${r.port}` : `${r.host}:${r.port}`)).join("\n");
	}
	if (format === "socks5" || format === "http") {
		const scheme = format === "socks5" ? "socks5" : "http";
		return rows.map(r => {
			const auth = r.username || r.password
				? `${encodeURIComponent(r.username)}:${maskPassword && r.password ? "••••••••" : encodeURIComponent(r.password)}@`
				: "";
			return `${scheme}://${auth}${r.host}:${r.port}`;
		}).join("\n");
	}
	if (format === "csv") {
		const header = "profile_name,proxy_type,host,port,username,password";
		const lines = rows.map((r, i) => [
			`${prefix}${String(i + 1).padStart(2, "0")}`,
			r.protocol,
			r.host,
			String(r.port),
			r.username,
			pw(r.password)
		].map(csvEscape).join(","));
		return [header, ...lines].join("\n");
	}
	if (format === "json") {
		return JSON.stringify(
			rows.map((r, i) => ({
				name: `${prefix}${String(i + 1).padStart(2, "0")}`,
				protocol: r.protocol,
				host: r.host,
				port: r.port,
				username: r.username,
				password: pw(r.password),
				slash24: r.slash24
			})),
			null,
			2
		);
	}
	// clash yaml
	const header = "proxies:";
	const items = rows.map((r, i) => {
		const name = `${prefix}${String(i + 1).padStart(2, "0")}`;
		const type = r.protocol.startsWith("socks") ? "socks5" : "http";
		const server = r.host.replace(/^\[|\]$/g, "");
		const parts = [
			`name: ${JSON.stringify(name)}`,
			`type: ${type}`,
			`server: ${JSON.stringify(server)}`,
			`port: ${r.port}`,
			...(r.username ? [`username: ${JSON.stringify(r.username)}`] : []),
			...(r.password ? [`password: ${JSON.stringify(pw(r.password))}`] : []),
			...(type === "socks5" ? ["udp: true"] : ["tls: " + (r.protocol === "https" ? "true" : "false")])
		];
		return `  - { ${parts.join(", ")} }`;
	});
	return [header, ...items].join("\n");
}

export function ProxyFormatConverterLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [input, setInput] = useState(SAMPLE_LIST);
	const [defaultProto, setDefaultProto] = useState<ParsedRow["protocol"]>("socks5");
	const [format, setFormat] = useState<OutputFormat>("csv");
	const [dedupe, setDedupe] = useState(true);
	const [maskPw, setMaskPw] = useState(false);
	const [prefix, setPrefix] = useState("Profile-");
	const [copied, setCopied] = useState(false);

	const analysis = useMemo(() => {
		const rawLines = input.split(/\r?\n/);
		const parsed: ParsedRow[] = [];
		const errors: ParsedRow[] = [];
		for (let i = 0; i < rawLines.length; i++) {
			const row = parseLine(rawLines[i], i + 1, defaultProto);
			if (!row) continue;
			if (row.error) errors.push(row);
			else parsed.push(row);
		}
		const seen = new Set<string>();
		let dupes = 0;
		const finalRows: ParsedRow[] = [];
		for (const row of parsed) {
			const key = `${row.host}|${row.port}|${row.username}`;
			if (dedupe && seen.has(key)) {
				dupes += 1;
				continue;
			}
			seen.add(key);
			finalRows.push(row);
		}
		const subnetMap = new Map<string, number>();
		for (const row of finalRows) {
			if (row.slash24) subnetMap.set(row.slash24, (subnetMap.get(row.slash24) ?? 0) + 1);
		}
		const overlaps = [...subnetMap.entries()].filter(([, count]) => count > 1);
		return { finalRows, errors, dupes, overlaps };
	}, [input, defaultProto, dedupe]);

	const outputPreview = useMemo(
		() => formatRows(analysis.finalRows, format, prefix || "Profile-", maskPw),
		[analysis.finalRows, format, prefix, maskPw]
	);
	const outputReal = useMemo(
		() => formatRows(analysis.finalRows, format, prefix || "Profile-", false),
		[analysis.finalRows, format, prefix]
	);

	const handleCopy = async () => {
		if (!outputPreview) return;
		try {
			await navigator.clipboard.writeText(maskPw ? outputPreview : outputReal);
			trackCopyToolOutput("proxy-format-converter", format, locale);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			// clipboard restricted
		}
	};

	const handleDownload = () => {
		const ext = format === "csv" ? "csv" : format === "json" ? "json" : format === "clash" ? "yaml" : "txt";
		const blob = new Blob([maskPw ? outputPreview : outputReal], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `browserhub-proxies.${ext}`;
		a.click();
		URL.revokeObjectURL(url);
		trackToolRun("proxy-format-converter", locale);
	};

	const riskDetected = analysis.overlaps.length > 0 || analysis.errors.length > 0 || analysis.dupes > 0;

	return (
		<div className="space-y-4" data-lab="proxy-format-converter">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
						<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
						{t.localBadge}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<button type="button" onClick={() => setInput(SAMPLE_LIST)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{t.loadSample}</button>
						<button type="button" onClick={() => setInput("")} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-8 text-xs text-muted-foreground")}>
							<Trash2 className="mr-1 h-3.5 w-3.5" aria-hidden="true" />{t.clearBtn}
						</button>
					</div>
				</div>

				{/* Controls */}
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div>
						<label htmlFor="pf-proto" className="mb-1 block text-xs text-muted-foreground">{t.defaultProto}</label>
						<select
							id="pf-proto"
							value={defaultProto}
							onChange={e => setDefaultProto(e.target.value as ParsedRow["protocol"])}
							className="h-9 w-full rounded-lg border border-border/80 bg-background/80 px-2.5 text-xs outline-none focus-visible:border-primary/60"
						>
							<option value="socks5">socks5://</option>
							<option value="socks5h">socks5h:// (Remote DNS)</option>
							<option value="http">http://</option>
							<option value="https">https://</option>
						</select>
					</div>
					<div className="lg:col-span-2">
						<label htmlFor="pf-format" className="mb-1 block text-xs text-muted-foreground">{t.targetFormat}</label>
						<select
							id="pf-format"
							value={format}
							onChange={e => setFormat(e.target.value as OutputFormat)}
							className="h-9 w-full rounded-lg border border-border/80 bg-background/80 px-2.5 text-xs outline-none focus-visible:border-primary/60"
						>
							<option value="csv">EasyBR / AdsPower Batch CSV</option>
							<option value="json">JSON Array (with /24 metadata)</option>
							<option value="clash">Clash YAML proxies</option>
							<option value="socks5">socks5://user:pass@host:port</option>
							<option value="http">http://user:pass@host:port</option>
							<option value="colon">host:port:user:pass</option>
							<option value="at">user:pass@host:port</option>
						</select>
					</div>
					<div>
						<label htmlFor="pf-prefix" className="mb-1 block text-xs text-muted-foreground">{t.prefixLabel}</label>
						<input
							id="pf-prefix"
							type="text"
							value={prefix}
							onChange={e => setPrefix(e.target.value)}
							className="h-9 w-full rounded-lg border border-border/80 bg-background/80 px-2.5 font-mono text-xs outline-none focus-visible:border-primary/60"
						/>
					</div>
				</div>

				<div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
					<label className="inline-flex cursor-pointer items-center gap-2 text-muted-foreground">
						<input type="checkbox" checked={dedupe} onChange={e => setDedupe(e.target.checked)} className="h-3.5 w-3.5 accent-sky-400" />
						<span>{t.dedupe}</span>
					</label>
					<button type="button" onClick={() => setMaskPw(v => !v)} className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
						{maskPw ? <Eye className="h-3.5 w-3.5" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
						<span>{t.maskPw}</span>
					</button>
				</div>

				{/* Two-column Editor */}
				<div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
					<div>
						<label htmlFor="pf-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">{t.inputLabel}</label>
						<textarea
							id="pf-input"
							rows={8}
							value={input}
							onChange={e => setInput(e.target.value)}
							spellCheck={false}
							className="w-full rounded-xl border border-border/80 bg-background/80 p-3 font-mono text-xs leading-6 outline-none focus-visible:border-primary/60"
						/>
					</div>
					<div>
						<div className="mb-1.5 flex items-center justify-between gap-2">
							<label htmlFor="pf-output" className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
								<ArrowLeftRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
								{t.outputLabel}
							</label>
							<div className="flex items-center gap-1.5">
								<button type="button" onClick={() => void handleCopy()} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>
									{copied ? <Check className="mr-1 h-3 w-3 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1 h-3 w-3" aria-hidden="true" />}
									{copied ? t.copiedBtn : t.copyBtn}
								</button>
								<button type="button" onClick={handleDownload} disabled={!analysis.finalRows.length} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2.5 text-[11px]")}>
									<Download className="mr-1 h-3 w-3" aria-hidden="true" />
									{t.downloadBtn}
								</button>
							</div>
						</div>
						<textarea
							id="pf-output"
							rows={8}
							readOnly
							value={outputPreview}
							spellCheck={false}
							className="w-full rounded-xl border border-border/80 bg-background/60 p-3 font-mono text-xs leading-6 text-foreground outline-none"
						/>
					</div>
				</div>

				{/* Metrics */}
				<div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
					<span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400">
						{t.validLabel}: {analysis.finalRows.length}
					</span>
					<span className={cn("rounded-full border px-3 py-1", analysis.errors.length > 0 ? "border-rose-500/35 bg-rose-500/10 text-rose-400" : "border-border/70 bg-background/60 text-muted-foreground")}>
						{t.invalidLabel}: {analysis.errors.length}
					</span>
					<span className="rounded-full border border-border/70 bg-background/60 px-3 py-1 text-muted-foreground">
						{t.dupesLabel}: {analysis.dupes}
					</span>
					{analysis.overlaps.map(([subnet, count]) => (
						<span key={subnet} className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-amber-400">
							<AlertTriangle className="h-3 w-3" aria-hidden="true" />
							{t.subnetWarn}: {subnet} (×{count})
						</span>
					))}
				</div>

				{analysis.errors.length > 0 && (
					<div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/8 p-3.5 text-xs">
						<p className="font-semibold text-rose-400">{t.errHeading}</p>
						<ul className="mt-1.5 space-y-1 font-mono text-muted-foreground">
							{analysis.errors.map(err => (
								<li key={`${err.lineNo}-${err.raw}`}>L{err.lineNo}: {err.error} — <span className="text-foreground/80">{err.raw}</span></li>
							))}
						</ul>
					</div>
				)}

				<p className="mt-4 text-[11px] leading-5 text-muted-foreground/85">{t.securityNote}</p>
			</section>

			<ToolResultCta slug="proxy-format-converter" locale={locale} riskDetected={riskDetected} />
		</div>
	);
}
