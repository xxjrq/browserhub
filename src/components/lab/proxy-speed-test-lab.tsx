"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, Check, Copy, Gauge, Globe, Play, RefreshCw, Server, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type TargetResult = {
	id: string;
	name: string;
	url: string;
	note: string;
	samples: number[];
	failures: number;
	minMs: number | null;
	avgMs: number | null;
	p95Ms: number | null;
	maxMs: number | null;
	jitterMs: number | null;
	lossPct: number;
	colo?: string | null;
	status: "idle" | "running" | "done" | "error";
};

type DownloadResult = {
	status: "idle" | "running" | "done" | "error";
	tier: "light" | "standard" | "deep";
	mbps: number | null;
	bytesLoaded: number;
	totalBytes: number;
	elapsedMs: number | null;
	colo: string | null;
	country: string | null;
	city: string | null;
	ip: string | null;
	asn: string | null;
	errorText?: string;
};

type CopyBundle = {
	start: string;
	retest: string;
	running: string;
	copyReport: string;
	copied: string;
	tierLabel: string;
	tierLight: string;
	tierStandard: string;
	tierDeep: string;
	latencyHeading: string;
	throughputHeading: string;
	gradeHeading: string;
	edgeMeta: string;
	honestNote: string;
	avgRtt: string;
	jitter: string;
	loss: string;
	minMax: string;
	downloadSpeed: string;
	transferred: string;
	elapsed: string;
	statusIdle: string;
	statusProbing: string;
	statusUnavailable: string;
	useCaseTitle: string;
	useCaseGood: string;
	useCaseMid: string;
	useCasePoor: string;
	customLabel: string;
	customPlaceholder: string;
	copyJson: string;
	copiedJson: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		start: "开始测速",
		retest: "重新测速",
		running: "正在测速...",
		copyReport: "复制诊断报告",
		copied: "已复制报告",
		tierLabel: "下载压测档位",
		tierLight: "轻度 (1 MB)",
		tierStandard: "标准 (4 MB)",
		tierDeep: "深度 (8 MB)",
		latencyHeading: "多端点实时延迟 / 抖动（RTT & Jitter）",
		throughputHeading: "并发下载吞吐估算（当前出口链路）",
		gradeHeading: "出口稳定性评级",
		edgeMeta: "接入边缘节点（实测回显）",
		honestNote: "说明：所有数值均来自你当前浏览器出口链路向公开 HTTPS 端点的实时请求计时，不含虚构海外节点。若启用了本地代理，所测即该代理出口真实表现。",
		avgRtt: "平均延迟",
		jitter: "抖动",
		loss: "失败率",
		minMax: "最小 / 最大",
		downloadSpeed: "估算下载带宽",
		transferred: "已传输",
		elapsed: "耗时",
		statusIdle: "点击「开始测速」测量当前出口链路",
		statusProbing: "正在并发探测...",
		statusUnavailable: "当前代理或网络拦截了该端点",
		useCaseTitle: "跨境业务适用性参考",
		useCaseGood: "低延迟高稳：适合电商后台、广告投放、指纹浏览器并发与常规自动化。",
		useCaseMid: "中等可用：适合浏览与普通账号操作；直播推流或高频并发建议切换更近节点。",
		useCasePoor: "高延迟或丢包：容易触发页面超时或验证重试，建议排查代理链路或更换住宅 ISP 节点。",
		customLabel: "可选：自定义 HTTPS 测速目标（需目标支持 CORS）",
		customPlaceholder: "https://example.com/health",
		copyJson: "复制 JSON",
		copiedJson: "已复制 JSON"
	},
	en: {
		start: "Start Speed Test",
		retest: "Run Again",
		running: "Testing...",
		copyReport: "Copy Report",
		copied: "Report Copied",
		tierLabel: "Download Tier",
		tierLight: "Light (1 MB)",
		tierStandard: "Standard (4 MB)",
		tierDeep: "Deep (8 MB)",
		latencyHeading: "Multi-Endpoint Latency & Jitter (RTT)",
		throughputHeading: "Concurrent Download Throughput",
		gradeHeading: "Link Stability Grade",
		edgeMeta: "Observed Edge POP",
		honestNote: "Disclosure: every number comes from live HTTPS timings sent by your browser through your current egress path. No synthetic regional nodes are fabricated.",
		avgRtt: "Avg RTT",
		jitter: "Jitter",
		loss: "Loss",
		minMax: "Min / Max",
		downloadSpeed: "Estimated Download",
		transferred: "Transferred",
		elapsed: "Elapsed",
		statusIdle: "Click Start Speed Test to measure your live browser egress.",
		statusProbing: "Probing endpoints...",
		statusUnavailable: "Blocked or unreachable on current path",
		useCaseTitle: "Workflow Fit Guidance",
		useCaseGood: "Stable & responsive: suitable for ecommerce consoles, ad dashboards, multi-profile browsing, and standard automation.",
		useCaseMid: "Usable: fine for browsing and light ops; consider a closer exit for streaming or high-concurrency scraping.",
		useCasePoor: "High latency or packet loss: timeouts and verification retries are likely — inspect your proxy route.",
		customLabel: "Optional: custom HTTPS endpoint (requires CORS)",
		customPlaceholder: "https://example.com/health",
		copyJson: "Copy JSON",
		copiedJson: "JSON Copied"
	},
	ja: {
		start: "計測開始",
		retest: "再計測",
		running: "計測中...",
		copyReport: "診断レポートをコピー",
		copied: "コピー済",
		tierLabel: "ダウンロード負荷",
		tierLight: "軽量 (1 MB)",
		tierStandard: "標準 (4 MB)",
		tierDeep: "詳細 (8 MB)",
		latencyHeading: "マルチエンドポイント遅延・ジッター (RTT)",
		throughputHeading: "並列ダウンロード帯域推定",
		gradeHeading: "回線安定性グレード",
		edgeMeta: "接続エッジノード (実測)",
		honestNote: "注記: すべての数値は現在のブラウザ出口から公開 HTTPS エンドポイントへの実測値です。架空のノード数値は使用しません。",
		avgRtt: "平均 RTT",
		jitter: "ジッター",
		loss: "失敗率",
		minMax: "最小 / 最大",
		downloadSpeed: "推定ダウンロード速度",
		transferred: "転送量",
		elapsed: "所要時間",
		statusIdle: "「計測開始」を押して現在の出口回線を測定します",
		statusProbing: "プローブ実行中...",
		statusUnavailable: "現在のプロキシまたは回線で到達不可",
		useCaseTitle: "用途別適合の目安",
		useCaseGood: "低遅延・安定: EC 管理画面や複数プロファイル運用、標準的な自動化に適しています。",
		useCaseMid: "標準的: 通常閲覧や軽作業向き。配信や高並列処理は近距離ノード推奨です。",
		useCasePoor: "高遅延・損失あり: タイムアウトや再認証が増えやすいためプロキシ見直しを推奨します。",
		customLabel: "任意: カスタム HTTPS エンドポイント (CORS 対応)",
		customPlaceholder: "https://example.com/health",
		copyJson: "JSON コピー",
		copiedJson: "JSON コピー済"
	},
	ko: {
		start: "속도 측정 시작",
		retest: "다시 측정",
		running: "측정 중...",
		copyReport: "진단 리포트 복사",
		copied: "복사됨",
		tierLabel: "다운로드 테스트 크기",
		tierLight: "가볍게 (1 MB)",
		tierStandard: "표준 (4 MB)",
		tierDeep: "심층 (8 MB)",
		latencyHeading: "다중 엔드포인트 지연 및 지터 (RTT)",
		throughputHeading: "병렬 다운로드 대역폭 추정",
		gradeHeading: "연결 안정성 등급",
		edgeMeta: "감지된 엣지 POP",
		honestNote: "안내: 모든 수치는 현재 브라우저 출구에서 공개 HTTPS 엔드포인트로 직접 측정한 실제 값이며 가짜 노드를 생성하지 않습니다.",
		avgRtt: "평균 RTT",
		jitter: "지터",
		loss: "손실률",
		minMax: "최소 / 최대",
		downloadSpeed: "추정 다운로드 속도",
		transferred: "전송량",
		elapsed: "소요 시간",
		statusIdle: "측정을 시작해 현재 브라우저 출구 속도를 확인하세요",
		statusProbing: "엔드포인트 측정 중...",
		statusUnavailable: "현재 프록시 또는 네트워크에서 차단됨",
		useCaseTitle: "업무 적합성 참고",
		useCaseGood: "안정적: 이커머스 관리, 광고 운영, 다중 프로필 및 일반 자동화에 적합합니다.",
		useCaseMid: "보통: 일반 브라우징 및 가벼운 운영에 적합하며 고속 작업은 더 가까운 출구를 권장합니다.",
		useCasePoor: "고지연/손실 발생: 시간 초과와 인증 재시도가 잦을 수 있으니 프록시를 점검하세요.",
		customLabel: "선택 사항: 사용자 지정 HTTPS 주소 (CORS 필요)",
		customPlaceholder: "https://example.com/health",
		copyJson: "JSON 복사",
		copiedJson: "JSON 복사됨"
	},
	es: {
		start: "Iniciar test",
		retest: "Repetir test",
		running: "Probando...",
		copyReport: "Copiar informe",
		copied: "Copiado",
		tierLabel: "Tamaño de descarga",
		tierLight: "Ligero (1 MB)",
		tierStandard: "Estándar (4 MB)",
		tierDeep: "Profundo (8 MB)",
		latencyHeading: "Latencia y jitter en múltiples puntos (RTT)",
		throughputHeading: "Rendimiento de descarga concurrente",
		gradeHeading: "Calificación de estabilidad",
		edgeMeta: "POP de borde detectado",
		honestNote: "Nota: cada cifra procede de mediciones HTTPS en vivo desde tu ruta de salida actual. No se simulan nodos ficticios.",
		avgRtt: "RTT medio",
		jitter: "Jitter",
		loss: "Pérdida",
		minMax: "Mín / Máx",
		downloadSpeed: "Descarga estimada",
		transferred: "Transferido",
		elapsed: "Tiempo",
		statusIdle: "Pulsa Iniciar test para medir la salida real de tu navegador.",
		statusProbing: "Sondeando puntos...",
		statusUnavailable: "Bloqueado o inaccesible desde esta red",
		useCaseTitle: "Guía de idoneidad",
		useCaseGood: "Estable y rápido: adecuado para paneles ecommerce, anuncios y perfiles aislados.",
		useCaseMid: "Aceptable: válido para navegación y tareas ligeras.",
		useCasePoor: "Alta latencia o pérdida: revisa tu ruta proxy para evitar bloqueos y tiempos de espera.",
		customLabel: "Opcional: endpoint HTTPS propio (con CORS)",
		customPlaceholder: "https://example.com/health",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado"
	},
	pt: {
		start: "Iniciar teste",
		retest: "Testar novamente",
		running: "Medindo...",
		copyReport: "Copiar relatório",
		copied: "Copiado",
		tierLabel: "Carga de download",
		tierLight: "Leve (1 MB)",
		tierStandard: "Padrão (4 MB)",
		tierDeep: "Profundo (8 MB)",
		latencyHeading: "Latência e jitter multiponto (RTT)",
		throughputHeading: "Vazão de download concorrente",
		gradeHeading: "Nota de estabilidade",
		edgeMeta: "POP de borda observado",
		honestNote: "Aviso: todos os números vêm de medições HTTPS reais da sua saída atual. Nenhum nó fictício é inventado.",
		avgRtt: "RTT médio",
		jitter: "Jitter",
		loss: "Perda",
		minMax: "Mín / Máx",
		downloadSpeed: "Download estimado",
		transferred: "Transferido",
		elapsed: "Tempo",
		statusIdle: "Clique em Iniciar teste para medir sua conexão de saída real.",
		statusProbing: "Testando endpoints...",
		statusUnavailable: "Bloqueado ou inacessível na rota atual",
		useCaseTitle: "Referência de uso",
		useCaseGood: "Estável e rápido: indicado para painéis de e-commerce, anúncios e perfis isolados.",
		useCaseMid: "Regular: bom para navegação e operações leves.",
		useCasePoor: "Alta latência ou perda: avalie trocar o proxy para reduzir timeouts.",
		customLabel: "Opcional: URL HTTPS personalizada (CORS)",
		customPlaceholder: "https://example.com/health",
		copyJson: "Copiar JSON",
		copiedJson: "JSON copiado"
	},
	ru: {
		start: "Начать тест",
		retest: "Повторить",
		running: "Измерение...",
		copyReport: "Копировать отчёт",
		copied: "Скопировано",
		tierLabel: "Объём загрузки",
		tierLight: "Лёгкий (1 МБ)",
		tierStandard: "Стандарт (4 МБ)",
		tierDeep: "Глубокий (8 МБ)",
		latencyHeading: "Задержка и джиттер по точкам (RTT)",
		throughputHeading: "Оценка скорости загрузки",
		gradeHeading: "Оценка стабильности",
		edgeMeta: "Обнаруженный POP узел",
		honestNote: "Примечание: все данные получены из реальных HTTPS-запросов текущего браузера без фиктивных узлов.",
		avgRtt: "Средний RTT",
		jitter: "Джиттер",
		loss: "Потери",
		minMax: "Мин / Макс",
		downloadSpeed: "Оценка загрузки",
		transferred: "Передано",
		elapsed: "Время",
		statusIdle: "Нажмите «Начать тест» для замера текущего канала.",
		statusProbing: "Проверка точек...",
		statusUnavailable: "Недоступно через текущий прокси/сеть",
		useCaseTitle: "Подходит ли для задач",
		useCaseGood: "Стабильный канал: подходит для магазинов, рекламных кабинетов и изоляции профилей.",
		useCaseMid: "Средний уровень: подходит для обычной работы и умеренных задач.",
		useCasePoor: "Высокая задержка или потери: проверьте маршрут прокси.",
		customLabel: "Дополнительно: свой HTTPS-адрес (нужен CORS)",
		customPlaceholder: "https://example.com/health",
		copyJson: "Копировать JSON",
		copiedJson: "JSON скопирован"
	}
};

