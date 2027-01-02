"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Check, Coins, Copy, RotateCcw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

const CURRENCIES = ["USD", "EUR", "BRL", "CNY", "GBP", "JPY", "RUB", "IDR", "HKD", "SGD"] as const;
type CurrencyCode = (typeof CURRENCIES)[number];

/** Editable static reference rates relative to 1 USD (verify live bank/card FX quotes). */
const DEFAULT_RATES_USD: Record<CurrencyCode, number> = {
	USD: 1,
	EUR: 0.92,
	BRL: 5.8,
	CNY: 7.25,
	GBP: 0.79,
	JPY: 154,
	RUB: 96,
	IDR: 16000,
	HKD: 7.78,
	SGD: 1.34
};

const PRESETS = [10, 50, 100, 500, 1000, 5000];

const CURRENCY_LABELS: Record<CurrencyCode, string> = {
	USD: "US Dollar",
	EUR: "Euro",
	BRL: "Brazilian Real",
	CNY: "Chinese Yuan",
	GBP: "British Pound",
	JPY: "Japanese Yen",
	RUB: "Russian Ruble",
	IDR: "Indonesian Rupiah",
	HKD: "Hong Kong Dollar",
	SGD: "Singapore Dollar"
};

type UiCopy = {
	notice: string;
	amount: string;
	from: string;
	to: string;
	swap: string;
	fee: string;
	customRate: string;
	customRateHint: string;
	resetRates: string;
	presets: string;
	resultLabel: string;
	gross: string;
	feeCost: string;
	netAfterFee: string;
	effectiveRate: string;
	tableTitle: string;
	colCurrency: string;
	colRate: string;
	colGross: string;
	colNet: string;
	copySummary: string;
	copied: string;
};

