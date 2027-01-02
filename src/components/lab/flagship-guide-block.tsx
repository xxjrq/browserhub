import Link from "next/link";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { localePath, type Locale } from "@/lib/locale-ui";

type CopyBundle = {
	eyebrow: string;
	heading: string;
	intro: string;
	cols: [string, string, string];
	rows: Array<[string, string, string]>;
	pipelineHeading: string;
	steps: string[];
	workerNote: string;
	linksHeading: string;
	easybrLabel: string;
	disclosure: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		eyebrow: "2027 实战排查指南",
		heading: "BrowserScan / CreepJS / Pixelscan 测什么？5 分钟定位环境异常",
		intro: "不同检测站点侧重不同信号维度，切勿只看单一百分比。以下为公开功能维度对比（不含虚构竞品评分或价格）：",
		cols: ["工具", "核心检测侧重", "典型盲区与配合建议"],
		rows: [
			["BrowserScan", "出口 IP、时区/语言、WebRTC 与表层指纹汇总", "建议配合 Worker 一致性与专项 DNS 泄漏检测复核"],
			["CreepJS", "JS 原型篡改测谎、跨线程 Worker 与高熵值分析", "偏重底层指纹取证，建议配合 IP 归属与网速延迟排查"],
			["Pixelscan", "常见浏览器一致性与代理/时区表面异常提示", "建议结合多源离线 IP 库与真实 HTTP 请求头交叉验证"],
			["BrowserHub 实验室", "11 套离线库 IP、5 上下文矩阵、12 项 CDP 与可复制报告", "免登录零上传，覆盖从网络层到渲染/自动化层的完整排查"]
		],
		pipelineHeading: "5 分钟标准排错流水线（按顺序排除干扰）",
		steps: [
			"第 1 分钟：用 IPCheck 核对出口 IP、ASN、IP 时区与 Intl 时区/语言是否一致。",
			"第 2 分钟：依次运行 WebRTC 与 DNS 泄漏检测，确认无 IPv6 双栈旁路或本地 DNS 暴露。",
			"第 3 分钟：运行网速与延迟测试（Speed Test），排除高抖动或超时导致挑战循环。",
			"第 4 分钟：核对主线程与 Worker 的 Sec-CH-UA / User-Agent / WebGL 参数是否漂移。",
			"第 5 分钟：记录基线 JSON 报告；需要长期隔离时，使用原生独立环境而非叠加多种随机噪点插件。"
		],
		workerNote: "常见误报根因：很多浏览器扩展只改写了主线程 window.navigator 或 JS UA 字符串，却漏改 DedicatedWorker / ServiceWorker 与 HTTP Sec-CH-UA 高熵头，导致跨上下文对比立刻暴露矛盾。",
		linksHeading: "联动全套 2027 免费诊断工具",
		easybrLabel: "EasyBR 免费隔离环境",
		disclosure: "说明：EasyBR 为 BrowserHub 关联产品。上表仅作公开功能维度对照，不含未经核验的竞品评分或报价。"
	},
	en: {
		eyebrow: "2027 Field Guide",
		heading: "BrowserScan vs CreepJS vs Pixelscan: 5-Minute Triage Pipeline",
		intro: "Each checker emphasizes different layers of the browser stack. Never rely on a single percentage score alone (no fabricated competitor scores or pricing below):",
		cols: ["Tool", "Primary Focus", "Suggested Follow-Up"],
		rows: [
			["BrowserScan", "Exit IP, timezone/language, WebRTC, and surface fingerprint summary", "Pair with Worker parity checks and a dedicated DNS leak test"],
			["CreepJS", "JS prototype lie detection, Worker vs Window parity, and entropy signals", "Strong at forensics; combine with IP/ASN checks and RTT diagnostics"],
			["Pixelscan", "High-level consistency checks and surface proxy/timezone mismatches", "Cross-check with disclosed offline IP databases and raw HTTP headers"],
			["BrowserHub Lab", "11 offline IP DBs, 5-context matrix, 12 CDP probes, and copyable reports", "Zero-login, zero-upload triage from network layer to runtime APIs"]
		],
		pipelineHeading: "5-Minute Triage Pipeline (Change One Variable at a Time)",
		steps: [
			"Minute 1: Open IPCheck to confirm exit IP, ASN, IP timezone vs Intl timezone, and language parity.",
			"Minute 2: Run WebRTC Leak Test and DNS Leak Test to rule out IPv6 dual-stack or local resolver bypass.",
			"Minute 3: Run Speed Test to catch high jitter or packet loss causing repeated challenge loops.",
			"Minute 4: Compare main-thread vs Worker Sec-CH-UA, User-Agent, and WebGL strings for drift.",
			"Minute 5: Save a JSON baseline; prefer clean isolated profiles over stacking random noise extensions."
		],
		workerNote: "Why Worker vs Sec-CH-UA mismatches trigger alerts: JS-only spoofing extensions frequently patch window.navigator on the main thread while leaving DedicatedWorker, ServiceWorker, or HTTP Sec-CH-UA Client Hints untouched.",
		linksHeading: "Jump to Specialized 2027 Free Tools",
		easybrLabel: "EasyBR Free Profiles",
		disclosure: "Disclosure: EasyBR is a related product of BrowserHub. The table compares public capability areas only — zero invented vendor scores or prices."
	},
	ja: {
		eyebrow: "2027 実践ガイド",
		heading: "BrowserScan / CreepJS / Pixelscan の違いと 5 分チェック手順",
		intro: "各診断サイトは重視する層が異なります。単一のスコアだけで判断せず、以下の役割分担で確認してください（架空の競合スコア・価格なし）：",
		cols: ["ツール", "主な確認領域", "併用おすすめ"],
		rows: [
			["BrowserScan", "出口 IP、タイムゾーン/言語、WebRTC と表層指紋", "Worker 整合性と専用 DNS リーク検査を併用"],
			["CreepJS", "JS プロトタイプ改ざん検知と Worker 整合性", "IP/ASN 確認と RTT 遅延チェックを併用"],
			["Pixelscan", "表面的な一貫性とプロキシ/タイムゾーンのズレ検出", "オフライン IP DB と HTTP ヘッダー確認を併用"],
			["BrowserHub ラボ", "11 種オフライン IP DB・5 コンテキスト比較・12 種 CDP 検査", "登録不要・送信なしでネットワークからランタイムまで確認"]
		],
		pipelineHeading: "5 分トラブル切り分け手順",
		steps: [
			"1 分目：IPCheck で出口 IP、ASN、タイムゾーンと言語の一致を確認。",
			"2 分目：WebRTC / DNS リーク検査で IPv6 漏れやローカル DNS を除外。",
			"3 分目：速度テストで高ジッターやタイムアウトを除外。",
			"4 分目：メインスレッドと Worker の Sec-CH-UA / WebGL 差を確認。",
			"5 分目：JSON を記録し、ランダムノイズ拡張の重ねがけを避ける。"
		],
		workerNote: "誤検知・警告の原因：JS 拡張がメインスレッドのみ書き換え、Worker や HTTP Sec-CH-UA を放置すると即座に矛盾が露呈します。",
		linksHeading: "関連する無料診断ツール",
		easybrLabel: "EasyBR 無料環境",
		disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
	},
	ko: {
		eyebrow: "2027 실전 가이드",
		heading: "BrowserScan / CreepJS / Pixelscan 차이 및 5분 점검 순서",
		intro: "도구마다 측정 계층이 다릅니다. 단일 점수만 보지 말고 아래 역할 분담에 따라 점검하세요(가상 점수·가격 없음):",
		cols: ["도구", "주요 측정 영역", "함께 사용할 검사"],
		rows: [
			["BrowserScan", "출구 IP, 시간대/언어, WebRTC 및 표면 핑거프린트", "Worker 일관성 및 DNS 누출 테스트 병행"],
			["CreepJS", "JS 프로토타입 변조 탐지 및 Worker 비교", "IP/ASN 점검 및 RTT 속도 테스트 병행"],
			["Pixelscan", "표면 일관성 및 프록시/시간대 불일치 확인", "오프라인 IP DB 및 HTTP 헤더와 교차 검증"],
			["BrowserHub 랩", "11개 오프라인 IP DB·5개 컨텍스트 매트릭스·12개 CDP 점검", "로그인 없이 네트워크부터 런타임까지 한 번에 진단"]
		],
		pipelineHeading: "5분 표준 점검 파이프라인",
		steps: [
			"1분: IPCheck에서 IP, ASN, 시간대 및 언어 일치를 확인합니다.",
			"2분: WebRTC 및 DNS 누출 테스트로 IPv6 우회를 배제합니다.",
			"3분: 속도 테스트(Speed Test)로 높은 지터와 오류를 확인합니다.",
			"4분: 메인 스레드와 Worker의 Sec-CH-UA / WebGL 차이를 점검합니다.",
			"5분: JSON 기준값을 저장하고 무작위 노이즈 확장 중첩을 피합니다."
		],
		workerNote: "자주 발생하는 불일치 원인: JS 확장이 메인 스레드만 수정하고 Worker와 HTTP Sec-CH-UA 헤더를 그대로 두면 즉시 모순이 드러납니다.",
		linksHeading: "연관 무료 진단 도구",
		easybrLabel: "EasyBR 무료 프로필",
		disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
	},
	es: {
		eyebrow: "Guía práctica 2027",
		heading: "BrowserScan vs CreepJS vs Pixelscan: diagnóstico en 5 minutos",
		intro: "Cada herramienta evalúa capas distintas. No te bases en un único porcentaje (sin puntuaciones ni precios inventados de terceros):",
		cols: ["Herramienta", "Enfoque principal", "Complemento recomendado"],
		rows: [
			["BrowserScan", "IP de salida, zona horaria, idioma, WebRTC y resumen superficial", "Combina con coherencia de Worker y test de fuga DNS"],
			["CreepJS", "Detección de manipulaciones JS y paridad Worker/Window", "Combina con IP/ASN y prueba de latencia RTT"],
			["Pixelscan", "Consistencia general y desajustes visibles de proxy/hora", "Contrasta con bases IP offline y cabeceras HTTP reales"],
			["BrowserHub Lab", "11 bases IP offline, matriz de 5 contextos, 12 pruebas CDP", "Sin registro ni subida de datos, de la red al navegador"]
		],
		pipelineHeading: "Flujo de diagnóstico de 5 minutos",
		steps: [
			"Minuto 1: Revisa IPCheck para alinear IP, ASN, zona horaria e idioma.",
			"Minuto 2: Ejecuta WebRTC y DNS Leak Test para descartar fugas IPv6.",
			"Minuto 3: Corre Speed Test para descartar jitter alto o timeouts.",
			"Minuto 4: Compara Sec-CH-UA y WebGL entre el hilo principal y Worker.",
			"Minuto 5: Guarda un JSON base y evita acumular extensiones de ruido aleatorio."
		],
		workerNote: "Por qué falla Worker vs Sec-CH-UA: las extensiones JS suelen parchear solo window.navigator y olvidan DedicatedWorker, ServiceWorker y las cabeceras HTTP Client Hints.",
		linksHeading: "Herramientas gratuitas relacionadas",
		easybrLabel: "EasyBR gratis",
		disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
	},
	pt: {
		eyebrow: "Guia prático 2027",
		heading: "BrowserScan vs CreepJS vs Pixelscan: diagnóstico em 5 minutos",
		intro: "Cada ferramenta testa camadas diferentes do navegador. Não confie em uma única porcentagem isolada (sem notas ou preços inventados de concorrentes):",
		cols: ["Ferramenta", "Foco principal", "Complemento recomendado"],
		rows: [
			["BrowserScan", "IP de saída, fuso horário, idioma, WebRTC e resumo superficial", "Combine com consistência de Worker e teste DNS dedicado"],
			["CreepJS", "Detecção de alterações em protótipos JS e paridade Worker/Window", "Combine com checagem de IP/ASN e teste de RTT/jitter"],
			["Pixelscan", "Consistência geral e conflitos visíveis de proxy/fuso horário", "Cruze com bases IP offline e cabeçalhos HTTP reais"],
			["BrowserHub Lab", "11 bases IP offline, matriz de 5 contextos e 12 testes CDP", "Sem login e sem envio de dados, da rede ao runtime"]
		],
		pipelineHeading: "Roteiro de diagnóstico em 5 minutos",
		steps: [
			"Minuto 1: Abra o IPCheck e valide IP, ASN, fuso horário e idioma.",
			"Minuto 2: Execute WebRTC e DNS Leak Test para descartar vazamento IPv6.",
			"Minuto 3: Rode o Speed Test para identificar jitter alto ou falhas.",
			"Minuto 4: Compare Sec-CH-UA e WebGL entre janela principal e Worker.",
			"Minuto 5: Salve o JSON base e evite empilhar extensões de ruído aleatório."
		],
		workerNote: "Causa comum de alerta: extensões JS frequentemente alteram apenas o window.navigator na aba principal, mas esquecem DedicatedWorker, ServiceWorker e os cabeçalhos HTTP Sec-CH-UA.",
		linksHeading: "Ferramentas gratuitas 2027 relacionadas",
		easybrLabel: "EasyBR grátis",
		disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
	},
	ru: {
		eyebrow: "Практический гайд 2027",
		heading: "BrowserScan vs CreepJS vs Pixelscan: диагностика за 5 минут",
		intro: "Каждый инструмент проверяет свой слой браузера. Не ориентируйтесь только на один процент (без выдуманных оценок и цен конкурентов):",
		cols: ["Инструмент", "Основной фокус", "Чем дополнить"],
		rows: [
			["BrowserScan", "Внешний IP, часовой пояс, язык, WebRTC и базовая сводка", "Дополните сверкой Worker и отдельным тестом утечек DNS"],
			["CreepJS", "Выявление подмены JS-прототипов и расхождений Worker/Window", "Дополните проверкой IP/ASN и тестом задержки RTT"],
			["Pixelscan", "Общая согласованность и видимые конфликты прокси/времени", "Сверьте с офлайн-базами IP и реальными HTTP-заголовками"],
			["BrowserHub Lab", "11 офлайн-баз IP, матрица 5 контекстов и 12 проверок CDP", "Без регистрации и сохранения логов, от сети до JS-рантайма"]
		],
		pipelineHeading: "План диагностики за 5 минут",
		steps: [
			"Минута 1: Откройте IPCheck и сверьте IP, ASN, часовой пояс и язык.",
			"Минута 2: Пройдите тесты WebRTC и DNS для исключения утечек IPv6.",
			"Минута 3: Запустите Speed Test для проверки джиттера и ошибок.",
			"Минута 4: Сверьте Sec-CH-UA и WebGL в основном потоке и Worker.",
			"Минута 5: Сохраните базовый JSON и не накладывайте расширения со случайным шумом."
		],
		workerNote: "Частая причина ложных срабатываний: JS-расширения часто правят только window.navigator, оставляя без изменений DedicatedWorker, ServiceWorker и HTTP-заголовки Sec-CH-UA.",
		linksHeading: "Связанные бесплатные инструменты 2027",
		easybrLabel: "EasyBR бесплатно",
		disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
	}
};