const TIER_CONFIG: Record<DownloadResult["tier"], { streams: number; bytesPerStream: number }> = {
	light: { streams: 2, bytesPerStream: 512 * 1024 },
	standard: { streams: 4, bytesPerStream: 1024 * 1024 },
	deep: { streams: 4, bytesPerStream: 2 * 1024 * 1024 }
};

function makeInitialTargets(): TargetResult[] {
	return [
		{ id: "origin", name: "BrowserHub Origin (/fpapi/echo)", url: "/fpapi/echo", note: "Same-origin API", samples: [], failures: 0, minMs: null, avgMs: null, p95Ms: null, maxMs: null, jitterMs: null, lossPct: 0, colo: null, status: "idle" },
		{ id: "cf-speed", name: "Cloudflare Speed Edge", url: "https://speed.cloudflare.com/__down?bytes=0", note: "speed.cloudflare.com", samples: [], failures: 0, minMs: null, avgMs: null, p95Ms: null, maxMs: null, jitterMs: null, lossPct: 0, colo: null, status: "idle" },
		{ id: "cf-trace", name: "Cloudflare Anycast Trace", url: "https://www.cloudflare.com/cdn-cgi/trace", note: "www.cloudflare.com", samples: [], failures: 0, minMs: null, avgMs: null, p95Ms: null, maxMs: null, jitterMs: null, lossPct: 0, colo: null, status: "idle" },
		{ id: "cf-dns", name: "1.1.1.1 Edge Trace", url: "https://1.1.1.1/cdn-cgi/trace", note: "1.1.1.1", samples: [], failures: 0, minMs: null, avgMs: null, p95Ms: null, maxMs: null, jitterMs: null, lossPct: 0, colo: null, status: "idle" }
	];
}

