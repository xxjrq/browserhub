"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Activity, ArrowRight, Check, Copy, Play, RefreshCw, ShieldCheck, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type NetworkInfo = {
	supported: boolean;
	effectiveType: string;
	downlinkMbps: number | null;
	rttMs: number | null;
	saveData: boolean | null;
};

type SampleRow = {
	round: number;
	rttMs: number | null;
	ok: boolean;
};

type ProbeSummary = {
	status: "idle" | "running" | "done";
	samples: SampleRow[];
	avgMs: number | null;
	minMs: number | null;
	maxMs: number | null;
	p95Ms: number | null;
	jitterMs: number | null;
	failPct: number;
	sampleBytes: number | null;
	sampleElapsedMs: number | null;
	sampleMbps: number | null;
};

type UiCopy = {
	honestNote: string;
	roundsLabel: string;
	start: string;
	rerun: string;
	running: string;
	copyReport: string;
	copied: string;
	avgRtt: string;
	jitter: string;
	p95: string;
	minMax: string;
	failRate: string;
	connHeading: string;
	connType: string;
	connDownlink: string;
	connRtt: string;
	connSaveData: string;
	connUnsupported: string;
	sampleHeading: string;
	sampleNote: string;
	samplesTitle: string;
	crossHeading: string;
	proxyLink: string;
	webrtcLink: string;
	dnsLink: string;
	readyHint: string;
};

