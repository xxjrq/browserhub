"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Copy, KeyRound, Layers, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const SAMPLE_SINGLE = "JBSWY3DPEHPK3PXP";
const SAMPLE_BATCH = [
	"Shop-US-01 | JBSWY3DPEHPK3PXP",
	"Ads-EU-02 | NB2W45DFOIZA====",
	"TikTok-03 | KRSXG5CTMVRXEZLU"
].join("\n");

type Entry = {
	id: string;
	label: string;
	secret: string;
	error?: string;
};

type CopyBundle = {
	singleTab: string;
	batchTab: string;
	secretLabel: string;
	secretPlaceholder: string;
	labelPlaceholder: string;
	batchLabel: string;
	batchPlaceholder: string;
	loadSample: string;
	clear: string;
	copyCode: string;
	copied: string;
	localOnly: string;
	refreshIn: string;
	invalidSecret: string;
	emptyHint: string;
	parsedCount: string;
	digitsHint: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		singleTab: "单条密钥",
		batchTab: "批量多账号",
		secretLabel: "2FA 密钥（Base32 或 otpauth:// 链接）",
		secretPlaceholder: "例如：JBSWY3DPEHPK3PXP 或粘贴 otpauth://totp/...",
		labelPlaceholder: "备注（可选，例如：亚马逊主店）",
		batchLabel: "批量输入（每行一条：备注|密钥 或直接填密钥）",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "填入示例",
		clear: "清空",
		copyCode: "复制",
		copied: "已复制",
		localOnly: "100% 本地 WebCrypto 计算 · 零上传不保存",
		refreshIn: "秒后刷新",
		invalidSecret: "密钥格式无效（仅支持 Base32 字符 A-Z、2-7）",
		emptyHint: "在上方输入 2FA 密钥即可离线生成 6 位动态验证码。",
		parsedCount: "已识别账号",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s 周期"
	},
	en: {
		singleTab: "Single Key",
		batchTab: "Batch Multi-Account",
		secretLabel: "2FA Secret (Base32 or otpauth:// URI)",
		secretPlaceholder: "e.g. JBSWY3DPEHPK3PXP or paste otpauth://totp/...",
		labelPlaceholder: "Label (optional, e.g. Store-US-01)",
		batchLabel: "Batch input (one per line: Label|Secret or Secret only)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "Load sample",
		clear: "Clear",
		copyCode: "Copy",
		copied: "Copied",
		localOnly: "100% local WebCrypto · zero upload",
		refreshIn: "s left",
		invalidSecret: "Invalid secret (expected Base32 A-Z, 2-7)",
		emptyHint: "Enter a 2FA secret above to generate live 6-digit TOTP codes offline.",
		parsedCount: "Parsed accounts",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s step"
	},
	ja: {
		singleTab: "単一キー",
		batchTab: "一括マルチアカウント",
		secretLabel: "2FA シークレット (Base32 / otpauth://)",
		secretPlaceholder: "例: JBSWY3DPEHPK3PXP または otpauth://totp/...",
		labelPlaceholder: "ラベル (任意)",
		batchLabel: "一括入力 (1行1件: ラベル|シークレット)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "サンプル読込",
		clear: "クリア",
		copyCode: "コピー",
		copied: "コピー済",
		localOnly: "100% ローカル WebCrypto 処理 · 送信なし",
		refreshIn: "秒後に更新",
		invalidSecret: "無効なキー形式 (Base32 A-Z, 2-7 のみ)",
		emptyHint: "シークレットを入力すると6桁の TOTP コードをローカル生成します。",
		parsedCount: "解析済みアカウント",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s"
	},
	ko: {
		singleTab: "단일 키",
		batchTab: "일괄 멀티 계정",
		secretLabel: "2FA 시크릿 (Base32 / otpauth://)",
		secretPlaceholder: "예: JBSWY3DPEHPK3PXP 또는 otpauth://totp/...",
		labelPlaceholder: "라벨 (선택 사항)",
		batchLabel: "일괄 입력 (한 줄에 하나: 라벨|시크릿)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "샘플 불러오기",
		clear: "지우기",
		copyCode: "복사",
		copied: "복사됨",
		localOnly: "100% 로컬 WebCrypto 계산 · 업로드 없음",
		refreshIn: "초 남음",
		invalidSecret: "잘못된 키 형식 (Base32 A-Z, 2-7만 허용)",
		emptyHint: "시크릿을 입력하면 6자리 TOTP 코드를 오프라인으로 생성합니다.",
		parsedCount: "인식된 계정",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s"
	},
	es: {
		singleTab: "Clave única",
		batchTab: "Lote multicuenta",
		secretLabel: "Secreto 2FA (Base32 o otpauth://)",
		secretPlaceholder: "ej. JBSWY3DPEHPK3PXP o pega otpauth://totp/...",
		labelPlaceholder: "Etiqueta (opcional)",
		batchLabel: "Entrada por lotes (una por línea: Etiqueta|Secreto)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "Cargar ejemplo",
		clear: "Limpiar",
		copyCode: "Copiar",
		copied: "Copiado",
		localOnly: "100% local WebCrypto · sin subidas",
		refreshIn: "s restantes",
		invalidSecret: "Clave inválida (se espera Base32 A-Z, 2-7)",
		emptyHint: "Introduce un secreto 2FA para generar códigos TOTP de 6 dígitos localmente.",
		parsedCount: "Cuentas detectadas",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s"
	},
	pt: {
		singleTab: "Chave única",
		batchTab: "Lote multiconta",
		secretLabel: "Segredo 2FA (Base32 ou otpauth://)",
		secretPlaceholder: "ex. JBSWY3DPEHPK3PXP ou cole otpauth://totp/...",
		labelPlaceholder: "Rótulo (opcional)",
		batchLabel: "Entrada em lote (uma por linha: Rótulo|Segredo)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "Carregar exemplo",
		clear: "Limpar",
		copyCode: "Copiar",
		copied: "Copiado",
		localOnly: "100% local WebCrypto · sem envio",
		refreshIn: "s restantes",
		invalidSecret: "Segredo inválido (esperado Base32 A-Z, 2-7)",
		emptyHint: "Digite um segredo 2FA acima para gerar códigos TOTP de 6 dígitos offline.",
		parsedCount: "Contas reconhecidas",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s"
	},
	ru: {
		singleTab: "Один ключ",
		batchTab: "Пакетный режим",
		secretLabel: "Секрет 2FA (Base32 или otpauth://)",
		secretPlaceholder: "напр. JBSWY3DPEHPK3PXP или otpauth://totp/...",
		labelPlaceholder: "Метка (необязательно)",
		batchLabel: "Пакетный ввод (по строке: Метка|Секрет)",
		batchPlaceholder: "Shop-US-01 | JBSWY3DPEHPK3PXP\nAds-EU-02 | NB2W45DFOIZA====",
		loadSample: "Пример",
		clear: "Очистить",
		copyCode: "Копировать",
		copied: "Скопировано",
		localOnly: "100% локально WebCrypto · без отправки",
		refreshIn: "с осталось",
		invalidSecret: "Неверный формат (нужен Base32 A-Z, 2-7)",
		emptyHint: "Введите секрет 2FA выше для локальной генерации 6-значного TOTP кода.",
		parsedCount: "Найдено аккаунтов",
		digitsHint: "RFC 6238 · HMAC-SHA1 · 30s"
	}
};

