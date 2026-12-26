"use client";

import { Check, Minus } from "lucide-react";
import type { Locale } from "@/lib/locale-ui";
import { WorkbenchLab } from "./workbench-lab";

type Row = {
	feature: Record<Locale, string>;
	hub: Record<Locale, string>;
	bs: Record<Locale, string>;
	hubAdv?: boolean;
};

const L = (zh: string, en: string, ja: string, ko: string, es: string, pt: string, ru: string): Record<Locale, string> => ({
	"zh-cn": zh, en, ja, ko, es, pt, ru
});

const ROWS: Row[] = [
	{
		feature: L("登录与费用", "Login & cost", "ログイン・料金", "로그인 및 비용", "Acceso y coste", "Login e custo", "Вход и цена"),
		hub: L("免登录全免费", "Free, no login", "無料・ログイン不要", "무료, 로그인 불필요", "Gratis, sin registro", "Grátis, sem login", "Бесплатно, без входа"),
		bs: L("网页免费（无账号）", "Free web check", "無料チェック", "무료 웹 검사", "Prueba web gratuita", "Teste web grátis", "Бесплатная проверка")
	},
	{
		feature: L("IP 纯净度数据源", "IP purity data sources", "IP 純度データ", "IP 순수도 출처", "Fuentes de pureza IP", "Fontes de pureza IP", "Источники чистоты IP"),
		hub: L("11 套公开离线库透明可查", "11 disclosed public offline DBs", "11種の公開オフラインDB", "11개 공개 오프라인 DB", "11 bases públicas transparentes", "11 bases públicas transparentes", "11 открытых оффлайн-баз"),
		bs: L("私有黑盒评分", "Proprietary score", "独自スコア", "자체 비공개 점수", "Puntuación propia", "Score proprietário", "Закрытая оценка"),
		hubAdv: true
	},
	{
		feature: L("跨线程隔离矩阵", "Window/Worker/Iframe matrix", "5コンテキスト比較", "5개 컨텍스트 매트릭스", "Matriz de 5 contextos", "Matriz de 5 contextos", "Матрица 5 контекстов"),
		hub: L("内置 5 上下文实测对比", "Built-in 5-context live diff", "内蔵・即時比較", "내장 실시간 비교", "Incluida en vivo", "Incluída ao vivo", "Встроена онлайн"),
		bs: L("需自行分项排查", "Manual / partial", "個別確認が必要", "개별 확인 필요", "Revisión parcial", "Checagem parcial", "Частичная проверка"),
		hubAdv: true
	},
	{
		feature: L("批量运维工具套件", "Bundled ops tools", "同梱運用ツール", "함께 제공되는 도구", "Herramientas extra", "Ferramentas extras", "Встроенные утилиты"),
		hub: L("2FA 批量 / 代理转换 / Cookie / JA4 / 测速", "2FA batch, proxy CSV, cookie, JA4 & speed", "2FA・プロキシ・Cookie・JA4", "2FA·프록시·쿠키·JA4", "2FA, proxy CSV, cookie y JA4", "2FA, proxy CSV, cookie e JA4", "2FA, прокси CSV, cookie и JA4"),
		bs: L("基础单条工具为主", "Single-item utilities", "単体ツール中心", "단일 도구 위주", "Utilidades individuales", "Utilitários simples", "Одиночные утилиты"),
		hubAdv: true
	},
	{
		feature: L("报告导出与零上传", "Report export & privacy", "レポート出力・送信なし", "리포트 내보내기 및 보안", "Exportación y privacidad", "Exportação e privacidade", "Экспорт и приватность"),
		hub: L("一键复制 MD / 下载 JSON（no-store）", "MD copy & JSON download (no-store)", "MD/JSON出力・履歴なし", "MD/JSON 저장 · 기록 없음", "MD/JSON local (no-store)", "MD/JSON local (no-store)", "MD/JSON локально (no-store)"),
		bs: L("网页展示为主", "Web view primary", "Web表示中心", "웹 화면 중심", "Vista web principal", "Visualização web", "В основном веб-просмотр"),
		hubAdv: true
	}
];