const UI: Record<Locale, UiCopy> = {
	"zh-cn": {
		honestNote: "纯同源轻量测速：仅请求本站小体积静态文件（无第三方追踪脚本），真实测量 HTTP RTT、均值、P95、抖动（Jitter）与失败率，绝不虚构 1000Mbps 宽带带宽。",
		roundsLabel: "采样轮数",
		start: "开始测速",
		rerun: "重新测速",
		running: "测速中...",
		copyReport: "复制诊断报告",
		copied: "已复制",
		avgRtt: "平均 RTT",
		jitter: "抖动 (Jitter)",
		p95: "P95 延迟",
		minMax: "最小 / 最大",
		failRate: "失败率",
		connHeading: "浏览器连接元数据 (navigator.connection)",
		connType: "网络类型",
		connDownlink: "估算下行",
		connRtt: "浏览器估算 RTT",
		connSaveData: "省流模式",
		connUnsupported: "当前浏览器未开放 navigator.connection API",
		sampleHeading: "同源静态文件轻量吞吐采样",
		sampleNote: "仅使用本站约 195 KB 静态资源估算短连接传输表现，不等同于千兆宽带测速。",
		samplesTitle: "逐轮 HTTP RTT 采样结果",
		crossHeading: "继续排查代理出口与泄漏风险",
		proxyLink: "多节点代理测速",
		webrtcLink: "WebRTC 泄漏检测",
		dnsLink: "DNS 泄漏检测",
		readyHint: "点击「开始测速」发起同源轻量 RTT 与抖动采样。"
	},
	en: {
		honestNote: "Honest same-origin probe: measures real HTTP RTT, average, P95, jitter, and failure rate using tiny local static assets only — zero third-party trackers and no fabricated 1000 Mbps broadband numbers.",
		roundsLabel: "Probe rounds",
		start: "Start Speed Test",
		rerun: "Run Again",
		running: "Testing...",
		copyReport: "Copy Report",
		copied: "Copied",
		avgRtt: "Average RTT",
		jitter: "Jitter",
		p95: "P95 Latency",
		minMax: "Min / Max",
		failRate: "Failure Rate",
		connHeading: "Browser Connection Metadata (navigator.connection)",
		connType: "Effective Type",
		connDownlink: "Est. Downlink",
		connRtt: "Browser Est. RTT",
		connSaveData: "Save-Data Mode",
		connUnsupported: "navigator.connection is not exposed by this browser",
		sampleHeading: "Lightweight Static Transfer Sample",
		sampleNote: "Uses a ~195 KB same-origin static asset to observe short-transfer responsiveness — not a gigabit broadband benchmark.",
		samplesTitle: "Per-Round HTTP RTT Samples",
		crossHeading: "Check Proxy Egress & Leak Risks Next",
		proxyLink: "Proxy Speed Test",
		webrtcLink: "WebRTC Leak Test",
		dnsLink: "DNS Leak Test",
		readyHint: "Click Start Speed Test to measure same-origin HTTP RTT and jitter."
	},
	ja: {
		honestNote: "同一オリジンの軽量測定：サードパーティ追跡なしで静的ファイルの HTTP RTT・平均・P95・ジッター・失敗率を実測します（架空の 1000Mbps 数値は出しません）。",
		roundsLabel: "試行回数",
		start: "測定開始",
		rerun: "再測定",
		running: "測定中...",
		copyReport: "レポートをコピー",
		copied: "コピー済",
		avgRtt: "平均 RTT",
		jitter: "ジッター",
		p95: "P95 遅延",
		minMax: "最小 / 最大",
		failRate: "失敗率",
		connHeading: "ブラウザ接続情報 (navigator.connection)",
		connType: "接続種別",
		connDownlink: "推定下り",
		connRtt: "推定 RTT",
		connSaveData: "データ節約",
		connUnsupported: "このブラウザは navigator.connection 非対応です",
		sampleHeading: "静的ファイル軽量転送サンプル",
		sampleNote: "約 195 KB の同一オリジン静的ファイルによる短時間応答サンプルです。",
		samplesTitle: "各回の HTTP RTT サンプル",
		crossHeading: "プロキシやリークも続けて確認",
		proxyLink: "プロキシ速度テスト",
		webrtcLink: "WebRTC リーク検査",
		dnsLink: "DNS リーク検査",
		readyHint: "「測定開始」を押して RTT とジッターを計測します。"
	},
	ko: {
		honestNote: "동일 출처 경량 측정: 외부 추적 스크립트 없이 정적 리소스의 실제 HTTP RTT, 평균, P95, 지터, 실패율을 측정합니다(가상 1000Mbps 수치 없음).",
		roundsLabel: "측정 횟수",
		start: "테스트 시작",
		rerun: "다시 측정",
		running: "측정 중...",
		copyReport: "리포트 복사",
		copied: "복사됨",
		avgRtt: "평균 RTT",
		jitter: "지터 (Jitter)",
		p95: "P95 지연",
		minMax: "최소 / 최대",
		failRate: "실패율",
		connHeading: "브라우저 연결 메타데이터 (navigator.connection)",
		connType: "유효 유형",
		connDownlink: "추정 다운로드",
		connRtt: "추정 RTT",
		connSaveData: "데이터 절약",
		connUnsupported: "이 브라우저는 navigator.connection API를 지원하지 않습니다",
		sampleHeading: "정적 파일 경량 전송 샘플",
		sampleNote: "약 195 KB 동일 출처 정적 파일을 사용한 짧은 응답 샘플입니다.",
		samplesTitle: "회차별 HTTP RTT 샘플",
		crossHeading: "프록시 및 누출 위험도 함께 점검",
		proxyLink: "프록시 속도 테스트",
		webrtcLink: "WebRTC 누출 테스트",
		dnsLink: "DNS 누출 테스트",
		readyHint: "테스트 시작을 눌러 RTT와 지터를 측정하세요."
	},
	es: {
		honestNote: "Prueba ligera del mismo origen: mide RTT HTTP real, promedio, P95, jitter y fallos usando solo archivos estáticos propios, sin rastreadores ni cifras ficticias de 1000 Mbps.",
		roundsLabel: "Rondas",
		start: "Iniciar test",
		rerun: "Repetir test",
		running: "Midiendo...",
		copyReport: "Copiar informe",
		copied: "Copiado",
		avgRtt: "RTT promedio",
		jitter: "Jitter",
		p95: "Latencia P95",
		minMax: "Mín / Máx",
		failRate: "Fallos",
		connHeading: "Metadatos de conexión (navigator.connection)",
		connType: "Tipo efectivo",
		connDownlink: "Bajada est.",
		connRtt: "RTT est.",
		connSaveData: "Ahorro de datos",
		connUnsupported: "Este navegador no expone navigator.connection",
		sampleHeading: "Muestra ligera de transferencia estática",
		sampleNote: "Usa un archivo estático de ~195 KB del mismo origen para observar la respuesta corta.",
		samplesTitle: "Muestras RTT por ronda",
		crossHeading: "Comprueba también fugas y proxy",
		proxyLink: "Test de velocidad proxy",
		webrtcLink: "Test de fuga WebRTC",
		dnsLink: "Test de fuga DNS",
		readyHint: "Pulsa Iniciar test para medir RTT HTTP y jitter."
	},
	pt: {
		honestNote: "Teste leve na mesma origem: mede RTT HTTP real, média, P95, jitter e falhas usando apenas arquivos estáticos locais, sem rastreadores nem valores fictícios de 1000 Mbps.",
		roundsLabel: "Rodadas",
		start: "Iniciar teste",
		rerun: "Testar novamente",
		running: "Testando...",
		copyReport: "Copiar relatório",
		copied: "Copiado",
		avgRtt: "RTT médio",
		jitter: "Jitter",
		p95: "Latência P95",
		minMax: "Mín / Máx",
		failRate: "Falhas",
		connHeading: "Metadados de conexão (navigator.connection)",
		connType: "Tipo efetivo",
		connDownlink: "Downlink est.",
		connRtt: "RTT est.",
		connSaveData: "Economia de dados",
		connUnsupported: "Este navegador não disponibiliza navigator.connection",
		sampleHeading: "Amostra leve de transferência estática",
		sampleNote: "Usa um recurso estático de ~195 KB da mesma origem para medir resposta curta.",
		samplesTitle: "Amostras RTT por rodada",
		crossHeading: "Continue verificando proxy e vazamentos",
		proxyLink: "Teste de velocidade proxy",
		webrtcLink: "Teste de vazamento WebRTC",
		dnsLink: "Teste de vazamento DNS",
		readyHint: "Clique em Iniciar teste para medir RTT HTTP e jitter."
	},
	ru: {
		honestNote: "Честный локальный тест: измеряет реальный HTTP RTT, среднее, P95, джиттер и ошибки по статическим файлам этого же домена — без трекеров и выдуманных 1000 Мбит/с.",
		roundsLabel: "Раунды",
		start: "Начать тест",
		rerun: "Повторить",
		running: "Измерение...",
		copyReport: "Копировать отчёт",
		copied: "Скопировано",
		avgRtt: "Средний RTT",
		jitter: "Джиттер (Jitter)",
		p95: "P95 задержка",
		minMax: "Мин / Макс",
		failRate: "Ошибки",
		connHeading: "Метаданные сети (navigator.connection)",
		connType: "Тип сети",
		connDownlink: "Оценка канала",
		connRtt: "Оценка RTT",
		connSaveData: "Экономия трафика",
		connUnsupported: "Этот браузер не поддерживает navigator.connection",
		sampleHeading: "Лёгкий тест передачи статики",
		sampleNote: "Использует статический файл ~195 КБ с того же домена для оценки отклика.",
		samplesTitle: "Замеры HTTP RTT по раундам",
		crossHeading: "Дополнительные проверки сети и прокси",
		proxyLink: "Тест скорости прокси",
		webrtcLink: "Тест утечек WebRTC",
		dnsLink: "Тест утечек DNS",
		readyHint: "Нажмите «Начать тест» для замера RTT и джиттера."
	}
};