function computeStats(samples: number[], totalProbes: number, failures: number) {
	const lossPct = totalProbes > 0 ? Math.round((failures / totalProbes) * 100) : 0;
	if (!samples.length) {
		return { minMs: null, avgMs: null, p95Ms: null, maxMs: null, jitterMs: null, lossPct };
	}
	const sorted = [...samples].sort((a, b) => a - b);
	const sum = samples.reduce((acc, v) => acc + v, 0);
	const avg = sum / samples.length;
	const p95Idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
	let jitter = 0;
	if (samples.length > 1) {
		let diffSum = 0;
		for (let i = 1; i < samples.length; i++) diffSum += Math.abs(samples[i] - samples[i - 1]);
		jitter = diffSum / (samples.length - 1);
	}
	return {
		minMs: Math.round(sorted[0]),
		avgMs: Math.round(avg),
		p95Ms: Math.round(sorted[p95Idx]),
		maxMs: Math.round(sorted[sorted.length - 1]),
		jitterMs: Math.round(jitter),
		lossPct
	};
}

function gradeLink(avgRtt: number | null, jitter: number | null, lossPct: number, mbps: number | null): { grade: string; tone: "ok" | "mid" | "bad" | "idle" } {
	if (avgRtt === null && mbps === null) return { grade: "—", tone: "idle" };
	let score = 100;
	if (avgRtt !== null) {
		if (avgRtt > 450) score -= 42;
		else if (avgRtt > 260) score -= 24;
		else if (avgRtt > 140) score -= 10;
		else if (avgRtt > 80) score -= 4;
	}
	if (jitter !== null) {
		if (jitter > 120) score -= 22;
		else if (jitter > 60) score -= 12;
		else if (jitter > 25) score -= 5;
	}
	if (lossPct > 0) score -= Math.min(40, lossPct * 1.2);
	if (mbps !== null) {
		if (mbps < 2) score -= 24;
		else if (mbps < 8) score -= 12;
		else if (mbps < 20) score -= 4;
	}
	if (score >= 92) return { grade: "A+", tone: "ok" };
	if (score >= 82) return { grade: "A", tone: "ok" };
	if (score >= 68) return { grade: "B", tone: "mid" };
	if (score >= 52) return { grade: "C", tone: "mid" };
	return { grade: "D", tone: "bad" };
}