const UI: Record<Locale, UiCopy> = {
	"zh-cn": {
		notice: "可编辑参考汇率，请以银行/支付渠道实时牌价为准（纯浏览器本地计算，不调用实时银行 API）。",
		amount: "金额",
		from: "源币种",
		to: "目标币种",
		swap: "互换币种",
		fee: "汇损 / 刷卡手续费 (%)",
		customRate: "自定义汇率 (1 源币种 = ? 目标币种)",
		customRateHint: "直接编辑此数值即可覆盖默认参考汇率。",
		resetRates: "恢复参考汇率",
		presets: "快捷金额",
		resultLabel: "换算与汇损结果",
		gross: "参考折算金额",
		feeCost: "预估手续费/汇损",
		netAfterFee: "扣费后实际到账",
		effectiveRate: "含费有效汇率",
		tableTitle: "10 币种参考换算汇总表",
		colCurrency: "币种",
		colRate: "参考汇率 (1 USD)",
		colGross: "折算金额",
		colNet: "扣费后金额",
		copySummary: "复制换算摘要",
		copied: "已复制"
	},
	en: {
		notice: "Editable reference rates only — always verify live bank or card-network quotes before transacting (100% local calculation, no live bank API).",
		amount: "Amount",
		from: "From",
		to: "To",
		swap: "Swap currencies",
		fee: "FX / Card Fee (%)",
		customRate: "Custom rate (1 From = ? To)",
		customRateHint: "Edit this field to override the default reference rate.",
		resetRates: "Reset reference rates",
		presets: "Quick presets",
		resultLabel: "Conversion & FX Fee Breakdown",
		gross: "Reference converted",
		feeCost: "Estimated FX fee",
		netAfterFee: "Net after fee",
		effectiveRate: "Effective rate (after fee)",
		tableTitle: "10-Currency Reference Summary",
		colCurrency: "Currency",
		colRate: "Ref Rate (per 1 USD)",
		colGross: "Gross",
		colNet: "Net after fee",
		copySummary: "Copy summary",
		copied: "Copied"
	},
	ja: {
		notice: "編集可能な参考レートです。実際の決済前に銀行・カード会社の最新レートを確認してください（ローカル計算、リアルタイムAPI非接続）。",
		amount: "金額",
		from: "変換元",
		to: "変換先",
		swap: "通貨を入替",
		fee: "為替・決済手数料 (%)",
		customRate: "カスタムレート (1 変換元 = ? 変換先)",
		customRateHint: "値を変更すると既定の参考レートを上書きできます。",
		resetRates: "参考レートに戻す",
		presets: "クイック金額",
		resultLabel: "換算・手数料の内訳",
		gross: "参考換算額",
		feeCost: "手数料見込額",
		netAfterFee: "手数料控除後",
		effectiveRate: "実効レート",
		tableTitle: "10通貨の参考一覧",
		colCurrency: "通貨",
		colRate: "参考レート (1 USD)",
		colGross: "換算額",
		colNet: "控除後",
		copySummary: "要約をコピー",
		copied: "コピー済"
	},
	ko: {
		notice: "편집 가능한 참고 환율입니다. 실제 결제 전 은행이나 카드사 실시간 환율을 확인하세요(100% 브라우저 로컬 계산).",
		amount: "금액",
		from: "기준 통화",
		to: "대상 통화",
		swap: "통화 바꾸기",
		fee: "환전 / 카드 수수료 (%)",
		customRate: "사용자 환율 (1 기준 = ? 대상)",
		customRateHint: "값을 직접 입력해 기본 참고 환율을 덮어쓸 수 있습니다.",
		resetRates: "참고 환율 초기화",
		presets: "빠른 금액",
		resultLabel: "환산 및 수수료 결과",
		gross: "참고 환산액",
		feeCost: "예상 수수료",
		netAfterFee: "수수료 차감 후",
		effectiveRate: "실효 환율",
		tableTitle: "10개 통화 참고 요약표",
		colCurrency: "통화",
		colRate: "참고 환율 (1 USD)",
		colGross: "환산액",
		colNet: "차감 후",
		copySummary: "요약 복사",
		copied: "복사됨"
	},
	es: {
		notice: "Tipos de cambio de referencia editables: verifica siempre la cotización en vivo de tu banco o proveedor de pagos (cálculo 100% local).",
		amount: "Importe",
		from: "De",
		to: "A",
		swap: "Intercambiar divisas",
		fee: "Comisión / FX (%)",
		customRate: "Tipo personalizado (1 Origen = ? Destino)",
		customRateHint: "Edita este valor para sustituir el tipo de referencia.",
		resetRates: "Restablecer tipos",
		presets: "Importes rápidos",
		resultLabel: "Resumen de conversión y comisiones",
		gross: "Convertido (referencia)",
		feeCost: "Comisión estimada",
		netAfterFee: "Neto tras comisión",
		effectiveRate: "Tipo efectivo",
		tableTitle: "Resumen de 10 divisas de referencia",
		colCurrency: "Divisa",
		colRate: "Tipo ref. (1 USD)",
		colGross: "Bruto",
		colNet: "Neto",
		copySummary: "Copiar resumen",
		copied: "Copiado"
	},
	pt: {
		notice: "Taxas de referência editáveis — consulte sempre a cotação real do banco ou cartão antes de pagar (cálculo 100% local, sem API bancária).",
		amount: "Valor",
		from: "De",
		to: "Para",
		swap: "Inverter moedas",
		fee: "Spread / taxa (%)",
		customRate: "Taxa personalizada (1 De = ? Para)",
		customRateHint: "Edite este campo para substituir a taxa de referência.",
		resetRates: "Restaurar taxas",
		presets: "Valores rápidos",
		resultLabel: "Conversão e impacto de taxas",
		gross: "Valor de referência",
		feeCost: "Custo estimado da taxa",
		netAfterFee: "Líquido após taxa",
		effectiveRate: "Taxa efetiva",
		tableTitle: "Resumo de referência em 10 moedas",
		colCurrency: "Moeda",
		colRate: "Taxa ref. (1 USD)",
		colGross: "Bruto",
		colNet: "Líquido",
		copySummary: "Copiar resumo",
		copied: "Copiado"
	},
	ru: {
		notice: "Редактируемые ориентировочные курсы — перед оплатой всегда проверяйте реальный курс банка или платёжного сервиса (100% локальный расчёт).",
		amount: "Сумма",
		from: "Из",
		to: "В",
		swap: "Поменять валюты",
		fee: "Комиссия / спред (%)",
		customRate: "Свой курс (1 Из = ? В)",
		customRateHint: "Измените значение, чтобы задать собственный ориентир.",
		resetRates: "Сбросить курсы",
		presets: "Быстрые суммы",
		resultLabel: "Расчёт конвертации и комиссии",
		gross: "По ориентировочному курсу",
		feeCost: "Оценка комиссии",
		netAfterFee: "Итого после комиссии",
		effectiveRate: "Эффективный курс",
		tableTitle: "Сводка по 10 валютам",
		colCurrency: "Валюта",
		colRate: "Курс (1 USD)",
		colGross: "Без комиссии",
		colNet: "После комиссии",
		copySummary: "Копировать сводку",
		copied: "Скопировано"
	}
};

