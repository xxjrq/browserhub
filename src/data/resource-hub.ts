import type { Locale } from "@/lib/locale-ui";

export type ResourceHubItem = {
	id: string;
	name: string;
	badge: Record<Locale, string>;
	summary: Record<Locale, string>;
	verificationNote: Record<Locale, string>;
	href: string;
	external?: boolean;
	internalLocaleAware?: boolean;
};

export type ResourceHubCategory = {
	id: string;
	title: Record<Locale, string>;
	subtitle: Record<Locale, string>;
	pitfallsTitle: Record<Locale, string>;
	pitfalls: Record<Locale, string[]>;
	items: ResourceHubItem[];
};

export type ResourceHubPageCopy = {
	eyebrow: string;
	title: string;
	h1: string;
	description: string;
	searchPlaceholder: string;
	filterAll: string;
	noMatch: string;
	disclosure: string;
	visitLabel: string;
	openToolLabel: string;
	faqHeading: string;
	faq: Array<{ question: string; answer: string }>;
	ctaBadge: string;
	ctaTitle: string;
	ctaBody: string;
	ctaPrimary: string;
	ctaSecondary: string;
	ctaDisclosure: string;
};

const L = (
	zh: string,
	en: string,
	ja: string,
	ko: string,
	es: string,
	pt: string,
	ru: string
): Record<Locale, string> => ({ "zh-cn": zh, en, ja, ko, es, pt, ru });