export function ProxySpeedTestLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [targets, setTargets] = useState<TargetResult[]>(() => makeInitialTargets());
	const [tier, setTier] = useState<DownloadResult["tier"]>("standard");
	const [customUrl, setCustomUrl] = useState("");
	const [running, setRunning] = useState(false);
	const [testedAt, setTestedAt] = useState<string | null>(null);
	const [copiedKind, setCopiedKind] = useState<"md" | "json" | null>(null);
	const [download, setDownload] = useState<DownloadResult>({
		status: "idle",
		tier: "standard",
		mbps: null,
		bytesLoaded: 0,
		totalBytes: TIER_CONFIG.standard.streams * TIER_CONFIG.standard.bytesPerStream,
		elapsedMs: null,
		colo: null,
		country: null,
		city: null,
		ip: null,
		asn: null
	});

	useEffect(() => {
		const id = window.setTimeout(() => {
			setDownload(prev => (prev.status === "idle" ? { ...prev, tier, totalBytes: TIER_CONFIG[tier].streams * TIER_CONFIG[tier].bytesPerStream } : prev));
		}, 0);
		return () => window.clearTimeout(id);
	}, [tier]);

	const probeTarget = useCallback(async (target: TargetResult): Promise<TargetResult> => {
		const probes = 5;
		const samples: number[] = [];
		let failures = 0;
		let colo: string | null = null;

		for (let i = 0; i < probes; i++) {
			const sep = target.url.includes("?") ? "&" : "?";
			const bustUrl = `${target.url}${sep}_bh_t=${Date.now()}_${i}`;
			const ctrl = new AbortController();
			const timer = window.setTimeout(() => ctrl.abort(), 5000);
			const start = performance.now();
			try {
				const res = await fetch(bustUrl, { cache: "no-store", mode: target.url.startsWith("/") ? "same-origin" : "cors", signal: ctrl.signal });
				if (!res.ok) {
					failures += 1;
				} else {
					const text = await res.text();
					const dt = performance.now() - start;
					// Ignore the very first cold TLS handshake so RTT reflects warm egress.
					if (i > 0) samples.push(dt);
					const headerColo = res.headers.get("cf-meta-colo") || res.headers.get("cf-ray")?.split("-")[1] || null;
					if (headerColo) colo = headerColo;
					else if (text.includes("colo=")) {
						const m = text.match(/colo=([A-Z]{3})/);
						if (m) colo = m[1];
					}
				}
			} catch {
				failures += 1;
			} finally {
				window.clearTimeout(timer);
			}
		}

		// If cold probe succeeded and all warm ones failed, fall back cleanly; stats reflect actual warm probes (or 4 total).
		const effectiveTotal = probes - 1 > 0 ? (samples.length + Math.max(0, failures - (samples.length === 0 ? 0 : 1))) : probes;
		const stats = computeStats(samples, Math.max(samples.length + failures, effectiveTotal) === 0 ? probes : (samples.length + failures), failures);
		const allFailed = samples.length === 0 && failures >= probes - 1;
		return {
			...target,
			samples,
			failures,
			...stats,
			lossPct: allFailed ? 100 : Math.min(100, Math.round((failures / probes) * 100)),
			colo,
			status: allFailed ? "error" : "done"
		};
	}, []);

	const runTest = useCallback(async () => {
		setRunning(true);
		trackToolRun("proxy-speed-test", locale);
		const list = makeInitialTargets();
		const trimmedCustom = customUrl.trim();
		if (trimmedCustom && /^https:\/\/.+/i.test(trimmedCustom)) {
			list.push({
				id: "custom",
				name: "Custom HTTPS Target",
				url: trimmedCustom,
				note: trimmedCustom.replace(/^https:\/\//i, "").split("/")[0],
				samples: [],
				failures: 0,
				minMs: null,
				avgMs: null,
				p95Ms: null,
				maxMs: null,
				jitterMs: null,
				lossPct: 0,
				colo: null,
				status: "running"
			});
		}
		setTargets(list.map(item => ({ ...item, status: "running" })));

		const cfg = TIER_CONFIG[tier];
		const totalBytes = cfg.streams * cfg.bytesPerStream;
		setDownload({
			status: "running",
			tier,
			mbps: null,
			bytesLoaded: 0,
			totalBytes,
			elapsedMs: null,
			colo: null,
			country: null,
			city: null,
			ip: null,
			asn: null
		});

		// 1. Latency probes across all targets in parallel
		const latResults = await Promise.all(list.map(target => probeTarget(target)));
		setTargets(latResults);

		// 2. Concurrent download throughput measurement against Cloudflare Speed Edge
		let loaded = 0;
		let colo: string | null = null;
		let country: string | null = null;
		let city: string | null = null;
		let ip: string | null = null;
		let asn: string | null = null;
		const startDl = performance.now();
		let anySuccess = false;

		try {
			await Promise.all(
				Array.from({ length: cfg.streams }, async (_, idx) => {
					const ctrl = new AbortController();
					const timer = window.setTimeout(() => ctrl.abort(), 18000);
					try {
						const url = `https://speed.cloudflare.com/__down?bytes=${cfg.bytesPerStream}&_bh_s=${Date.now()}_${idx}`;
						const res = await fetch(url, { cache: "no-store", mode: "cors", signal: ctrl.signal });
						if (!res.ok) return;
						anySuccess = true;
						if (!colo) colo = res.headers.get("cf-meta-colo");
						if (!country) country = res.headers.get("cf-meta-country");
						if (!city) city = res.headers.get("cf-meta-city");
						if (!ip) ip = res.headers.get("cf-meta-ip");
						if (!asn) asn = res.headers.get("cf-meta-asn");
						if (res.body?.getReader) {
							const reader = res.body.getReader();
							while (true) {
								const chunk = await reader.read();
								if (chunk.done) break;
								loaded += chunk.value.byteLength;
								setDownload(prev => ({ ...prev, bytesLoaded: loaded }));
							}
						} else {
							const buf = await res.arrayBuffer();
							loaded += buf.byteLength;
							setDownload(prev => ({ ...prev, bytesLoaded: loaded }));
						}
					} catch {
						// stream blocked or aborted
					} finally {
						window.clearTimeout(timer);
					}
				})
			);
			const elapsedMs = Math.max(1, performance.now() - startDl);
			if (!anySuccess || loaded === 0) {
				setDownload(prev => ({ ...prev, status: "error", elapsedMs: Math.round(elapsedMs), errorText: t.statusUnavailable }));
			} else {
				const mbps = Number((((loaded * 8) / (elapsedMs / 1000)) / 1_000_000).toFixed(2));
				setDownload({
					status: "done",
					tier,
					mbps,
					bytesLoaded: loaded,
					totalBytes,
					elapsedMs: Math.round(elapsedMs),
					colo,
					country,
					city,
					ip,
					asn
				});
			}
		} catch {
			setDownload(prev => ({ ...prev, status: "error", errorText: t.statusUnavailable }));
		}

		setTestedAt(new Date().toISOString());
		setRunning(false);
	}, [customUrl, locale, probeTarget, t.statusUnavailable, tier]);

	const doneTargets = targets.filter(item => item.status === "done" && item.avgMs !== null);
	const bestAvg = doneTargets.length ? Math.min(...doneTargets.map(i => i.avgMs as number)) : null;
	const overallAvg = doneTargets.length ? Math.round(doneTargets.reduce((a, b) => a + (b.avgMs as number), 0) / doneTargets.length) : null;
	const overallJitter = doneTargets.length ? Math.round(doneTargets.reduce((a, b) => a + (b.jitterMs ?? 0), 0) / doneTargets.length) : null;
	const overallLoss = targets.some(i => i.status === "done" || i.status === "error")
		? Math.round(targets.reduce((a, b) => a + b.lossPct, 0) / targets.length)
		: 0;
	const verdict = gradeLink(overallAvg, overallJitter, overallLoss, download.mbps);
	const riskDetected = verdict.tone === "bad" || (overallAvg !== null && overallAvg > 280) || overallLoss >= 25;

	const buildReportObject = () => ({
		tool: "BrowserHub Proxy Speed Test",
		testedAt: testedAt ?? new Date().toISOString(),
		grade: verdict.grade,
		summary: { avgRttMs: overallAvg, bestRttMs: bestAvg, avgJitterMs: overallJitter, avgLossPct: overallLoss, downloadMbps: download.mbps },
		edge: { colo: download.colo, country: download.country, city: download.city, ip: download.ip, asn: download.asn },
		endpoints: targets.map(i => ({ name: i.name, status: i.status, avgMs: i.avgMs, minMs: i.minMs, p95Ms: i.p95Ms, maxMs: i.maxMs, jitterMs: i.jitterMs, lossPct: i.lossPct, colo: i.colo }))
	});

	const copyReport = async (kind: "md" | "json") => {
		const data = buildReportObject();
		const text = kind === "json"
			? JSON.stringify(data, null, 2)
			: [
				`# BrowserHub Proxy Speed Test Report`,
				`- Timestamp: ${data.testedAt}`,
				`- Grade: ${data.grade}`,
				`- Download: ${data.summary.downloadMbps ?? "N/A"} Mbps`,
				`- Avg RTT: ${data.summary.avgRttMs ?? "N/A"} ms | Jitter: ${data.summary.avgJitterMs ?? "N/A"} ms | Loss: ${data.summary.avgLossPct}%`,
				`- Edge POP: ${[data.edge.colo, data.edge.city, data.edge.country].filter(Boolean).join(" / ") || "N/A"}`,
				``,
				...data.endpoints.map(ep => `- ${ep.name}: avg=${ep.avgMs ?? "err"}ms, min=${ep.minMs ?? "-"}ms, p95=${ep.p95Ms ?? "-"}ms, jitter=${ep.jitterMs ?? "-"}ms, loss=${ep.lossPct}%`)
			].join("\n");
		try {
			await navigator.clipboard.writeText(text);
			trackCopyToolOutput("proxy-speed-test", kind, locale);
			setCopiedKind(kind);
			window.setTimeout(() => setCopiedKind(null), 1600);
		} catch {
			// clipboard restricted
		}
	};

	const progressPct = download.totalBytes > 0 ? Math.min(100, Math.round((download.bytesLoaded / download.totalBytes) * 100)) : 0;

	return (
		<div className="space-y-4" data-lab="proxy-speed-test">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-4">
					<div className="flex flex-wrap items-center gap-2">
						<span className="text-xs font-medium text-muted-foreground">{t.tierLabel}:</span>
						{(["light", "standard", "deep"] as const).map(id => (
							<button
								key={id}
								type="button"
								disabled={running}
								onClick={() => setTier(id)}
								className={cn(
									"rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
									tier === id ? "border-primary/60 bg-primary/15 text-primary" : "border-border/80 bg-background/60 text-muted-foreground hover:text-foreground"
								)}
							>
								{id === "light" ? t.tierLight : id === "standard" ? t.tierStandard : t.tierDeep}
							</button>
						))}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{testedAt && (
							<>
								<button type="button" onClick={() => void copyReport("md")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
									{copiedKind === "md" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copiedKind === "md" ? t.copied : t.copyReport}
								</button>
								<button type="button" onClick={() => void copyReport("json")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9 text-xs")}>
									{copiedKind === "json" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copiedKind === "json" ? t.copiedJson : t.copyJson}
								</button>
							</>
						)}
						<button type="button" disabled={running} onClick={() => void runTest()} className={cn(buttonVariants({ size: "sm" }), "h-9 px-4 text-xs font-semibold")}>
							{running ? <RefreshCw className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : testedAt ? <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" /> : <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
							{running ? t.running : testedAt ? t.retest : t.start}
						</button>
					</div>
				</div>

				{/* KPI Hero Row */}
				<div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-4">
						<p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground uppercase"><Gauge className="h-3.5 w-3.5 text-primary" aria-hidden="true" />{t.downloadSpeed}</p>
						<p data-testid="speed-mbps" className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
							{download.mbps !== null ? `${download.mbps} Mbps` : "—"}
						</p>
						<p className="mt-1 font-mono text-[11px] text-muted-foreground">
							{download.status === "running"
								? `${progressPct}% · ${(download.bytesLoaded / 1048576).toFixed(2)} / ${(download.totalBytes / 1048576).toFixed(1)} MB`
								: download.status === "done"
									? `${t.transferred} ${(download.bytesLoaded / 1048576).toFixed(2)} MB · ${download.elapsedMs} ms`
									: download.status === "error"
										? download.errorText || t.statusUnavailable
										: t.statusIdle}
						</p>
					</div>

					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-4">
						<p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground uppercase"><Activity className="h-3.5 w-3.5 text-primary" aria-hidden="true" />{t.avgRtt}</p>
						<p data-testid="speed-rtt" className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
							{overallAvg !== null ? `${overallAvg} ms` : "—"}
						</p>
						<p className="mt-1 font-mono text-[11px] text-muted-foreground">
							{t.jitter}: {overallJitter !== null ? `${overallJitter} ms` : "—"} · {t.loss}: {testedAt ? `${overallLoss}%` : "—"}
						</p>
					</div>

					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-4">
						<p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground uppercase"><ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />{t.gradeHeading}</p>
						<p
							data-testid="speed-grade"
							className={cn(
								"mt-2 font-mono text-2xl font-semibold tracking-tight sm:text-3xl",
								verdict.tone === "ok" ? "text-emerald-400" : verdict.tone === "mid" ? "text-amber-400" : verdict.tone === "bad" ? "text-rose-400" : "text-foreground"
							)}
						>
							{verdict.grade}
						</p>
						<p className="mt-1 text-[11px] text-muted-foreground">
							{verdict.tone === "ok" ? "Low jitter · Healthy" : verdict.tone === "mid" ? "Moderate latency" : verdict.tone === "bad" ? "High latency / loss" : "Waiting for scan"}
						</p>
					</div>

					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-4">
						<p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground uppercase"><Globe className="h-3.5 w-3.5 text-primary" aria-hidden="true" />{t.edgeMeta}</p>
						<p className="mt-2 truncate font-mono text-lg font-semibold text-foreground">
							{download.colo || doneTargets.find(i => i.colo)?.colo || "—"}
						</p>
						<p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">
							{[download.city, download.country, download.asn ? `AS${download.asn}` : ""].filter(Boolean).join(" · ") || t.statusIdle}
						</p>
					</div>
				</div>

				{/* Download progress bar */}
				<div className="mt-4">
					<div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
						<span>{t.throughputHeading}</span>
						<span className="font-mono">{progressPct}%</span>
					</div>
					<div className="h-2 w-full overflow-hidden rounded-full bg-muted/60">
						<div
							className={cn(
								"h-full rounded-full transition-all duration-300",
								download.status === "error" ? "bg-rose-500" : "bg-primary"
							)}
							style={{ width: `${download.status === "done" ? 100 : progressPct}%` }}
						/>
					</div>
				</div>

				{/* Optional custom HTTPS endpoint */}
				<div className="mt-4">
					<label htmlFor="speed-custom-url" className="mb-1 block text-xs text-muted-foreground">{t.customLabel}</label>
					<input
						id="speed-custom-url"
						type="url"
						value={customUrl}
						onChange={e => setCustomUrl(e.target.value)}
						placeholder={t.customPlaceholder}
						className="h-9 w-full rounded-lg border border-border/80 bg-background/70 px-3 font-mono text-xs outline-none focus-visible:border-primary/60"
					/>
				</div>

				{/* Per-endpoint table */}
				<div className="mt-5">
					<h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<Server className="h-4 w-4 text-primary" aria-hidden="true" />
						{t.latencyHeading}
					</h2>
					<div className="overflow-x-auto rounded-xl border border-border/80">
						<table className="w-full min-w-[600px] text-left text-xs">
							<thead className="border-b border-border/70 bg-muted/40 font-mono text-[11px] text-muted-foreground uppercase">
								<tr>
									<th className="px-3.5 py-2.5">Endpoint</th>
									<th className="px-3.5 py-2.5">{t.avgRtt}</th>
									<th className="px-3.5 py-2.5">{t.minMax}</th>
									<th className="px-3.5 py-2.5">P95</th>
									<th className="px-3.5 py-2.5">{t.jitter}</th>
									<th className="px-3.5 py-2.5">{t.loss}</th>
									<th className="px-3.5 py-2.5">POP</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-border/60 font-mono">
								{targets.map(item => (
									<tr key={item.id} className="bg-background/40">
										<td className="px-3.5 py-3 font-sans">
											<p className="font-medium text-foreground">{item.name}</p>
											<p className="text-[11px] text-muted-foreground">{item.note}</p>
										</td>
										<td className={cn("px-3.5 py-3 font-semibold", item.status === "error" ? "text-rose-400" : item.avgMs !== null && item.avgMs <= 120 ? "text-emerald-400" : item.avgMs !== null && item.avgMs <= 260 ? "text-amber-400" : "text-foreground")}>
											{item.status === "running" ? t.statusProbing : item.status === "error" ? "ERR" : item.avgMs !== null ? `${item.avgMs} ms` : "—"}
										</td>
										<td className="px-3.5 py-3 text-muted-foreground">
											{item.minMs !== null && item.maxMs !== null ? `${item.minMs} / ${item.maxMs} ms` : "—"}
										</td>
										<td className="px-3.5 py-3 text-muted-foreground">
											{item.p95Ms !== null ? `${item.p95Ms} ms` : "—"}
										</td>
										<td className="px-3.5 py-3 text-muted-foreground">
											{item.jitterMs !== null ? `${item.jitterMs} ms` : "—"}
										</td>
										<td className={cn("px-3.5 py-3", item.lossPct >= 40 ? "text-rose-400" : item.lossPct > 0 ? "text-amber-400" : "text-muted-foreground")}>
											{item.status === "idle" ? "—" : `${item.lossPct}%`}
										</td>
										<td className="px-3.5 py-3 text-muted-foreground">{item.colo || "—"}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				{testedAt && (
					<div className="mt-4 rounded-xl border border-border/70 bg-background/50 p-3.5 text-xs leading-6 text-muted-foreground">
						<p className="font-semibold text-foreground">{t.useCaseTitle}</p>
						<p className="mt-1">{verdict.tone === "ok" ? t.useCaseGood : verdict.tone === "mid" ? t.useCaseMid : t.useCasePoor}</p>
					</div>
				)}

				<p className="mt-4 text-[11px] leading-5 text-muted-foreground/85">{t.honestNote}</p>
			</section>

			<ToolResultCta slug="proxy-speed-test" locale={locale} riskDetected={riskDetected} />
		</div>
	);
}