export function FlagshipGuideBlock({ slug, locale }: { slug: "browserscan-alternative" | "creepjs-alternative" | "fingerprint-playground"; locale: Locale }) {
	const c = COPY[locale] ?? COPY.en;
	const ebUrl = locale === "pt"
		? "https://www.ebrower.com/pt/navegador-antidetect-gratis/"
		: locale === "es"
			? "https://www.ebrower.com/es/navegador-antidetect-gratis/"
			: "https://www.ebrower.com/en/free-antidetect-browser/";

	return (
		<section className="mt-10 space-y-6 rounded-xl border border-primary/25 bg-card p-6 [overflow-wrap:anywhere]" data-flagship-guide={slug}>
			<div>
				<p className="eyebrow inline-flex items-center gap-1.5 text-primary">
					<Layers className="h-3.5 w-3.5" aria-hidden="true" />
					{c.eyebrow}
				</p>
				<h2 className="mt-1.5 text-xl font-semibold">{c.heading}</h2>
				<p className="mt-2 text-sm leading-7 text-muted-foreground">{c.intro}</p>
			</div>

			<div className="overflow-x-auto rounded-lg border">
				<table className="w-full min-w-[540px] text-sm">
					<thead>
						<tr className="border-b bg-muted/40 text-left text-xs text-muted-foreground">
							<th className="p-3.5">{c.cols[0]}</th>
							<th className="p-3.5">{c.cols[1]}</th>
							<th className="p-3.5">{c.cols[2]}</th>
						</tr>
					</thead>
					<tbody className="divide-y text-xs leading-6">
						{c.rows.map(([tool, focus, next]) => (
							<tr key={tool}>
								<td className="p-3.5 font-semibold whitespace-nowrap">{tool}</td>
								<td className="p-3.5 text-muted-foreground">{focus}</td>
								<td className="p-3.5 text-muted-foreground">{next}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div>
				<h3 className="text-base font-semibold">{c.pipelineHeading}</h3>
				<ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
					{c.steps.map(step => <li key={step}>{step}</li>)}
				</ol>
				<p className="mt-3 rounded-lg border-l-2 border-primary bg-primary/[0.05] px-3.5 py-2.5 text-xs leading-6 text-foreground/90">{c.workerNote}</p>
			</div>

			<div className="border-t pt-4">
				<p className="text-sm font-semibold">{c.linksHeading}</p>
				<div className="mt-3 flex flex-wrap gap-2">
					<Link href={localePath(locale, "tools/ipcheck")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">IPCheck<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/speed-test")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Speed Test</Link>
					<Link href={localePath(locale, "tools/whoer-alternative")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Whoer Alternative</Link>
					<Link href={localePath(locale, "tools/2fa-authenticator")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">2FA</Link>
					<Link href={localePath(locale, "tools/currency-converter")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">FX Converter</Link>
					<Link href={localePath(locale, "tools/dns-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">DNS Leak Test</Link>
					<Link href={localePath(locale, "tools/webrtc-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">WebRTC Leak Test</Link>
					<Link href={localePath(locale, "tools/http-header-analyzer")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">HTTP Header Analyzer</Link>
					<Link href={localePath(locale, "tools/cidr-subnet-calculator")} className="inline-flex items-center gap-1 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Subnet & CIDR</Link>
					<a href={ebUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-primary/[0.06] px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">{c.easybrLabel}<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>
				</div>
				<p className="mt-2.5 text-xs text-muted-foreground">{c.disclosure}</p>
			</div>
		</section>
	);
}