function readNetworkInfo(): NetworkInfo {
	if (typeof navigator === "undefined") {
		return { supported: false, effectiveType: "N/A", downlinkMbps: null, rttMs: null, saveData: null };
	}
	const nav = navigator as Navigator & {
		connection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
		mozConnection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
		webkitConnection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
	};
	const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
	if (!conn) return { supported: false, effectiveType: "N/A", downlinkMbps: null, rttMs: null, saveData: null };
	return {
		supported: true,
		effectiveType: conn.effectiveType || "unknown",
		downlinkMbps: typeof conn.downlink === "number" ? conn.downlink : null,
		rttMs: typeof conn.rtt === "number" ? conn.rtt : null,
		saveData: typeof conn.saveData === "boolean" ? conn.saveData : null
	};
}

function calcPercentile(sorted: number[], p: number): number | null {
	if (!sorted.length) return null;
	const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
	return sorted[Math.max(0, idx)];
}

export function SpeedTestLab({ locale = "en" }: { locale?: Locale }) {
	const t = UI[locale] ?? UI.en;
	const [rounds, setRounds] = useState<5 | 8 | 12>(5);
	const [conn, setConn] = useState<NetworkInfo>({ supported: false, effectiveType: "N/A", downlinkMbps: null, rttMs: null, saveData: null });
	const [copied, setCopied] = useState(false);
	const [summary, setSummary] = useState<ProbeSummary>({
		status: "idle",
		samples: [],
		avgMs: null,
		minMs: null,
		maxMs: null,
		p95Ms: null,
		jitterMs: null,
		failPct: 0,
		sampleBytes: null,
		sampleElapsedMs: null,
		sampleMbps: null
	});

	useEffect(() => {
		const id = window.setTimeout(() => setConn(readNetworkInfo()), 0);
		return () => window.clearTimeout(id);
	}, []);

	const runTest = useCallback(async () => {
		trackToolRun("speed-test", locale);
		setConn(readNetworkInfo());
		setSummary({
			status: "running",
			samples: [],
			avgMs: null,
			minMs: null,
			maxMs: null,
			p95Ms: null,
			jitterMs: null,
			failPct: 0,
			sampleBytes: null,
			sampleElapsedMs: null,
			sampleMbps: null
		});

		const samples: SampleRow[] = [];
		let failures = 0;

		for (let i = 1; i <= rounds; i++) {
			const start = performance.now();
			try {
				const res = await fetch(`/indexnow-key.txt?bh_st=${Date.now()}-${i}`, { cache: "no-store" });
				await res.arrayBuffer();
				const elapsed = Number((performance.now() - start).toFixed(1));
				if (res.ok) {
					samples.push({ round: i, rttMs: elapsed, ok: true });
				} else {
					failures++;
					samples.push({ round: i, rttMs: null, ok: false });
				}
			} catch {
				failures++;
				samples.push({ round: i, rttMs: null, ok: false });
			}
			const okRtts = samples.filter(s => s.ok && s.rttMs !== null).map(s => s.rttMs as number);
			const sorted = [...okRtts].sort((a, b) => a - b);
			const avgMs = okRtts.length ? Number((okRtts.reduce((a, b) => a + b, 0) / okRtts.length).toFixed(1)) : null;
			const diffs: number[] = [];
			for (let j = 1; j < okRtts.length; j++) diffs.push(Math.abs(okRtts[j] - okRtts[j - 1]));
			const jitterMs = diffs.length ? Number((diffs.reduce((a, b) => a + b, 0) / diffs.length).toFixed(1)) : 0;
			setSummary(prev => ({
				...prev,
				samples: [...samples],
				avgMs,
				minMs: sorted.length ? sorted[0] : null,
				maxMs: sorted.length ? sorted[sorted.length - 1] : null,
				p95Ms: calcPercentile(sorted, 95),
				jitterMs: okRtts.length ? jitterMs : null,
				failPct: Number(((failures / samples.length) * 100).toFixed(1))
			}));
		}

		// Lightweight same-origin static transfer sample (~195 KB)
		let sampleBytes: number | null = null;
		let sampleElapsedMs: number | null = null;
		let sampleMbps: number | null = null;
		try {
			const t0 = performance.now();
			const res = await fetch(`/brand/browserhub-og.png?bh_dl=${Date.now()}`, { cache: "no-store" });
			const buf = await res.arrayBuffer();
			const dt = Math.max(1, performance.now() - t0);
			if (res.ok && buf.byteLength > 0) {
				sampleBytes = buf.byteLength;
				sampleElapsedMs = Number(dt.toFixed(1));
				sampleMbps = Number((((buf.byteLength * 8) / (dt / 1000)) / 1_000_000).toFixed(2));
			}
		} catch {
			// leave null when offline or blocked
		}

		setSummary(prev => ({
			...prev,
			status: "done",
			sampleBytes,
			sampleElapsedMs,
			sampleMbps
		}));
	}, [rounds, locale]);

	async function handleCopyReport() {
		const lines = [
			`BrowserHub Speed Test (Same-Origin Lightweight Probe)`,
			`Rounds: ${rounds} | Avg RTT: ${summary.avgMs ?? "N/A"} ms | Jitter: ${summary.jitterMs ?? "N/A"} ms | P95: ${summary.p95Ms ?? "N/A"} ms`,
			`Min/Max: ${summary.minMs ?? "N/A"} / ${summary.maxMs ?? "N/A"} ms | Failure: ${summary.failPct}%`,
			`Sample transfer: ${summary.sampleBytes ?? "N/A"} B in ${summary.sampleElapsedMs ?? "N/A"} ms (${summary.sampleMbps ?? "N/A"} Mbps est.)`,
			`navigator.connection: ${conn.supported ? `${conn.effectiveType}, downlink=${conn.downlinkMbps ?? "N/A"} Mbps, rtt=${conn.rttMs ?? "N/A"} ms` : "unsupported"}`,
			`URL: https://browserhub.co/${locale}/tools/speed-test/`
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
		trackCopyToolOutput("speed-test", "report", locale);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2000);
	}

	const maxBar = Math.max(10, ...summary.samples.map(s => s.rttMs ?? 0));

	return (
		<div className="space-y-5" data-lab="speed-test">
			<div className="flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3 text-xs leading-6 text-foreground/90">
				<ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
				<span>{t.honestNote}</span>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
				<div className="flex flex-wrap items-center gap-2">
					<span className="text-xs font-medium text-muted-foreground">{t.roundsLabel}:</span>
					{([5, 8, 12] as const).map(n => (
						<button
							key={n}
							type="button"
							disabled={summary.status === "running"}
							onClick={() => setRounds(n)}
							className={cn(
								"rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
								rounds === n ? "border-primary bg-primary/10 font-semibold text-primary" : "bg-background hover:border-primary/40"
							)}
						>
							{n}
						</button>
					))}
				</div>

				<div className="flex flex-wrap gap-2">
					<button
						type="button"
						data-speed-run
						disabled={summary.status === "running"}
						onClick={runTest}
						className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
					>
						{summary.status === "running" ? (
							<RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
						) : summary.status === "done" ? (
							<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
						) : (
							<Play className="h-3.5 w-3.5" aria-hidden="true" />
						)}
						<span>{summary.status === "running" ? t.running : summary.status === "done" ? t.rerun : t.start}</span>
					</button>
					{summary.status === "done" && (
						<button
							type="button"
							data-speed-copy
							onClick={handleCopyReport}
							className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-background px-3.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
						>
							{copied ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
							<span>{copied ? t.copied : t.copyReport}</span>
						</button>
					)}
				</div>
			</div>

			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.avgRtt}</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold" data-speed-avg>
						{summary.avgMs !== null ? `${summary.avgMs} ms` : "—"}
					</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.jitter}</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold" data-speed-jitter>
						{summary.jitterMs !== null ? `${summary.jitterMs} ms` : "—"}
					</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.p95}</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold" data-speed-p95>
						{summary.p95Ms !== null ? `${summary.p95Ms} ms` : "—"}
					</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.minMax}</p>
					<p className="mt-1.5 font-mono text-lg font-semibold">
						{summary.minMs !== null && summary.maxMs !== null ? `${summary.minMs} / ${summary.maxMs}` : "—"}
					</p>
				</div>
				<div className="rounded-xl border bg-card p-4">
					<p className="text-[11px] font-medium text-muted-foreground">{t.failRate}</p>
					<p className="mt-1.5 font-mono text-2xl font-semibold">
						{summary.samples.length ? `${summary.failPct}%` : "—"}
					</p>
				</div>
			</div>

			<div className="grid gap-5 lg:grid-cols-2">
				<div className="rounded-xl border bg-card p-5">
					<div className="flex items-center gap-2">
						<Activity className="h-4 w-4 text-primary" aria-hidden="true" />
						<h2 className="text-sm font-semibold">{t.samplesTitle}</h2>
					</div>
					{summary.samples.length === 0 ? (
						<p className="mt-4 text-sm text-muted-foreground">{t.readyHint}</p>
					) : (
						<ul className="mt-4 space-y-2 font-mono text-xs">
							{summary.samples.map(row => (
								<li key={row.round} className="flex items-center gap-3">
									<span className="w-8 shrink-0 text-muted-foreground">#{row.round}</span>
									<div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
										<div
											className={cn("h-full rounded-full transition-all", row.ok ? "bg-primary" : "bg-destructive")}
											style={{ width: row.ok && row.rttMs !== null ? `${Math.max(6, Math.round((row.rttMs / maxBar) * 100))}%` : "100%" }}
										/>
									</div>
									<span className="w-20 shrink-0 text-right">{row.ok && row.rttMs !== null ? `${row.rttMs} ms` : "ERR"}</span>
								</li>
							))}
						</ul>
					)}
				</div>

				<div className="space-y-4">
					<div className="rounded-xl border bg-card p-5">
						<div className="flex items-center gap-2">
							<Wifi className="h-4 w-4 text-primary" aria-hidden="true" />
							<h2 className="text-sm font-semibold">{t.connHeading}</h2>
						</div>
						{conn.supported ? (
							<dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
								<div>
									<dt className="text-muted-foreground">{t.connType}</dt>
									<dd className="mt-0.5 font-mono font-semibold">{conn.effectiveType}</dd>
								</div>
								<div>
									<dt className="text-muted-foreground">{t.connDownlink}</dt>
									<dd className="mt-0.5 font-mono font-semibold">{conn.downlinkMbps !== null ? `${conn.downlinkMbps} Mbps` : "N/A"}</dd>
								</div>
								<div>
									<dt className="text-muted-foreground">{t.connRtt}</dt>
									<dd className="mt-0.5 font-mono font-semibold">{conn.rttMs !== null ? `${conn.rttMs} ms` : "N/A"}</dd>
								</div>
								<div>
									<dt className="text-muted-foreground">{t.connSaveData}</dt>
									<dd className="mt-0.5 font-mono font-semibold">{conn.saveData === null ? "N/A" : conn.saveData ? "ON" : "OFF"}</dd>
								</div>
							</dl>
						) : (
							<p className="mt-3 text-xs text-muted-foreground">{t.connUnsupported}</p>
						)}
					</div>

					<div className="rounded-xl border bg-card p-5">
						<h2 className="text-sm font-semibold">{t.sampleHeading}</h2>
						<p className="mt-1.5 font-mono text-xl font-semibold">
							{summary.sampleMbps !== null ? `${summary.sampleMbps} Mbps` : "—"}
						</p>
						<p className="mt-1 text-xs leading-5 text-muted-foreground">
							{summary.sampleBytes !== null && summary.sampleElapsedMs !== null
								? `${Math.round(summary.sampleBytes / 1024)} KB / ${summary.sampleElapsedMs} ms — `
								: ""}
							{t.sampleNote}
						</p>
					</div>
				</div>
			</div>

			<div className="rounded-xl border border-primary/25 bg-primary/[0.04] p-4">
				<p className="text-sm font-semibold">{t.crossHeading}</p>
				<div className="mt-3 flex flex-wrap gap-2">
					<Link href={localePath(locale, "tools/proxy-speed-test")} className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">{t.proxyLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/webrtc-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.webrtcLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
					<Link href={localePath(locale, "tools/dns-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{t.dnsLink}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
				</div>
			</div>

			<ToolResultCta slug="speed-test" locale={locale} riskDetected={summary.failPct > 0 || (summary.avgMs !== null && summary.avgMs > 300)} />
		</div>
	);
}
