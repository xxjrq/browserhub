import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave22: StandaloneToolDef[] = [
	{
		slug: "http-header-analyzer",
		categorySlug: "fingerprint-detection",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserleaks", "tls-peet", "curl-cffi"],
		relatedGuideSlugs: [
			"user-agent-client-hints-check",
			"chromium-client-hints-navigator-timezone-parity",
			"chromium-ua-ch-grease-brand-ordering-guide"
		],
		relatedFingerprintSlugs: ["tls", "language"],
		keywords: [
			"http header analyzer",
			"http response header checker",
			"sec-ch-ua checker",
			"security header checker",
			"http请求头分析",
			"http响应头检测"
		],
		copy: {
			"zh-cn": {
				name: "HTTP 请求头 / 响应头分析器",
				title: "HTTP 请求头与响应头分析（UA-CH/安全头）",
				eyebrow: "100% 本地解析 · 默认脱敏 · 零虚假风控分",
				h1: "HTTP 请求头与响应头分析器（Client Hints / 安全头 / 脱敏导出）",
				shortDesc: "粘贴 DevTools 或 curl -i 原始头部，本地核查 UA 与 Sec-CH-UA 一致性、HSTS/CSP 安全头配置并一键脱敏导出。",
				description: "免费在线 HTTP 请求头与响应头解析工具（零上传免登录）：兼容 DevTools、curl -i 与 JSON，核查 UA/Sec-CH-UA 版本冲突、Set-Cookie 属性与 9 项响应安全头，支持凭证脱敏导出。",
				featuresHeading: "核心解析与核查能力",
				features: [
					"兼容 HTTP 报文、Chrome DevTools 复制、curl -i 输出与 JSON 对象四种输入格式",
					"自动核查 User-Agent 与 Sec-CH-UA 主版本、平台及 Mobile 标识跨头一致性",
					"逐项列出 HSTS、CSP、X-Frame-Options、COOP/CORP 等 9 项响应安全头事实状态",
					"默认对 Cookie、Set-Cookie、Authorization 与 API Key 执行键名保留式脱敏",
					"解析 Accept-Language 权重与 Set-Cookie 的 Secure/HttpOnly/SameSite 属性",
					"一键复制脱敏后的 JSON、Markdown 排错表或 curl -H 参数片段"
				],
				stepsHeading: "如何使用 HTTP 请求头分析器",
				steps: [
					"从 Chrome DevTools Network 面板或 curl -i 终端输出复制原始请求头或响应头。",
					"粘贴到输入框并确认开启「脱敏敏感头」开关，点击「分析」。",
					"查看跨头一致性提示或安全头缺失项，并复制脱敏后的 JSON/Markdown 用于工单或文档。"
				],
				sections: [
					{
						heading: "为什么 UA 与 Sec-CH-UA 版本不一致会触发排查问题",
						body: "现代 Chromium 会在常规请求中同时发送 User-Agent 与低熵 Client Hints（Sec-CH-UA、Sec-CH-UA-Platform、Sec-CH-UA-Mobile）。如果自动化脚本或代理层只改写了 User-Agent 而未同步 Client Hints，就会形成明显的跨头矛盾。本工具仅基于客观字符串规则逐项标出差异，不编造所谓风险分数。"
					}
				],
				faqHeading: "常见问题",
				faq: [
					{
						question: "粘贴带 Cookie 或 Authorization 的请求头安全吗？",
						answer: "所有解析、脱敏和导出均在您的浏览器本地内存中完成，不会发起任何网络上传或记录日志。工具默认启用敏感头脱敏，复制或导出前会自动将凭证值替换为 [REDACTED]。"
					},
					{
						question: "这个工具会给我的请求头打 0–100 的欺诈分或风险分吗？",
						answer: "不会。本工具只报告可验证的客观事实：如 UA 与 Sec-CH-UA 主版本是否一致、Set-Cookie 是否缺少 SameSite/Secure、以及 9 项响应安全头是否存在或存在弱配置。"
					},
					{
						question: "支持哪些粘贴格式？",
						answer: "支持标准 HTTP/1.1 或 HTTP/2 报文、Chrome DevTools Headers 面板（含 :authority 等伪头）、curl -i / curl -v 终端日志以及键值型 JSON 对象。"
					},
					{
						question: "为什么不直接从后台抓取目标网站的响应头？",
						answer: "由浏览器本地解析可确保零服务端请求、零第三方 IP 暴露，也不会替用户向任意站点发起探测请求。如需查看出口 IP 的实时回显，可配合本站 IPCheck 综合检测工作台。"
					}
				],
				relatedHeading: "相关工具与指南",
				cta: {
					badge: "跨层环境一致性",
					badgeRisk: "检测到跨头不一致",
					titleNormal: "为每个独立环境自动对齐 UA、Client Hints 与代理参数",
					titleRisk: "发现 UA / Sec-CH-UA 或 Cookie 属性不一致，建议核对隔离环境配置",
					bodyNormal: "EasyBR 提供 5 个永久免费独立浏览器环境，支持按环境隔离 Cookie、代理与语言参数。",
					bodyRisk: "手动改写请求头容易遗漏 Client Hints。可在 EasyBR 的 5 个免费隔离环境中统一验证原生内核一致性。",
					primaryLabel: "领取 5 个免费独立环境",
					secondaryLabel: "对比 36 款指纹浏览器",
					disclosure: "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			en: {
				name: "HTTP Header Analyzer",
				title: "HTTP Header Analyzer: UA-CH Parity & Security",
				eyebrow: "100% Local · Auto-Redact · Zero Fake Scores",
				h1: "HTTP Request & Response Header Analyzer (UA-CH & Security)",
				shortDesc: "Parse DevTools, curl -i, or JSON headers locally to check UA vs Sec-CH-UA parity, 9 security headers, and redact secrets.",
				description: "Free local HTTP header analyzer with zero uploads: inspect UA vs Sec-CH-UA parity, Set-Cookie flags, Accept-Language weights, and 9 response security headers with auto-redaction.",
				featuresHeading: "Core Inspection Capabilities",
				features: [
					"Accepts raw HTTP messages, Chrome DevTools dumps, curl -i / -v output, and JSON maps",
					"Checks User-Agent vs Sec-CH-UA major version, platform, and mobile hint parity",
					"Audits 9 response security headers (HSTS, CSP, XFO, COOP, CORP, COEP, and more)",
					"Redacts Cookie, Set-Cookie, Authorization, and API key values by default",
					"Parses Accept-Language q-values and Set-Cookie Secure/HttpOnly/SameSite flags",
					"Exports sanitized JSON, Markdown tables, or curl -H flags in one click"
				],
				stepsHeading: "How to Inspect HTTP Headers",
				steps: [
					"Copy raw request or response headers from Chrome DevTools or curl -i.",
					"Paste into the input box, keep sensitive header redaction enabled, and click Analyze.",
					"Review parity warnings or missing security headers, then copy sanitized JSON or Markdown."
				],
				sections: [
					{
						heading: "Why UA vs Sec-CH-UA Mismatches Break Debugging",
						body: "Chromium sends both User-Agent and low-entropy Client Hints (Sec-CH-UA, Sec-CH-UA-Platform, Sec-CH-UA-Mobile). Overriding only User-Agent in automation or proxies creates a direct cross-header contradiction. This tool reports factual parity checks without inventing opaque risk scores."
					}
				],
				faqHeading: "Frequently Asked Questions",
				faq: [
					{
						question: "Is it safe to paste headers containing Cookie or Authorization values?",
						answer: "Yes. Parsing, redaction, and export run strictly inside your browser memory with zero uploads or server logging. Redaction is enabled by default and masks secret values as [REDACTED] while preserving cookie names and attributes."
					},
					{
						question: "Does this tool invent a 0–100 security or fraud score?",
						answer: "No. Every row shows verifiable facts: UA vs Sec-CH-UA version/platform parity, Set-Cookie flag presence, and the factual status (present, weak, or missing) of 9 response security headers."
					},
					{
						question: "Which header formats are supported?",
						answer: "Standard HTTP/1.1 or HTTP/2 blocks, Chrome DevTools Headers copies (including HTTP/2 pseudo-headers like :authority), curl -i / curl -v logs, and flat JSON objects."
					},
					{
						question: "Why does it not fetch remote URLs on my behalf?",
						answer: "Local-only parsing avoids exposing server IPs or storing credentials. To inspect live headers echoed by your current browser, pair this page with our IPCheck workbench."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Native Profile Parity",
					badgeRisk: "Header Mismatch Found",
					titleNormal: "Keep User-Agent, Client Hints, and proxies aligned per profile",
					titleRisk: "UA / Sec-CH-UA mismatch detected — review isolated profile settings",
					bodyNormal: "EasyBR includes 5 free isolated browser profiles with dedicated proxies, cookies, and language alignment.",
					bodyRisk: "Manual header overrides easily drift from Client Hints. Validate native engine parity inside EasyBR's 5 free profiles.",
					primaryLabel: "Get 5 Free Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			ja: {
				name: "HTTPヘッダー解析ツール",
				title: "無料 HTTPヘッダー解析：UA/Client Hints整合性・セキュリティ",
				eyebrow: "100%ローカル処理 · 自動マスク · 虚偽スコアなし",
				h1: "HTTP リクエスト＆レスポンスヘッダー解析ツール",
				shortDesc: "DevTools や curl -i の生ヘッダーをローカル解析。UA と Sec-CH-UA の整合性、9種のセキュリティヘッダー、Cookie属性を確認。",
				description: "登録不要・ゼロアップロードの無料HTTPヘッダー解析ツール。User-Agent と Sec-CH-UA の矛盾検出、HSTS/CSP等のセキュリティヘッダー確認、認証情報の自動マスク出力に対応。",
				featuresHeading: "主な解析機能",
				features: [
					"HTTP生電文・Chrome DevTools・curl -i / -v・JSON の4形式に対応",
					"User-Agent と Sec-CH-UA のメジャーバージョン・OS・モバイルフラグ整合性を検査",
					"HSTS・CSP・X-Frame-Options・COOP/CORP など9項目のセキュリティヘッダーを事実ベースで確認",
					"Cookie・Set-Cookie・Authorization・APIキーの値をデフォルトで自動マスク",
					"Accept-Language の q値および Set-Cookie 属性（Secure/HttpOnly/SameSite）を分解表示",
					"マスク済み JSON / Markdown 表 / curl -H 形式をワンクリックコピー"
				],
				stepsHeading: "使い方",
				steps: [
					"Chrome DevTools の Network パネルまたは curl -i の出力からヘッダーをコピーします。",
					"入力欄に貼り付け、機密ヘッダーのマスクが有効なことを確認して「解析」をクリックします。",
					"整合性の警告や不足ヘッダーを確認し、共有用にマスク済み JSON/Markdown をコピーします。"
				],
				sections: [
					{
						heading: "UA と Sec-CH-UA の不一致に注意すべき理由",
						body: "最新の Chromium は User-Agent と同時に低エントロピーの Client Hints（Sec-CH-UA 等）を送信します。自動化スクリプトやプロキシで UA だけを変更するとヘッダー間の矛盾が生じます。本ツールは不透明なスコアを作らず、事実ベースで差異を表示します。"
					}
				],
				faqHeading: "よくある質問",
				faq: [
					{
						question: "Cookie や Authorization を含むヘッダーを貼り付けても安全ですか？",
						answer: "はい。解析・マスク・出力はすべてブラウザ内のメモリで完結し、外部送信は一切ありません。デフォルトで値が [REDACTED] にマスクされます。"
					},
					{
						question: "0〜100の独自リスクスコアは表示されますか？",
						answer: "いいえ。UA と Sec-CH-UA の一致状況、Set-Cookie 属性の有無、9種のセキュリティヘッダーの配置状況という検証可能な事実のみを表示します。"
					},
					{
						question: "どの形式に対応していますか？",
						answer: "HTTP/1.1・HTTP/2 の生テキスト、DevTools からのコピー（疑似ヘッダー対応）、curl -i / -v ログ、フラットな JSON に対応しています。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "環境一貫性",
					badgeRisk: "ヘッダー不一致を検出",
					titleNormal: "プロファイルごとに UA・Client Hints・プロキシを統一",
					titleRisk: "UA / Sec-CH-UA の矛盾が検出されました",
					bodyNormal: "EasyBR ではプロキシ・Cookie・言語を分離できる5つの無料プロファイルを利用できます。",
					bodyRisk: "手動でのヘッダー改変は不整合を招きやすいため、EasyBR の無料分離プロファイルで検証できます。",
					primaryLabel: "無料5プロファイルを取得",
					secondaryLabel: "36ブラウザを比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "HTTP 헤더 분석기",
				title: "무료 HTTP 헤더 분석기: UA/Client Hints 및 보안 헤더",
				eyebrow: "100% 로컬 분석 · 자동 마스킹 · 허위 점수 없음",
				h1: "HTTP 요청 및 응답 헤더 분석기 (UA-CH / 보안 헤더)",
				shortDesc: "DevTools 또는 curl -i 원본 헤더를 브라우저에서 바로 분석해 UA/Sec-CH-UA 일치 여부, 보안 헤더 9종, 쿠키 속성을 확인하세요.",
				description: "업로드 없는 무료 HTTP 헤더 분석기: User-Agent와 Sec-CH-UA 버전/OS 불일치, Set-Cookie 속성, HSTS/CSP 보안 헤더 9종 점검 및 민감 정보 자동 마스킹 내보내기를 지원합니다.",
				featuresHeading: "핵심 분석 기능",
				features: [
					"표준 HTTP 메시지, Chrome DevTools 복사본, curl -i / -v, JSON 형식 지원",
					"User-Agent와 Sec-CH-UA 메이저 버전·플랫폼·모바일 플래그 일치 여부 검사",
					"HSTS, CSP, X-Frame-Options, COOP/CORP 등 보안 헤더 9종 사실 기반 점검",
					"Cookie, Set-Cookie, Authorization, API 키 값 기본 자동 마스킹",
					"Accept-Language 가중치(q) 및 Set-Cookie 속성(Secure/HttpOnly/SameSite) 파싱",
					"마스킹된 JSON, Markdown 표, curl -H 형식 원클릭 복사"
				],
				stepsHeading: "사용 방법",
				steps: [
					"Chrome DevTools 또는 curl -i 출력에서 원본 HTTP 헤더를 복사합니다.",
					"입력창에 붙여넣고 민감 헤더 마스킹 옵션을 유지한 채 분석 버튼을 누릅니다.",
					"불일치 경고와 누락된 보안 헤더를 확인하고 마스킹된 JSON 또는 Markdown을 복사합니다."
				],
				sections: [
					{
						heading: "UA와 Sec-CH-UA 불일치가 중요한 이유",
						body: "Chromium 기반 브라우저는 User-Agent와 함께 Client Hints 헤더(Sec-CH-UA 등)를 전송합니다. 자동화나 프록시에서 User-Agent만 변경하면 헤더 간 모순이 드러납니다. 이 도구는 임의의 위험 점수 대신 객관적인 불일치 사실만 표시합니다."
					}
				],
				faqHeading: "자주 묻는 질문",
				faq: [
					{
						question: "Cookie나 Authorization이 포함된 헤더를 붙여넣어도 안전한가요?",
						answer: "네. 모든 파싱과 마스킹은 브라우저 메모리에서만 처리되며 서버로 전송되지 않습니다. 기본값으로 민감 값이 [REDACTED]로 가려집니다."
					},
					{
						question: "임의의 0~100 위험 점수를 제공하나요?",
						answer: "아니요. 검증 가능한 헤더 일치 여부, 쿠키 플래그, 보안 헤더 9종의 설정 상태만 정확히 보여줍니다."
					},
					{
						question: "어떤 입력 형식을 지원하나요?",
						answer: "HTTP/1.1 및 HTTP/2 원본, DevTools 헤더 복사본, curl -i / -v 로그, 단일 JSON 객체를 모두 지원합니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "프로필 일관성",
					badgeRisk: "헤더 불일치 감지",
					titleNormal: "프로필별로 UA, Client Hints, 프록시를 함께 정렬하세요",
					titleRisk: "UA / Sec-CH-UA 불일치가 감지되었습니다",
					bodyNormal: "EasyBR은 프록시·쿠키·언어가 분리된 무료 프로필 5개를 제공합니다.",
					bodyRisk: "수동 헤더 수정은 쉽게 어긋납니다. EasyBR 무료 격리 프로필에서 네이티브 일관성을 점검하세요.",
					primaryLabel: "무료 프로필 5개 받기",
					secondaryLabel: "36개 브라우저 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Analizador de cabeceras HTTP",
				title: "Analizador HTTP gratis: UA-CH y seguridad",
				eyebrow: "100% local · Redacción automática · Sin puntuaciones falsas",
				h1: "Analizador de cabeceras HTTP de petición y respuesta",
				shortDesc: "Analiza cabeceras de DevTools, curl -i o JSON localmente: paridad UA vs Sec-CH-UA, 9 cabeceras de seguridad y ocultación de credenciales.",
				description: "Analizador de cabeceras HTTP gratuito sin subidas: verifica coherencia UA/Sec-CH-UA, flags de Set-Cookie y 9 cabeceras de seguridad (HSTS, CSP) con enmascaramiento automático.",
				featuresHeading: "Capacidades principales",
				features: [
					"Compatible con HTTP sin procesar, Chrome DevTools, curl -i / -v y JSON",
					"Comprueba paridad de versión, plataforma y móvil entre User-Agent y Sec-CH-UA",
					"Revisa 9 cabeceras de seguridad (HSTS, CSP, XFO, COOP, CORP, COEP, etc.)",
					"Oculta por defecto valores de Cookie, Set-Cookie, Authorization y claves API",
					"Desglosa pesos de Accept-Language y atributos Secure/HttpOnly/SameSite",
					"Copia resultados redactados en JSON, Markdown o flags curl -H"
				],
				stepsHeading: "Cómo usarlo",
				steps: [
					"Copia las cabeceras desde Chrome DevTools o desde la salida de curl -i.",
					"Pégalas en el editor, mantén activa la ocultación de secretos y pulsa Analizar.",
					"Revisa alertas de incoherencia o cabeceras ausentes y exporta en JSON o Markdown."
				],
				sections: [
					{
						heading: "Por qué importan las diferencias entre UA y Sec-CH-UA",
						body: "Chromium envía User-Agent junto con Client Hints (Sec-CH-UA, plataforma y móvil). Si un script o proxy altera solo User-Agent, surge una contradicción directa. Esta herramienta muestra hechos verificables sin inventar puntuaciones de fraude."
					}
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{
						question: "¿Es seguro pegar cabeceras con Cookie o Authorization?",
						answer: "Sí. Todo se procesa localmente en tu navegador sin envíos al servidor. Por defecto los valores sensibles se reemplazan por [REDACTED]."
					},
					{
						question: "¿Genera una puntuación de riesgo de 0 a 100?",
						answer: "No. Solo muestra comprobaciones objetivas de paridad, banderas de cookies y estado de 9 cabeceras de seguridad."
					},
					{
						question: "¿Qué formatos admite?",
						answer: "Mensajes HTTP/1.1 y HTTP/2, copias de DevTools, logs curl -i / -v y objetos JSON planos."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Paridad de perfiles",
					badgeRisk: "Incoherencia detectada",
					titleNormal: "Alinea UA, Client Hints y proxy por cada perfil",
					titleRisk: "Se detectó una contradicción entre UA y Sec-CH-UA",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratis con proxy, cookies e idioma independientes.",
					bodyRisk: "Modificar cabeceras manualmente suele desalinear Client Hints. Verifica la paridad nativa en EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			pt: {
				name: "Analisador de Cabeçalhos HTTP",
				title: "Analisador HTTP grátis: UA-CH e segurança",
				eyebrow: "100% local · Redação automática · Sem score falso",
				h1: "Analisador de Cabeçalhos HTTP (UA-CH, Cookies e Segurança)",
				shortDesc: "Cole cabeçalhos do DevTools, curl -i ou JSON para validar paridade UA vs Sec-CH-UA, 9 cabeçalhos de segurança e ocultar segredos.",
				description: "Analisador gratuito de cabeçalhos HTTP sem upload: cheque paridade UA/Sec-CH-UA, flags de Set-Cookie e 9 cabeçalhos de segurança (HSTS, CSP) com mascaramento automático.",
				featuresHeading: "Principais recursos",
				features: [
					"Aceita HTTP bruto, cópias do Chrome DevTools, curl -i / -v e JSON",
					"Valida versão, plataforma e flag mobile entre User-Agent e Sec-CH-UA",
					"Audita 9 cabeçalhos de segurança (HSTS, CSP, XFO, COOP, CORP, COEP)",
					"Mascara por padrão valores de Cookie, Set-Cookie, Authorization e chaves API",
					"Analisa pesos de Accept-Language e atributos Secure/HttpOnly/SameSite",
					"Exporta JSON, tabela Markdown ou flags curl -H já sanitizados"
				],
				stepsHeading: "Como usar",
				steps: [
					"Copie os cabeçalhos do Chrome DevTools ou da saída de curl -i.",
					"Cole no campo, mantenha o mascaramento ativo e clique em Analisar.",
					"Revise divergências ou cabeçalhos ausentes e copie o resultado em JSON ou Markdown."
				],
				sections: [
					{
						heading: "Por que divergências entre UA e Sec-CH-UA importam",
						body: "O Chromium envia User-Agent junto com Client Hints (Sec-CH-UA, plataforma e mobile). Alterar apenas o User-Agent gera uma contradição direta entre cabeçalhos. Esta ferramenta reporta apenas fatos verificáveis, sem inventar pontuações de risco."
					}
				],
				faqHeading: "Perguntas frequentes",
				faq: [
					{
						question: "É seguro colar cabeçalhos com Cookie ou Authorization?",
						answer: "Sim. O processamento ocorre 100% na memória do navegador sem envio ao servidor. Por padrão os valores sensíveis viram [REDACTED]."
					},
					{
						question: "A ferramenta gera uma nota de fraude de 0 a 100?",
						answer: "Não. Mostramos apenas verificações factuais de paridade, flags de cookie e presença de 9 cabeçalhos de segurança."
					},
					{
						question: "Quais formatos são aceitos?",
						answer: "Blocos HTTP/1.1 e HTTP/2, DevTools (com pseudo-headers), logs curl -i / -v e JSON simples."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Paridade de perfil",
					badgeRisk: "Divergência detectada",
					titleNormal: "Alinhe UA, Client Hints e proxy por perfil",
					titleRisk: "Contradição encontrada entre UA e Sec-CH-UA",
					bodyNormal: "O EasyBR oferece 5 perfis isolados grátis com proxy, cookies e idioma separados.",
					bodyRisk: "Alterações manuais em cabeçalhos facilmente desalinham Client Hints. Valide no EasyBR grátis.",
					primaryLabel: "Pegar 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			ru: {
				name: "Анализатор HTTP-заголовков",
				title: "Анализатор HTTP-заголовков: UA-CH и защита",
				eyebrow: "100% локально · Автомаскировка · Без фейковых оценок",
				h1: "Анализатор HTTP-заголовков запроса и ответа",
				shortDesc: "Разбирайте заголовки из DevTools, curl -i или JSON локально: проверка UA vs Sec-CH-UA, 9 заголовков безопасности и скрытие секретов.",
				description: "Бесплатный локальный анализатор HTTP-заголовков без загрузки: проверка несоответствий UA/Sec-CH-UA, флагов Set-Cookie и 9 заголовков безопасности (HSTS, CSP) с автомаскировкой.",
				featuresHeading: "Основные возможности",
				features: [
					"Поддержка сырого HTTP, Chrome DevTools, curl -i / -v и JSON-объектов",
					"Сверка версии, платформы и флага mobile между User-Agent и Sec-CH-UA",
					"Проверка 9 заголовков безопасности (HSTS, CSP, XFO, COOP, CORP, COEP)",
					"Автоматическая маскировка Cookie, Set-Cookie, Authorization и API-ключей",
					"Разбор весов Accept-Language и флагов Secure/HttpOnly/SameSite",
					"Экспорт очищенных данных в JSON, Markdown и флаги curl -H"
				],
				stepsHeading: "Как использовать",
				steps: [
					"Скопируйте заголовки из Chrome DevTools или вывода curl -i.",
					"Вставьте их в поле, оставьте включённой маскировку секретов и нажмите «Анализ».",
					"Изучите предупреждения и скопируйте безопасный отчёт в JSON или Markdown."
				],
				sections: [
					{
						heading: "Почему расхождения между UA и Sec-CH-UA заметны сразу",
						body: "Chromium отправляет User-Agent вместе с Client Hints (Sec-CH-UA, платформа и mobile). Подмена только User-Agent создаёт прямое противоречие между заголовками. Инструмент показывает только проверяемые факты без выдуманных оценок риска."
					}
				],
				faqHeading: "Частые вопросы",
				faq: [
					{
						question: "Безопасно ли вставлять заголовки с Cookie или Authorization?",
						answer: "Да. Разбор, маскировка и экспорт выполняются исключительно в памяти браузера без отправки на сервер. Значения секретов по умолчанию заменяются на [REDACTED]."
					},
					{
						question: "Показывает ли инструмент выдуманный fraud score?",
						answer: "Нет. Выводятся только объективные факты: совпадение UA и Sec-CH-UA, флаги cookie и наличие 9 заголовков безопасности."
					},
					{
						question: "Какие форматы поддерживаются?",
						answer: "Сообщения HTTP/1.1 и HTTP/2, копирование из DevTools, логи curl -i / -v и плоские JSON-объекты."
					}
				],
				relatedHeading: "Связанные инструменты и руководства",
				cta: {
					badge: "Согласованность профилей",
					badgeRisk: "Найдено расхождение",
					titleNormal: "Согласуйте UA, Client Hints и прокси по профилям",
					titleRisk: "Обнаружено расхождение UA / Sec-CH-UA",
					bodyNormal: "EasyBR предоставляет 5 бесплатных изолированных профилей с раздельными прокси и cookie.",
					bodyRisk: "Ручная правка заголовков часто нарушает Client Hints. Проверьте нативную согласованность в EasyBR.",
					primaryLabel: "5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
				}
			}
		}
	}
];
