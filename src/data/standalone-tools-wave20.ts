import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave20: StandaloneToolDef[] = [
	{
		slug: "speed-test",
		categorySlug: "privacy-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserscan", "browserleaks", "dnsleaktest"],
		relatedGuideSlugs: ["err-proxy-connection-failed-chrome-fix", "proxy-format-converter-cidr-checker", "configure-socks5-proxy"],
		relatedFingerprintSlugs: ["webrtc", "dns"],
		keywords: [
			"speed test",
			"browser speed test",
			"latency jitter test",
			"网速测试",
			"网络延迟测试",
			"rtt jitter 测速"
		],
		copy: {
			"zh-cn": {
				name: "浏览器延迟与网速自检",
				title: "网速与延迟检测：RTT 与抖动实测",
				eyebrow: "同源轻量测速 · 零追踪",
				h1: "浏览器网速与延迟自检（RTT / Jitter / 抖动）",
				shortDesc: "无第三方追踪，纯同源静态文件实测 HTTP RTT、均值、P95、抖动（Jitter）与浏览器连接元数据。",
				description: "免费浏览器网速与延迟检测工具：基于同源小体积静态文件多轮采样 HTTP RTT、P95、抖动与失败率，读取 navigator.connection，绝不虚构宽带数值。",
				featuresHeading: "为什么比普通网页测速更透明",
				features: [
					"纯同源小静态文件采样（零第三方追踪脚本，不向外部广告节点发包）",
					"实时统计 Avg / Min / Max / P95 RTT、连续抖动（Jitter）与请求失败率",
					"直读 Chromium navigator.connection（有效类型、估算下行、RTT 与省流状态）",
					"附约 195 KB 同源静态资源短连接传输采样与一键复制诊断报告"
				],
				stepsHeading: "如何使用延迟与网速检测",
				steps: [
					"选择采样轮数（5 / 8 / 12 轮），点击「开始测速」。",
					"观察每轮 HTTP RTT 柱状分布、抖动均值及失败率。",
					"若使用代理环境，建议接续使用「多节点代理测速」、WebRTC 与 DNS 泄漏检测复核。"
				],
				sections: [
					{
						heading: "为什么只做同源轻量采样，不虚构 1000Mbps 带宽？",
						body: "许多传统测速页会向不可控的第三方节点拉取大文件并给出夸张峰值。对于多账号运营与自动化排错而言，真正决定网页是否稳定加载的往往是 HTTP RTT、抖动（Jitter）与丢包/失败率。本工具坚持只请求本站小体积静态端点，结果真实可复现且不消耗大量代理流量。"
					}
				],
				faqHeading: "常见问题",
				faq: [
					{
						question: "测速会消耗很多代理流量吗？",
						answer: "不会。每轮 RTT 探测仅请求数十字节的同源静态文件，全部完成后也仅做一次约 195 KB 的轻量传输采样。"
					},
					{
						question: "和「多节点代理测速」有什么区别？",
						answer: "本页专注同源轻量化 RTT、抖动与浏览器连接元数据快速自检；「多节点代理测速」则面向多 HTTPS 端点并发与较大下载档位评估。"
					},
					{
						question: "为什么部分浏览器不显示 navigator.connection？",
						answer: "Firefox 与 Safari 出于隐私保护默认不开放该 API，此时页面会如实标注不支持，仍可正常完成多轮 HTTP RTT 与抖动实测。"
					}
				],
				relatedHeading: "相关工具与指南",
				cta: {
					badge: "稳定网络与隔离环境",
					badgeRisk: "延迟或失败率偏高",
					titleNormal: "为每个账号绑定稳定代理与独立指纹环境",
					titleRisk: "检测到高延迟或请求失败：检查代理节点与隔离配置",
					bodyNormal: "EasyBR 提供 5 个永久免费独立浏览器环境，支持 HTTP/HTTPS/SOCKS5 代理独立绑定。",
					bodyRisk: "建议为高价值账号切换到低抖动静态住宅代理，并在 EasyBR 免费 5 个隔离环境中分开验证。",
					primaryLabel: "领取 5 个免费独立环境",
					secondaryLabel: "对比 36 款指纹浏览器",
					disclosure: "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			en: {
				name: "Browser Speed & RTT Test",
				title: "Browser Speed Test: RTT, Jitter & Latency",
				eyebrow: "Same-Origin Probe · No Trackers",
				h1: "Browser Speed Test: Real HTTP RTT, Jitter & P95",
				shortDesc: "Lightweight same-origin latency, jitter, P95, failure rate, and navigator.connection check with zero trackers.",
				description: "Free browser speed test measuring real same-origin HTTP RTT, average, P95, jitter, failure rate, and navigator.connection — zero fake 1000 Mbps claims.",
				featuresHeading: "Honest Lightweight Diagnostics",
				features: [
					"Same-origin static endpoint probes only — zero third-party tracking scripts",
					"Real Avg, Min, Max, P95 HTTP RTT, consecutive jitter, and failure rate",
					"Reads browser navigator.connection metadata (effectiveType, downlink, RTT, saveData)",
					"Includes a ~195 KB lightweight static transfer sample and copyable report"
				],
				stepsHeading: "How to Run the Check",
				steps: [
					"Choose 5, 8, or 12 probe rounds and click Start Speed Test.",
					"Review the per-round HTTP RTT bars, jitter average, and failure rate.",
					"Follow up with Proxy Speed Test, WebRTC Leak Test, and DNS Leak Test if using a proxy."
				],
				sections: [
					{
						heading: "Why We Measure RTT & Jitter Instead of Fake 1000 Mbps",
						body: "For multi-account browser sessions, automation, and proxy QA, stability (low jitter and zero failed requests) matters far more than inflated peak download numbers. By probing only tiny same-origin static files, this test stays fast, reproducible, and gentle on metered proxies."
					}
				],
				faqHeading: "Frequently Asked Questions",
				faq: [
					{
						question: "Does this speed test burn through metered proxy traffic?",
						answer: "No. Each RTT probe fetches a tiny static file, followed by a single ~195 KB same-origin transfer sample."
					},
					{
						question: "How is this different from Proxy Speed Test?",
						answer: "Speed Test focuses on ultra-light same-origin HTTP RTT, jitter, and navigator.connection metadata. Proxy Speed Test runs multi-endpoint checks and larger concurrent download tiers."
					},
					{
						question: "Why does navigator.connection show unavailable in Safari or Firefox?",
						answer: "Those browsers omit the Network Information API for privacy. HTTP RTT and jitter probing still work normally."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Stable Proxy Profiles",
					badgeRisk: "High Latency Detected",
					titleNormal: "Pair stable low-jitter proxies with isolated profiles",
					titleRisk: "Elevated latency or errors — isolate and verify your proxy",
					bodyNormal: "EasyBR gives you 5 free isolated browser profiles with dedicated HTTP/HTTPS/SOCKS5 proxy bindings.",
					bodyRisk: "Reduce timeouts by testing a cleaner proxy inside EasyBR (5 free isolated profiles).",
					primaryLabel: "Get 5 Free Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			ja: {
				name: "ブラウザ遅延・速度診断",
				title: "ブラウザ回線テスト: RTT とジッター実測",
				eyebrow: "同一オリジン軽量測定",
				h1: "ブラウザ回線テスト（HTTP RTT / ジッター / P95）",
				shortDesc: "サードパーティ追跡なしで HTTP RTT・平均・P95・ジッター・失敗率を軽量測定。",
				description: "同一オリジンの静的ファイルのみを用いて HTTP RTT・P95・ジッター・失敗率と navigator.connection を実測する無料ツール。",
				featuresHeading: "主な測定項目",
				features: [
					"同一オリジンの軽量静的ファイルのみを参照（外部追跡なし）",
					"Avg / Min / Max / P95 RTT、ジッター、失敗率をリアルタイム算出",
					"ブラウザの navigator.connection メタデータを取得",
					"約 195 KB の軽量転送サンプルとレポートコピー機能"
				],
				stepsHeading: "使い方",
				steps: [
					"試行回数（5 / 8 / 12）を選んで「測定開始」をクリックします。",
					"各回の RTT 棒グラフとジッター・失敗率を確認します。",
					"プロキシ利用時はプロキシ速度テストや WebRTC / DNS 検査も実行します。"
				],
				sections: [
					{
						heading: "架空の 1000Mbps 数値を出さない理由",
						body: "実務では最大帯域よりも低ジッターと失敗ゼロの安定性が重要です。軽量な同一オリジン応答を計測することで、プロキシ通信量を節約しつつ再現性ある指標を確認できます。"
					}
				],
				faqHeading: "よくある質問",
				faq: [
					{
						question: "プロキシの通信量を大きく消費しますか？",
						answer: "いいえ。各回は数十バイトの静的ファイルで、最後に約 195 KB の軽量サンプルを1回取得するだけです。"
					},
					{
						question: "プロキシ速度テストとの違いは？",
						answer: "本ページは同一オリジン軽量 RTT・ジッター特化で、プロキシ速度テストは複数エンドポイントと大きめのダウンロード確認向けです。"
					},
					{
						question: "navigator.connection が表示されないことがありますか？",
						answer: "Safari や Firefox ではプライバシー上非公開ですが、HTTP RTT とジッター測定は利用できます。"
					}
				],
				relatedHeading: "関連ツール・ガイド",
				cta: {
					badge: "安定したプロキシ環境",
					badgeRisk: "高遅延・エラー検出",
					titleNormal: "プロファイルごとに専用プロキシを分離",
					titleRisk: "遅延や失敗が目立つ場合は経路を見直しましょう",
					bodyNormal: "EasyBR は5つの無料分離プロファイルでプロキシ設定を個別管理できます。",
					bodyRisk: "EasyBR の5つの無料環境で別プロキシを比較テストできます。",
					primaryLabel: "無料5プロファイルを取得",
					secondaryLabel: "36製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "브라우저 속도·지연 테스트",
				title: "브라우저 속도 테스트: RTT 및 지터 측정",
				eyebrow: "동일 출처 경량 측정",
				h1: "브라우저 속도 및 지연 테스트 (RTT / Jitter / P95)",
				shortDesc: "외부 추적 없이 HTTP RTT, 평균, P95, 지터, 실패율 및 연결 메타데이터를 측정합니다.",
				description: "동일 출처 정적 파일만으로 실제 HTTP RTT, P95, 지터, 실패율과 navigator.connection을 측정하는 무료 진단 도구입니다.",
				featuresHeading: "주요 기능",
				features: [
					"동일 출처 정적 파일만 측정(제3자 추적 스크립트 없음)",
					"Avg / Min / Max / P95 RTT, 지터, 실패율 실시간 계산",
					"브라우저 navigator.connection 정보 표시",
					"약 195 KB 경량 전송 샘플 및 진단 리포트 복사"
				],
				stepsHeading: "사용 방법",
				steps: [
					"측정 횟수(5 / 8 / 12)를 선택하고 테스트 시작을 누릅니다.",
					"회차별 RTT 막대와 지터, 실패율을 확인합니다.",
					"프록시 사용 시 프록시 속도·WebRTC·DNS 테스트를 이어서 점검하세요."
				],
				sections: [
					{
						heading: "가상 1000Mbps 수치를 표시하지 않는 이유",
						body: "멀티 계정과 자동화 안정성에는 과장된 최대 속도보다 낮은 지터와 0%에 가까운 오류율이 더 중요합니다."
					}
				],
				faqHeading: "자주 묻는 질문",
				faq: [
					{
						question: "프록시 데이터를 많이 소모하나요?",
						answer: "아니요. 매우 작은 정적 파일로 RTT를 측정하고 마지막에 약 195 KB 샘플만 1회 확인합니다."
					},
					{
						question: "프록시 속도 테스트와 무엇이 다른가요?",
						answer: "본 도구는 동일 출처 경량 RTT/지터에 집중하며, 프록시 속도 테스트는 다중 엔드포인트와 더 큰 다운로드 단계를 제공합니다."
					},
					{
						question: "navigator.connection이 보이지 않는 이유는?",
						answer: "Safari/Firefox는 개인정보 보호를 위해 해당 API를 제공하지 않으며 RTT 측정은 정상 동작합니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "안정적인 프록시 관리",
					badgeRisk: "높은 지연 감지",
					titleNormal: "각 계정 프로필에 전용 프록시 연결",
					titleRisk: "지연 또는 오류 발생: 프록시 경로를 분리해 점검하세요",
					bodyNormal: "EasyBR은 5개의 무료 격리 프로필과 독립 프록시 설정을 제공합니다.",
					bodyRisk: "EasyBR 무료 5개 프로필에서 안정적인 프록시를 테스트하세요.",
					primaryLabel: "무료 프로필 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Test de velocidad y RTT",
				title: "Test de velocidad: RTT y jitter real",
				eyebrow: "Sondeo propio · Sin rastreadores",
				h1: "Test de velocidad del navegador (RTT, jitter y P95)",
				shortDesc: "Mide RTT HTTP real, promedio, P95, jitter, fallos y navigator.connection sin rastreadores.",
				description: "Prueba gratuita de velocidad y latencia en el mismo origen: RTT HTTP, P95, jitter y fallos sin cifras falsas de 1000 Mbps.",
				featuresHeading: "Diagnóstico transparente",
				features: [
					"Solo archivos estáticos del mismo origen (cero rastreadores externos)",
					"RTT Avg / Min / Max / P95, jitter y tasa de fallos reales",
					"Lectura de navigator.connection del navegador",
					"Muestra ligera de ~195 KB e informe copiable"
				],
				stepsHeading: "Cómo usarlo",
				steps: [
					"Elige 5, 8 o 12 rondas y pulsa Iniciar test.",
					"Revisa las barras de RTT, el jitter y la tasa de fallos.",
					"Continúa con test de proxy, WebRTC y DNS si usas proxy."
				],
				sections: [
					{
						heading: "Por qué medimos RTT y jitter en lugar de 1000 Mbps ficticios",
						body: "En sesiones multicuenta y automatización importa más la estabilidad (bajo jitter y cero fallos) que un pico artificial de descarga."
					}
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{
						question: "¿Consume muchos datos de mi proxy?",
						answer: "No. Cada ronda solicita un archivo estático mínimo y al final se hace una única muestra de ~195 KB."
					},
					{
						question: "¿En qué se diferencia del test de velocidad proxy?",
						answer: "Esta herramienta se centra en RTT y jitter del mismo origen; el test de proxy evalúa varios endpoints y descargas mayores."
					},
					{
						question: "¿Por qué falta navigator.connection en algunos navegadores?",
						answer: "Safari y Firefox lo ocultan por privacidad, pero el test de RTT y jitter funciona igual."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Proxies estables",
					badgeRisk: "Latencia elevada",
					titleNormal: "Asigna un proxy estable a cada perfil aislado",
					titleRisk: "Detectada latencia alta: revisa tu ruta de proxy",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratuitos con proxies dedicados HTTP/HTTPS/SOCKS5.",
					bodyRisk: "Prueba rutas más estables dentro de 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			pt: {
				name: "Teste de velocidade e RTT",
				title: "Teste de velocidade: RTT e jitter real",
				eyebrow: "Mesma origem · Sem rastreadores",
				h1: "Teste de velocidade do navegador (RTT, jitter e P95)",
				shortDesc: "Meça RTT HTTP real, média, P95, jitter, falhas e navigator.connection sem rastreadores.",
				description: "Teste gratuito de velocidade e latência na mesma origem: RTT HTTP, P95, jitter e falhas sem números falsos de 1000 Mbps.",
				featuresHeading: "Diagnóstico transparente",
				features: [
					"Sondas apenas em arquivos estáticos da mesma origem (sem rastreamento)",
					"RTT Avg / Min / Max / P95, jitter e taxa de falhas reais",
					"Metadados navigator.connection do navegador",
					"Amostra leve de ~195 KB e relatório copiável"
				],
				stepsHeading: "Como testar",
				steps: [
					"Selecione 5, 8 ou 12 rodadas e clique em Iniciar teste.",
					"Analise as barras de RTT, jitter e falhas.",
					"Se usar proxy, complemente com teste de proxy, WebRTC e DNS."
				],
				sections: [
					{
						heading: "Por que focamos em RTT e jitter reais",
						body: "Em perfis multilogin e automação, baixa variação de latência e zero falha pesam mais do que picos artificiais de banda."
					}
				],
				faqHeading: "Perguntas frequentes",
				faq: [
					{
						question: "O teste consome muito tráfego de proxy?",
						answer: "Não. Cada rodada usa um arquivo minúsculo e o download de amostra tem apenas ~195 KB."
					},
					{
						question: "Qual a diferença para o teste de velocidade proxy?",
						answer: "Aqui o foco é RTT e jitter na mesma origem; o teste de velocidade proxy mede múltiplos endpoints HTTPS."
					},
					{
						question: "Por que navigator.connection não aparece no Safari ou Firefox?",
						answer: "Esses navegadores restringem a API por privacidade, mas a medição RTT HTTP segue normal."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Proxies estáveis",
					badgeRisk: "Latência elevada",
					titleNormal: "Combine proxies dedicados e perfis isolados",
					titleRisk: "Latência ou falhas detectadas: revise seu proxy",
					bodyNormal: "O EasyBR oferece 5 perfis grátis com suporte a HTTP/HTTPS/SOCKS5.",
					bodyRisk: "Compare nós de proxy mais estáveis nos 5 perfis grátis do EasyBR.",
					primaryLabel: "Obter 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			ru: {
				name: "Тест скорости и RTT",
				title: "Тест скорости браузера: RTT и джиттер",
				eyebrow: "Локальная проба · Без трекеров",
				h1: "Тест скорости и задержки браузера (RTT / Jitter / P95)",
				shortDesc: "Измеряет реальный HTTP RTT, среднее, P95, джиттер, ошибки и navigator.connection без трекеров.",
				description: "Бесплатный тест скорости браузера по статическим файлам того же домена: RTT, P95, джиттер и ошибки без выдуманных 1000 Мбит/с.",
				featuresHeading: "Прозрачная диагностика",
				features: [
					"Только статические файлы с того же домена — без сторонних трекеров",
					"Avg / Min / Max / P95 HTTP RTT, джиттер и процент ошибок",
					"Отображение метаданных navigator.connection",
					"Лёгкий замер передачи ~195 КБ и копирование отчёта"
				],
				stepsHeading: "Как запустить проверку",
				steps: [
					"Выберите 5, 8 или 12 раундов и нажмите «Начать тест».",
					"Оцените распределение RTT, джиттер и ошибки.",
					"При работе через прокси проверьте также скорость прокси, WebRTC и DNS."
				],
				sections: [
					{
						heading: "Почему мы измеряем RTT и джиттер, а не выдуманные 1000 Мбит/с",
						body: "Для мультиаккаунтов и автоматизации стабильность соединения (низкий джиттер и отсутствие сбоев) важнее пиковой цифры пропускной способности."
					}
				],
				faqHeading: "Частые вопросы",
				faq: [
					{
						question: "Расходует ли тест много трафика прокси?",
						answer: "Нет. Каждый раунд запрашивает крошечный статический файл, плюс один лёгкий замер ~195 КБ."
					},
					{
						question: "Чем отличается от теста скорости прокси?",
						answer: "Здесь измеряются лёгкий RTT и джиттер с того же домена; тест скорости прокси опрашивает несколько внешних HTTPS-эндпоинтов."
					},
					{
						question: "Почему navigator.connection не отображается в Firefox или Safari?",
						answer: "Эти браузеры скрывают API ради приватности, но замер HTTP RTT и джиттера работает полностью."
					}
				],
				relatedHeading: "Связанные инструменты и гайды",
				cta: {
					badge: "Стабильные прокси",
					badgeRisk: "Высокая задержка",
					titleNormal: "Привяжите стабильный прокси к каждому профилю",
					titleRisk: "Обнаружена высокая задержка: проверьте маршрут прокси",
					bodyNormal: "EasyBR даёт 5 бесплатных изолированных профилей с поддержкой HTTP/HTTPS/SOCKS5.",
					bodyRisk: "Протестируйте более стабильный прокси в 5 бесплатных профилях EasyBR.",
					primaryLabel: "5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
				}
			}
		}
	}
];