export const resourceHubCopy: Record<Locale, ResourceHubPageCopy> = {
	"zh-cn": {
		eyebrow: "出海与自媒体资源导航库 · 零杜撰核验版",
		title: "出海与自媒体资源导航库：代理、指纹浏览器与避坑清单",
		h1: "出海与自媒体资源导航库（代理 / 指纹浏览器 / 检测 / 自动化）",
		description: "精选 6 大出海与矩阵运维刚需板块：代理 IP 与测速、指纹浏览器与多开隔离、检测实验室、跨境自动化与 AI Bridge、自媒体运维工具及隐私核验清单。未核实参数如实标注。",
		searchPlaceholder: "搜索工具、板块或关键词（如 SOCKS5、2FA、Camoufox、Playwright）...",
		filterAll: "全部板块",
		noMatch: "未找到匹配条目，请尝试清空搜索词或切换板块。",
		disclosure: "透明声明：本导航仅收录公开可查的站内实时工具与官方入口；不杜撰合作关系、实时价格或第三方评分。凡未完成实时人工复核的商业参数均如实标注「以官网为准 / 未核实」。EasyBR 为 BrowserHub 关联产品。",
		visitLabel: "访问官方入口",
		openToolLabel: "打开站内工具",
		faqHeading: "资源导航库常见问题",
		faq: [
			{
				question: "这个导航库里的价格、评分或合作状态都是真实的吗？",
				answer: "我们绝不杜撰评分、佣金排行或虚假合作标签。导航页不展示未经核实的商业报价；任何产品的最新套餐与限制请以其官方页面实时条款为准，仅明确披露 EasyBR 为关联产品。"
			},
			{
				question: "代理与指纹检测工具会上传我的密码或 Cookie 吗？",
				answer: "BrowserHub 站内的 2FA、Cookie 转换、代理格式转换、WebRTC SDP 解析与 User-Agent 解析均为纯浏览器本地内存运行，零上传；IP/DNS 实时查询调用自研 /fpapi/ 且响应标注 no-store。"
			},
			{
				question: "应该按什么顺序搭建多账号或出海矩阵环境？",
				answer: "建议按 4 步核验：1) 用代理测速与格式转换清洗节点并检查 /24 重叠；2) 用我的 IP 查询与纯净度检测确认原生与 ASN 属性；3) 在独立指纹环境中绑定代理与时区语言；4) 用 DNS/WebRTC/UA-CH/Iphey 替代工具完成上线前自检。"
			}
		],
		ctaBadge: "免费隔离环境起点",
		ctaTitle: "一站式打通代理绑定、时区语言同步与多账号隔离",
		ctaBody: "浏览完工具与避坑清单后，可直接用 EasyBR 免费领取 5 个永久独立 Chromium 环境，逐个绑定代理并配合站内检测工具完成验收。",
		ctaPrimary: "领取 5 个永久免费环境",
		ctaSecondary: "对比 36 款产品",
		ctaDisclosure: "披露：EasyBR 为 BrowserHub 关联产品，建议结合自身业务实测。"
	},
	en: {
		eyebrow: "Cross-Border & Media Resource Hub · Verified Only",
		title: "Cross-Border & Anti-Detect Resource Directory",
		h1: "Cross-Border & Social Media Resource Hub",
		description: "Curated 6-section resource directory for proxy speed & formatting, anti-detect browsers, live leak labs, automation & AI bridges, social ops utilities, and privacy checklists.",
		searchPlaceholder: "Search tools, categories, or keywords (SOCKS5, 2FA, Camoufox, Playwright)...",
		filterAll: "All sections",
		noMatch: "No matching resources found. Clear the search box or switch sections.",
		disclosure: "Disclosure: This directory lists public official sites and BrowserHub live tools only. We never invent partnerships, live quotes, or ratings. Unverified vendor terms are explicitly labelled. EasyBR is affiliated with BrowserHub.",
		visitLabel: "Official site",
		openToolLabel: "Open live tool",
		faqHeading: "Resource Directory FAQ",
		faq: [
			{
				question: "Are vendor prices, ratings, or sponsorships fabricated here?",
				answer: "No. We omit unverified live prices, star ratings, and undisclosed sponsorships. Always confirm current pricing and limits on each vendor's official website. EasyBR is explicitly disclosed as an affiliated product."
			},
			{
				question: "Do BrowserHub's in-page utilities upload proxy passwords or cookies?",
				answer: "No. The 2FA generator, cookie converter, proxy formatter, raw SDP parser, and UA parser run entirely in local browser memory. Live IP/echo probes use no-store headers on /fpapi/."
			},
			{
				question: "What order should I follow when setting up isolated profiles?",
				answer: "Follow four steps: clean and benchmark proxies first, verify IP purity and native ASN status, isolate each account inside its own browser profile with synced locale/timezone, and finish with DNS, WebRTC, and UA-CH leak checks."
			}
		],
		ctaBadge: "Free Isolation Starter",
		ctaTitle: "Put the checklist into practice with 5 free isolated profiles",
		ctaBody: "Pair cleaned proxies with per-profile timezone, language, and WebRTC isolation in EasyBR — then verify every profile with BrowserHub's live labs.",
		ctaPrimary: "Get 5 Free Isolated Profiles",
		ctaSecondary: "Compare 36 Browsers",
		ctaDisclosure: "Disclosure: EasyBR is affiliated with BrowserHub; test with your own workflow."
	},
	ja: {
		eyebrow: "越境・SNS 運用リソースナビ",
		title: "越境・指紋ブラウザ・自動化リソース集",
		h1: "越境・自媒体向けリソースナビゲーション",
		description: "プロキシ計測、指紋ブラウザ、漏洩診断ラボ、自動化・AI Bridge、アカウント運用ツール、プライバシー確認リストの 6 分野を整理したリソース集です。",
		searchPlaceholder: "ツール名やキーワードで検索...",
		filterAll: "すべて",
		noMatch: "一致する項目がありません。",
		disclosure: "開示：公開されている公式入口と BrowserHub ツールのみを掲載し、未確認の価格・評価・提携関係は記載しません。EasyBR は関連製品です。",
		visitLabel: "公式サイト",
		openToolLabel: "ツールを開く",
		faqHeading: "リソース集のよくある質問",
		faq: [
			{
				question: "未確認の価格や評価は載せていますか？",
				answer: "いいえ。最新の料金や制限は必ず各公式サイトで確認するよう案内しています。"
			},
			{
				question: "BrowserHub ツールは認証情報を送信しますか？",
				answer: "いいえ。2FA・Cookie・プロキシ変換などはブラウザ内メモリで完結します。"
			}
		],
		ctaBadge: "無料環境で始める",
		ctaTitle: "プロキシと指紋設定を分離して安全に運用",
		ctaBody: "EasyBR なら 5 つの永久無料プロファイルへ独立プロキシを割り当てて即座に検証できます。",
		ctaPrimary: "5 つの無料環境を受け取る",
		ctaSecondary: "36 製品を比較",
		ctaDisclosure: "開示：EasyBR は BrowserHub の関連製品です。"
	},
	ko: {
		eyebrow: "글로벌·소셜 운영 리소스 허브",
		title: "프록시·안티디텍트·자동화 리소스 디렉터리",
		h1: "글로벌 운영 및 자미디어 리소스 허브",
		description: "프록시 속도/변환, 안티디텍트 브라우저, 누출 진단 랩, 자동화·AI Bridge, 운영 도구 및 개인정보 체크리스트 6개 섹션을 제공합니다.",
		searchPlaceholder: "도구 또는 키워드 검색...",
		filterAll: "전체",
		noMatch: "일치하는 항목이 없습니다.",
		disclosure: "고지: 공개 공식 사이트와 BrowserHub 도구만 수록하며 미확인 가격·평점·제휴 정보를 꾸며내지 않습니다. EasyBR은 관련 제품입니다.",
		visitLabel: "공식 사이트",
		openToolLabel: "도구 열기",
		faqHeading: "자주 묻는 질문 (리소스 허브)",
		faq: [
			{
				question: "가격이나 평점을 임의로 표시하나요?",
				answer: "아니요. 미확인 상업 조건은 공식 사이트 기준이라고 명확히 표기합니다."
			},
			{
				question: "도구에서 비밀번호나 쿠키를 수집하나요?",
				answer: "아니요. 변환 및 2FA 계산은 모두 로컬 브라우저 메모리에서 처리됩니다."
			}
		],
		ctaBadge: "무료 격리 시작",
		ctaTitle: "프록시와 브라우저 환경을 한 번에 격리하세요",
		ctaBody: "EasyBR에서 5개의 영구 무료 격리 프로필로 체크리스트를 바로 적용할 수 있습니다.",
		ctaPrimary: "무료 환경 5개 받기",
		ctaSecondary: "36개 제품 비교",
		ctaDisclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
	},
	es: {
		eyebrow: "Directorio de recursos verificados",
		title: "Directorio de proxies, antidetect y automatización",
		h1: "Centro de recursos para operaciones globales y medios",
		description: "Directorio en 6 categorías: proxies y velocidad, navegadores antidetect, laboratorios de fugas, automatización e IA, utilidades de cuentas y listas de privacidad.",
		searchPlaceholder: "Buscar herramientas o palabras clave...",
		filterAll: "Todo",
		noMatch: "No se encontraron resultados.",
		disclosure: "Aviso: solo incluimos herramientas en vivo de BrowserHub y enlaces oficiales públicos. No inventamos precios ni acuerdos. EasyBR está afiliado a BrowserHub.",
		visitLabel: "Sitio oficial",
		openToolLabel: "Abrir herramienta",
		faqHeading: "Preguntas frecuentes del directorio",
		faq: [
			{
				question: "¿Inventan precios o puntuaciones de proveedores?",
				answer: "No. Los campos no verificados se marcan explícitamente para confirmar en cada sitio oficial."
			},
			{
				question: "¿Las herramientas locales suben contraseñas?",
				answer: "No. El procesamiento de 2FA, cookies, proxies y UA ocurre en la memoria del navegador."
			}
		],
		ctaBadge: "Inicio gratuito",
		ctaTitle: "Aplica esta lista con 5 perfiles aislados gratis",
		ctaBody: "EasyBR te permite asignar proxies y zonas horarias independientes en 5 perfiles gratuitos para siempre.",
		ctaPrimary: "Obtener 5 perfiles gratis",
		ctaSecondary: "Comparar 36 navegadores",
		ctaDisclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
	},
	pt: {
		eyebrow: "Diretório de recursos verificados",
		title: "Diretório de proxies, antidetect e automação",
		h1: "Central de recursos para operações globais e mídia",
		description: "Diretório em 6 blocos: proxies e velocidade, navegadores antidetect, testes de vazamento, automação e IA, ferramentas operacionais e checklists de privacidade.",
		searchPlaceholder: "Buscar ferramentas ou termos...",
		filterAll: "Todos",
		noMatch: "Nenhum recurso encontrado.",
		disclosure: "Divulgação: listamos apenas ferramentas do BrowserHub e links oficiais públicos, sem inventar preços ou parcerias. EasyBR é afiliado ao BrowserHub.",
		visitLabel: "Site oficial",
		openToolLabel: "Abrir ferramenta",
		faqHeading: "Dúvidas sobre o diretório",
		faq: [
			{
				question: "Os preços ou notas são inventados?",
				answer: "Não. Termos comerciais não verificados são sinalizados para confirmação no site oficial."
			},
			{
				question: "As ferramentas enviam credenciais?",
				answer: "Não. 2FA, cookies, proxies e parser UA rodam localmente no navegador."
			}
		],
		ctaBadge: "Comece grátis",
		ctaTitle: "Coloque o checklist em prática com 5 perfis grátis",
		ctaBody: "No EasyBR você isola proxies e fusos horários em 5 perfis gratuitos para sempre.",
		ctaPrimary: "Garantir 5 perfis grátis",
		ctaSecondary: "Comparar 36 navegadores",
		ctaDisclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
	},
	ru: {
		eyebrow: "Каталог проверенных ресурсов",
		title: "Каталог прокси, антидетектов и автоматизации",
		h1: "Центр ресурсов для зарубежных проектов и медиа",
		description: "6 ключевых разделов: прокси и скорость, антидетект-браузеры, лаборатории утечек, автоматизация и ИИ, утилиты для аккаунтов и чек-листы приватности.",
		searchPlaceholder: "Поиск инструментов или тем...",
		filterAll: "Все",
		noMatch: "Ничего не найдено.",
		disclosure: "Раскрытие: каталог содержит только инструменты BrowserHub и официальные публичные ссылки без выдуманных цен и рейтингов. EasyBR — связанный продукт.",
		visitLabel: "Официальный сайт",
		openToolLabel: "Открыть инструмент",
		faqHeading: "Вопросы о каталоге ресурсов",
		faq: [
			{
				question: "Есть ли здесь выдуманные цены или партнёрские рейтинги?",
				answer: "Нет. Неподтверждённые условия явно помечаются для проверки на официальных сайтах."
			},
			{
				question: "Передают ли утилиты пароли на сервер?",
				answer: "Нет. 2FA, cookie, прокси и парсер UA работают локально в памяти браузера."
			}
		],
		ctaBadge: "Бесплатный старт",
		ctaTitle: "Примените чек-лист на 5 бесплатных профилях",
		ctaBody: "В EasyBR можно привязать прокси и часовые пояса в 5 бесплатных изолированных профилях навсегда.",
		ctaPrimary: "Получить 5 бесплатных профилей",
		ctaSecondary: "Сравнить 36 браузеров",
		ctaDisclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
	}
};

