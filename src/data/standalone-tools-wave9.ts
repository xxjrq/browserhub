import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave9: StandaloneToolDef[] = [
	{
		slug: "proxy-speed-test",
		categorySlug: "network-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["proxydetect", "dnsleaktest", "ipqualityscore"],
		relatedGuideSlugs: ["configure-socks5-proxy", "residential-vs-datacenter-proxies", "err-proxy-connection-failed-chrome-fix"],
		relatedFingerprintSlugs: ["dns", "tls", "webrtc"],
		keywords: ["proxy speed test", "proxy location checker", "proxy ip checker", "测速", "網速測試", "latency jitter test", "proxy latency checker", "browser speed test"],
		copy: {
			"zh-cn": {
				name: "代理测速与延迟抖动测试",
				title: "代理测速与延迟抖动在线测试（RTT/带宽）",
				eyebrow: "真实出口链路 · 零虚构节点",
				h1: "代理测速与延迟抖动（RTT / Jitter / 带宽）测试工具",
				shortDesc: "实测当前浏览器出口到多 HTTPS 端点的 RTT、P95、抖动与并发下载吞吐，评级稳定度。",
				description: "免费在线代理测速工具：直接测量当前浏览器出口链路的真实 RTT、抖动、失败率与并发下载带宽估算，显示接入边缘节点并一键复制诊断报告，纯本地零登录。",
				featuresHeading: "核心测速指标与透明原则",
				features: [
					"并发探测 BrowserHub Origin、Cloudflare Speed、Anycast Trace 与 1.1.1.1 四个真实 HTTPS 端点",
					"自动剔除冷启动握手噪声，计算 Min / Avg / P95 / Max RTT、Jitter 抖动与失败率",
					"三档并发下载吞吐估算（1 MB / 4 MB / 8 MB），流式读取真实字节数计算 Mbps",
					"直接回显接入边缘 POP 机房、国家城市与 ASN，绝不虚构海外测试节点",
					"支持自定义 HTTPS 测速地址（CORS）并一键复制 Markdown / JSON 诊断报告"
				],
				stepsHeading: "如何使用本工具评估代理线路质量",
				steps: [
					"先在独立指纹环境或系统代理中启用待测代理，再打开本页并选择下载档位（轻度/标准/深度）。",
					"点击「开始测速」等待多端点 RTT 采样与并发下载估算完成，重点观察 P95 延迟、抖动与失败率。",
					"根据 A+ 到 D 的稳定性评级判断线路是否适合电商后台、广告投放或自动化，并复制报告留档对比。"
				],
				sections: [
					{
						heading: "为什么代理测速不能只看单次 Ping 或峰值带宽？",
						body: "跨境多账号操作（如亚马逊后台、TikTok Shop、Google Ads）真正敏感的是请求抖动（Jitter）、P95 长尾延迟和丢包率，而不是单一测速站的峰值 Mbps。一条峰值 100 Mbps 但每分钟出现 2 次超时的中转线路，远不如一条 20 Mbps 且抖动稳定在 15 ms 以内的静态住宅 ISP。\n\n本工具采用真实浏览器 fetch() 计时并排除首包冷握手干扰，能更贴近实际网页与 API 调用体验。"
					},
					{
						heading: "浏览器端测速与命令行测速的边界说明",
						body: "网页测速测的是你当前浏览器完整代理链路（包含 TLS 握手、代理认证、浏览器连接池与目标边缘节点）的真实端到端表现。我们如实标注接入边缘 POP，不虚构「香港/东京/洛杉矶」假测速列表；若代理拦截了第三方域名，对应端点会明确标记不可达而非填入伪造数字。"
					}
				],
				faqHeading: "代理测速常见问题",
				faq: [
					{
						question: "测出来的速度是我的本地宽带还是代理出口速度？",
						answer: "测的是当前浏览器实际生效的出口链路。若未开代理则是本地宽带直连速度；若为当前浏览器或指纹环境绑定了 HTTP/SOCKS5 代理，测出的就是经过该代理的端到端延迟与下载吞吐。"
					},
					{
						question: "为什么不同时间段测出来的 Mbps 波动较大？",
						answer: "共享住宅代理和跨境中转节点受晚高峰拥塞、上游 ISP 限速与边缘 POP 路由切换影响明显。建议在同一档位下分别于早、中、晚各测一次并复制报告对比。"
					},
					{
						question: "多高延迟和多大抖动适合跨境多账号与自动化？",
						answer: "通常平均 RTT 低于 180 ms、抖动低于 35 ms、失败率为 0% 体验较为流畅；若平均 RTT 超过 280 ms 或出现丢包，建议更换更近区域或质量更高的静态住宅 ISP 节点。"
					}
				],
				relatedHeading: "相关代理工具与排查指南",
				cta: {
					badge: "多环境代理管理",
					badgeRisk: "检测到高延迟或丢包风险",
					titleNormal: "需要为不同地区账号分别绑定独立稳定代理？",
					titleRisk: "当前出口延迟偏高或存在丢包，建议按环境独立配置与隔离",
					bodyNormal: "不同账号混用同一条链路既影响速度也容易产生关联。使用 EasyBR 为每个环境绑定独立代理并自动对齐时区语言，可免费领取 5 个永久隔离环境。",
					bodyRisk: "实测线路出现高延迟、抖动或失败率异常，可能触发站点超时或重试风控。通过 EasyBR 独立管理多条优质代理与浏览器环境，免费领取 5 个永久独立环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，测速结果仅供选型参考。"
				}
			},
			en: {
				name: "Proxy Speed Test",
				title: "Proxy Speed Test: Latency, Jitter & Location",
				eyebrow: "Real Egress Probe · Zero Fake Nodes",
				h1: "Proxy Speed Test & Proxy Location Latency Checker",
				shortDesc: "Measure live RTT, P95, jitter, packet loss, and observed POP location over your browser proxy.",
				description: "Free proxy speed test and live proxy location checker measuring RTT, jitter, loss, and download Mbps across real HTTPS endpoints with observed edge POP details.",
				featuresHeading: "Core Speed Metrics & Transparency",
				features: [
					"Probes four real HTTPS endpoints: BrowserHub Origin, Cloudflare Speed Edge, Anycast Trace, and 1.1.1.1",
					"Excludes initial cold TLS setup noise to compute Min / Avg / P95 / Max RTT, jitter, and loss rate",
					"Three selectable concurrent download tiers (1 MB, 4 MB, 8 MB) using real streamed byte counts",
					"Displays the actual observed edge POP, country, city, and ASN with zero fabricated regions",
					"Supports custom CORS-enabled HTTPS targets plus one-click Markdown or JSON report copy"
				],
				stepsHeading: "How to Benchmark a Proxy Route",
				steps: [
					"Enable your proxy inside your browser profile or system settings, then choose a Light, Standard, or Deep download tier.",
					"Click Start Speed Test to run multi-endpoint RTT probes and concurrent download streams; watch P95 latency, jitter, and loss.",
					"Use the A+ to D link grade to judge fit for ecommerce, ad ops, or automation, and copy the report to compare vendors."
				],
				sections: [
					{
						heading: "Why Peak Mbps Matters Less Than Jitter and P95 Latency",
						body: "Multi-account workflows such as store consoles and ad dashboards suffer far more from latency spikes, high jitter, and dropped requests than from modest peak bandwidth. A steady 20 Mbps static residential ISP line with 15 ms jitter outperforms a bursty 100 Mbps tunnel that randomly times out.\n\nBecause this test runs inside the browser via fetch(), it captures real proxy negotiation, TLS overhead, and browser connection behavior."
					},
					{
						heading: "Honest Measurement Boundaries",
						body: "Every figure reflects your live browser egress path to real public HTTPS endpoints — we never fabricate fake regional city nodes. If a proxy blocks a third-party endpoint, that row is explicitly marked unreachable instead of showing estimated numbers."
					}
				],
				faqHeading: "Proxy Speed Test FAQ",
				faq: [
					{
						question: "Does this test my local ISP or my proxy exit?",
						answer: "It measures whatever egress path your current browser uses. Without a proxy it reflects your direct connection; inside a proxied profile it captures the real end-to-end proxy latency and throughput."
					},
					{
						question: "Why do download speeds change across different hours?",
						answer: "Shared residential pools and cross-region relays fluctuate with peak congestion, upstream throttling, and POP routing changes. Run the same tier morning and evening to compare consistency."
					},
					{
						question: "What latency and jitter are safe for multi-account ops?",
						answer: "Average RTT under 180 ms, jitter below 35 ms, and 0% loss generally feel responsive. Values above 280 ms or noticeable failures warrant testing a closer or higher-quality residential ISP exit."
					},
					{
						question: "How do I pair this speed test with a proxy IP checker or location checker?",
						answer: "First confirm the exit IP, country, city, ASN, and native vs broadcast status in our My IP & Proxy Location Checker, then run this speed test to measure real latency, jitter, and POP routing on the same browser profile."
					}
				],
				relatedHeading: "Related Proxy Tools & Guides",
				cta: {
					badge: "Per-Profile Proxy Routing",
					badgeRisk: "High Latency or Loss Detected",
					titleNormal: "Assign dedicated proxy routes to each isolated profile",
					titleRisk: "Elevated latency or loss detected — isolate and stabilize proxy routes",
					bodyNormal: "Sharing one slow route across accounts hurts both speed and separation. EasyBR binds separate proxies and locales per profile with 5 permanently free isolated profiles.",
					bodyRisk: "Your current route showed high latency, jitter, or request failures that can trigger retries. Manage dedicated exits per Chromium profile with EasyBR — 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; results reflect your current path."
				}
			},
			ja: {
				name: "プロキシ速度テスト",
				title: "プロキシ速度テスト：遅延・ジッター・帯域計測",
				eyebrow: "実出口回線計測 · 架空ノードなし",
				h1: "プロキシ速度テスト（RTT・ジッター・ダウンロード帯域）",
				shortDesc: "現在のブラウザ出口から複数 HTTPS エンドポイントへの RTT、ジッター、損失率と実測帯域を計測。",
				description: "無料のブラウザ速度テスト。現在の出口回線の RTT、P95、ジッター、失敗率および並列ダウンロード Mbps を実測し、診断レポートをコピーできます。",
				featuresHeading: "主な計測指標",
				features: [
					"4つの実 HTTPS エンドポイント（Origin / Cloudflare Speed / Trace / 1.1.1.1）を並列計測",
					"Min / Avg / P95 / Max RTT・ジッター・失敗率を自動計算",
					"1 MB / 4 MB / 8 MB の3段階ダウンロード負荷を選択可能",
					"実測エッジ POP・国・都市・ASN をそのまま表示（架空ノードなし）",
					"カスタム HTTPS エンドポイント対応＆診断レポートのワンクリックコピー"
				],
				stepsHeading: "プロキシ計測の手順",
				steps: [
					"計測したいプロキシをブラウザに適用し、ダウンロード負荷を選びます。",
					"「計測開始」を押して遅延とダウンロード帯域の結果を確認します。",
					"A+〜D のグレードを参考に回線の安定性を比較し、レポートを保存します。"
				],
				sections: [
					{
						heading: "最大速度よりもジッターと P95 が重要な理由",
						body: "EC 管理画面や広告運用では、最大 Mbps より安定した応答時間と低い失敗率が重要です。fetch() によるブラウザ実測で実際の TLS・プロキシ経由体感を把握できます。"
					}
				],
				faqHeading: "よくある質問（速度テスト）",
				faq: [
					{
						question: "ローカル回線とプロキシのどちらを測りますか？",
						answer: "現在のブラウザが実際に使用している出口回線を計測します。プロキシ設定中はプロキシ経由の実測値になります。"
					},
					{
						question: "計測結果はサーバーに保存されますか？",
						answer: "いいえ。すべての計測とレポート生成はブラウザ内で完結します。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "プロファイル別プロキシ管理",
					badgeRisk: "高遅延・損失を検出",
					titleNormal: "アカウントごとに専用プロキシを安定割り当て",
					titleRisk: "遅延や失敗率が高めです。回線と環境を分離しましょう",
					bodyNormal: "EasyBR は各プロファイルへ独立したプロキシと地域設定を割り当てられます。5 環境まで永久無料です。",
					bodyRisk: "タイムアウトや再認証を防ぐため、EasyBR の 5 つの無料環境で独立プロキシ運用を試せます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "프록시 속도 테스트",
				title: "프록시 속도 테스트: 지연·지터·대역폭 측정",
				eyebrow: "실제 출구 측정 · 가짜 노드 없음",
				h1: "프록시 속도 테스트 (RTT / 지터 / 다운로드)",
				shortDesc: "현재 브라우저 출구의 실제 RTT, P95, 지터, 손실률 및 병렬 다운로드 Mbps를 측정합니다.",
				description: "무료 브라우저 프록시 속도 테스트로 실제 HTTPS 엔드포인트 기준 RTT, 지터, 손실률과 다운로드 대역폭을 확인하고 진단 리포트를 복사하세요.",
				featuresHeading: "주요 측정 지표",
				features: [
					"4개의 실제 HTTPS 엔드포인트 동시 지연 측정",
					"Min / Avg / P95 / Max RTT, 지터, 실패율 계산",
					"1 MB / 4 MB / 8 MB 다운로드 테스트 단계 선택",
					"실제 감지된 엣지 POP, 국가, ASN 표시",
					"Markdown / JSON 진단 리포트 원클릭 복사"
				],
				stepsHeading: "측정 절차",
				steps: [
					"브라우저에 프록시를 적용하고 테스트 크기를 선택합니다.",
					"측정 시작을 눌러 RTT와 다운로드 속도를 확인합니다.",
					"안정성 등급을 보고 리포트를 복사해 비교합니다."
				],
				sections: [
					{
						heading: "최고 속도보다 지터와 P95가 중요한 이유",
						body: "다중 계정 운영에서는 최대 Mbps보다 일정한 응답 속도와 낮은 오류율이 훨씬 중요합니다."
					}
				],
				faqHeading: "자주 묻는 질문 (속도 테스트)",
				faq: [
					{
						question: "내 회선인가요, 프록시 속도인가요?",
						answer: "현재 브라우저가 사용하는 실제 출구 경로를 측정합니다. 프록시를 켠 상태면 프록시 경유 속도입니다."
					},
					{
						question: "측정 데이터가 저장되나요?",
						answer: "아니요. 모든 계산은 브라우저에서 로컬로 수행됩니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "프로필별 프록시 관리",
					badgeRisk: "고지연 또는 손실 감지",
					titleNormal: "계정별로 안정적인 전용 프록시를 분리하세요",
					titleRisk: "지연 또는 손실이 높습니다. 독립 환경으로 관리하세요",
					bodyNormal: "EasyBR은 프로필마다 독립 프록시를 연결할 수 있으며 5개 무료 환경을 제공합니다.",
					bodyRisk: "EasyBR의 5개 무료 격리 환경으로 프록시 경로와 지역 설정을 안정화하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Test de velocidad proxy",
				title: "Test de velocidad proxy: latencia y jitter",
				eyebrow: "Salida real · Sin nodos ficticios",
				h1: "Test de velocidad de proxy (RTT, jitter y descarga)",
				shortDesc: "Mide RTT real, P95, jitter, pérdida y Mbps de descarga concurrente desde tu navegador.",
				description: "Prueba gratuita de velocidad de proxy con latencia RTT, jitter, pérdida y descarga concurrente real, además de informe copiable y cero nodos inventados.",
				featuresHeading: "Métricas principales",
				features: [
					"Sondeo real en 4 endpoints HTTPS públicos y de origen",
					"Cálculo de Min, Avg, P95, Max RTT, jitter y pérdida",
					"Tres niveles de descarga concurrente (1, 4 y 8 MB)",
					"Muestra el POP de borde, país y ASN observados",
					"Copia de informe en Markdown o JSON en un clic"
				],
				stepsHeading: "Cómo medir tu proxy",
				steps: [
					"Activa el proxy en tu perfil y elige el nivel de descarga.",
					"Pulsa Iniciar test para recopilar latencia y ancho de banda.",
					"Compara la calificación A+–D y copia el informe."
				],
				sections: [
					{
						heading: "Por qué el jitter importa más que los Mbps pico",
						body: "En paneles de ecommerce o publicidad, la estabilidad y una baja tasa de errores son más decisivas que un pico momentáneo de descarga."
					}
				],
				faqHeading: "Preguntas frecuentes de velocidad",
				faq: [
					{
						question: "¿Mide mi red local o el proxy?",
						answer: "Mide exactamente la salida activa del navegador actual. Con proxy activo refleja el rendimiento a través de ese proxy."
					},
					{
						question: "¿Se guardan mis resultados?",
						answer: "No. Todas las mediciones e informes se generan localmente en el navegador."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Gestión de proxies",
					badgeRisk: "Alta latencia o pérdida",
					titleNormal: "Asigna un proxy estable a cada perfil aislado",
					titleRisk: "Latencia elevada detectada: aísla y estabiliza tus rutas",
					bodyNormal: "EasyBR vincula proxies y zonas horarias independientes por perfil con 5 perfiles gratuitos.",
					bodyRisk: "Reduce timeouts gestionando salidas dedicadas en 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Teste de velocidade proxy",
				title: "Teste de velocidade proxy: latência e banda",
				eyebrow: "Saída real · Sem nós falsos",
				h1: "Teste de velocidade de proxy (RTT, jitter e download)",
				shortDesc: "Meça RTT real, P95, jitter, perda e Mbps concorrentes da saída atual do navegador.",
				description: "Verificador de proxy gratuito para testar proxy na saída real do navegador: meça RTT, jitter, perda e download em HTTPS para operações de proxy e multilogin.",
				featuresHeading: "Métricas medidas",
				features: [
					"Medição em 4 endpoints HTTPS reais",
					"Min, Avg, P95, Max RTT, jitter e perda de pacotes",
					"Três cargas de download concorrente (1, 4 e 8 MB)",
					"Exibe o POP, país e ASN realmente observados",
					"Cópia rápida de relatório em Markdown ou JSON"
				],
				stepsHeading: "Como testar seu proxy",
				steps: [
					"Configure o proxy no perfil e escolha a carga de download.",
					"Clique em Iniciar teste e acompanhe RTT e vazão.",
					"Avalie a nota de estabilidade e copie o relatório."
				],
				sections: [
					{
						heading: "Por que estabilidade supera pico de download",
						body: "Quem precisa testar proxy para operações de proxy e multilogin depende mais de baixa variação de latência (jitter) e zero perda do que de um pico isolado de banda. Use este verificador de proxy antes de vincular um nó a perfis comerciais para evitar timeouts, quedas de sessão e reconexões."
					}
				],
				faqHeading: "Dúvidas sobre o teste de velocidade",
				faq: [
					{
						question: "O teste mede minha internet ou o proxy?",
						answer: "Mede a rota de saída ativa no navegador atual — incluindo o proxy quando estiver habilitado."
					},
					{
						question: "Como testar proxy antes de usar em proxy e multilogin?",
						answer: "Ative o proxy no perfil desejado, rode este verificador de proxy para conferir RTT, P95, jitter e perda de pacotes, e confirme também WebRTC e DNS no BrowserScan Alternative antes do login."
					},
					{
						question: "Os dados ficam salvos?",
						answer: "Não. Os cálculos acontecem localmente no seu navegador."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Proxies por perfil",
					badgeRisk: "Alta latência detectada",
					titleNormal: "Vincule proxies dedicados a cada perfil isolado",
					titleRisk: "Latência ou perda elevada detectada na sua rota",
					bodyNormal: "EasyBR oferece 5 perfis isolados grátis para sempre com proxy e fuso independentes.",
					bodyRisk: "Estabilize sua operação com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Тест скорости прокси",
				title: "Тест скорости прокси: пинг, джиттер, канал",
				eyebrow: "Реальный замер · Без фейковых узлов",
				h1: "Тест скорости прокси (RTT, джиттер и загрузка)",
				shortDesc: "Измеряет реальный RTT, P95, джиттер, потери и скорость загрузки через текущий выход браузера.",
				description: "Бесплатный браузерный тест скорости прокси: реальный RTT, джиттер, потери и оценка скорости загрузки HTTPS с копируемым отчётом.",
				featuresHeading: "Ключевые метрики",
				features: [
					"Замер до 4 реальных HTTPS-эндпоинтов",
					"Расчёт Min / Avg / P95 / Max RTT, джиттера и потерь",
					"Три режима загрузки (1 / 4 / 8 МБ)",
					"Отображение реального POP, страны и ASN",
					"Копирование отчёта в Markdown или JSON"
				],
				stepsHeading: "Как проверить скорость прокси",
				steps: [
					"Включите прокси в браузере и выберите объём загрузки.",
					"Нажмите «Начать тест» и изучите RTT и Mbps.",
					"Оцените стабильность и скопируйте отчёт."
				],
				sections: [
					{
						heading: "Почему джиттер важнее пиковой скорости",
						body: "Для рабочих кабинетов и мультиаккаунтов стабильный отклик и нулевые потери гораздо важнее максимальных цифр загрузки."
					}
				],
				faqHeading: "Частые вопросы о тесте скорости",
				faq: [
					{
						question: "Измеряется локальный канал или прокси?",
						answer: "Измеряется текущий активный маршрут браузера — включая прокси, если он включён."
					},
					{
						question: "Сохраняются ли результаты?",
						answer: "Нет, все вычисления выполняются локально в браузере."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Прокси по профилям",
					badgeRisk: "Высокая задержка или потери",
					titleNormal: "Назначайте отдельный прокси каждому профилю",
					titleRisk: "Обнаружена высокая задержка или потери пакетов",
					bodyNormal: "EasyBR предоставляет 5 бесплатных изолированных профилей навсегда.",
					bodyRisk: "Управляйте стабильными прокси в 5 бесплатных профилях EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "proxy-format-converter",
		categorySlug: "proxy-detection",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["proxydetect", "ipqualityscore", "playwright"],
		relatedGuideSlugs: ["proxy-format-converter-cidr-checker", "configure-socks5-proxy", "configure-http-proxy"],
		relatedFingerprintSlugs: ["dns", "webrtc", "timezone"],
		keywords: ["proxy format converter", "代理格式转换", "adspower proxy csv", "clash proxies yaml", "socks5 formatter"],
		copy: {
			"zh-cn": {
				name: "代理格式批量转换器",
				title: "代理格式批量转换器（EasyBR/AdsPower/Clash）",
				eyebrow: "纯本地零上传 · 批量去重校验",
				h1: "代理格式批量转换器（host:port:user:pass / CSV / JSON / Clash）",
				shortDesc: "纯本地互转多种代理格式，支持去重、端口校验、/24 C 段重叠告警与导出 CSV/YAML。",
				description: "免费在线代理格式批量转换器：支持 host:port:user:pass、user:pass@host:port、socks5://、http:// 与 EasyBR/AdsPower CSV、JSON、Clash YAML 互转，纯本地零上传。",
				featuresHeading: "批量转换与风控预检能力",
				features: [
					"自动识别混合排版的 socks5://、socks5h://、http://、https://、IPv6 及冒号/艾特格式",
					"一键输出 EasyBR / AdsPower 批量导入 CSV、带 /24 标签 JSON、Clash YAML 与标准 URI",
					"严格校验端口号（1–65535）与 IPv4 段值，逐行输出明确错误原因",
					"支持自动去重、密码掩码预览、同 /24 C 段重叠风控告警",
					"100% 浏览器内存本地计算，绝不上传任何代理账号密码凭证"
				],
				stepsHeading: "如何使用批量转换与导出",
				steps: [
					"将供应商提供的原始代理列表粘贴至左侧输入框（支持不同格式混排与 # 注释行）。",
					"选择默认协议与目标格式（如 EasyBR/AdsPower CSV 或 Clash YAML），按需勾选自动去重。",
					"核查下方有效数量与 /24 C 段告警，确认无误后一键复制或导出文件。"
				],
				sections: [
					{
						heading: "为什么导入多账号浏览器前必须做 /24 C 段重叠检查？",
						body: "许多低价代理池会把大量端口映射到同一个 /24 网段（如 198.51.100.1–254）上。如果同时将多组高价值账号绑定到同一 C 段出口，平台风控很容易通过子网聚合建立关联。\n\n转换时先去掉重复节点并标记共享 /24 段，能显著降低批量导入后的异常验证率。"
					},
					{
						heading: "敏感凭证隐私保护说明",
						body: "代理用户名与密码属于高敏感网络凭证。本工具不会向 BrowserHub 或任何第三方服务器发起上传请求，所有解析、去重、掩码预览与文件导出都在你的本地浏览器内存中完成。"
					}
				],
				faqHeading: "代理格式转换常见问题",
				faq: [
					{
						question: "支持密码里含有冒号或特殊字符的代理吗？",
						answer: "支持。冒号四段式解析会自动保留第四段之后的全部字符作为密码；转为 URI 格式时会自动执行 URL 编码，避免因 @ / # 字符导致客户端解析失败。"
					},
					{
						question: "导出的 CSV 可以直接用于 EasyBR 或 AdsPower 吗？",
						answer: "导出的 CSV 含标准列头 profile_name,proxy_type,host,port,username,password，覆盖主流指纹浏览器的批量导入模板；不同版本字段名若略有调整，只需在导入映射界面核对列头即可。"
					},
					{
						question: "我的代理密码会被记录或发送到服务器吗？",
						answer: "不会。全部转换纯本地运行，零网络上传。建议妥善保管导出的本地 CSV / YAML 文件，不要在公共仓库中明文提交。"
					}
				],
				relatedHeading: "相关工具与代理配置指南",
				cta: {
					badge: "批量导入与隔离",
					badgeRisk: "发现重复代理 / C 段重叠或错误",
					titleNormal: "转换完代理后，一键导入独立隔离环境开始运营",
					titleRisk: "检测到 /24 C 段重叠、重复项或异常行，建议先清洗再分配至独立环境",
					bodyNormal: "使用 EasyBR 批量管理独立 Chromium 环境与对应代理，自动同步时区、语言和 WebRTC 策略，免费领取 5 个永久隔离环境。",
					bodyRisk: "多个账号共用同 /24 C 段或重复出口极易引发关联。使用 EasyBR 按环境严格一对一隔离代理与指纹，新用户领取 5 个永久免费环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，导入前请先校验代理可用性。"
				}
			},
			en: {
				name: "Proxy Format Converter",
				title: "Proxy Format Converter: Bulk CSV, JSON & Clash",
				eyebrow: "100% Local · Zero Upload",
				h1: "Proxy Format Converter (CSV, JSON, Clash & URI)",
				shortDesc: "Convert mixed proxy lists locally with validation, dedupe, /24 overlap alerts, and CSV/YAML export.",
				description: "Free client-side proxy format converter: convert host:port:user:pass, user:pass@host:port, socks5://, and http:// into EasyBR/AdsPower CSV, JSON, or Clash YAML with zero upload.",
				featuresHeading: "Bulk Conversion & Validation Features",
				features: [
					"Auto-detects mixed socks5://, socks5h://, http://, https://, IPv6, colon, and @ syntax",
					"Exports EasyBR / AdsPower batch CSV, JSON (with /24 metadata), Clash YAML, and standard URIs",
					"Strict port validation (1–65535) and IPv4 octet checks with per-line error reporting",
					"Automatic deduplication, password masking toggle, and shared /24 subnet overlap alerts",
					"100% local in-memory processing — proxy credentials are never uploaded"
				],
				stepsHeading: "How to Convert and Audit a Proxy List",
				steps: [
					"Paste your raw proxy list on the left (mixed formats and # comment lines are supported).",
					"Choose a default scheme and target output format such as EasyBR/AdsPower CSV or Clash YAML.",
					"Review valid counts, validation errors, and /24 overlap flags, then copy or download the file."
				],
				sections: [
					{
						heading: "Why Check Shared /24 Subnets Before Bulk Import?",
						body: "Many budget pools allocate consecutive ports or IPs within a single /24 block. Putting multiple sensitive accounts on the same /24 increases subnet correlation risk even when the exact IP differs.\n\nDeduplicating and flagging shared /24 ranges before importing saves cleanup time later."
					},
					{
						heading: "Zero-Upload Credential Safety",
						body: "Proxy usernames and passwords are sensitive credentials. This converter executes strictly in browser memory with zero network calls, and includes a masking toggle for screen sharing."
					}
				],
				faqHeading: "Proxy Format Converter FAQ",
				faq: [
					{
						question: "Does it handle special characters or colons in passwords?",
						answer: "Yes. Colon-separated parsing preserves extra colons in the password field, and URI exports automatically URL-encode special characters like @ and #."
					},
					{
						question: "Can I import the CSV directly into EasyBR or AdsPower?",
						answer: "The CSV uses standard columns (profile_name, proxy_type, host, port, username, password). Map headers inside your browser's batch import dialog if a specific version uses custom labels."
					},
					{
						question: "Are my proxy passwords ever uploaded?",
						answer: "No. Everything runs locally in your browser without sending any requests. Keep downloaded CSV or YAML files stored securely."
					}
				],
				relatedHeading: "Related Tools & Proxy Guides",
				cta: {
					badge: "Batch Profile Isolation",
					badgeRisk: "Overlap or Errors Detected",
					titleNormal: "Ready to assign converted proxies to isolated profiles?",
					titleRisk: "Shared /24 subnets, duplicates, or errors found — clean before import",
					bodyNormal: "EasyBR binds each converted proxy to its own Chromium profile with synced timezone and language — claim 5 free profiles forever.",
					bodyRisk: "Sharing a /24 subnet or duplicate exit across accounts raises linkage risk. Assign cleaned 1:1 routes in EasyBR with 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; verify proxies before production use."
				}
			},
			ja: {
				name: "プロキシ形式変換ツール",
				title: "プロキシ形式一括変換（CSV / JSON / Clash）",
				eyebrow: "完全ローカル · 送信なし",
				h1: "プロキシ形式一括変換ツール（URI / CSV / JSON / Clash）",
				shortDesc: "混在したプロキシリストをローカルで相互変換し、重複除去・/24 警告・CSV/YAML 出力に対応。",
				description: "無料のローカルプロキシ形式変換ツール。host:port:user:pass や URI を EasyBR/AdsPower CSV、JSON、Clash YAML へ一括変換できます。",
				featuresHeading: "主な変換機能",
				features: [
					"socks5://・http://・IPv6・コロン区切り混在入力を自動判別",
					"EasyBR / AdsPower CSV・JSON・Clash YAML・URI へ出力",
					"ポート番号（1–65535）と IPv4 の厳密な検証",
					"重複除去・パスワードマスク・/24 サブネット重複警告",
					"100% ブラウザ内処理で認証情報を送信しません"
				],
				stepsHeading: "変換手順",
				steps: [
					"左側にプロキシ一覧を貼り付けます。",
					"既定プロトコルと出力形式を選択します。",
					"エラーと /24 重複を確認し、コピーまたは保存します。"
				],
				sections: [
					{
						heading: "インポート前に /24 重複を確認する理由",
						body: "同一 /24 サブネットへ複数アカウントを集中させると関連付けリスクが高まります。事前に検出して分散配置しましょう。"
					}
				],
				faqHeading: "よくある質問（形式変換）",
				faq: [
					{
						question: "プロキシのパスワードは送信されますか？",
						answer: "いいえ。すべての変換はブラウザ内メモリのみで実行され外部へ送信されません。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "プロファイル一括運用",
					badgeRisk: "重複・エラーを検出",
					titleNormal: "変換したプロキシを独立プロファイルへ割り当て",
					titleRisk: "/24 重複または形式エラーが見つかりました",
					bodyNormal: "EasyBR は各プロファイルへ独立プロキシを割り当てられ、5 環境まで永久無料です。",
					bodyRisk: "清掃済みリストを EasyBR の 5 つの無料環境で 1 対 1 運用できます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "프록시 형식 변환기",
				title: "프록시 형식 일괄 변환기 (CSV/JSON/Clash)",
				eyebrow: "100% 로컬 · 업로드 없음",
				h1: "프록시 형식 일괄 변환기 (URI / CSV / JSON / Clash)",
				shortDesc: "다양한 프록시 형식을 로컬에서 일괄 변환하고 중복 제거·/24 경고를 제공합니다.",
				description: "무료 로컬 프록시 변환기: host:port:user:pass 및 URI를 EasyBR/AdsPower CSV, JSON, Clash YAML로 안전하게 변환합니다.",
				featuresHeading: "주요 변환 기능",
				features: [
					"혼합된 socks5://, http://, 콜론, @ 형식 자동 감지",
					"CSV, JSON, Clash YAML, 표준 URI 일괄 출력",
					"포트(1–65535) 및 IPv4 유효성 검사",
					"중복 제거, 비밀번호 가리기, /24 중첩 경고",
					"서버 업로드 없는 완전 로컬 처리"
				],
				stepsHeading: "사용 방법",
				steps: [
					"왼쪽 입력창에 프록시 목록을 붙여넣습니다.",
					"출력 형식과 중복 제거 옵션을 선택합니다.",
					"경고를 확인한 뒤 복사하거나 파일로 저장합니다."
				],
				sections: [
					{
						heading: "대량 등록 전 /24 서브넷을 확인해야 하는 이유",
						body: "여러 계정이 같은 /24 대역을 공유하면 연관 탐지 위험이 커집니다. 미리 분산해 배치하세요."
					}
				],
				faqHeading: "자주 묻는 질문 (형식 변환)",
				faq: [
					{
						question: "비밀번호가 외부로 전송되나요?",
						answer: "아니요. 모든 변환은 현재 브라우저 메모리에서만 실행됩니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "일괄 프로필 격리",
					badgeRisk: "중첩·오류 감지됨",
					titleNormal: "변환된 프록시를 독립 프로필에 바로 연결하세요",
					titleRisk: "/24 중첩 또는 오류 줄이 감지되었습니다",
					bodyNormal: "EasyBR은 5개의 영구 무료 격리 프로필을 제공합니다.",
					bodyRisk: "정리된 프록시를 EasyBR의 5개 무료 환경에 1:1로 배치하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Convertidor de proxies",
				title: "Convertidor de proxies: CSV, JSON y Clash",
				eyebrow: "100% local · Sin subidas",
				h1: "Convertidor de formatos de proxy por lotes",
				shortDesc: "Convierte listas mixtas en local con validación, deduplicación, alertas /24 y exportación.",
				description: "Herramienta gratuita local para convertir host:port:user:pass y URIs a CSV de EasyBR/AdsPower, JSON o Clash YAML sin subir credenciales.",
				featuresHeading: "Funciones clave",
				features: [
					"Detección automática de socks5://, http://, IPv6 y sintaxis mixta",
					"Exportación a CSV, JSON, Clash YAML y URIs estándar",
					"Validación estricta de puertos (1–65535) e IPv4",
					"Deduplicación, máscara de contraseñas y alertas /24",
					"Procesamiento 100% local en memoria"
				],
				stepsHeading: "Cómo convertir tu lista",
				steps: [
					"Pega la lista de proxies en el cuadro izquierdo.",
					"Elige protocolo por defecto y formato de salida.",
					"Revisa errores o solapamientos /24 y descarga el resultado."
				],
				sections: [
					{
						heading: "Por qué revisar subredes /24 antes de importar",
						body: "Agrupar varias cuentas dentro de la misma subred /24 aumenta el riesgo de correlación en plataformas sensibles."
					}
				],
				faqHeading: "Preguntas frecuentes del convertidor",
				faq: [
					{
						question: "¿Se suben mis contraseñas al servidor?",
						answer: "No. Todo se ejecuta localmente en tu navegador sin enviar datos."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Aislamiento por perfil",
					badgeRisk: "Solapamiento o errores",
					titleNormal: "Asigna los proxies convertidos a perfiles aislados",
					titleRisk: "Detectados solapamientos /24 o errores de formato",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Limpia la lista y asígnala 1:1 en 5 perfiles gratis de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Conversor de proxies",
				title: "Conversor de proxies: CSV, JSON e Clash",
				eyebrow: "100% local · Sem envio",
				h1: "Conversor de formatos de proxy em lote",
				shortDesc: "Converta listas mistas localmente com validação, remoção de duplicados e alertas /24.",
				description: "Conversor local gratuito de proxies para transformar host:port:user:pass e URIs em CSV EasyBR/AdsPower, JSON ou Clash YAML sem upload.",
				featuresHeading: "Recursos principais",
				features: [
					"Autodetecta socks5://, http://, IPv6 e formatos mistos",
					"Exporta CSV, JSON, Clash YAML e URI padrão",
					"Validação de porta (1–65535) e octetos IPv4",
					"Deduplicação, ocultação de senha e aviso /24",
					"Execução 100% local no navegador"
				],
				stepsHeading: "Como converter",
				steps: [
					"Cole a lista no painel esquerdo.",
					"Escolha o protocolo padrão e o formato de saída.",
					"Confira erros e alertas /24 e copie ou baixe."
				],
				sections: [
					{
						heading: "Por que validar sobreposição /24",
						body: "Várias contas compartilhando o mesmo bloco /24 aumentam o risco de vinculação entre perfis."
					}
				],
				faqHeading: "Dúvidas sobre conversão",
				faq: [
					{
						question: "Minhas senhas são enviadas?",
						answer: "Não. Tudo roda localmente na memória do navegador."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Isolamento em lote",
					badgeRisk: "Alerta de sobreposição",
					titleNormal: "Importe os proxies convertidos em perfis isolados",
					titleRisk: "Foram encontrados alertas /24 ou linhas inválidas",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Distribua proxies limpos em 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Конвертер форматов прокси",
				title: "Конвертер прокси: CSV, JSON и Clash YAML",
				eyebrow: "100% локально · Без загрузки",
				h1: "Пакетный конвертер форматов прокси",
				shortDesc: "Локальная конвертация прокси с проверкой портов, удалением дублей и предупреждением /24.",
				description: "Бесплатный локальный конвертер прокси: перевод host:port:user:pass и URI в CSV для EasyBR/AdsPower, JSON и Clash YAML без отправки данных.",
				featuresHeading: "Возможности",
				features: [
					"Автоопределение socks5://, http://, IPv6 и смешанного синтаксиса",
					"Экспорт в CSV, JSON, Clash YAML и URI",
					"Проверка портов (1–65535) и IPv4",
					"Удаление дублей, скрытие паролей и проверка /24",
					"Полностью локальная обработка в памяти браузера"
				],
				stepsHeading: "Как использовать",
				steps: [
					"Вставьте список прокси слева.",
					"Выберите протокол и формат вывода.",
					"Проверьте ошибки и пересечения /24, затем скопируйте или скачайте."
				],
				sections: [
					{
						heading: "Зачем проверять подсеть /24 перед импортом",
						body: "Использование нескольких аккаунтов из одной подсети /24 повышает риск их связывания."
					}
				],
				faqHeading: "Частые вопросы о конвертере",
				faq: [
					{
						question: "Отправляются ли пароли на сервер?",
						answer: "Нет, все операции проходят локально в вашем браузере."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Изоляция профилей",
					badgeRisk: "Найдены ошибки или /24",
					titleNormal: "Подключите готовые прокси к изолированным профилям",
					titleRisk: "Найдены пересечения /24 или невалидные строки",
					bodyNormal: "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR для привязки 1:1.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "my-ip-lookup",
		categorySlug: "ip-reputation",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserleaks", "browserscan", "ipqualityscore"],
		relatedGuideSlugs: ["residential-vs-datacenter-proxies", "webrtc-leak-check", "dns-leak-test-browser-proxy"],
		relatedFingerprintSlugs: ["webrtc", "timezone", "language"],
		keywords: ["proxy ip checker", "proxy location checker", "my ip lookup", "ip 查询", "我的 ip", "check ip", "what is my ip", "ipv6 lookup", "asn checker"],
		copy: {
			"zh-cn": {
				name: "代理 IP 与归属地查询",
				title: "我的 IP 与代理位置查询：IPv4/IPv6、ASN",
				eyebrow: "秒显出口 IP · 联动 11 套离线库",
				h1: "我的 IP 查询与代理位置检测（IPv4/IPv6、ASN 与原生属性）",
				shortDesc: "秒显当前公网 IPv4/IPv6、代理位置、ASN、原生/广播属性、11 库纯净度与 WebRTC/时区核对。",
				description: "免费在线代理 IP 与位置检测工具：联动 /fpapi/ip 与 /fpapi/echo 实时显示 IPv4/IPv6、ASN、国家城市、原生/广播属性、反向 PTR、WebRTC 与时区一致性。",
				featuresHeading: "一站式 IP 核查能力",
				features: [
					"打开即秒显当前公网 IPv4/IPv6、国家省州城市与 HTTP/TLS 协议版本",
					"精确展示 ASN 编号、组织名称、反向 DNS (PTR) 与 RIR 原生/广播归属",
					"直接联动 11 套离线库计算 0–100 纯净度评分与 Tor / VPN / 机房 / 黑名单旗标",
					"同步执行 WebRTC 候选、IP 时区 vs 浏览器时区、语言及 HTTP/JS UA 四项一致性核对",
					"支持手动查询任意 IPv4 / IPv6 并一键复制 IP 或完整诊断 JSON"
				],
				stepsHeading: "如何使用本页核对当前 IP",
				steps: [
					"进入页面即可自动加载你的当前公网 IP、ASN 与四项一致性状态。",
					"若需预审新购买的代理 IP，将其输入搜索框查询是否为原生住宅段。",
					"点击「复制 IP」或「复制完整 JSON」留档对比，若出现警告则前往对应隔离工具处理。"
				],
				sections: [
					{
						heading: "为什么「我的 IP 查询」要同时核对 WebRTC 和时区？",
						body: "单独查看一个公网 IP 字符串往往会漏掉真正的风险：浏览器可能通过 WebRTC UDP 暴露另一条真实宽带 IPv4/IPv6，或者当前系统时区与代理出口国家完全不符。\n\n本页把 IP 归属、11 套离线纯净度库、HTTP/TLS 协议回显与四维一致性整合在一个面板里，无需在多个检测站之间来回切换。"
					},
					{
						heading: "原生 IP、广播 IP 与机房 ASN 的区别",
						body: "通过比对 RIR（ARIN/RIPE/APNIC/LACNIC/AFRINIC）注册国与实际定位国，可判断该地址是原生 IP 还是跨区广播 IP。机房 ASN 通常更易在电商与社媒登录阶段触发额外验证。"
					}
				],
				faqHeading: "我的 IP 查询常见问题",
				faq: [
					{
						question: "这个工具会记录或出售我的查询 IP 吗？",
						answer: "不会。自建 /fpapi/ 接口全部返回 no-store 响应头且无需登录，不会建立访客历史档案。"
					},
					{
						question: "支持查 IPv6 地址吗？",
						answer: "支持。无论你当前通过 IPv6 出口访问还是在搜索框手动输入 IPv6 地址，均可查询其 ASN、归属地与纯净度信息。"
					},
					{
						question: "WebRTC 候选与出口 IP 不一致怎么办？",
						answer: "通常意味着代理未覆盖 UDP 或存在 IPv6 双栈直连泄漏。可前往「WebRTC 泄漏检测器」导出完整 SDP 核查，并在浏览器或独立环境中限制非代理 UDP。"
					}
				],
				relatedHeading: "相关检测工具与指南",
				cta: {
					badge: "出口与指纹同步",
					badgeRisk: "发现 IP 风险或环境不一致",
					titleNormal: "为每个账号配置独立 IP 并自动对齐时区与语言",
					titleRisk: "检测到风险旗标、WebRTC 泄漏或时区/语言不匹配",
					bodyNormal: "使用 EasyBR 为每个隔离环境绑定专属代理并自动匹配时区、语言和地理位置，免费领取 5 个永久独立环境。",
					bodyRisk: "当前出口与浏览器环境存在偏差，容易触发站点验证。切换至 EasyBR 独立环境即可自动隔离并同步出口信息，领取 5 个永久免费环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，结论请结合多源交叉核验。"
				}
			},
			en: {
				name: "My IP & Proxy Location",
				title: "Proxy Location & IP Checker: IPv4/IPv6, ASN",
				eyebrow: "Instant Lookup · 11 Offline DBs",
				h1: "Proxy Location & IP Checker: Live IPv4/IPv6 & ASN Lookup",
				shortDesc: "Instant proxy location checker & IP checker for IPv4/IPv6, ASN, native origin, purity, and leaks.",
				description: "Free proxy location checker and proxy IP checker powered by 11 offline DBs: inspect IPv4/IPv6, country, city, ASN, native vs broadcast status, WebRTC, and timezone parity.",
				featuresHeading: "All-in-One IP Lookup Signals",
				features: [
					"Instant display of your public IPv4/IPv6, country, region, city, and HTTP/TLS version",
					"Detailed ASN number, organization, reverse PTR DNS, and RIR native vs broadcast check",
					"Integrated 0–100 purity score across 11 offline DBs with Tor, VPN, hosting, and blocklist flags",
					"Live 4-way parity audit: WebRTC candidates, IP timezone, browser language, and HTTP vs JS UA",
					"Manual IPv4/IPv6 search plus one-click copy for plain IP or full JSON report"
				],
				stepsHeading: "How to Audit Your Exit IP",
				steps: [
					"Load this page to view your active public exit IP, ASN, and 4-way parity status immediately.",
					"Enter any candidate proxy IPv4 or IPv6 address into the search box to inspect origin before use.",
					"Copy the IP or full JSON snapshot, and follow any flagged mismatch to the WebRTC or DNS lab."
				],
				sections: [
					{
						heading: "Why an IP Lookup Should Check WebRTC and Timezone Too",
						body: "Seeing a clean IP address alone can miss critical leaks — WebRTC may disclose a second direct ISP IP, or your system Intl timezone may clash with the exit country.\n\nCombining ASN, 11 offline reputation databases, HTTP/TLS echo, and 4-way parity in one view eliminates bouncing between multiple checker tabs."
					},
					{
						heading: "Native vs Broadcast IP Addresses",
						body: "Comparing RIR registry country codes (ARIN, RIPE, APNIC, etc.) with GeoIP highlights broadcast allocations announced outside their original region."
					}
				],
				faqHeading: "My IP Lookup FAQ",
				faq: [
					{
						question: "Are my IP lookups logged or stored?",
						answer: "No. Self-hosted /fpapi/ responses set no-store headers, require no login, and keep no visitor history."
					},
					{
						question: "Does it support IPv6 lookups?",
						answer: "Yes. Both live IPv6 exits and manually entered IPv6 addresses are supported."
					},
					{
						question: "What if WebRTC shows a different IP than my HTTP exit?",
						answer: "That indicates non-proxied UDP or dual-stack IPv6 leakage. Inspect the full SDP in the WebRTC Leak Test and restrict non-proxied UDP."
					},
					{
						question: "How accurate is this proxy location checker for regional targeting?",
						answer: "It compares GeoIP city and country against the RIR registry country (ARIN, RIPE, APNIC, etc.) to flag broadcast allocations announced outside their registered region, then checks your Intl timezone and browser language for parity."
					}
				],
				relatedHeading: "Related Diagnostic Tools & Guides",
				cta: {
					badge: "IP & Locale Sync",
					badgeRisk: "Risk or Parity Drift Detected",
					titleNormal: "Pair every account with a dedicated IP and synced timezone",
					titleRisk: "Flagged IP, WebRTC mismatch, or timezone drift detected",
					bodyNormal: "EasyBR binds isolated proxies to each Chromium profile and syncs timezone, language, and geolocation — claim 5 free profiles forever.",
					bodyRisk: "Your exit IP conflicts with browser signals or triggered a risk flag. Isolate accounts with EasyBR — 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; cross-check across tools."
				}
			},
			ja: {
				name: "マイ IP 検索",
				title: "マイ IP 検索：IPv4/IPv6・ASN・漏洩確認",
				eyebrow: "即時表示 · 11 種オフライン DB",
				h1: "自分の IP 確認（IPv4/IPv6・ASN・ネイティブ判定）",
				shortDesc: "出口 IPv4/IPv6、ASN、地域、ネイティブ判定、純度スコアと WebRTC/タイムゾーン整合性を即時表示。",
				description: "無料のマイ IP 検索。/fpapi/ip と連携し IPv4/IPv6、ASN、逆引き PTR、11 種 DB 純度スコア、WebRTC と言語/時差の一致を即時確認できます。",
				featuresHeading: "主な確認項目",
				features: [
					"現在のパブリック IPv4/IPv6 と HTTP/TLS バージョンを即時表示",
					"ASN・組織名・逆引き PTR・RIR ネイティブ/ブロードキャスト判定",
					"11 種オフライン DB による純度スコアとリスクフラグ",
					"WebRTC・タイムゾーン・言語・HTTP/JS UA の 4 項目整合性チェック",
					"任意 IP の手動検索と IP / JSON ワンクリックコピー"
				],
				stepsHeading: "確認手順",
				steps: [
					"ページを開くと現在の出口 IP と整合性チェックが自動表示されます。",
					"任意のプロキシ IP を検索欄に入力して事前チェックできます。",
					"IP または JSON をコピーして環境比較に活用してください。"
				],
				sections: [
					{
						heading: "IP 確認と同時に WebRTC・時差を見る理由",
						body: "IP が住宅回線でも、WebRTC で別回線が露出したりタイムゾーンが一致しないと検出リスクが上がります。"
					}
				],
				faqHeading: "よくある質問（マイ IP）",
				faq: [
					{
						question: "IP アドレスは保存されますか？",
						answer: "いいえ。/fpapi/ は no-store で即時応答し、履歴は保持しません。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "IP・地域設定の同期",
					badgeRisk: "リスク・不一致を検出",
					titleNormal: "アカウントごとに専用 IP とタイムゾーンを自動同期",
					titleRisk: "IP リスクまたは WebRTC・時差の不一致を検出",
					bodyNormal: "EasyBR は 5 環境まで永久無料で独立プロキシと地域情報を自動整合できます。",
					bodyRisk: "EasyBR の 5 つの無料環境で出口とブラウザ環境を分離しましょう。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "내 IP 조회",
				title: "내 IP 조회: IPv4/IPv6, ASN 및 누출 검사",
				eyebrow: "즉시 확인 · 11개 오프라인 DB",
				h1: "내 IP 주소 확인 (IPv4/IPv6, ASN, 순수도)",
				shortDesc: "현재 공인 IPv4/IPv6, ASN, 도시, 네이티브 여부, 순수도와 WebRTC/시간대 일치를 확인합니다.",
				description: "무료 내 IP 조회 도구: /fpapi/ip 연동으로 IPv4/IPv6, ASN, PTR, 11개 DB 순수도 점수, WebRTC 및 시간대 일치를 즉시 점검하세요.",
				featuresHeading: "주요 확인 항목",
				features: [
					"현재 공인 IPv4/IPv6 및 HTTP/TLS 정보 즉시 표시",
					"ASN, 기관명, PTR, RIR 네이티브/브로드캐스트 판별",
					"11개 오프라인 DB 순수도 및 위험 플래그",
					"WebRTC, 시간대, 언어, HTTP/JS UA 4종 일치 검사",
					"임의 IP 검색 및 IP/JSON 원클릭 복사"
				],
				stepsHeading: "조회 절차",
				steps: [
					"접속 즉시 현재 출구 IP와 일치 상태가 표시됩니다.",
					"구매 전 프록시 IP를 입력해 미리 검사할 수 있습니다.",
					"IP 또는 JSON을 복사해 기록으로 활용하세요."
				],
				sections: [
					{
						heading: "IP와 함께 WebRTC·시간대를 봐야 하는 이유",
						body: "IP가 깨끗해도 WebRTC 누출이나 시간대 불일치가 있으면 계정 검증 확률이 높아집니다."
					}
				],
				faqHeading: "자주 묻는 질문 (내 IP)",
				faq: [
					{
						question: "조회한 IP가 저장되나요?",
						answer: "아니요. no-store 응답으로 즉시 처리되며 저장되지 않습니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "IP·지역 자동 정렬",
					badgeRisk: "위험·불일치 감지",
					titleNormal: "계정별로 독립 IP와 시간대를 자동 동기화하세요",
					titleRisk: "위험 플래그 또는 불일치가 감지되었습니다",
					bodyNormal: "EasyBR은 5개의 영구 무료 격리 프로필을 제공합니다.",
					bodyRisk: "EasyBR의 5개 무료 환경으로 안전하게 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Consultar mi IP",
				title: "Cuál es mi IP: IPv4/IPv6, ASN y fugas",
				eyebrow: "Consulta instantánea · 11 bases",
				h1: "Cuál es mi IP pública (IPv4/IPv6, ASN y auditoría)",
				shortDesc: "Consulta tu IPv4/IPv6, ASN, ciudad, estado nativo, pureza y coherencia WebRTC/zona horaria.",
				description: "Consulta gratuita de IP pública conectada a /fpapi/ip y /fpapi/echo: revisa IPv4/IPv6, ASN, PTR, pureza y coherencia de WebRTC y zona horaria.",
				featuresHeading: "Datos incluidos",
				features: [
					"IP pública IPv4/IPv6, ciudad y protocolo HTTP/TLS al instante",
					"ASN, organización, PTR y comprobación nativa/broadcast",
					"Puntuación de pureza 0–100 con 11 bases offline",
					"Auditoría WebRTC, zona horaria, idioma y HTTP/JS UA",
					"Búsqueda manual y copia de IP o JSON"
				],
				stepsHeading: "Cómo revisar tu IP",
				steps: [
					"Abre la página para ver tu salida actual y la auditoría.",
					"Introduce cualquier proxy IPv4/IPv6 antes de usarlo.",
					"Copia tu IP o el informe JSON completo."
				],
				sections: [
					{
						heading: "Por qué comprobar también WebRTC y zona horaria",
						body: "Una IP residencial puede delatarse si WebRTC expone otra red o la zona horaria del navegador no coincide con el país."
					}
				],
				faqHeading: "Preguntas frecuentes sobre mi IP",
				faq: [
					{
						question: "¿Se guarda mi IP consultada?",
						answer: "No. Las respuestas usan no-store y no conservan historial."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Sincronización IP",
					badgeRisk: "Riesgo o desajuste",
					titleNormal: "Alinea IP dedicada y zona horaria en cada perfil",
					titleRisk: "Detectada alerta de IP o desajuste de entorno",
					bodyNormal: "EasyBR incluye 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Aísla tus cuentas con 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Consultar meu IP",
				title: "Qual é o meu IP: IPv4/IPv6, ASN e fugas",
				eyebrow: "Consulta imediata · 11 bases",
				h1: "Qual é o meu IP público (IPv4/IPv6, ASN e pureza)",
				shortDesc: "Veja seu IPv4/IPv6, ASN, cidade, status nativo, pureza e consistência WebRTC/fuso.",
				description: "Ferramenta gratuita para consultar seu IP com /fpapi/ip: verifique IPv4/IPv6, ASN, PTR, pureza e consistência de WebRTC e fuso horário.",
				featuresHeading: "Informações exibidas",
				features: [
					"IP público IPv4/IPv6, localização e HTTP/TLS",
					"ASN, organização, PTR e checagem nativo/broadcast",
					"Score de pureza 0–100 com 11 bases offline",
					"Conferência de WebRTC, fuso, idioma e UA",
					"Consulta manual e cópia rápida de IP ou JSON"
				],
				stepsHeading: "Como consultar",
				steps: [
					"Abra a página para conferir sua saída atual.",
					"Pesquise qualquer IPv4/IPv6 antes de contratar.",
					"Copie o IP ou o diagnóstico JSON."
				],
				sections: [
					{
						heading: "Por que validar WebRTC e fuso junto ao IP",
						body: "Mesmo com um bom IP, vazamentos WebRTC ou fuso divergente aumentam verificações."
					}
				],
				faqHeading: "Dúvidas sobre meu IP",
				faq: [
					{
						question: "Meu IP fica salvo?",
						answer: "Não. O endpoint responde com no-store sem histórico."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Sincronia de IP",
					badgeRisk: "Risco ou divergência",
					titleNormal: "Use um IP dedicado e fuso sincronizado por perfil",
					titleRisk: "Alerta de IP ou divergência detectada",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Isole suas contas com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Узнать мой IP",
				title: "Мой IP: проверка IPv4/IPv6, ASN и утечек",
				eyebrow: "Мгновенно · 11 оффлайн-баз",
				h1: "Узнать мой IP (IPv4/IPv6, ASN, чистота и утечки)",
				shortDesc: "Показывает ваш IPv4/IPv6, ASN, город, native/broadcast статус, чистоту и сверку WebRTC/пояса.",
				description: "Бесплатная проверка IP через /fpapi/ip и /fpapi/echo: IPv4/IPv6, ASN, PTR, оценка чистоты по 11 базам и сверка WebRTC и часового пояса.",
				featuresHeading: "Что показывает проверка",
				features: [
					"Текущий IPv4/IPv6, страна, город и HTTP/TLS",
					"ASN, организация, PTR и native/broadcast",
					"Чистота 0–100 по 11 оффлайн-базам угроз",
					"Сверка WebRTC, часового пояса, языка и HTTP/JS UA",
					"Ручной поиск любого IP и копирование IP/JSON"
				],
				stepsHeading: "Как проверить",
				steps: [
					"Откройте страницу для автоматической проверки текущего IP.",
					"Введите любой прокси-адрес для предварительной проверки.",
					"Скопируйте IP или полный JSON."
				],
				sections: [
					{
						heading: "Зачем проверять WebRTC и часовой пояс вместе с IP",
						body: "Даже чистый IP не спасёт, если WebRTC раскрывает реальный адрес или пояс браузера не совпадает со страной."
					}
				],
				faqHeading: "Частые вопросы о моём IP",
				faq: [
					{
						question: "Сохраняются ли запрошенные IP?",
						answer: "Нет, сервис отвечает с заголовком no-store без истории."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Синхронизация IP",
					badgeRisk: "Найден риск или утечка",
					titleNormal: "Привяжите отдельный IP и часовой пояс к каждому профилю",
					titleRisk: "Обнаружен риск IP или расхождение окружения",
					bodyNormal: "EasyBR даёт 5 бесплатных изолированных профилей навсегда.",
					bodyRisk: "Изолируйте аккаунты в 5 бесплатных профилях EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "user-agent-parser",
		categorySlug: "fingerprint-detection",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["creepjs", "browserscan", "pixelscan"],
		relatedGuideSlugs: ["user-agent-client-hints-check", "selenium-browser-fingerprint-detection-fix", "browser-fingerprint-testing-checklist"],
		relatedFingerprintSlugs: ["hardware", "workers", "tls"],
		keywords: ["user agent parser", "parsed user agent", "user agent parse", "parser user agent", "user agent parser javascript", "parsing user agent", "client hints checker", "sec-ch-ua", "selenium browser fingerprint"],
		copy: {
			"zh-cn": {
				name: "UA 解析器与 Client Hints",
				title: "免费 User-Agent 解析器与 Client Hints 对比",
				eyebrow: "纯本地零上传 · 含 JS/Python 解析代码",
				h1: "免费 User-Agent 解析器（Parsed UA & Client Hints）",
				shortDesc: "实时解析 parsed user agent 字段，附可复制 JS/Python 解析代码并高亮 Client Hints 与 Selenium 冲突。",
				description: "免费在线 User-Agent 解析器：纯本地拆解 parsed user agent 浏览器/版本/系统/内核字段，对比 navigator.userAgentData 与 HTTP 请求头，附 JS/Python 解析示例。",
				featuresHeading: "核心解析与风控对比能力",
				features: [
					"实时读取当前浏览器 User-Agent、navigator.platform 与 Client Hints 高熵字段",
					"同步回显服务端收到的 HTTP User-Agent 与 Sec-CH-UA 请求头做双层核对",
					"支持粘贴任意 UA 字符串解析浏览器、版本、内核、操作系统与设备形态",
					"自动高亮 OS、内核、主版本、mobile 标志与自动化/无头浏览器冲突项",
					"内置常见桌面/移动/Headless 示例，一键复制完整 JSON"
				],
				stepsHeading: "如何使用本工具排查 UA 伪装风险",
				steps: [
					"打开页面查看当前浏览器实时 UA 及 Client Hints（Chromium 系浏览器可见高熵字段）。",
					"将脚本或扩展配置的目标 UA 粘贴进输入框，或点击示例测试冲突检测。",
					"检查底部高亮风险项，确保操作系统、内核、主版本号与 HTTP/JS 层完全一致。"
				],
				sections: [
					{
						heading: "为什么只改 User-Agent 字符串反而更容易被风控识别？",
						body: "现代 Chromium 已全面启用 UA-CH（Client Hints），包括 Sec-CH-UA 请求头与 navigator.userAgentData API。如果你仅用扩展改写了 navigator.userAgent（例如把 Linux Chrome 改成 macOS Safari），但 Client Hints 的 platform 仍返回 Linux 或 HTTP 头未同步，站点风控会在毫秒内判定为异常伪造。\n\n通过并排对比 JS 层、Client Hints 与 HTTP 请求头，可以快速找出这些隐蔽断层。"
					},
					{
						heading: "Firefox 与 Safari 为什么没有显示 userAgentData？",
						body: "目前主要由 Chromium 系内核（Chrome、Edge、Brave、Opera）实现 navigator.userAgentData，Firefox 与 Safari 未公开该 API，这属于正常行为而非异常信号。"
					}
				],
				faqHeading: "User-Agent 解析常见问题",
				faq: [
					{
						question: "解析自定义 UA 会把数据上传到服务器吗？",
						answer: "不会。UA 字符串解析和冲突比对全部在本地内存完成，仅在页面初始化时向同源 /fpapi/echo 做一次只读请求用于对比 HTTP 头与 JS UA。"
					},
					{
						question: "看到 HeadlessChrome 标记意味着什么？",
						answer: "说明当前或粘贴的 UA 含有明显无头自动化特征，绝大多数反爬与风控系统会直接拦截或升级人机验证。"
					},
					{
						question: "如何保持多账号环境下 UA 与内核版本一致？",
						answer: "避免只靠插件修改 UA；建议使用与底层真实 Chromium/Firefox 内核版本匹配的独立隔离环境，并在升级内核后重新运行一次本页检查。"
					}
				],
				relatedHeading: "相关指纹工具与指南",
				cta: {
					badge: "内核级指纹一致",
					badgeRisk: "检测到 UA / Client Hints 冲突",
					titleNormal: "需要为每个账号自动匹配一致的 UA、内核与 Client Hints？",
					titleRisk: "检测到 UA 与系统、内核或 Client Hints 不一致，极易触发风控",
					bodyNormal: "只靠扩展改字符串无法同步底层 API。使用 EasyBR 在独立内核环境中统一生成匹配的 UA 与 Client Hints，免费领取 5 个永久独立环境。",
					bodyRisk: "当前输入或环境存在明显版本、平台或无头特征冲突。切换至 EasyBR 独立隔离环境自动保持多层参数一致，领取 5 个永久免费环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，建议结合 CreepJS 等工具交叉验证。"
				}
			},
			en: {
				name: "User Agent Parser",
				title: "Free User Agent Parser & Client Hints Lab",
				eyebrow: "100% Local · Parsed UA & JS Code",
				h1: "Free User Agent Parser, Parsed User Agent & Client Hints",
				shortDesc: "Parse any UA string locally, inspect parsed user agent JSON, copy JS/Python parser code & check UA-CH.",
				description: "Free online user agent parser — view parsed user agent fields, copy JavaScript/Python parsing code, compare Client Hints & Sec-CH-UA, zero upload.",
				featuresHeading: "Parsing & Parity Capabilities",
				features: [
					"Instant parsed user agent breakdown: browser, version, engine, OS, and device class",
					"Reads live navigator.userAgent, navigator.platform, and high-entropy Client Hints",
					"Compares server-observed HTTP User-Agent and Sec-CH-UA against JS values",
					"Copy-ready zero-dependency JavaScript & Python user agent parser snippets",
					"Flags OS, engine, major version, mobile flag, and headless/Selenium mismatches"
				],
				stepsHeading: "How to Parse a User Agent & Audit Parity",
				steps: [
					"Open the page to inspect your current browser's live parsed user agent and Client Hints.",
					"Paste any custom or scripted UA string (or click a sample) to parse and compare side by side.",
					"Copy the JSON output or JS/Python parsing code, and resolve every highlighted risk alert."
				],
				sections: [
					{
						heading: "Why Parsing User Agent Strings Alone Misses Client Hints",
						body: "Modern Chromium exposes Client Hints via both Sec-CH-UA headers and navigator.userAgentData. When parsing user agent strings in JavaScript or Python, frozen tokens like Windows NT 10.0 or Mac OS X 10_15_7 no longer reveal the full OS version.\n\nCombining your parsed user agent with high-entropy Client Hints and server HTTP headers catches spoofing contradictions immediately."
					},
					{
						heading: "JavaScript User Agent Parser vs navigator.userAgentData",
						body: "For client-side JavaScript, prefer navigator.userAgentData.getHighEntropyValues(['architecture','platformVersion','uaFullVersion']) on Chromium browsers, and fall back to a lightweight regex parser on Firefox and Safari where userAgentData is intentionally omitted."
					}
				],
				faqHeading: "User Agent Parser FAQ",
				faq: [
					{
						question: "Is my pasted User-Agent string uploaded?",
						answer: "No. Every user agent parse and mismatch check executes strictly locally in browser memory. Only one read-only call to same-origin /fpapi/echo is made to compare your HTTP header."
					},
					{
						question: "What fields does a parsed user agent return?",
						answer: "This parser returns browser name, major and full version, rendering engine (Blink, Gecko, WebKit), OS family and version, device class (Desktop, Mobile, Tablet, Bot), and mismatch alerts."
					},
					{
						question: "How do I build a lightweight user agent parser in JavaScript?",
						answer: "Copy the built-in zero-dependency JavaScript snippet right above to parse browser, version, and OS from any UA string, then enrich it with navigator.userAgentData high-entropy Client Hints when supported."
					},
					{
						question: "How accurate is parsing user agent strings on Chrome in 2027?",
						answer: "Due to User-Agent reduction, OS and minor Chrome versions are partially frozen in the legacy string. Pair your parsed user agent with Client Hints (Sec-CH-UA) for reliable detection."
					},
					{
						question: "What causes a Selenium browser fingerprint mismatch?",
						answer: "Default Selenium or headless Chromium setups frequently expose HeadlessChrome tokens, mismatched platform or architecture values in navigator.userAgentData, or differences between HTTP User-Agent headers and JS API outputs."
					},
					{
						question: "Which browser fingerprint API fields can sites read here?",
						answer: "Sites commonly combine navigator.userAgent, navigator.platform, and Chromium's navigator.userAgentData (brands, mobile, platform, architecture, bitness, platformVersion, and uaFullVersion) with Sec-CH-UA HTTP request headers."
					}
				],
				relatedHeading: "Related Fingerprint Tools & Guides",
				cta: {
					badge: "Engine-Level Parity",
					badgeRisk: "UA / Client Hints Mismatch",
					titleNormal: "Keep UA, engine & Client Hints aligned per account",
					titleRisk: "UA or Client Hints conflict detected — isolate properly",
					bodyNormal: "Extension overrides leave header and API leaks behind. EasyBR generates matched UA and Client Hints per Chromium profile — 5 free profiles forever.",
					bodyRisk: "Your input or environment shows OS, engine, version, or headless conflicts. Switch to EasyBR isolated profiles with 5 free environments forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; verify results across tools."
				}
			},
			ja: {
				name: "User-Agent 解析ツール",
				title: "無料 User-Agent パーサー & Client Hints 比較",
				eyebrow: "完全ローカル · JS/Python コード付",
				h1: "無料 User-Agent パーサー & Client Hints（Sec-CH-UA）解析",
				shortDesc: "現在の UA と navigator.userAgentData を解析し、JS/Python コードと不一致リスクを表示。",
				description: "無料のローカル User-Agent パーサー：ブラウザ/OS/エンジン解析、JS/Python コードコピー、Client Hints・HTTP UA 照合をアップロード無しで実行。",
				featuresHeading: "主な解析機能",
				features: [
					"現在の UA・platform・Client Hints 高エントロピー項目を取得",
					"サーバー受信 HTTP UA / Sec-CH-UA との照合",
					"任意の UA 文字列からブラウザ・OS・エンジンを解析",
					"OS・バージョン・Headless 痕跡の不一致警告",
					"ワンクリック JSON コピー"
				],
				stepsHeading: "使い方",
				steps: [
					"現在のブラウザ UA と Client Hints を確認します。",
					"比較したい UA 文字列を入力欄へ貼り付けます。",
					"ハイライトされた矛盾項目を確認して修正します。"
				],
				sections: [
					{
						heading: "UA 文字列だけの偽装が危険な理由",
						body: "Chromium は Client Hints を併せて送信するため、navigator.userAgent だけ書き換えると即座に矛盾が露見します。"
					}
				],
				faqHeading: "よくある質問（UA 解析）",
				faq: [
					{
						question: "入力した UA は送信されますか？",
						answer: "いいえ。解析はすべてブラウザ内メモリで実行されます。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "エンジン整合性",
					badgeRisk: "UA / UA-CH 不一致",
					titleNormal: "アカウントごとに UA と Client Hints を整合管理",
					titleRisk: "OS やバージョンの矛盾が見つかりました",
					bodyNormal: "EasyBR は 5 環境まで永久無料で独立プロファイルの UA と UA-CH を一致させられます。",
					bodyRisk: "EasyBR の 5 つの無料環境で不自然な偽装リスクを解消しましょう。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "User-Agent 분석기",
				title: "무료 User-Agent 파서 및 Client Hints 비교",
				eyebrow: "100% 로컬 · JS/Python 코드 포함",
				h1: "무료 User-Agent 파서 & Client Hints 비교 도구",
				shortDesc: "현재 UA와 navigator.userAgentData를 파싱하고 JS/Python 코드와 불일치 위험을 확인합니다.",
				description: "무료 로컬 User-Agent 파서 및 Client Hints 검사 도구: 브라우저·OS·엔진 분석, JS/Python 예제 복사, HTTP/JS UA 비교를 지원합니다.",
				featuresHeading: "주요 기능",
				features: [
					"현재 브라우저 UA 및 Client Hints 고엔트로피 값 표시",
					"서버 수신 HTTP UA / Sec-CH-UA 비교",
					"임의의 UA 문자열 파싱 및 분류",
					"OS·버전·Headless 불일치 위험 강조",
					"JSON 원클릭 복사"
				],
				stepsHeading: "사용 절차",
				steps: [
					"현재 브라우저의 UA와 Client Hints를 확인합니다.",
					"비교할 UA 문자열을 입력하거나 샘플을 클릭합니다.",
					"경고 항목을 점검해 일관성을 맞춥니다."
				],
				sections: [
					{
						heading: "UA 문자열만 바꾸면 탐지되는 이유",
						body: "Chromium은 Client Hints를 함께 전송하므로 UA만 수정하면 OS나 버전 불일치가 즉시 드러납니다."
					}
				],
				faqHeading: "자주 묻는 질문 (UA 분석)",
				faq: [
					{
						question: "입력한 UA가 업로드되나요?",
						answer: "아니요. 모든 파싱은 로컬 브라우저 메모리에서 수행됩니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "엔진 수준 일관성",
					badgeRisk: "UA / UA-CH 충돌 감지",
					titleNormal: "프로필별로 UA와 Client Hints를 일관되게 유지하세요",
					titleRisk: "UA와 Client Hints 간 충돌이 감지되었습니다",
					bodyNormal: "EasyBR은 5개의 영구 무료 격리 환경을 제공합니다.",
					bodyRisk: "EasyBR의 5개 무료 환경으로 안전하게 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Analizador de User-Agent",
				title: "Parser User-Agent gratis y Client Hints",
				eyebrow: "100% local · Código JS/Python",
				h1: "Parser User-Agent gratis y Client Hints (Sec-CH-UA)",
				shortDesc: "Analiza cualquier UA, copia código JS/Python y detecta conflictos con navigator.userAgentData.",
				description: "Parser gratuito y local de User-Agent y Client Hints con fragmentos JS/Python para comparar encabezados HTTP vs JS sin subir datos.",
				featuresHeading: "Capacidades principales",
				features: [
					"Lee UA en vivo y campos de alta entropía de Client Hints",
					"Compara HTTP User-Agent y Sec-CH-UA recibidos",
					"Analiza cualquier cadena UA personalizada",
					"Resalta conflictos de SO, motor, versión y Headless",
					"Copia del resultado completo en JSON"
				],
				stepsHeading: "Cómo auditar tu UA",
				steps: [
					"Revisa tu UA actual y los Client Hints detectados.",
					"Pega cualquier UA para compararlo lado a lado.",
					"Corrige cualquier alerta de discrepancia señalada."
				],
				sections: [
					{
						heading: "Por qué falsificar solo el User-Agent genera alertas",
						body: "Chromium expone Client Hints coherentes con el sistema real; alterar solo el texto UA crea contradicciones inmediatas."
					}
				],
				faqHeading: "Preguntas frecuentes sobre UA",
				faq: [
					{
						question: "¿Se sube la cadena UA analizada?",
						answer: "No. El análisis ocurre localmente en memoria del navegador."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Coherencia de motor",
					badgeRisk: "Conflicto UA / UA-CH",
					titleNormal: "Mantén UA y Client Hints alineados en cada perfil",
					titleRisk: "Detectado conflicto entre UA y Client Hints",
					bodyNormal: "EasyBR incluye 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Corrige desajustes usando 5 perfiles gratis de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Analisador de User-Agent",
				title: "Parser User-Agent grátis e Client Hints",
				eyebrow: "100% local · Código JS/Python",
				h1: "Parser User-Agent grátis e Client Hints (Sec-CH-UA)",
				shortDesc: "Analise qualquer UA, copie código JS/Python e verifique divergências em Client Hints.",
				description: "Parser local gratuito de User-Agent e Client Hints com código JS/Python para comparar HTTP vs JS UA sem enviar dados.",
				featuresHeading: "Recursos de análise",
				features: [
					"Leitura em tempo real de UA e Client Hints",
					"Comparação entre HTTP UA e navigator.userAgent",
					"Análise de qualquer string UA colada",
					"Alertas de divergência de SO, engine e Headless",
					"Cópia rápida do resultado em JSON"
				],
				stepsHeading: "Como usar",
				steps: [
					"Confira seu UA atual e os Client Hints exibidos.",
					"Cole um UA alternativo para comparar.",
					"Resolva os alertas de inconsistência."
				],
				sections: [
					{
						heading: "Por que alterar só o User-Agent não basta",
						body: "Navegadores Chromium enviam Client Hints em paralelo; modificar apenas o texto UA cria contradições óbvias."
					}
				],
				faqHeading: "Dúvidas sobre User-Agent",
				faq: [
					{
						question: "A string analisada é enviada?",
						answer: "Não. Todo o processamento ocorre localmente no navegador."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Coerência de engine",
					badgeRisk: "Conflito UA / UA-CH",
					titleNormal: "Mantenha UA e Client Hints coerentes por perfil",
					titleRisk: "Conflito detectado entre UA e Client Hints",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Padronize seus perfis com 5 ambientes grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Парсер User-Agent",
				title: "Бесплатный парсер User-Agent и Client Hints",
				eyebrow: "100% локально · Код JS/Python",
				h1: "Бесплатный парсер User-Agent и сравнение Client Hints",
				shortDesc: "Разбирает любой UA, даёт готовый код JS/Python и подсвечивает конфликты UA-CH.",
				description: "Бесплатный локальный парсер User-Agent и Client Hints с примерами кода JS/Python для сравнения HTTP и JS UA без загрузки данных.",
				featuresHeading: "Возможности анализа",
				features: [
					"Чтение живого UA и high-entropy Client Hints",
					"Сравнение HTTP User-Agent и Sec-CH-UA",
					"Разбор любой вставленной строки UA",
					"Подсветка конфликтов ОС, движка, версии и Headless",
					"Копирование JSON-отчёта"
				],
				stepsHeading: "Как проверить UA",
				steps: [
					"Изучите текущий UA и доступные Client Hints.",
					"Вставьте строку UA для сравнения.",
					"Устраните подсвеченные противоречия."
				],
				sections: [
					{
						heading: "Почему недостаточно менять только строку UA",
						body: "Chromium отправляет Client Hints параллельно с UA; частичная подмена сразу выдаёт противоречие."
					}
				],
				faqHeading: "Частые вопросы о парсере UA",
				faq: [
					{
						question: "Отправляется ли строка UA на сервер?",
						answer: "Нет, разбор выполняется полностью локально в браузере."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Согласованность движка",
					badgeRisk: "Конфликт UA / UA-CH",
					titleNormal: "Держите UA и Client Hints согласованными в профилях",
					titleRisk: "Найден конфликт между UA и Client Hints",
					bodyNormal: "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR для изоляции.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	}
];