function fmt(value: number, currency: CurrencyCode): string {
	const digits = currency === "JPY" || currency === "IDR" ? 0 : 2;
	if (!Number.isFinite(value)) return "0.00";
	return new Intl.NumberFormat("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(value);
}

function fmtRate(value: number): string {
	if (!Number.isFinite(value) || value <= 0) return "0";
	if (value >= 100) return value.toFixed(2);
	if (value >= 1) return value.toFixed(4);
	return value.toFixed(6);
}

export function CurrencyConverterLab({ locale = "en" }: { locale?: Locale }) {
	const t = UI[locale] ?? UI.en;
	const [amountStr, setAmountStr] = useState("100");
	const [from, setFrom] = useState<CurrencyCode>("USD");
	const [to, setTo] = useState<CurrencyCode>("BRL");
	const [feeStr, setFeeStr] = useState("0");
	const [rates, setRates] = useState<Record<CurrencyCode, number>>(() => ({ ...DEFAULT_RATES_USD }));
	const [overrideStr, setOverrideStr] = useState<string>("");
	const [copied, setCopied] = useState(false);

	const amount = Math.max(0, Number.parseFloat(amountStr) || 0);
	const feePct = Math.min(50, Math.max(0, Number.parseFloat(feeStr) || 0));

	const derivedPairRate = useMemo(() => {
		const f = rates[from] || 1;
		const dest = rates[to] || 1;
		return dest / f;
	}, [rates, from, to]);

	const activePairRate = useMemo(() => {
		const parsed = Number.parseFloat(overrideStr);
		return Number.isFinite(parsed) && parsed > 0 ? parsed : derivedPairRate;
	}, [overrideStr, derivedPairRate]);

	const gross = amount * activePairRate;
	const feeAmount = gross * (feePct / 100);
	const net = gross - feeAmount;
	const effectiveRate = amount > 0 ? net / amount : activePairRate * (1 - feePct / 100);

	const rows = useMemo(() => {
		const fromUsd = rates[from] || 1;
		return CURRENCIES.map(code => {
			const rate = code === to && overrideStr.trim() !== "" && Number.parseFloat(overrideStr) > 0
				? Number.parseFloat(overrideStr)
				: (rates[code] || 1) / fromUsd;
			const g = amount * rate;
			const n = g * (1 - feePct / 100);
			return { code, usdRate: rates[code], pairRate: rate, gross: g, net: n };
		});
	}, [amount, feePct, from, to, rates, overrideStr]);

	function handleSwap() {
		const prevFrom = from;
		const prevTo = to;
		setFrom(prevTo);
		setTo(prevFrom);
		setOverrideStr("");
		trackToolRun("currency-converter", locale);
	}

	function handleCustomRateChange(val: string) {
		setOverrideStr(val);
		const parsed = Number.parseFloat(val);
		if (Number.isFinite(parsed) && parsed > 0 && from !== to) {
			setRates(prev => ({
				...prev,
				[to]: Number(((prev[from] || 1) * parsed).toFixed(6))
			}));
		}
	}

	function handleReset() {
		setRates({ ...DEFAULT_RATES_USD });
		setOverrideStr("");
		setFeeStr("0");
		trackToolRun("currency-converter", locale);
	}

	async function handleCopySummary() {
		const lines = [
			`BrowserHub Currency Converter (Editable Reference Rates)`,
			`${fmt(amount, from)} ${from} -> ${to} | FX Fee: ${feePct}%`,
			`${t.gross}: ${fmt(gross, to)} ${to}`,
			`${t.feeCost}: ${fmt(feeAmount, to)} ${to}`,
			`${t.netAfterFee}: ${fmt(net, to)} ${to}`,
			`${t.effectiveRate}: 1 ${from} = ${fmtRate(effectiveRate)} ${to}`,
			"",
			...rows.map(r => `${r.code}: ${fmt(r.gross, r.code)} (${t.netAfterFee}: ${fmt(r.net, r.code)})`),
			"",
			t.notice
		].join("\n");
		try {
			await navigator.clipboard.writeText(lines);
		} catch {
			const el = document.createElement("textarea");
			el.value = lines;
			el.style.position = "fixed";
			el.style.opacity = "0";
			document.body.appendChild(el);
			el.select();
			document.execCommand("copy");
			document.body.removeChild(el);
		}
		trackCopyToolOutput("currency-converter", "summary", locale);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2000);
	}

	return (
		<div className="space-y-5" data-lab="currency-converter">
			<div className="flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3 text-xs leading-6 text-foreground/90">
				<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
				<span>{t.notice}</span>
			</div>

			<div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
				<div className="space-y-4 rounded-xl border bg-card p-5">
					<div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
						<label className="block space-y-1.5">
							<span className="text-xs font-medium text-muted-foreground">{t.from}</span>
							<select
								data-fx-from
								value={from}
								onChange={e => { setFrom(e.target.value as CurrencyCode); setOverrideStr(""); }}
								className="h-10 w-full rounded-lg border bg-background px-3 text-sm font-medium outline-none focus-visible:border-primary"
							>
								{CURRENCIES.map(c => <option key={c} value={c}>{c} — {CURRENCY_LABELS[c]}</option>)}
							</select>
						</label>

						<button
							type="button"
							data-fx-swap
							onClick={handleSwap}
							aria-label={t.swap}
							title={t.swap}
							className="inline-flex h-10 w-10 items-center justify-center rounded-lg border bg-background text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
						>
							<ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
						</button>

						<label className="block space-y-1.5">
							<span className="text-xs font-medium text-muted-foreground">{t.to}</span>
							<select
								data-fx-to
								value={to}
								onChange={e => { setTo(e.target.value as CurrencyCode); setOverrideStr(""); }}
								className="h-10 w-full rounded-lg border bg-background px-3 text-sm font-medium outline-none focus-visible:border-primary"
							>
								{CURRENCIES.map(c => <option key={c} value={c}>{c} — {CURRENCY_LABELS[c]}</option>)}
							</select>
						</label>
					</div>

					<div className="grid gap-3 sm:grid-cols-2">
						<label className="block space-y-1.5">
							<span className="text-xs font-medium text-muted-foreground">{t.amount} ({from})</span>
							<input
								data-fx-amount
								type="number"
								min="0"
								step="any"
								value={amountStr}
								onChange={e => setAmountStr(e.target.value)}
								className="h-10 w-full rounded-lg border bg-background px-3 font-mono text-sm outline-none focus-visible:border-primary"
							/>
						</label>

						<label className="block space-y-1.5">
							<span className="text-xs font-medium text-muted-foreground">{t.fee}</span>
							<input
								data-fx-fee
								type="number"
								min="0"
								max="50"
								step="0.1"
								value={feeStr}
								onChange={e => setFeeStr(e.target.value)}
								className="h-10 w-full rounded-lg border bg-background px-3 font-mono text-sm outline-none focus-visible:border-primary"
							/>
						</label>
					</div>

					<div>
						<span className="text-xs font-medium text-muted-foreground">{t.presets}</span>
						<div className="mt-2 flex flex-wrap gap-2">
							{PRESETS.map(p => (
								<button
									key={p}
									type="button"
									onClick={() => setAmountStr(String(p))}
									className={cn(
										"rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
										amount === p ? "border-primary bg-primary/10 font-semibold text-primary" : "bg-background hover:border-primary/40"
									)}
								>
									{p.toLocaleString("en-US")}
								</button>
							))}
						</div>
					</div>

					<div className="border-t pt-4">
						<div className="flex flex-wrap items-end justify-between gap-3">
							<label className="min-w-0 flex-1 space-y-1.5">
								<span className="text-xs font-medium text-muted-foreground">{t.customRate}</span>
								<input
									data-fx-custom-rate
									type="number"
									min="0"
									step="any"
									placeholder={fmtRate(derivedPairRate)}
									value={overrideStr}
									onChange={e => handleCustomRateChange(e.target.value)}
									className="h-10 w-full rounded-lg border bg-background px-3 font-mono text-sm outline-none focus-visible:border-primary"
								/>
							</label>
							<button
								type="button"
								data-fx-reset
								onClick={handleReset}
								className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border bg-background px-3 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
							>
								<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
								{t.resetRates}
							</button>
						</div>
						<p className="mt-1.5 text-[11px] text-muted-foreground">{t.customRateHint}</p>
					</div>
				</div>

				<div className="flex flex-col justify-between gap-4 rounded-xl border border-primary/30 bg-card p-5">
					<div>
						<div className="flex items-center gap-2">
							<Coins className="h-4 w-4 text-primary" aria-hidden="true" />
							<h2 className="text-sm font-semibold">{t.resultLabel}</h2>
						</div>
						<p className="mt-4 font-mono text-3xl font-semibold tracking-tight text-foreground" data-fx-net>
							{fmt(net, to)} <span className="text-lg font-medium text-primary">{to}</span>
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{t.netAfterFee} ({fmt(amount, from)} {from})
						</p>
						<dl className="mt-5 space-y-2.5 border-t pt-4 text-sm">
							<div className="flex items-center justify-between gap-3">
								<dt className="text-muted-foreground">{t.gross}</dt>
								<dd className="font-mono font-medium" data-fx-gross>{fmt(gross, to)} {to}</dd>
							</div>
							<div className="flex items-center justify-between gap-3">
								<dt className="text-muted-foreground">{t.feeCost} ({feePct}%)</dt>
								<dd className="font-mono font-medium text-amber-600 dark:text-amber-400" data-fx-fee-cost>-{fmt(feeAmount, to)} {to}</dd>
							</div>
							<div className="flex items-center justify-between gap-3">
								<dt className="text-muted-foreground">{t.effectiveRate}</dt>
								<dd className="font-mono text-xs" data-fx-eff-rate>1 {from} = {fmtRate(effectiveRate)} {to}</dd>
							</div>
						</dl>
					</div>

					<button
						type="button"
						data-fx-copy
						onClick={handleCopySummary}
						className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/[0.08] px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/15"
					>
						{copied ? <Check className="h-4 w-4 text-success" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
						<span>{copied ? t.copied : t.copySummary}</span>
					</button>
				</div>
			</div>

			<div className="rounded-xl border bg-card">
				<div className="border-b px-5 py-3.5">
					<h2 className="text-sm font-semibold">{t.tableTitle}</h2>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full min-w-[560px] text-sm">
						<thead>
							<tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
								<th className="px-4 py-2.5">{t.colCurrency}</th>
								<th className="px-4 py-2.5 text-right">{t.colRate}</th>
								<th className="px-4 py-2.5 text-right">{t.colGross}</th>
								<th className="px-4 py-2.5 text-right">{t.colNet}</th>
							</tr>
						</thead>
						<tbody className="divide-y font-mono text-xs">
							{rows.map(row => (
								<tr key={row.code} className={cn(row.code === to && "bg-primary/[0.05]")}>
									<td className="px-4 py-2.5 font-sans">
										<span className="font-mono font-semibold">{row.code}</span>{" "}
										<span className="text-muted-foreground">{CURRENCY_LABELS[row.code]}</span>
									</td>
									<td className="px-4 py-2.5 text-right text-muted-foreground">{fmtRate(row.usdRate)}</td>
									<td className="px-4 py-2.5 text-right">{fmt(row.gross, row.code)}</td>
									<td className="px-4 py-2.5 text-right font-semibold">{fmt(row.net, row.code)}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<ToolResultCta slug="currency-converter" locale={locale} riskDetected={false} />
		</div>
	);
}