export const resourceHubCategories: ResourceHubCategory[] = [
	{
		id: "proxy-speed",
		title: L("代理 IP 与测速", "Proxy IP & Speed Testing", "プロキシ IP と速度計測", "프록시 IP 및 속도 측정", "Proxies IP y velocidad", "Proxies IP e velocidade", "Прокси IP и скорость"),
		subtitle: L(
			"选节点前先测 RTT/抖动、核查纯净度并清洗 /24 重叠网段。",
			"Benchmark RTT/jitter, check IP purity, and clean /24 overlaps before binding proxies.",
			"ノード選定前に RTT/ジッター、純度、/24 重複を確認します。",
			"프록시 연결 전에 RTT/지터, 순수도, /24 중첩을 점검합니다.",
			"Mide RTT/jitter, pureza IP y solapamientos /24 antes de asignar proxies.",
			"Meça RTT/jitter, pureza e sobreposição /24 antes de vincular proxies.",
			"Проверьте RTT/джиттер, чистоту IP и пересечения /24 до привязки."
		),
		pitfallsTitle: L("避坑清单", "Pitfall Checklist", "注意点リスト", "주의 체크리스트", "Lista de prevención", "Checklist de riscos", "Чек-лист рисков"),
		pitfalls: {
			"zh-cn": ["不要只看峰值 Mbps，重点关注 P95 延迟与抖动", "避免把多组核心账号放到同一 /24 C 段", "购买住宅代理前用我的 IP 查询核对原生/广播属性"],
			en: ["Prioritize P95 latency and jitter over peak Mbps", "Avoid clustering sensitive accounts inside one /24 block", "Verify native vs broadcast RIR status before buying pools"],
			ja: ["最大速度より P95 遅延とジッターを重視", "重要アカウントを同一 /24 に集中させない", "購入前にネイティブ/ブロードキャスト判定を確認"],
			ko: ["최고 속도보다 P95 지연과 지터를 우선 확인", "중요 계정을 동일 /24 대역에 몰지 않기", "구매 전 네이티브/브로드캐스트 여부 점검"],
			es: ["Prioriza latencia P95 y jitter frente a Mbps pico", "No agrupes cuentas críticas en una sola subred /24", "Verifica si la IP es nativa o broadcast"],
			pt: ["Priorize latência P95 e jitter em vez de pico de banda", "Evite concentrar contas no mesmo bloco /24", "Confirme se o IP é nativo ou broadcast"],
			ru: ["Смотрите на P95 и джиттер, а не только на пиковые Mbps", "Не объединяйте важные аккаунты в одной подсети /24", "Проверяйте native/broadcast статус до покупки"]
		},
		items: [
			{
				id: "hub-proxy-speed",
				name: "Proxy Speed Test",
				badge: L("站内实时", "Live Lab", "内蔵ツール", "내장 도구", "Lab en vivo", "Lab ao vivo", "Онлайн-лаб"),
				summary: L("实测多端点 RTT、P95、抖动与并发下载吞吐，不含虚构节点。", "Live multi-endpoint RTT, P95, jitter, and download Mbps with zero fake nodes.", "複数 HTTPS への RTT/ジッター/帯域を実測。", "실제 HTTPS 엔드포인트 RTT·지터·대역폭 측정.", "Latencia RTT, jitter y descarga real en vivo.", "Latência RTT, jitter e download reais.", "Реальный RTT, джиттер и скорость загрузки."),
				verificationNote: L("纯本地浏览器计时 · 免费零登录", "Local browser timings · Free, no login", "ブラウザ実測・無料", "로컬 측정 · 무료", "Medición local · Gratis", "Medição local · Grátis", "Локальный замер · Бесплатно"),
				href: "tools/proxy-speed-test",
				internalLocaleAware: true
			},
			{
				id: "hub-proxy-conv",
				name: "Proxy Format Converter",
				badge: L("纯本地", "Local Only", "ローカル", "로컬", "Local", "Local", "Локально"),
				summary: L("互转冒号/艾特/URI 与 EasyBR/AdsPower CSV、JSON、Clash YAML，带去重和 /24 告警。", "Convert mixed proxy lists to CSV, JSON, Clash YAML, and URIs with /24 alerts.", "混在プロキシを CSV/JSON/Clash へ変換。", "혼합 프록시를 CSV/JSON/Clash로 변환.", "Convierte proxies a CSV, JSON, Clash y URI.", "Converta proxies para CSV, JSON e Clash.", "Конвертация прокси в CSV, JSON и Clash."),
				verificationNote: L("零上传 · 凭证不离本机", "Zero upload · Credentials stay local", "送信なし・完全ローカル", "업로드 없음", "Sin subidas", "Sem upload", "Без отправки данных"),
				href: "tools/proxy-format-converter",
				internalLocaleAware: true
			},
			{
				id: "hub-my-ip",
				name: "My IP Lookup",
				badge: L("11 库离线", "11 Offline DBs", "11種DB", "11개 DB", "11 bases", "11 bases", "11 баз"),
				summary: L("秒显公网 IPv4/IPv6、ASN、原生属性、纯净度及 WebRTC/时区核对。", "Instant IPv4/IPv6, ASN, native check, purity score, and WebRTC/TZ parity.", "IPv4/IPv6・ASN・純度・WebRTC を即時確認。", "IPv4/IPv6, ASN, 순수도 및 WebRTC 즉시 확인.", "IPv4/IPv6, ASN, pureza y coherencia WebRTC.", "IPv4/IPv6, ASN, pureza e WebRTC.", "IPv4/IPv6, ASN, чистота и WebRTC."),
				verificationNote: L("自研 /fpapi/ · no-store 无日志", "Self-hosted /fpapi/ · no-store", "no-store・履歴なし", "no-store 응답", "no-store sin historial", "no-store sem log", "no-store без логов"),
				href: "tools/my-ip-lookup",
				internalLocaleAware: true
			},
			{
				id: "hub-ip-purity",
				name: "IP Purity Check",
				badge: L("信誉核查", "Reputation", "純度評価", "평판 검사", "Reputación", "Reputação", "Репутация"),
				summary: L("接入 DB-IP、RIR、Tor、FireHOL、Spamhaus 等 11 套公开库评估代理纯净度。", "0–100 purity gauge backed by 11 weekly refreshed public threat databases.", "11 種の公開脅威 DB で住宅/DC/Tor を判定。", "11개 공개 DB 기반 0–100 순수도 평가.", "Pureza 0–100 con 11 bases públicas.", "Pureza 0–100 com 11 bases públicas.", "Оценка 0–100 по 11 открытым базам."),
				verificationNote: L("不含第三方付费 API 评分（以多源交叉核验为准）", "Public offline DBs only · Cross-check sources", "公開 DB のみ利用", "공개 DB 기준", "Solo bases públicas", "Apenas bases públicas", "Только открытые базы"),
				href: "tools/ip-purity-check",
				internalLocaleAware: true
			}
		]
	},
	{
		id: "antidetect-browsers",
		title: L("指纹浏览器与多开隔离", "Anti-Detect Browsers & Isolation", "指紋ブラウザと環境分離", "안티디텍트 브라우저 및 격리", "Navegadores antidetect", "Navegadores antidetect", "Антидетект-браузеры"),
		subtitle: L(
			"按公开文档对比内核、平台、免费额度与自动化 API（商业报价以官网为准）。",
			"Compare public engine, platform, free quota, and API specs (confirm live quotes on official sites).",
			"エンジン・OS・無料枠・API を公開情報で比較します。",
			"공개 문서 기준으로 엔진, OS, 무료 한도, API를 비교합니다.",
			"Compara motor, OS, planes gratuitos y API con datos públicos.",
			"Compare engine, OS, planos grátis e API com dados públicos.",
			"Сравнение движков, ОС, лимитов и API по открытым данным."
		),
		pitfallsTitle: L("选型避坑", "Selection Pitfalls", "選定の注意点", "선택 주의사항", "Errores frecuentes", "Armadilhas comuns", "Частые ошибки"),
		pitfalls: {
			"zh-cn": ["价格与免费额度常变动，下单前务必复核厂商官网", "确认本地存储 vs 云端同步策略是否符合团队隐私要求", "优先用免费环境跑通 WebRTC / DNS / UA-CH 全套自检"],
			en: ["Always confirm current pricing on the vendor site before buying", "Check local vs cloud profile storage for team privacy needs", "Validate free profiles with WebRTC, DNS, and UA-CH tests first"],
			ja: ["料金・無料枠は契約前に公式サイトで再確認", "ローカル保存かクラウド同期かを事前確認", "無料枠で WebRTC/DNS/UA-CH 検証を実施"],
			ko: ["결제 전 공식 사이트의 최신 요금제 확인", "로컬 저장과 클라우드 동기화 정책 점검", "무료 환경에서 WebRTC/DNS/UA-CH 먼저 검증"],
			es: ["Confirma siempre las tarifas vigentes en la web oficial", "Revisa almacenamiento local vs nube", "Prueba primero con perfiles gratuitos y tests de fugas"],
			pt: ["Confirme preços vigentes no site oficial", "Avalie armazenamento local vs nuvem", "Valide perfis grátis nos testes de vazamento"],
			ru: ["Уточняйте тарифы на официальном сайте", "Проверяйте локальное vs облачное хранение", "Сначала проверьте бесплатные профили тестами утечек"]
		},
		items: [
			{
				id: "hub-b-easybr",
				name: "EasyBR",
				badge: L("关联产品", "Affiliated", "関連製品", "관련 제품", "Afiliado", "Afiliado", "Связанный"),
				summary: L("独立多开环境管理，支持每环境代理与时区语言对齐（详见站内证据页）。", "Multi-profile isolation with per-profile proxy and locale sync (see evidence page).", "プロファイル別プロキシ・地域同期に対応。", "프로필별 프록시·지역 동기화 지원.", "Aislamiento por perfil con proxy y región sincronizados.", "Isolamento por perfil com proxy e fuso sincronizados.", "Изоляция профилей с привязкой прокси и региона."),
				verificationNote: L("关联产品披露 · 套餐与价格以官网实时为准", "Affiliated disclosure · Confirm live pricing", "関連製品・最新価格は公式確認", "관련 제품 · 공식 요금 확인", "Afiliado · Ver precio oficial", "Afiliado · Ver preço oficial", "Связанный продукт · Цены на сайте"),
				href: "browsers/easybr",
				internalLocaleAware: true
			},
			{
				id: "hub-b-adspower",
				name: "AdsPower",
				badge: L("站内档案", "Profile Page", "詳細ページ", "상세 페이지", "Ficha", "Ficha", "Карточка"),
				summary: L("常见商业指纹浏览器，详见站内字段核查与公开来源链接。", "Commercial anti-detect browser with dated public-doc evidence in our directory.", "公開資料の確認日付き詳細を掲載。", "공개 문서 확인일 포함 상세 정보.", "Ficha con revisión fechada de documentación pública.", "Ficha com revisão datada da documentação pública.", "Карточка с датой проверки открытой документации."),
				verificationNote: L("未核实实时报价 · 以官网为准", "Live price unverified · Check official site", "最新価格未確認・公式参照", "실시간 가격 미확인", "Precio vigente no verificado", "Preço vigente não verificado", "Актуальная цена не подтверждена"),
				href: "browsers/adspower",
				internalLocaleAware: true
			},
			{
				id: "hub-b-gologin",
				name: "GoLogin",
				badge: L("站内档案", "Profile Page", "詳細ページ", "상세 페이지", "Ficha", "Ficha", "Карточка"),
				summary: L("跨平台多账号浏览器，站内已收录平台与公开来源核查。", "Cross-platform profile manager documented with official source links.", "OS 対応・公開ソースを整理。", "OS 지원 및 공식 출처 정리.", "Gestor multiplataforma con fuentes oficiales.", "Gerenciador multiplataforma com fontes oficiais.", "Кроссплатформенный браузер с официальными источниками."),
				verificationNote: L("未核实实时报价 · 以官网为准", "Live price unverified · Check official site", "最新価格未確認・公式参照", "실시간 가격 미확인", "Precio vigente no verificado", "Preço vigente não verificado", "Актуальная цена не подтверждена"),
				href: "browsers/gologin",
				internalLocaleAware: true
			},
			{
				id: "hub-b-camoufox",
				name: "Camoufox",
				badge: L("开源方向", "Open Source", "オープンソース", "오픈소스", "Código abierto", "Código aberto", "Open Source"),
				summary: L("基于 Firefox 的开源反检测方案，适合开发者与 Linux 自动化测试。", "Open-source Firefox-based anti-detect browser suited for Linux & developers.", "Firefox ベースのオープンソース反検出ブラウザ。", "Firefox 기반 오픈소스 안티디텍트 브라우저.", "Navegador abierto basado en Firefox para desarrolladores.", "Navegador aberto baseado no Firefox para devs.", "Открытый браузер на базе Firefox для разработчиков."),
				verificationNote: L("具体版本能力以 GitHub 仓库最新说明为准", "Verify version status on GitHub", "最新状況は GitHub 参照", "GitHub 최신 문서 확인", "Verificar versión en GitHub", "Verificar versão no GitHub", "Проверяйте версию на GitHub"),
				href: "browsers/camoufox",
				internalLocaleAware: true
			}
		]
	},
	{
		id: "detection-labs",
		title: L("指纹 / 风控检测实验室", "Fingerprint & Risk Detection Labs", "指紋・リスク検出ラボ", "핑거프린트·리스크 탐지 랩", "Laboratorios de detección", "Laboratórios de detecção", "Лаборатории детекта"),
		subtitle: L(
			"交叉使用站内实时诊断与外部老牌实验室，不把单一分数当绝对结论。",
			"Cross-check BrowserHub live labs with independent detection sites rather than trusting one score.",
			"複数の独立した検出サイトでクロスチェックしましょう。",
			"단일 점수에 의존하지 말고 여러 탐지 도구로 교차 확인하세요.",
			"Contrasta varios laboratorios en lugar de fiarte de una sola nota.",
			"Cruze resultados entre laboratórios em vez de confiar em uma única nota.",
			"Сверяйте результаты в нескольких лабораториях, а не по одной оценке."
		),
		pitfallsTitle: L("检测避坑", "Testing Pitfalls", "検証の注意点", "테스트 주의", "Errores al probar", "Erros ao testar", "Ошибки проверки"),
		pitfalls: {
			"zh-cn": ["任何单一「100 分」都不代表平台一定放行", "务必同时核查 HTTP 头、TLS、WebRTC 与 Worker 上下文", "升级浏览器内核后重新跑一遍完整基线"],
			en: ["No single green score guarantees platform trust", "Always compare HTTP headers, TLS, WebRTC, and Worker contexts", "Re-run your baseline after every browser kernel update"],
			ja: ["単一の満点スコアを過信しない", "HTTP・TLS・WebRTC・Worker を横断確認", "エンジン更新後に再検証する"],
			ko: ["단일 만점 점수를 절대 기준으로 보지 않기", "HTTP, TLS, WebRTC, Worker 함께 점검", "엔진 업데이트 후 다시 측정"],
			es: ["Ninguna puntuación única garantiza aprobación", "Compara HTTP, TLS, WebRTC y Workers", "Repite la prueba tras actualizar el motor"],
			pt: ["Nenhuma nota isolada garante confiança da plataforma", "Confira HTTP, TLS, WebRTC e Workers", "Refaça os testes após atualizar o navegador"],
			ru: ["Одна оценка 100 не гарантирует прохождение проверок", "Сверяйте HTTP, TLS, WebRTC и Worker", "Повторяйте тесты после обновления движка"]
		},
		items: [
			{
				id: "hub-lab-whoer",
				name: "Whoer Alternative (8-in-1 Lab)",
				badge: L("站内实时", "Live Lab", "内蔵ツール", "내장 도구", "Lab en vivo", "Lab ao vivo", "Онлайн-лаб"),
				summary: L("打开即测 8 合 1 指纹总览、硬件/Canvas/WebGL/Audio 与风险扣分。", "Live 8-in-1 fingerprint telemetry workbench with instant risk breakdown.", "8-in-1 指紋診断ワークベンチを即実行。", "8-in-1 실시간 핑거프린트 워크벤치.", "Banco 8-en-1 de huella en tiempo real.", "Bancada 8-em-1 de fingerprint ao vivo.", "8-в-1 онлайн-лаборатория отпечатков."),
				verificationNote: L("免费零登录 · 不留存测试结果", "Free · No logs saved", "無料・ログ保存なし", "무료 · 기록 미저장", "Gratis · Sin registros", "Grátis · Sem logs", "Бесплатно · Без логов"),
				href: "tools/whoer-alternative",
				internalLocaleAware: true
			},
			{
				id: "hub-lab-iphey",
				name: "Iphey Alternative (Anti-Bot)",
				badge: L("站内实时", "Live Lab", "内蔵ツール", "내장 도구", "Lab en vivo", "Lab ao vivo", "Онлайн-лаб"),
				summary: L("内嵌 12 项 CreepJS/CDP/Brotector 护盾与 5 上下文隔离压力测试。", "12 anti-bot/CDP probes plus 5-context Worker/Iframe isolation checks.", "12 項目アンチボットと 5 コンテキスト隔離検証。", "12종 안티봇 및 5개 컨텍스트 격리 테스트.", "12 sondas antibot y matriz de aislamiento.", "12 sondas antibot e matriz de isolamento.", "12 антибот-проверок и матрица изоляции."),
				verificationNote: L("纯前端实时计算 · 零上传", "Client-side live probe", "ローカル即時実行", "클라이언트 실시간 실행", "Sonda local en vivo", "Sonda local ao vivo", "Локальная онлайн-проверка"),
				href: "tools/iphey-alternative",
				internalLocaleAware: true
			},
			{
				id: "hub-lab-creepjs",
				name: "CreepJS",
				badge: L("站内档案", "Catalog Entry", "カタログ", "카탈로그", "Catálogo", "Catálogo", "Каталог"),
				summary: L("硬核浏览器指纹熵值与一致性研究工具（附站内说明与官方入口）。", "Well-known open fingerprint consistency analyzer with official docs link.", "定番の指紋整合性リサーチツール。", "대표적인 핑거프린트 일관성 분석기.", "Analizador de referencia de consistencia.", "Analisador de referência de consistência.", "Известный анализатор согласованности отпечатков."),
				verificationNote: L("外部开源站点 · 隐私策略以原站为准", "External project · Check its own policy", "外部オープンソース・原サイト参照", "외부 오픈소스", "Proyecto externo", "Projeto externo", "Внешний проект"),
				href: "tools/creepjs",
				internalLocaleAware: true
			},
			{
				id: "hub-lab-browserleaks",
				name: "BrowserLeaks",
				badge: L("站内档案", "Catalog Entry", "カタログ", "카탈로그", "Catálogo", "Catálogo", "Каталог"),
				summary: L("涵盖 IP、DNS、WebRTC、Canvas、WebGL 与字体的老牌分项检测站。", "Classic modular test suite covering IP, DNS, WebRTC, Canvas, and WebGL.", "IP・DNS・WebRTC などを網羅する定番検証サイト。", "IP, DNS, WebRTC 등을 다루는 대표 테스트 사이트.", "Suite clásica de pruebas de IP, DNS y WebRTC.", "Suíte clássica de IP, DNS e WebRTC.", "Классический набор тестов IP, DNS и WebRTC."),
				verificationNote: L("外部站点 · 建议配合站内工具交叉复核", "External site · Cross-check results", "外部サイト・相互確認推奨", "외부 사이트", "Sitio externo", "Site externo", "Внешний сайт"),
				href: "tools/browserleaks",
				internalLocaleAware: true
			}
		]
	},
	{
		id: "automation-ai",
		title: L("跨境自动化与 AI Bridge", "Automation & AI Browser Bridges", "自動化と AI Bridge", "자동화 및 AI 브리지", "Automatización y puentes IA", "Automação e pontes IA", "Автоматизация и AI-мосты"),
		subtitle: L(
			"区分测试框架、反检测自动化库与复用真实会话的 AI 控制桥接。",
			"Separate standard test frameworks from stealth runners and session-aware AI bridges.",
			"標準テスト基盤とステルス自動化、AI 連携を整理します。",
			"표준 테스트 프레임워크, 스텔스 자동화, AI 연동을 구분합니다.",
			"Separa frameworks estándar, runners sigilosos y puentes IA.",
			"Separe frameworks padrão, runners stealth e pontes IA.",
			"Разделение стандартных фреймворков, стелс-библиотек и AI-мостов."
		),
		pitfallsTitle: L("自动化避坑", "Automation Pitfalls", "自動化の注意点", "자동화 주의", "Errores comunes", "Erros comuns", "Частые ошибки"),
		pitfalls: {
			"zh-cn": ["无头模式默认暴露特征，务必用 UA 解析与 Anti-Bot 实验室自测", "不要把未经审计的脚本直接挂到主号环境执行外部写操作", "优先保留登录态与人工接管点，降低风控异常率"],
			en: ["Headless defaults expose markers — test with Anti-Bot & UA labs", "Never run unreviewed scripts with write actions on primary accounts", "Keep clean human-takeover points for sensitive challenges"],
			ja: ["Headless 既定値の特徴露出に注意", "未検証スクリプトを本番アカウントで動かさない", "重要操作は手動確認ポイントを設ける"],
			ko: ["Headless 기본 노출 신호 점검 필수", "검증되지 않은 스크립트 본계정 실행 금지", "민감 작업은 수동 인수 단계를 유지"],
			es: ["Revisa señales de modo headless antes de producir", "No ejecutes scripts sin auditar en cuentas principales", "Mantén puntos de control humano"],
			pt: ["Verifique sinais headless antes de escalar", "Não rode scripts sem revisão em contas principais", "Mantenha etapas de supervisão humana"],
			ru: ["Проверяйте следы headless-режима заранее", "Не запускайте непроверенные скрипты на основных аккаунтах", "Сохраняйте ручное подтверждение важных действий"]
		},
		items: [
			{
				id: "hub-auto-pw",
				name: "Playwright",
				badge: L("主流框架", "Framework", "定番基盤", "표준 프레임워크", "Framework", "Framework", "Фреймворк"),
				summary: L("微软开源多浏览器自动化引擎，支持 Chromium / Firefox / WebKit。", "Open-source multi-browser automation framework covering Chromium, Firefox, and WebKit.", "Chromium/Firefox/WebKit 対応の自動化基盤。", "크로미움·파이어폭스·웹킷 자동화 엔진.", "Automatización multibrowser de código abierto.", "Automação multinavegador open source.", "Открытый фреймворк для Chromium, Firefox и WebKit."),
				verificationNote: L("官方开源文档 · 注意反检测需额外配置", "Official docs · Needs tuning for stealth", "公式文書参照・ステルスは別途確認", "공식 문서 기준", "Docs oficiales", "Docs oficiais", "Официальная документация"),
				href: "tools/playwright",
				internalLocaleAware: true
			},
			{
				id: "hub-auto-nodriver",
				name: "nodriver",
				badge: L("反检测方向", "Stealth Lab", "ステルス", "스텔스", "Sigilo", "Stealth", "Стелс"),
				summary: L("减少传统 WebDriver 特征暴露的 CDP 异步自动化思路。", "Async CDP automation approach avoiding traditional WebDriver markers.", "WebDriver 痕跡を避ける CDP 自動化。", "WebDriver 신호를 줄이는 CDP 자동화.", "Automatización CDP sin marcas WebDriver.", "Automação CDP evitando marcas WebDriver.", "Асинхронная CDP-автоматизация без WebDriver."),
				verificationNote: L("社区开源维护 · 兼容性以仓库为准", "Community maintained · Verify repo", "コミュニティ保守・最新確認要", "커뮤니티 유지", "Mantenido por la comunidad", "Mantido pela comunidade", "Поддерживается сообществом"),
				href: "tools/nodriver",
				internalLocaleAware: true
			},
			{
				id: "hub-auto-curl",
				name: "curl-cffi",
				badge: L("TLS 模拟", "TLS Layer", "TLS 模倣", "TLS 계층", "Capa TLS", "Camada TLS", "TLS-слой"),
				summary: L("在请求库层面对齐常见浏览器 TLS / JA3 / HTTP2 握手特征。", "HTTP client aligned with common browser TLS / JA3 / HTTP2 handshakes.", "ブラウザに近い TLS/JA3/HTTP2 握手を実現。", "브라우저 TLS/JA3/HTTP2 핸드셰이크 정렬.", "Cliente HTTP alineado con TLS/JA3/HTTP2.", "Cliente HTTP alinhado com TLS/JA3/HTTP2.", "HTTP-клиент с выравниванием TLS/JA3/HTTP2."),
				verificationNote: L("适用接口研究 · 请遵守目标站点条款", "Research use · Respect site terms", "研究用途・規約遵守", "연구 목적 · 약관 준수", "Uso técnico · Respeta términos", "Uso técnico · Respeite termos", "Для исследований · Соблюдайте правила"),
				href: "tools/curl-cffi",
				internalLocaleAware: true
			},
			{
				id: "hub-auto-guide",
				name: "Playwright MCP vs Chrome DevTools MCP",
				badge: L("深度指南", "Guide", "解説ガイド", "가이드", "Guía", "Guia", "Гид"),
				summary: L("对比常见浏览器 AI Bridge 方案的权限边界与会话复用差异。", "Compare session reuse and permission boundaries across AI browser bridges.", "AI ブラウザ連携の権限境界を比較。", "AI 브라우저 브리지 권한 범위 비교.", "Compara permisos y sesiones en puentes IA.", "Compare permissões e sessões em pontes IA.", "Сравнение прав и сессий в AI-мостах."),
				verificationNote: L("中英原创文档 · 含公开来源链接", "EN/ZH guide with cited sources", "英語・中国語原稿（出典付き）", "영/중 원문 가이드", "Guía con fuentes citadas", "Guia com fontes citadas", "Гид со ссылками на источники"),
				href: "guides/playwright-mcp-vs-chrome-devtools-mcp",
				internalLocaleAware: true
			}
		]
	},
	{
		id: "social-ops",
		title: L("自媒体矩阵运维工具", "Social Media Matrix Ops", "SNS 運用・管理ツール", "소셜 미디어 운영 도구", "Utilidades multicuenta", "Ferramentas multiconta", "Инструменты для медиа"),
		subtitle: L(
			"全部纯本地零上传的高频刚需小工具，覆盖 2FA、Cookie、UA 与泄漏排查。",
			"Zero-upload everyday utilities for 2FA TOTP, cookie conversion, UA-CH checks, and leak audits.",
			"2FA、Cookie 変換、UA 検証など毎日の運用ツールを網羅。",
			"2FA, 쿠키 변환, UA 점검 등 실무 필수 유틸리티 모음.",
			"Utilidades locales diarias para 2FA, cookies, UA y fugas.",
			"Utilitários locais para 2FA, cookies, UA e vazamentos.",
			"Локальные утилиты для 2FA, cookie, UA и проверки утечек."
		),
		pitfallsTitle: L("矩阵避坑", "Ops Pitfalls", "運用の注意点", "운영 주의", "Riesgos operativos", "Riscos de operação", "Операционные риски"),
		pitfalls: {
			"zh-cn": ["2FA 密钥与 Cookie 属于最高权限凭证，严禁粘贴到不明第三方站点", "导入 Cookie 前核查域名/过期时间/Secure 属性，避免登录态直接失效", "切换环境前先比对 UA 与 Client Hints，避免假冒 UA 露馅"],
			en: ["Never paste 2FA secrets or cookies into untrusted third-party sites", "Check cookie domains, expiry, and Secure flags before importing", "Verify UA & Client Hints alignment before logging into accounts"],
			ja: ["2FA キーや Cookie を不審サイトへ貼らない", "Cookie 取込前にドメインと有効期限を確認", "ログイン前に UA と Client Hints を確認"],
			ko: ["2FA 키·쿠키를 신뢰할 수 없는 사이트에 입력 금지", "쿠키 가져오기 전 도메인·만료일 점검", "로그인 전 UA와 Client Hints 일치 확인"],
			es: ["No pegues secretos 2FA ni cookies en sitios dudosos", "Revisa dominio y expiración de cookies", "Valida UA y Client Hints antes de entrar"],
			pt: ["Nunca cole chaves 2FA ou cookies em sites desconhecidos", "Confira domínio e validade antes de importar cookies", "Valide UA e Client Hints antes do login"],
			ru: ["Не вставляйте ключи 2FA и cookie на сторонних сайтах", "Проверяйте домен и срок действия cookie", "Сверяйте UA и Client Hints до входа"]
		},
		items: [
			{
				id: "hub-ops-2fa",
				name: "2FA / TOTP Authenticator",
				badge: L("批量 50 卡", "Batch 50", "最大50件", "최대 50개", "Lote 50", "Lote 50", "До 50"),
				summary: L("纯本地 WebCrypto 离线计算，支持单条与批量多账号 6 位验证码。", "Offline WebCrypto TOTP supporting single keys and up to 50 batch accounts.", "ローカル WebCrypto で最大 50 件一括生成。", "로컬 WebCrypto 기반 최대 50개 일괄 TOTP.", "TOTP offline con hasta 50 cuentas en lote.", "TOTP offline para até 50 contas em lote.", "Локальный TOTP до 50 аккаунтов."),
				verificationNote: L("零上传 · RFC 6238 标准", "Zero upload · RFC 6238", "送信なし・RFC 6238", "업로드 없음", "Sin subidas", "Sem upload", "Без отправки"),
				href: "tools/2fa-authenticator",
				internalLocaleAware: true
			},
			{
				id: "hub-ops-cookie",
				name: "Cookie Converter",
				badge: L("纯本地", "Local Only", "ローカル", "로컬", "Local", "Local", "Локально"),
				summary: L("JSON 与 Netscape cookie.txt 双向转换并支持导出文件。", "Bidirectional JSON and Netscape cookie.txt converter with download.", "JSON と Netscape cookie.txt を相互変換。", "JSON 및 Netscape cookie.txt 양방향 변환.", "Conversión bidireccional JSON y Netscape.", "Conversão bidirecional JSON e Netscape.", "Двусторонняя конвертация JSON и Netscape."),
				verificationNote: L("零上传 · 凭证不离本机", "Zero upload · In-memory only", "完全ローカル変換", "로컬 메모리 처리", "Solo memoria local", "Apenas memória local", "Только локальная память"),
				href: "tools/cookie-converter",
				internalLocaleAware: true
			},
			{
				id: "hub-ops-ua",
				name: "User-Agent Parser & UA-CH",
				badge: L("风控高亮", "Risk Diff", "矛盾検出", "충돌 감지", "Alertas", "Alertas", "Конфликты"),
				summary: L("对比当前浏览器 UA、Client Hints 与任意自定义 UA，高亮不一致项。", "Read live UA-CH, parse pasted UAs, and flag OS/engine/version conflicts.", "現在の UA-CH と任意 UA の矛盾を検出。", "현재 UA-CH와 임의 UA 충돌 강조.", "Compara UA-CH y detecta inconsistencias.", "Compara UA-CH e detecta conflitos.", "Сверяет UA-CH и ищет конфликты."),
				verificationNote: L("纯本地解析 · 可选同源 HTTP 头对比", "Local parse + optional same-origin echo", "ローカル解析", "로컬 파싱", "Análisis local", "Análise local", "Локальный разбор"),
				href: "tools/user-agent-parser",
				internalLocaleAware: true
			},
			{
				id: "hub-ops-dns",
				name: "DNS Leak Test",
				badge: L("加固参数", "DoH Flags", "防止フラグ", "차단 플래그", "Flags DNS", "Flags DNS", "Флаги DNS"),
				summary: L("联动出口 IP/ASN/WebRTC/时区核查，内置 Chrome 防 DNS 泄漏参数。", "Exit IP, ASN, WebRTC, and timezone parity check with Chrome DoH/SOCKS5 flags.", "出口整合性と Chrome DNS 漏れ対策フラグ。", "출구 일치성 및 Chrome DNS 방지 플래그.", "Auditoría y flags anti-fuga DNS.", "Auditoria e flags anti-vazamento DNS.", "Проверка и флаги защиты от DNS-утечек."),
				verificationNote: L("如实注明不做权威递归回调枚举", "Scope disclosed transparently", "検査範囲を明記", "점검 범위 명시", "Alcance declarado", "Escopo declarado", "Границы проверки указаны"),
				href: "tools/dns-leak-test",
				internalLocaleAware: true
			}
		]
	},
	{
		id: "dev-privacy",
		title: L("开发者与隐私核验清单", "Developer & Privacy Checklists", "開発者・プライバシー確認", "개발자 및 개인정보 체크리스트", "Listas técnicas y privacidad", "Listas técnicas e privacidade", "Чек-листы приватности"),
		subtitle: L(
			"从传输层 TLS/JA4 到浏览器 API 特征的完整隐私自查知识库。",
			"From TLS/JA4 handshakes to WebRTC and Canvas signals — structured verification references.",
			"TLS/JA4 から WebRTC・Canvas まで体系的に確認します。",
			"TLS/JA4부터 WebRTC, Canvas 신호까지 체계적으로 점검합니다.",
			"Referencias desde TLS/JA4 hasta WebRTC y Canvas.",
			"Referências de TLS/JA4 até WebRTC e Canvas.",
			"Справочник от TLS/JA4 до WebRTC и Canvas."
		),
		pitfallsTitle: L("核验避坑", "Verification Rules", "確認の原則", "검증 원칙", "Reglas de revisión", "Regras de revisão", "Правила проверки"),
		pitfalls: {
			"zh-cn": ["对照 HTTP 请求头、JS 属性和 TLS 层是否同版本自洽", "涉及隐私敏感测试时使用独立干净 Profile 或虚拟机", "定期查看更新日志与公开 RFC/标准文档"],
			en: ["Confirm HTTP headers, JS APIs, and TLS versions stay coherent", "Use a clean isolated profile for sensitive privacy diagnostics", "Follow public RFCs and official browser documentation"],
			ja: ["HTTP・JS・TLS のバージョン整合を確認", "機密性の高い検証は独立プロファイルで実施", "公式 RFC と仕様書を基準にする"],
			ko: ["HTTP, JS, TLS 버전 일관성 점검", "민감 진단은 깨끗한 독립 프로필 사용", "공식 RFC 및 브라우저 문서 기준"],
			es: ["Mantén coherencia entre HTTP, JS y TLS", "Usa un perfil limpio para auditorías sensibles", "Apóyate en RFC y documentación oficial"],
			pt: ["Mantenha coerência entre HTTP, JS e TLS", "Use um perfil limpo em auditorias sensíveis", "Baseie-se em RFCs e documentação oficial"],
			ru: ["Следите за согласованностью HTTP, JS и TLS", "Используйте чистый профиль для проверок", "Опирайтесь на RFC и официальную документацию"]
		},
		items: [
			{
				id: "hub-dev-ja4",
				name: "JA4 / TLS Fingerprint Lookup",
				badge: L("传输层", "TLS / JA4", "TLS 層", "TLS 계층", "Capa TLS", "Camada TLS", "TLS"),
				summary: L("离线解码 JA4 握手字段并结合 /fpapi/echo 查看真实 HTTP/TLS 协议。", "Offline JA4 decoder paired with live /fpapi/echo HTTP/TLS version display.", "JA4 デコードと実 HTTP/TLS 回線確認。", "JA4 디코딩 및 실시간 HTTP/TLS 확인.", "Decodificador JA4 y lectura HTTP/TLS.", "Decodificador JA4 e leitura HTTP/TLS.", "Декодер JA4 и просмотр HTTP/TLS."),
				verificationNote: L("解码纯本地 · 零上传", "Local decode · Zero upload", "ローカル処理", "로컬 디코딩", "Decodificación local", "Decodificação local", "Локальное декодирование"),
				href: "tools/ja4-fingerprint-lookup",
				internalLocaleAware: true
			},
			{
				id: "hub-dev-webrtc",
				name: "WebRTC Leak Test & SDP Parser",
				badge: L("网络层", "STUN / SDP", "STUN/SDP", "STUN/SDP", "STUN/SDP", "STUN/SDP", "STUN/SDP"),
				summary: L("本机 STUN 探测与 Raw SDP 离线解析，区分 mDNS 与真实公网 srflx。", "Live STUN probe plus offline SDP parser separating mDNS from public srflx.", "mDNS と公衆 srflx を自動判別。", "mDNS와 공인 srflx 자동 구분.", "Separa mDNS de candidatos públicos srflx.", "Separa mDNS de srflx públicos.", "Отделяет mDNS от публичных srflx."),
				verificationNote: L("附 Chrome UDP 加固参数", "Includes Chrome UDP flags", "Chrome フラグ付き", "Chrome 플래그 포함", "Incluye flags de Chrome", "Inclui flags do Chrome", "С флагами Chrome"),
				href: "tools/webrtc-leak-test",
				internalLocaleAware: true
			},
			{
				id: "hub-dev-fp",
				name: "Fingerprint Signal Reference",
				badge: L("15 大维度", "15 Signals", "15種解説", "15개 신호", "15 señales", "15 sinais", "15 сигналов"),
				summary: L("Canvas、WebGL、Audio、Fonts、WebRTC、Timezone 与 JA3/JA4 原理库。", "Technical encyclopedia of Canvas, WebGL, Audio, Fonts, WebRTC, and TLS.", "主要ブラウザ指紋技術を体系的に解説。", "주요 핑거프린트 신호 기술 백과.", "Enciclopedia técnica de señales del navegador.", "Enciclopédia técnica de sinais.", "Справочник ключевых сигналов отпечатка."),
				verificationNote: L("含官方文档外链来源", "Links to official specs", "公式仕様リンク付き", "공식 명세 링크 포함", "Enlaces oficiales", "Links oficiais", "Ссылки на спецификации"),
				href: "fingerprint",
				internalLocaleAware: true
			},
			{
				id: "hub-dev-checklist",
				name: "Browser Fingerprint Testing Checklist",
				badge: L("核验清单", "Checklist", "確認リスト", "체크리스트", "Checklist", "Checklist", "Чек-лист"),
				summary: L("上线前必跑的指纹与代理核验清单，覆盖多账号与自动化常见漏洞。", "Pre-launch testing checklist covering proxy, leak, and consistency audits.", "運用開始前の必須チェックリスト。", "운영 전 필수 테스트 체크리스트.", "Lista previa al lanzamiento para evitar fugas.", "Checklist pré-operação contra vazamentos.", "Чек-лист проверки перед запуском."),
				verificationNote: L("原创实操指南 · 持续更新", "Cited practical guide", "実践ガイド", "실무 가이드", "Guía práctica", "Guia prático", "Практический гид"),
				href: "guides/browser-fingerprint-testing-checklist",
				internalLocaleAware: true
			}
		]
	}
];