const HEADINGS: Record<Locale, { title: string; colFeature: string; colHub: string; colBs: string; note: string }> = {
	"zh-cn": {
		title: "BrowserHub 8 合 1 实验室 vs BrowserScan 诚实对比",
		colFeature: "对比维度",
		colHub: "BrowserHub（本页）",
		colBs: "BrowserScan（参考）",
		note: "说明：以上对比基于公开页面可见能力，BrowserScan 仍是不错的参考工具；建议在重要环境上线前交叉核验。"
	},
	en: {
		title: "BrowserHub 8-in-1 Live Lab vs BrowserScan (Honest Comparison)",
		colFeature: "Capability",
		colHub: "BrowserHub (This Page)",
		colBs: "BrowserScan (Reference)",
		note: "Note: Comparison reflects publicly visible capabilities. BrowserScan remains a solid reference — cross-check important profiles across both."
	},
	ja: {
		title: "BrowserHub 8-in-1 ラボ vs BrowserScan 比較",
		colFeature: "比較項目",
		colHub: "BrowserHub（本ページ）",
		colBs: "BrowserScan（参考）",
		note: "注記：公開機能に基づく比較です。重要な環境は複数サイトで相互確認してください。"
	},
	ko: {
		title: "BrowserHub 8-in-1 랩 vs BrowserScan 비교",
		colFeature: "비교 항목",
		colHub: "BrowserHub (현재 페이지)",
		colBs: "BrowserScan (참고)",
		note: "안내: 공개된 기능 기준 비교이며 중요 프로필은 두 도구를 교차 확인하는 것을 권장합니다."
	},
	es: {
		title: "BrowserHub 8-en-1 vs BrowserScan (comparativa honesta)",
		colFeature: "Capacidad",
		colHub: "BrowserHub (esta página)",
		colBs: "BrowserScan (referencia)",
		note: "Nota: comparativa basada en funciones públicas visibles; cruza resultados entre ambas herramientas."
	},
	pt: {
		title: "BrowserHub 8-em-1 vs BrowserScan (comparativo honesto)",
		colFeature: "Recurso",
		colHub: "BrowserHub (esta página)",
		colBs: "BrowserScan (referência)",
		note: "Aviso: comparativo baseado em recursos públicos; recomendamos validação cruzada."
	},
	ru: {
		title: "BrowserHub 8-в-1 против BrowserScan (честное сравнение)",
		colFeature: "Параметр",
		colHub: "BrowserHub (эта страница)",
		colBs: "BrowserScan (ориентир)",
		note: "Примечание: сравнение основано на публично видимых функциях; перепроверяйте важные профили в обоих сервисах."
	}
};

export function BrowserscanAlternativeLab({ locale = "en" }: { locale?: Locale }) {
	const h = HEADINGS[locale] ?? HEADINGS.en;
	return (
		<div className="space-y-6" data-lab="browserscan-alternative">
			<WorkbenchLab locale={locale} defaultTab="overview" standaloneSlug="browserscan-alternative" />

			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<h2 className="mb-4 text-base font-semibold tracking-tight">{h.title}</h2>
				<div className="overflow-x-auto rounded-xl border border-border/80">
					<table className="w-full min-w-[560px] text-left text-xs">
						<thead className="border-b border-border/70 bg-muted/40 font-mono text-[11px] text-muted-foreground uppercase">
							<tr>
								<th className="px-4 py-3">{h.colFeature}</th>
								<th className="px-4 py-3 text-primary">{h.colHub}</th>
								<th className="px-4 py-3">{h.colBs}</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border/60">
							{ROWS.map((row, idx) => (
								<tr key={idx} className="bg-background/40">
									<td className="px-4 py-3 font-medium text-foreground">{row.feature[locale] ?? row.feature.en}</td>
									<td className="px-4 py-3 text-foreground">
										<span className="inline-flex items-center gap-1.5">
											<Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
											{row.hub[locale] ?? row.hub.en}
										</span>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										<span className="inline-flex items-center gap-1.5">
											{row.hubAdv ? <Minus className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" aria-hidden="true" /> : <Check className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden="true" />}
											{row.bs[locale] ?? row.bs.en}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="mt-3 text-[11px] leading-5 text-muted-foreground/85">{h.note}</p>
			</section>
		</div>
	);
}
