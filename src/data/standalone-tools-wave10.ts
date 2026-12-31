import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave10: StandaloneToolDef[] = [
	{
		slug: "browserscan-alternative",
		categorySlug: "fingerprint-detection",
		updatedAt: "2026-12-26",
		relatedToolSlugs: ["browserscan", "pixelscan", "browserleaks"],
		relatedGuideSlugs: ["browser-fingerprint-testing-checklist", "browser-fingerprinting-explained", "dns-leak-test-browser-proxy"],
		relatedFingerprintSlugs: ["canvas", "webgl", "webrtc"],
		keywords: ["browserscan", "browserscan alternative", "free browser fingerprint test", "browserscan替代", "浏览器指纹检测"],
		copy: {
			"zh-cn": {
				name: "BrowserScan 替代实验室",
				title: "BrowserScan 替代：免费 8 合 1 指纹检测",
				eyebrow: "替代 BrowserScan · 免登录即测",
				h1: "BrowserScan 免费替代：8 合 1 指纹与 IP 实时检测",
				shortDesc: "内嵌真实 8 合 1 指纹、WebRTC、Canvas、WebGL、TLS/JA4 与 11 库 IP 纯净度评分，附诚实功能对比。",
				description: "免费 BrowserScan 替代工具：免登录秒测浏览器指纹总分、11 套离线库 IP 纯净度、WebRTC/DNS 泄漏、Canvas/WebGL/Audio 与 TLS/JA4，支持一键导出报告。",
				featuresHeading: "为什么选本工具替代 BrowserScan",
				features: [
					"打开即跑 8 合 1 实时诊断：IP 纯净度、WebRTC、时区/语言、Canvas/WebGL/Audio 与 TLS/JA4",
					"透明列出 11 套公开离线 IP 库命中详情，拒绝黑盒评分",
					"内置 5 大执行上下文（Window/Worker/Iframe）一致性矩阵与硬件实拍标本",
					"附带一键复制 Markdown 与下载 JSON 完整诊断报告，纯前端不留存数据"
				],
				stepsHeading: "如何使用本工具完成全面核验",
				steps: [
					"等待页面自动完成 9 项向量并发探测并生成综合健康分与扣分明细。",
					"切换上方标签页逐项深入核查 IP 纯净度、反自动化护盾、WebRTC、字体栈与 TLS/JA4。",
					"对照下方与 BrowserScan 的功能差异表，必要时复制报告并配合双站交叉复核。"
				],
				sections: [
					{
						heading: "BrowserScan 与 BrowserHub 8 合 1 实验室怎么配合使用？",
						body: "BrowserScan 适合快速做常规指纹总览参考；BrowserHub 在此基础上额外公开了 11 套离线 IP 库来源、5 上下文跨线程一致性矩阵以及 2FA/代理格式/Cookie 批量工具，且零登录无历史留存。对高价值多账号环境，建议两站交叉核验后再上线。"
					}
				],
				faqHeading: "BrowserScan 替代常见问题",
				faq: [
					{
						question: "这个 BrowserScan 替代工具需要登录或付费吗？",
						answer: "不需要。打开即用，全量 8 合 1 实时探测、导出 Markdown/JSON 报告均永久免费且无需注册。"
					},
					{
						question: "这里的指纹评分和 BrowserScan 一样吗？",
						answer: "评分权重不同，但核心信号一致（IP 纯净度、WebRTC、时区语言、Canvas/WebGL/Audio、反自动化与 TLS/JA4）。我们额外标出了每项扣分的原始证据。"
					},
					{
						question: "检测结果会被记录或出售吗？",
						answer: "不会。前端指纹探测纯本地计算，后端 /fpapi/ 返回 no-store 响应头且不保存任何访客检测历史。"
					}
				],
				relatedHeading: "相关检测工具与指南",
				cta: {
					badge: "环境级隔离建议",
					badgeRisk: "发现指纹冲突或代理风险",
					titleNormal: "为每个账号自动对齐独立指纹、时区、WebGL 与代理",
					titleRisk: "检测到异常扣分项？立即切换原生独立隔离环境",
					bodyNormal: "使用 EasyBR 为每个隔离环境绑定专属代理并自动同步语言时区，免费领取 5 个永久独立环境。",
					bodyRisk: "浏览器指纹冲突或低分 IP 易触发风控复核。用 EasyBR 独立管理 5 个永久免费环境降低关联风险。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，建议结合多站交叉复核。"
				}
			},
			en: {
				name: "BrowserScan Alternative",
				title: "BrowserScan Alternative: Free 8-in-1 Test",
				eyebrow: "BrowserScan Alt · Instant & Free",
				h1: "BrowserScan Alternative: Free Live 8-in-1 Fingerprint Lab",
				shortDesc: "Instant 8-in-1 fingerprint, WebRTC, Canvas/WebGL, TLS/JA4, and 11-DB IP purity suite with honest comparison.",
				description: "Free BrowserScan alternative with no login: instant 8-in-1 fingerprint score, 11 offline IP DBs, WebRTC, Canvas/WebGL/Audio, TLS/JA4, and side-by-side comparison.",
				featuresHeading: "Key Diagnostic Advantages",
				features: [
					"Live 8-in-1 suite covering IP purity, WebRTC, locale/timezone, Canvas/WebGL/Audio, and TLS/JA4",
					"Transparent 11 public offline IP databases instead of black-box fraud points",
					"Built-in 5-context Window/Worker/Iframe isolation matrix and hardware render specimens",
					"One-click Markdown copy and JSON report export with zero login and no-store privacy"
				],
				stepsHeading: "How to Audit Your Browser Environment",
				steps: [
					"Let the automatic scan compute your live score ring, geo map, and ranked discrepancy findings.",
					"Switch tabs to inspect IP purity, anti-bot probes, WebRTC leaks, font stacks, and TLS/JA4 details.",
					"Review the honest comparison table vs BrowserScan below and export your report for records."
				],
				sections: [
					{
						heading: "How to Pair This Lab With BrowserScan",
						body: "BrowserScan is a solid quick-check benchmark, while BrowserHub adds disclosed 11-DB IP sources, a 5-context Worker/Iframe matrix, and bundled batch tools (2FA, proxy CSV, cookies) with zero login. Cross-checking important profiles across both reduces blind spots."
					}
				],
				faqHeading: "BrowserScan Alternative FAQ",
				faq: [
					{
						question: "Is this BrowserScan alternative free with no login?",
						answer: "Yes. Every 8-in-1 diagnostic probe and Markdown/JSON report export runs free with zero registration."
					},
					{
						question: "Why does the score differ from BrowserScan?",
						answer: "Weightings vary between tools, so we show the exact raw evidence behind every deduction across IP, WebRTC, timezone, rendering, anti-bot, and context parity."
					},
					{
						question: "Are my test logs or fingerprints stored?",
						answer: "No. Browser probes run locally in memory and /fpapi/ sends no-store headers without retaining visitor history."
					}
				],
				relatedHeading: "Related Diagnostic Tools & Guides",
				cta: {
					badge: "Full Profile Isolation",
					badgeRisk: "Conflict or Risk Detected",
					titleNormal: "Align fingerprints, timezone, WebGL & proxies per profile",
					titleRisk: "Findings flagged — switch to isolated native browser profiles",
					bodyNormal: "EasyBR pairs each profile with its own proxy exit, timezone, and language — claim 5 permanently free isolated profiles.",
					bodyRisk: "Fingerprint drift or flagged exits trigger extra verification. Isolate each account with 5 free EasyBR profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; cross-check across tools."
				}
			},
			ja: {
				name: "BrowserScan 代替ラボ",
				title: "BrowserScan 代替：無料 8-in-1 指紋診断",
				eyebrow: "ログイン不要 · 即時診断",
				h1: "BrowserScan 無料代替：8-in-1 リアルタイム指紋テスト",
				shortDesc: "8-in-1 指紋スコア、WebRTC、Canvas/WebGL、TLS/JA4、11種DB IP 純度診断と機能比較。",
				description: "無料の BrowserScan 代替ツール。ログイン不要で 8-in-1 指紋、11種オフラインDB IP 純度、WebRTC、Canvas/WebGL、TLS/JA4 を即時検査できます。",
				featuresHeading: "主な診断メリット",
				features: [
					"IP 純度・WebRTC・Canvas/WebGL/Audio・TLS/JA4 を一括即時検査",
					"11種の公開オフライン IP DB ソースを透明に表示",
					"5 コンテキスト（Window/Worker/Iframe）整合性チェック内蔵",
					"MD コピー・JSON 出力対応（ログイン不要・履歴保存なし）"
				],
				stepsHeading: "診断手順",
				steps: [
					"アクセスすると自動で 8-in-1 スキャンが実行されます。",
					"タブを切り替えて IP・WebRTC・反自動化・JA4 を確認します。",
					"下の BrowserScan 比較表とあわせてレポートを保存します。"
				],
				sections: [
					{
						heading: "BrowserScan との併用方法",
						body: "重要なアカウント環境は本ページと BrowserScan の両方でクロスチェックすることを推奨します。"
					}
				],
				faqHeading: "よくある質問（BrowserScan 代替）",
				faq: [
					{
						question: "ログインや課金は必要ですか？",
						answer: "不要です。すべての診断とレポート出力が永久無料です。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "プロファイル分離",
					badgeRisk: "リスク項目を検出",
					titleNormal: "アカウントごとに指紋とプロキシを独立管理",
					titleRisk: "整合性の乖離を検出。独立環境へ切り替えましょう",
					bodyNormal: "EasyBR は 5 環境まで永久無料で独立プロキシと地域設定を同期できます。",
					bodyRisk: "EasyBR の 5 つの無料環境で検出リスクを低減しましょう。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "BrowserScan 대체 랩",
				title: "BrowserScan 대체: 무료 8-in-1 지문 검사",
				eyebrow: "무료 · 로그인 불필요",
				h1: "BrowserScan 무료 대체: 8-in-1 실시간 지문 진단",
				shortDesc: "8-in-1 지문 점수, WebRTC, Canvas/WebGL, TLS/JA4, 11개 DB IP 순수도 및 기능 비교표.",
				description: "무료 BrowserScan 대체 도구: 로그인 없이 8-in-1 지문 점수, 11개 오프라인 IP DB, WebRTC, Canvas/WebGL 및 TLS/JA4를 즉시 진단하세요.",
				featuresHeading: "핵심 장점",
				features: [
					"IP 순수도, WebRTC, Canvas/WebGL/Audio, TLS/JA4 통합 진단",
					"11개 공개 오프라인 IP DB 투명 공개",
					"5개 컨텍스트(Window/Worker/Iframe) 일치 매트릭스",
					"Markdown 복사 및 JSON 다운로드 지원"
				],
				stepsHeading: "점검 절차",
				steps: [
					"접속 즉시 8-in-1 자동 스캔이 실행됩니다.",
					"탭을 전환해 세부 누출과 안티봇 신호를 점검합니다.",
					"하단 BrowserScan 비교표를 확인하고 리포트를 저장합니다."
				],
				sections: [
					{
						heading: "BrowserScan과 함께 쓰는 팁",
						body: "중요 계정은 BrowserScan과 본 도구를 교차 검증해 사각지대를 줄이세요."
					}
				],
				faqHeading: "자주 묻는 질문 (BrowserScan 대체)",
				faq: [
					{
						question: "무료이며 로그인이 필요 없나요?",
						answer: "네, 모든 진단과 리포트 내보내기가 무료이며 회원가입이 필요 없습니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "프로필 격리",
					badgeRisk: "위험 신호 감지",
					titleNormal: "계정별로 지문과 프록시를 안전하게 분리하세요",
					titleRisk: "충돌 항목이 감지되었습니다. 독립 환경을 사용하세요",
					bodyNormal: "EasyBR은 5개의 영구 무료 격리 프로필을 제공합니다.",
					bodyRisk: "EasyBR의 5개 무료 환경으로 안전하게 관리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Alternativa a BrowserScan",
				title: "Alternativa a BrowserScan: test 8-en-1",
				eyebrow: "Gratis · Sin registro",
				h1: "Alternativa gratuita a BrowserScan: laboratorio 8-en-1",
				shortDesc: "Suite en vivo 8-en-1 de huella, WebRTC, Canvas/WebGL, TLS/JA4, pureza IP y comparativa honesta.",
				description: "Alternativa gratuita a BrowserScan sin registro: puntuación 8-en-1 en vivo, 11 bases IP offline, WebRTC, Canvas/WebGL/Audio y TLS/JA4.",
				featuresHeading: "Ventajas principales",
				features: [
					"Suite 8-en-1 con pureza IP, WebRTC, Canvas/WebGL/Audio y TLS/JA4",
					"11 bases públicas de IP offline documentadas",
					"Matriz integrada de 5 contextos Window/Worker/Iframe",
					"Exportación Markdown y JSON sin registro"
				],
				stepsHeading: "Cómo auditar tu entorno",
				steps: [
					"Espera el escaneo automático para ver la puntuación y hallazgos.",
					"Explora cada pestaña para revisar IP, WebRTC y TLS/JA4.",
					"Consulta la tabla comparativa frente a BrowserScan y exporta el informe."
				],
				sections: [
					{
						heading: "Cómo combinarlo con BrowserScan",
						body: "Validar perfiles críticos en ambas herramientas reduce puntos ciegos antes de operar."
					}
				],
				faqHeading: "Preguntas frecuentes (alternativa BrowserScan)",
				faq: [
					{
						question: "¿Es gratis y sin inicio de sesión?",
						answer: "Sí. Todas las pruebas y exportaciones son gratuitas y no requieren cuenta."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Aislamiento total",
					badgeRisk: "Riesgo detectado",
					titleNormal: "Alinea huellas, zona horaria y proxies por perfil",
					titleRisk: "Alertas detectadas: aísla cada cuenta",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Reduce verificaciones con 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Alternativa ao BrowserScan",
				title: "Alternativa ao BrowserScan: teste 8-em-1",
				eyebrow: "Grátis · Sem login",
				h1: "Alternativa gratuita ao BrowserScan: laboratório 8-em-1",
				shortDesc: "Suíte ao vivo 8-em-1 de fingerprint, WebRTC, Canvas/WebGL, TLS/JA4 e comparativo honesto.",
				description: "Alternativa grátis ao BrowserScan para testar navegador antidetect e proxy e multilogin: score 8-em-1 ao vivo, 11 bases IP offline, WebRTC, Canvas/WebGL e TLS/JA4.",
				featuresHeading: "Principais vantagens",
				features: [
					"Suíte 8-em-1 cobrindo IP, WebRTC, Canvas/WebGL/Audio e TLS/JA4",
					"11 bases públicas de IP offline transparentes",
					"Matriz de 5 contextos Window/Worker/Iframe integrada",
					"Cópia Markdown e download JSON sem login"
				],
				stepsHeading: "Como auditar",
				steps: [
					"Aguarde o escaneamento automático da sua nota e achados.",
					"Navegue pelas abas para conferir IP, WebRTC e JA4.",
					"Compare os recursos frente ao BrowserScan e exporte o relatório."
				],
				sections: [
					{
						heading: "Quando usar junto ao BrowserScan",
						body: "Perfis importantes devem ser verificados em mais de uma ferramenta antes da operação."
					},
					{
						heading: "Como testar proxy e multilogin em um navegador antidetect",
						body: "No Brasil, o termo multilogin é usado tanto para a marca Multilogin quanto para a categoria geral de navegadores antidetect com múltiplos perfis isolados. Antes de operar contas sensíveis com proxy e multilogin (ou em planos de multilogin gratuito), valide IP, fuso horário, DNS, WebRTC e Canvas neste laboratório 8-em-1."
					}
				],
				faqHeading: "Dúvidas sobre a alternativa BrowserScan",
				faq: [
					{
						question: "É grátis e sem cadastro?",
						answer: "Sim, todos os testes e exportações funcionam sem login."
					},
					{
						question: "O que é o BrowserHub e para que serve?",
						answer: "O BrowserHub é um hub gratuito de testes de fingerprint, WebRTC, DNS e pureza de IP, além de comparar mais de 36 opções de navegador antidetect e multilogin gratuito por recursos, API e suporte a proxy."
					},
					{
						question: "Como testar proxy e multilogin antes de usar em produção?",
						answer: "Abra este teste 8-em-1 dentro do perfil configurado com seu proxy e confirme se o IP de saída, fuso horário, idioma, WebRTC, DNS e Canvas estão coerentes entre si."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Isolamento completo",
					badgeRisk: "Alerta detectado",
					titleNormal: "Sincronize fingerprint, fuso e proxy por perfil",
					titleRisk: "Conflito encontrado: isole seus perfis",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Isole suas contas com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Альтернатива BrowserScan",
				title: "Альтернатива BrowserScan: тест 8-в-1",
				eyebrow: "Бесплатно · Без входа",
				h1: "Бесплатная альтернатива BrowserScan: лаборатория 8-в-1",
				shortDesc: "Живая проверка отпечатка, WebRTC, Canvas/WebGL, TLS/JA4 и 11 баз IP со сравнительной таблицей.",
				description: "Бесплатная альтернатива BrowserScan без регистрации: оценка 8-в-1, 11 оффлайн-баз IP, WebRTC, Canvas/WebGL/Audio и TLS/JA4.",
				featuresHeading: "Ключевые преимущества",
				features: [
					"Комплекс 8-в-1: чистота IP, WebRTC, Canvas/WebGL/Audio и TLS/JA4",
					"11 открытых оффлайн-баз IP без чёрного ящика",
					"Матрица 5 контекстов Window/Worker/Iframe",
					"Экспорт отчёта в Markdown и JSON без входа"
				],
				stepsHeading: "Как проверить окружение",
				steps: [
					"Дождитесь автоматического сканирования и оценки.",
					"Переключайте вкладки для проверки IP, WebRTC и JA4.",
					"Сравните возможности с BrowserScan и сохраните отчёт."
				],
				sections: [
					{
						heading: "Как сочетать с BrowserScan",
						body: "Перекрёстная проверка в обоих сервисах снижает риск пропущенных утечек."
					}
				],
				faqHeading: "Вопросы об альтернативе BrowserScan",
				faq: [
					{
						question: "Нужна ли регистрация?",
						answer: "Нет, все проверки и выгрузка отчётов полностью бесплатны."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Изоляция профилей",
					badgeRisk: "Найден риск",
					titleNormal: "Синхронизируйте отпечаток, пояс и прокси по профилям",
					titleRisk: "Найдены расхождения — изолируйте профили",
					bodyNormal: "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					bodyRisk: "Снизьте риск проверок с 5 бесплатными профилями EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "creepjs-alternative",
		categorySlug: "bot-detection",
		updatedAt: "2026-12-26",
		relatedToolSlugs: ["creepjs", "brotector", "sannysoft"],
		relatedGuideSlugs: ["read-creepjs-results", "patchright-vs-nodriver-vs-camoufox-antidetect", "browser-fingerprint-testing-checklist"],
		relatedFingerprintSlugs: ["workers", "canvas", "webgl"],
		keywords: ["creepjs", "creepjs alternative", "lie detector browser", "prototype tampering check", "brotector test", "cdp leak test"],
		copy: {
			"zh-cn": {
				name: "CreepJS 测谎与反自动化",
				title: "CreepJS 替代：原型篡改测谎与 CDP 检测",
				eyebrow: "替代 CreepJS · 实时测谎",
				h1: "CreepJS 免费替代：原型篡改测谎与 Brotector/CDP 审计",
				shortDesc: "实时检测 toDataURL/getParameter 原型篡改、Illegal invocation、5 上下文矩阵与 12 项 CDP 审计。",
				description: "免费 CreepJS 替代检测工具：实时运行 Canvas/WebGL/Audio/Navigator 原型篡改测谎、Window/Worker/Iframe 一致性矩阵与 12 项 Brotector/CDP 反自动化审计。",
				featuresHeading: "核心测谎与反检测能力",
				features: [
					"实时核验 toDataURL、getImageData、WebGL getParameter 与 AudioBuffer 是否保持 [native code]",
					"检测自定义 own toString 覆盖、函数 .prototype 泄漏与 Illegal invocation 绕过",
					"集成 Window / Worker / Iframe 等 5 大执行上下文一致性比对矩阵",
					"同步跑满 12 项 CreepJS / CDP / Brotector / Headless 自动化压力测试"
				],
				stepsHeading: "如何使用本工具排查伪装破绽",
				steps: [
					"打开页面即自动执行 10 项原型测谎与 12 项反自动化审计。",
					"如出现红色 TAMPERED 项，说明对应插件或脚本以非原生方式 Hook 了浏览器 API。",
					"检查下方 5 上下文隔离矩阵是否出现漂移，确认无误后再导出 JSON 留档。"
				],
				sections: [
					{
						heading: "为什么简单的 JS Hook 会在 CreepJS 类测谎中秒露馅？",
						body: "许多浏览器插件或简易自动化脚本通过覆盖 `HTMLCanvasElement.prototype.toDataURL` 或 `Navigator.prototype.webdriver` 来修改返回值，但往往忽略了 `Function.prototype.toString`、属性描述符（Descriptor）及在原型上直接调用时应触发的 `Illegal invocation` 异常。专业风控只需要毫秒级比对即可识别这些「说谎 API」。"
					}
				],
				faqHeading: "CreepJS 替代常见问题",
				faq: [
					{
						question: "出现 TAMPERED 警告一定会被封号吗？",
						answer: "不一定，但它明确说明当前浏览器存在非原生 Hook（常见于隐私防指纹扩展、调试插件或注入脚本），建议在干净隔离环境中复核。"
					},
					{
						question: "和原版 CreepJS 相比有什么区别？",
						answer: "原版 CreepJS 侧重研究级高熵哈希与置信度；本工具聚焦最容易穿帮的 10 项原型测谎、12 项 Brotector/CDP 审计及 5 上下文矩阵，报告更直观且支持一键导出。"
					},
					{
						question: "这个检测会上传我的浏览器数据吗？",
						answer: "不会。全部测谎和 Worker/Iframe 矩阵均在当前浏览器本地执行，零上传。"
					}
				],
				relatedHeading: "相关反自动化工具与指南",
				cta: {
					badge: "内核级原生一致",
					badgeRisk: "检测到 API 篡改或自动化痕迹",
					titleNormal: "告别 JS 插件伪装破绽，使用内核级独立隔离环境",
					titleRisk: "发现原型篡改或 CDP 漂移，建议切换内核级隔离环境",
					bodyNormal: "与其叠加容易穿帮的 JS 改指纹扩展，不如在 EasyBR 中管理原生隔离环境，新用户免费领取 5 个永久环境。",
					bodyRisk: "当前环境存在明显的非原生 Hook 或跨线程漂移。切换 EasyBR 独立 Chromium 环境保持多层原生一致，免费 5 环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，建议与原版 CreepJS 交叉核验。"
				}
			},
			en: {
				name: "CreepJS Alternative",
				title: "CreepJS Alternative: Lie & CDP Test (Free)",
				eyebrow: "CreepJS Alt · Live Lie Audit",
				h1: "CreepJS Alternative: Live Lie, Prototype & CDP Detector",
				shortDesc: "Detect toDataURL/getParameter tampering, Illegal invocation bypasses, 5-context drift, and 12 CDP checks.",
				description: "Free CreepJS alternative to catch lying APIs (toDataURL, getParameter, webdriver), inspect Window/Worker/Iframe drift, and run 12 Brotector & CDP checks.",
				featuresHeading: "Lie & Anti-Bot Audit Capabilities",
				features: [
					"Live native-code checks on toDataURL, getImageData, WebGL/WebGL2 getParameter, and AudioBuffer",
					"Catches own toString overrides, exposed .prototype on native methods, and Illegal invocation bypasses",
					"Built-in 5-context Window/Worker/Iframe consistency matrix",
					"Runs 12 CreepJS, CDP, Brotector, and Headless automation probes with MD/JSON export"
				],
				stepsHeading: "How to Audit Lying APIs & Tampering",
				steps: [
					"Load this page to execute 10 prototype lie checks and 12 anti-bot probes automatically.",
					"Any red TAMPERED badge reveals a JS-level hook or incomplete override on that browser API.",
					"Inspect the cross-context matrix below for Worker/Iframe drift, then export the JSON report."
				],
				sections: [
					{
						heading: "Why Naive JS Overrides Fail Lie Detection",
						body: "Browser extensions and simple scripts often overwrite `toDataURL`, `getParameter`, or `webdriver` directly in JavaScript while forgetting `Function.prototype.toString`, property descriptors, or the `TypeError` expected on prototype invocation. Checking these invariants catches lying APIs immediately."
					}
				],
				faqHeading: "CreepJS Alternative FAQ",
				faq: [
					{
						question: "Does a TAMPERED warning always mean a block?",
						answer: "Not automatically, but it confirms a non-native hook — commonly from privacy extensions, debug tools, or automation patches. Re-test inside a clean profile to isolate the cause."
					},
					{
						question: "How does this compare to original CreepJS?",
						answer: "CreepJS focuses on deep research hashes; this tool puts the 10 highest-signal prototype checks, 12 Brotector/CDP audits, and the 5-context matrix into one fast, exportable view."
					},
					{
						question: "Is any browser data uploaded during the audit?",
						answer: "No. All lie detection and context checks run strictly inside your browser memory."
					}
				],
				relatedHeading: "Related Anti-Bot Tools & Guides",
				cta: {
					badge: "Engine-Level Consistency",
					badgeRisk: "Tampering or CDP Drift Found",
					titleNormal: "Replace brittle JS hooks with clean isolated profiles",
					titleRisk: "Prototype tampering or drift detected — isolate cleanly",
					bodyNormal: "Extension overrides trip lie detectors. EasyBR isolates each account inside a clean Chromium profile — claim 5 free profiles forever.",
					bodyRisk: "Your environment shows non-native API hooks or context drift. Move critical accounts into 5 free isolated EasyBR profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; cross-check with CreepJS."
				}
			},
			ja: {
				name: "CreepJS 代替・改ざん検出",
				title: "CreepJS 代替：API 改ざん＆CDP 診断",
				eyebrow: "無料 · リアルタイム検証",
				h1: "CreepJS 無料代替：プロトタイプ改ざん＆Brotector/CDP 監査",
				shortDesc: "toDataURL/getParameter 改ざん、Worker/Iframe 整合性、12 項目 CDP 検出を即時実行。",
				description: "無料の CreepJS 代替ツール。Canvas/WebGL/Navigator プロトタイプ改ざん検出、5 コンテキスト比較、12 項目 Brotector/CDP 診断に対応。",
				featuresHeading: "主な改ざん検出機能",
				features: [
					"toDataURL / getImageData / getParameter の native code 整合検査",
					"toString 上書き・Illegal invocation 回避の検出",
					"Window / Worker / Iframe 5 コンテキスト比較マトリクス",
					"12 項目 Brotector / CDP / Headless 診断と JSON 出力"
				],
				stepsHeading: "使い方",
				steps: [
					"ページを開くと 10 項目プロトタイプ監査と 12 項目 CDP 診断が自動実行されます。",
					"赤い TAMPERED 表示がある場合は JS フックや拡張の影響を確認してください。",
					"下のコンテキスト比較を確認し、必要に応じてレポートを保存します。"
				],
				sections: [
					{
						heading: "簡易 JS フックが見抜かれる理由",
						body: "戻り値だけを変更し toString や Illegal invocation の挙動を崩すと、整合性チェックですぐに露見します。"
					}
				],
				faqHeading: "よくある質問（CreepJS 代替）",
				faq: [
					{
						question: "テストデータは送信されますか？",
						answer: "いいえ。すべての検証はローカルブラウザ内で完結します。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "エンジン整合性",
					badgeRisk: "改ざん・ズレを検出",
					titleNormal: "JS フックではなく独立プロファイルで管理",
					titleRisk: "API 改ざんまたはコンテキストズレを検出しました",
					bodyNormal: "EasyBR は 5 環境まで永久無料で独立プロファイルを利用できます。",
					bodyRisk: "EasyBR の 5 つの無料環境でクリーンに分離しましょう。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "CreepJS 대체 · 변조 탐지",
				title: "CreepJS 대체: API 변조 및 CDP 검사",
				eyebrow: "무료 · 실시간 변조 감사",
				h1: "CreepJS 무료 대체: 프로토타입 변조 & CDP 진단",
				shortDesc: "toDataURL/getParameter 변조, Illegal invocation 우회, 5개 컨텍스트 및 12개 CDP 검사.",
				description: "무료 CreepJS 대체 도구로 Canvas/WebGL/Navigator 프로토타입 변조, Worker/Iframe 불일치, 12종 Brotector/CDP 신호를 실시간 확인하세요.",
				featuresHeading: "주요 탐지 기능",
				features: [
					"toDataURL / getImageData / getParameter 네이티브 코드 검사",
					"toString 덮어쓰기 및 Illegal invocation 우회 탐지",
					"Window / Worker / Iframe 5개 컨텍스트 매트릭스",
					"12종 Brotector / CDP / Headless 테스트 및 JSON 내보내기"
				],
				stepsHeading: "사용 방법",
				steps: [
					"접속 즉시 10개 프로토타입 검사와 12개 CDP 테스트가 실행됩니다.",
					"TAMPERED 경고가 뜨면 확장 프로그램이나 JS 훅 여부를 확인하세요.",
					"하단 컨텍스트 매트릭스를 검토하고 리포트를 저장합니다."
				],
				sections: [
					{
						heading: "단순 JS 훅이 쉽게 탐지되는 이유",
						body: "반환값만 바꾸고 프로퍼티 디스크립터나 toString을 놓치면 즉시 변조로 판별됩니다."
					}
				],
				faqHeading: "자주 묻는 질문 (CreepJS 대체)",
				faq: [
					{
						question: "데이터가 서버에 업로드되나요?",
						answer: "아니요. 모든 검사는 브라우저 메모리에서 로컬로 실행됩니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "엔진 수준 일관성",
					badgeRisk: "변조 또는 드리프트 감지",
					titleNormal: "취약한 JS 훅 대신 독립 프로필을 사용하세요",
					titleRisk: "API 변조 또는 컨텍스트 드리프트가 감지되었습니다",
					bodyNormal: "EasyBR은 5개의 영구 무료 격리 프로필을 제공합니다.",
					bodyRisk: "EasyBR의 5개 무료 환경으로 안전하게 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Alternativa a CreepJS",
				title: "Alternativa a CreepJS: fraude API y CDP",
				eyebrow: "Gratis · Auditoría en vivo",
				h1: "Alternativa gratuita a CreepJS: prototipos y CDP",
				shortDesc: "Detecta manipulación en toDataURL/getParameter, 5 contextos y 12 sondas Brotector/CDP.",
				description: "Alternativa gratuita a CreepJS para detectar APIs falsificadas, desajustes Window/Worker/Iframe y 12 pruebas Brotector/CDP sin registro.",
				featuresHeading: "Capacidades clave",
				features: [
					"Comprobación native code en toDataURL, getImageData y getParameter",
					"Detección de overrides en toString e Illegal invocation",
					"Matriz integrada de 5 contextos Window/Worker/Iframe",
					"12 sondas Brotector/CDP/Headless con exportación JSON"
				],
				stepsHeading: "Cómo auditar manipulaciones",
				steps: [
					"Abre la página para ejecutar 10 pruebas de prototipos y 12 sondas CDP.",
					"Cualquier aviso TAMPERED indica un hook JS no nativo.",
					"Revisa la matriz de contextos y exporta el informe JSON."
				],
				sections: [
					{
						heading: "Por qué los hooks JS simples son detectados",
						body: "Sobrescribir métodos sin preservar toString, descriptores o excepciones Illegal invocation delata la manipulación al instante."
					}
				],
				faqHeading: "Preguntas frecuentes (alternativa CreepJS)",
				faq: [
					{
						question: "¿Se envían mis datos a un servidor?",
						answer: "No. Toda la auditoría se ejecuta localmente en tu navegador."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Coherencia nativa",
					badgeRisk: "Manipulación detectada",
					titleNormal: "Sustituye hooks JS frágiles por perfiles aislados",
					titleRisk: "Se detectó manipulación o desajuste CDP",
					bodyNormal: "EasyBR incluye 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Aísla tus cuentas en 5 perfiles gratis de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Alternativa ao CreepJS",
				title: "Alternativa ao CreepJS: fraude API e CDP",
				eyebrow: "Grátis · Auditoria ao vivo",
				h1: "Alternativa gratuita ao CreepJS: protótipos e CDP",
				shortDesc: "Detecte adulteração em toDataURL/getParameter, 5 contextos e 12 testes Brotector/CDP.",
				description: "Alternativa grátis ao CreepJS para detectar APIs adulteradas, divergências Window/Worker/Iframe e 12 sondas Brotector/CDP.",
				featuresHeading: "Recursos de auditoria",
				features: [
					"Checagem native code em toDataURL, getImageData e getParameter",
					"Detecção de overrides em toString e Illegal invocation",
					"Matriz integrada de 5 contextos Window/Worker/Iframe",
					"12 sondas Brotector/CDP/Headless com exportação JSON"
				],
				stepsHeading: "Como usar",
				steps: [
					"A página executa 10 testes de protótipo e 12 sondas CDP ao carregar.",
					"Alertas TAMPERED revelam hooks JS não nativos.",
					"Confira a matriz de contextos e exporte o JSON."
				],
				sections: [
					{
						heading: "Por que hooks JS simples falham",
						body: "Alterar retornos sem manter toString e descritores nativos expõe adulterações rapidamente."
					}
				],
				faqHeading: "Dúvidas sobre a alternativa CreepJS",
				faq: [
					{
						question: "Algum dado é enviado?",
						answer: "Não. Tudo roda localmente na memória do navegador."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Consistência nativa",
					badgeRisk: "Adulteração detectada",
					titleNormal: "Troque hooks JS por perfis isolados limpos",
					titleRisk: "Adulteração ou drift CDP encontrados",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Isole suas contas com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Альтернатива CreepJS",
				title: "Альтернатива CreepJS: подмена API и CDP",
				eyebrow: "Бесплатно · Онлайн-аудит",
				h1: "Бесплатная альтернатива CreepJS: подмена прототипов и CDP",
				shortDesc: "Выявляет подмену toDataURL/getParameter, обход Illegal invocation и 12 проверок CDP.",
				description: "Бесплатная альтернатива CreepJS: проверка подмены API (toDataURL, getParameter, webdriver), матрица 5 контекстов и 12 тестов Brotector/CDP.",
				featuresHeading: "Возможности аудита",
				features: [
					"Проверка native code для toDataURL, getImageData и getParameter",
					"Поиск подмены toString и обхода Illegal invocation",
					"Матрица 5 контекстов Window/Worker/Iframe",
					"12 тестов Brotector/CDP/Headless с выгрузкой JSON"
				],
				stepsHeading: "Как провести проверку",
				steps: [
					"Откройте страницу для автоматического запуска 10 проверок прототипов и 12 тестов CDP.",
					"Статус TAMPERED указывает на JS-хук или неполную подмену.",
					"Проверьте матрицу контекстов и выгрузите JSON-отчёт."
				],
				sections: [
					{
						heading: "Почему простые JS-хуки легко выявить",
						body: "Переопределение методов без сохранения toString, дескрипторов и исключений Illegal invocation сразу выдаёт вмешательство."
					}
				],
				faqHeading: "Вопросы об альтернативе CreepJS",
				faq: [
					{
						question: "Передаются ли данные на сервер?",
						answer: "Нет, все проверки выполняются локально в браузере."
					}
				],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Нативная согласованность",
					badgeRisk: "Обнаружена подмена API",
					titleNormal: "Замените JS-хуки на изолированные профили",
					titleRisk: "Найдена подмена прототипов или конфликт CDP",
					bodyNormal: "EasyBR даёт 5 бесплатных изолированных профилей навсегда.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR для чистой изоляции.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	}
];