function decodeBase32(input: string): Uint8Array | null {
	const cleaned = input.toUpperCase().replace(/[\s\-=]+/g, "");
	if (!cleaned || cleaned.length < 8) return null;
	let bits = "";
	for (const ch of cleaned) {
		const idx = BASE32_ALPHABET.indexOf(ch);
		if (idx === -1) return null;
		bits += idx.toString(2).padStart(5, "0");
	}
	const bytes = new Uint8Array(Math.floor(bits.length / 8));
	for (let i = 0; i < bytes.length; i++) {
		bytes[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
	}
	return bytes.length > 0 ? bytes : null;
}

function parseOtpInput(raw: string, fallbackLabel: string): { label: string; secret: string } {
	const trimmed = raw.trim();
	if (trimmed.toLowerCase().startsWith("otpauth://")) {
		try {
			const u = new URL(trimmed);
			const secret = (u.searchParams.get("secret") || "").trim();
			const rawLabel = decodeURIComponent(u.pathname.replace(/^\/+/, "")).trim();
			return { label: rawLabel || fallbackLabel, secret };
		} catch {
			return { label: fallbackLabel, secret: trimmed };
		}
	}
	const sepMatch = trimmed.match(/^([^|:,\t]+)[|:,\t]+([A-Za-z2-7\s\-=]{8,})$/);
	if (sepMatch) {
		return { label: sepMatch[1].trim(), secret: sepMatch[2].trim() };
	}
	return { label: fallbackLabel, secret: trimmed };
}

async function computeTotp(secretStr: string, epochSeconds: number): Promise<string | null> {
	const keyBytes = decodeBase32(secretStr);
	if (!keyBytes) return null;
	const counter = Math.floor(epochSeconds / 30);
	const counterBuf = new ArrayBuffer(8);
	const view = new DataView(counterBuf);
	view.setUint32(0, Math.floor(counter / 0x100000000), false);
	view.setUint32(4, counter >>> 0, false);

	const cryptoObj = globalThis.crypto;
	if (!cryptoObj?.subtle) return null;
	const keyCopy = new Uint8Array(keyBytes.length);
	keyCopy.set(keyBytes);
	const cryptoKey = await cryptoObj.subtle.importKey(
		"raw",
		keyCopy.buffer as ArrayBuffer,
		{ name: "HMAC", hash: "SHA-1" },
		false,
		["sign"]
	);
	const sig = new Uint8Array(await cryptoObj.subtle.sign("HMAC", cryptoKey, counterBuf));
	const offset = sig[sig.length - 1] & 0x0f;
	const binary =
		((sig[offset] & 0x7f) << 24) |
		((sig[offset + 1] & 0xff) << 16) |
		((sig[offset + 2] & 0xff) << 8) |
		(sig[offset + 3] & 0xff);
	return String(binary % 1_000_000).padStart(6, "0");
}

function formatCode(code: string): string {
	return code.length === 6 ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
}

export function Totp2faLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [mode, setMode] = useState<"single" | "batch">("single");
	const [singleSecret, setSingleSecret] = useState(SAMPLE_SINGLE);
	const [singleLabel, setSingleLabel] = useState("Account-01");
	const [batchText, setBatchText] = useState(SAMPLE_BATCH);
	const [nowSec, setNowSec] = useState<number | null>(null);
	const [codes, setCodes] = useState<Record<string, string>>({});
	const [copiedId, setCopiedId] = useState<string | null>(null);

	useEffect(() => {
		const tick = () => setNowSec(Math.floor(Date.now() / 1000));
		const initId = window.setTimeout(tick, 0);
		const id = window.setInterval(tick, 1000);
		return () => {
			window.clearTimeout(initId);
			window.clearInterval(id);
		};
	}, []);

	const entries = useMemo<Entry[]>(() => {
		if (mode === "single") {
			if (!singleSecret.trim()) return [];
			const parsed = parseOtpInput(singleSecret, singleLabel.trim() || "Account-01");
			const ok = decodeBase32(parsed.secret) !== null;
			return [{ id: "single-0", label: parsed.label, secret: parsed.secret, error: ok ? undefined : t.invalidSecret }];
		}
		const lines = batchText.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
		return lines.slice(0, 50).map((line, i) => {
			const parsed = parseOtpInput(line, `Account-${String(i + 1).padStart(2, "0")}`);
			const ok = decodeBase32(parsed.secret) !== null;
			return { id: `batch-${i}`, label: parsed.label, secret: parsed.secret, error: ok ? undefined : t.invalidSecret };
		});
	}, [mode, singleSecret, singleLabel, batchText, t.invalidSecret]);

	const step = nowSec === null ? null : Math.floor(nowSec / 30);
	const remaining = nowSec === null ? 30 : 30 - (nowSec % 30);
	const progressPct = Math.round((remaining / 30) * 100);

	useEffect(() => {
		if (step === null) return;
		let cancelled = false;
		const run = async () => {
			const next: Record<string, string> = {};
			for (const entry of entries) {
				if (entry.error) continue;
				const code = await computeTotp(entry.secret, step * 30);
				if (code) next[entry.id] = code;
			}
			if (!cancelled) setCodes(next);
		};
		void run();
		return () => { cancelled = true; };
	}, [entries, step]);

	const handleCopy = useCallback(async (id: string, code: string) => {
		try {
			await navigator.clipboard.writeText(code);
			trackCopyToolOutput("2fa-authenticator", "totp_code", locale);
			setCopiedId(id);
			window.setTimeout(() => setCopiedId(prev => (prev === id ? null : prev)), 1500);
		} catch {
			// clipboard unavailable in restricted environments
		}
	}, [locale]);

	const validCount = entries.filter(e => !e.error && codes[e.id]).length;

	return (
		<div className="space-y-4">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="inline-flex rounded-lg border border-border/80 bg-background/60 p-1">
						<button
							type="button"
							onClick={() => { setMode("single"); trackToolRun("2fa-authenticator", locale); }}
							className={cn(
								"inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
								mode === "single" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
							)}
						>
							<KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
							{t.singleTab}
						</button>
						<button
							type="button"
							onClick={() => { setMode("batch"); trackToolRun("2fa-authenticator", locale); }}
							className={cn(
								"inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
								mode === "batch" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
							)}
						>
							<Layers className="h-3.5 w-3.5" aria-hidden="true" />
							{t.batchTab}
						</button>
					</div>
					<div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-400">
						<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
						{t.localOnly}
					</div>
				</div>

				<div className="mt-5 space-y-3">
					{mode === "single" ? (
						<div className="grid gap-3 sm:grid-cols-3">
							<div className="sm:col-span-2">
								<label htmlFor="totp-secret-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">
									{t.secretLabel}
								</label>
								<input
									id="totp-secret-input"
									type="text"
									value={singleSecret}
									onChange={e => setSingleSecret(e.target.value)}
									placeholder={t.secretPlaceholder}
									spellCheck={false}
									autoComplete="off"
									className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 font-mono text-sm outline-none focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/20"
								/>
							</div>
							<div>
								<label htmlFor="totp-label-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">
									{t.labelPlaceholder}
								</label>
								<input
									id="totp-label-input"
									type="text"
									value={singleLabel}
									onChange={e => setSingleLabel(e.target.value)}
									placeholder={t.labelPlaceholder}
									className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-sm outline-none focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/20"
								/>
							</div>
						</div>
					) : (
						<div>
							<label htmlFor="totp-batch-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">
								{t.batchLabel}
							</label>
							<textarea
								id="totp-batch-input"
								rows={4}
								value={batchText}
								onChange={e => setBatchText(e.target.value)}
								placeholder={t.batchPlaceholder}
								spellCheck={false}
								className="w-full rounded-xl border border-border/80 bg-background/80 p-3.5 font-mono text-xs leading-6 outline-none focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary/20"
							/>
						</div>
					)}

					<div className="flex flex-wrap items-center justify-between gap-2">
						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => (mode === "single" ? setSingleSecret(SAMPLE_SINGLE) : setBatchText(SAMPLE_BATCH))}
								className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}
							>
								<Plus className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
								{t.loadSample}
							</button>
							<button
								type="button"
								onClick={() => (mode === "single" ? setSingleSecret("") : setBatchText(""))}
								className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-8 text-xs text-muted-foreground")}
							>
								<Trash2 className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
								{t.clear}
							</button>
						</div>
						<div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
							<span>{t.parsedCount}: {validCount}</span>
							<span>{t.digitsHint}</span>
						</div>
					</div>
				</div>

				{/* Progress bar */}
				<div className="mt-5">
					<div className="mb-1.5 flex items-center justify-between font-mono text-xs">
						<span className={remaining <= 5 ? "text-amber-400" : "text-muted-foreground"}>
							{remaining}{t.refreshIn}
						</span>
						<span className="text-muted-foreground">{progressPct}%</span>
					</div>
					<div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/60">
						<div
							className={cn(
								"h-full rounded-full transition-all duration-700",
								remaining <= 5 ? "bg-amber-400" : "bg-primary"
							)}
							style={{ width: `${progressPct}%` }}
						/>
					</div>
				</div>

				{/* Output cards */}
				<div className="mt-5">
					{entries.length === 0 ? (
						<div className="rounded-xl border border-dashed border-border/80 bg-background/40 px-4 py-8 text-center text-sm text-muted-foreground">
							{t.emptyHint}
						</div>
					) : (
						<div className={cn("grid gap-3", mode === "batch" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1")}>
							{entries.map(entry => {
								const code = codes[entry.id] || "";
								return (
									<div
										key={entry.id}
										data-testid="totp-card"
										className={cn(
											"flex items-center justify-between gap-4 rounded-xl border p-4",
											entry.error ? "border-rose-500/40 bg-rose-500/8" : "border-border/80 bg-background/70"
										)}
									>
										<div className="min-w-0">
											<p className="truncate text-xs font-medium text-muted-foreground">{entry.label}</p>
											{entry.error ? (
												<p className="mt-1 text-xs text-rose-400">{entry.error}</p>
											) : (
												<p
													data-testid="totp-code"
													className={cn(
														"mt-1 font-mono font-semibold tracking-[0.14em] text-foreground",
														mode === "single" ? "text-3xl sm:text-4xl" : "text-2xl"
													)}
												>
													{code ? formatCode(code) : "··· ···"}
												</p>
											)}
										</div>
										{!entry.error && code && (
											<button
												type="button"
												onClick={() => void handleCopy(entry.id, code)}
												className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 shrink-0 px-3 text-xs")}
											>
												{copiedId === entry.id ? (
													<>
														<Check className="mr-1 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
														{t.copied}
													</>
												) : (
													<>
														<Copy className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
														{t.copyCode}
													</>
												)}
											</button>
										)}
									</div>
								);
							})}
						</div>
					)}
				</div>
			</section>

			<ToolResultCta slug="2fa-authenticator" locale={locale} riskDetected={validCount >= 2} />
		</div>
	);
}
