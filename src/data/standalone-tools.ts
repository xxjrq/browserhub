import type { Locale } from "@/lib/locale-ui";
import { standaloneToolsWave9 } from "./standalone-tools-wave9";
import { standaloneToolsWave10 } from "./standalone-tools-wave10";
import { standaloneToolsWave11 } from "./standalone-tools-wave11";
import { standaloneToolsWave19 } from "./standalone-tools-wave19";
import { standaloneToolsWave20 } from "./standalone-tools-wave20";
import { standaloneToolsWave21 } from "./standalone-tools-wave21";
import { standaloneToolsWave22 } from "./standalone-tools-wave22";
import { standaloneToolsWave23 } from "./standalone-tools-wave23";

export type StandaloneToolSlug =
	| "webrtc-leak-test"
	| "ip-purity-check"
	| "cookie-converter"
	| "ja4-fingerprint-lookup"
	| "2fa-authenticator"
	| "dns-leak-test"
	| "whoer-alternative"
	| "iphey-alternative"
	| "scamalytics-alternative"
	| "proxy-speed-test"
	| "proxy-format-converter"
	| "my-ip-lookup"
	| "user-agent-parser"
	| "browserscan-alternative"
	| "creepjs-alternative"
	| "canvas-fingerprint-test"
	| "timezone-language-checker"
	| "currency-converter"
	| "speed-test"
	| "ipcheck"
	| "http-header-analyzer"
	| "cidr-subnet-calculator";

export type StandaloneToolLocaleCopy = {
	name: string;
	title: string;
	eyebrow: string;
	h1: string;
	shortDesc: string;
	description: string;
	featuresHeading: string;
	features: string[];
	stepsHeading: string;
	steps: [string, string, string];
	sections: Array<{ heading: string; body: string }>;
	faqHeading: string;
	faq: Array<{ question: string; answer: string }>;
	relatedHeading: string;
	cta: {
		badge: string;
		badgeRisk: string;
		titleNormal: string;
		titleRisk: string;
		bodyNormal: string;
		bodyRisk: string;
		primaryLabel: string;
		secondaryLabel: string;
		disclosure: string;
	};
};

export type StandaloneToolDef = {
	slug: StandaloneToolSlug;
	categorySlug: string;
	updatedAt: string;
	relatedToolSlugs: string[];
	relatedGuideSlugs: string[];
	relatedFingerprintSlugs: string[];
	keywords: string[];
	copy: Record<Locale, StandaloneToolLocaleCopy>;
};

export const standaloneTools: StandaloneToolDef[] = [
	...standaloneToolsWave23,
	...standaloneToolsWave22,
	...standaloneToolsWave21,
	...standaloneToolsWave20,
	...standaloneToolsWave19,
	...standaloneToolsWave11,
	...standaloneToolsWave10,
	...standaloneToolsWave9,
	{
		slug: "webrtc-leak-test",
		categorySlug: "privacy-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserleaks", "dnsleaktest", "browserscan"],
		relatedGuideSlugs: ["webrtc-leak-check", "dns-leak-test-browser-proxy", "configure-socks5-proxy"],
		relatedFingerprintSlugs: ["webrtc", "dns"],
		keywords: ["webrtc leak test", "webrtc test leak", "webrtc泄漏检测", "ice candidate checker", "sdp parser", "stun leak test"],
		copy: {
			"zh-cn": {
				name: "WebRTC 泄漏检测器",
				title: "免费 WebRTC 泄漏检测在线工具（实时 STUN/SDP）",
				eyebrow: "免费实时诊断 · 零上传",
				h1: "免费 WebRTC 泄漏检测与 ICE / SDP 在线解析工具",
				shortDesc: "免费在线本机 STUN 探测 + Raw SDP 候选地址解析，快速排查真实公网 IP 是否绕过代理泄漏。",
				description: "免费在线 WebRTC 泄漏检测工具（零上传免登录）：支持实时 STUN 探测与 Raw SDP 离线解析，区分 .local mDNS 与真实公网 srflx 候选 IP，附 Chrome 加固参数。",
				featuresHeading: "核心检测能力",
				features: [
					"一键发起本机 STUN 探测，实时捕获浏览器暴露的 ICE 候选地址",
					"支持粘贴 Raw SDP（a=candidate:）离线解析，无需联网即可核查日志",
					"自动区分 .local mDNS 占位符、内网保留地址与真实公网 IPv4/IPv6",
					"支持填入预期代理出口 IP 进行精准比对，标出异常直连候选",
					"内置 Chrome WebRTC UDP 策略加固启动参数一键复制"
				],
				stepsHeading: "如何使用本工具排查泄漏",
				steps: [
					"点击「本机 STUN 探测」采集当前浏览器与网络环境返回的全部 ICE 候选行。",
					"如你正在使用代理，请在输入框填入预期代理出口 IP，检查是否有不一致的公网地址出现。",
					"若检测到直连公网 srflx 候选，复制 Chrome 加固参数或在独立指纹环境中启用禁用非代理 UDP 策略。"
				],
				sections: [
					{
						heading: "为什么挂了 HTTP/SOCKS5 代理仍会发生 WebRTC 泄漏？",
						body: "普通 HTTP/HTTPS 代理通常只接管 TCP 网页流量，而 WebRTC 建立实时音视频与 DataChannel 时会优先通过 UDP 向 STUN 服务器发起打洞请求。如果浏览器或代理客户端未接管非代理 UDP 流量，STUN 响应就会把宽带真实公网 IP（srflx 候选）或局域网网段直接回传给检测页面。\n\n通过区分 host、srflx 和 relay 三类候选地址，你可以快速判断泄漏发生在本地网卡枚举还是出口路由绕过。"
					},
					{
						heading: "如何区分 .local mDNS 与真正的公网风险？",
						body: "现代 Chromium 默认会把内网局域网 IP 替换为类似 3f2a...local 的 mDNS 随机域名，这类候选本身属于隐私保护机制，不会直接暴露你的内网地址。真正需要警惕的是类型为 srflx 且未与代理出口匹配的公网 IPv4 或 IPv6 地址，尤其是双栈网络下 IPv4 走了代理但 IPv6 直接裸连的情况。"
					}
				],
				faqHeading: "WebRTC 泄漏检测常见问题",
				faq: [
					{
						question: "没有出现任何 ICE 候选代表完全安全吗？",
						answer: "通常说明浏览器策略或扩展拦截了 STUN/WebRTC 探测，公网 IP 不会通过该通道暴露。但在部分站点风控场景下，完全禁用 WebRTC 也可能显得与常见桌面 Chrome 不同，多账号场景建议配合代理 UDP 控制使用。"
					},
					{
						question: "这个工具会上传我的真实 IP 或 SDP 数据吗？",
						answer: "不会。Raw SDP 解析完全在浏览器本地内存完成；本机 STUN 探测仅由浏览器直接向公开 STUN 服务器发起候选收集，BrowserHub 后端不存储你的 IP 或检测日志。"
					},
					{
						question: "Chrome 命令行如何限制非代理 UDP？",
						answer: "可以使用本页提供的启动参数 --force-webrtc-ip-handling-policy=disable_non_proxied_udp --enforce-webrtc-ip-permission-check，并重启浏览器后再运行一次本机探测核验。"
					}
				],
				relatedHeading: "相关工具与排查指南",
				cta: {
					badge: "环境隔离建议",
					badgeRisk: "检测到公网候选风险",
					titleNormal: "需要为多个账号彻底隔离 WebRTC 与代理出口？",
					titleRisk: "检测到真实公网候选 IP，建议升级至环境级 WebRTC 隔离",
					bodyNormal: "单靠插件开关容易破坏一致性。通过 EasyBR 为每个账号绑定独立代理与 WebRTC 策略，新用户可领取 5 个永久免费独立环境。",
					bodyRisk: "当前候选列表包含公网地址，若与预期代理出口不符，站点可直接关联真实宽带。使用 EasyBR 可按环境自动禁用非代理 UDP 并匹配出口，免费领取 5 个永久独立环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款工具",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，结论请结合自身实测核验。"
				}
			},
			en: {
				name: "WebRTC Leak Test",
				title: "Free WebRTC Leak Test Online (Instant STUN/SDP)",
				eyebrow: "Free Live Diagnostic · Zero Upload",
				h1: "Free WebRTC Leak Test & ICE / SDP Candidate Analyzer",
				shortDesc: "Run an instant live STUN probe or parse raw SDP candidates offline — free, zero upload.",
				description: "Free online WebRTC leak test — instant STUN probe, raw SDP parser, IPv4/IPv6 leak check, and copy-ready Chrome flags. Zero upload, no login required.",
				featuresHeading: "Key Diagnostic Capabilities",
				features: [
					"Live browser STUN probe capturing ICE candidates in real time",
					"Offline raw SDP (a=candidate:) parser for log audits without network calls",
					"Classifies .local mDNS placeholders, private LAN ranges, and public IPv4/IPv6",
					"Optional expected proxy exit IP comparison to flag mismatched candidates",
					"One-click copy for Chrome disable_non_proxied_udp hardening flags"
				],
				stepsHeading: "How to Audit WebRTC Leaks",
				steps: [
					"Select Run Live Probe to collect ICE candidates returned by your current browser and network.",
					"If using a proxy or VPN, paste your expected exit IP so mismatched public candidates stand out.",
					"If a real public srflx IP appears, copy the Chrome hardening flags or move the profile to an isolated browser environment with per-profile WebRTC policy."
				],
				sections: [
					{
						heading: "Why HTTP and SOCKS5 Proxies Still Leak WebRTC",
						body: "HTTP and HTTPS proxies route TCP requests, while WebRTC uses UDP STUN binding requests to discover reachable endpoints. If a browser or proxy client does not tunnel non-proxied UDP, STUN responses expose the real ISP address as a public srflx candidate.\n\nChecking host, srflx, and relay candidates separately tells you whether exposure happens via local interface discovery or direct UDP egress."
					},
					{
						heading: "mDNS .local Placeholders vs Real Public Exposure",
						body: "Modern Chromium replaces private LAN addresses with random .local mDNS hostnames, which is expected privacy behaviour and does not leak your internal subnet. Focus instead on public IPv4 or IPv6 srflx candidates that do not match your proxy exit — dual-stack IPv6 leaks are especially common when only IPv4 is proxied."
					}
				],
				faqHeading: "WebRTC Leak Test FAQ",
				faq: [
					{
						question: "Does zero ICE candidates mean my browser is completely safe?",
						answer: "Zero candidates usually indicate that WebRTC or STUN is blocked by browser policy or an extension, preventing direct IP disclosure. However, completely disabling WebRTC can stand out on sites expecting normal desktop Chrome behaviour, so managed UDP routing is often preferred for multi-account setups."
					},
					{
						question: "Does BrowserHub upload my real IP or raw SDP lines?",
						answer: "No. Raw SDP parsing runs entirely in local browser memory. The live probe sends STUN requests straight from your browser to a public STUN endpoint, and BrowserHub stores zero IPs or test logs."
					},
					{
						question: "Which Chrome flag blocks non-proxied UDP leaks?",
						answer: "Use --force-webrtc-ip-handling-policy=disable_non_proxied_udp --enforce-webrtc-ip-permission-check, restart the browser, and re-run the probe to confirm the public srflx candidate disappears."
					},
					{
						question: "How do I check for DNS leaks alongside WebRTC?",
						answer: "Use curl -sS --socks5-hostname HOST:PORT https://browserhub.co/fpapi/ip to verify remote proxy DNS resolution, then open our DNS Leak Test to compare IPv6 WebRTC candidates, timezone, and language parity."
					},
					{
						question: "How fast is this online WebRTC test leak check and what does it verify?",
						answer: "The live STUN probe finishes in under 2 seconds with zero login or upload. It verifies host, srflx, and relay ICE candidates, flags mismatched public IPv4/IPv6 addresses against your proxy exit, and lets you audit raw SDP logs offline."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Environment Isolation",
					badgeRisk: "Public Candidate Detected",
					titleNormal: "Need isolated WebRTC & proxy policies per account?",
					titleRisk: "Public ICE candidate exposed — isolate WebRTC per profile",
					bodyNormal: "Hard-disabling WebRTC with extensions can look unnatural. EasyBR binds separate proxy exits and WebRTC policies to each profile — claim 5 permanently free isolated profiles.",
					bodyRisk: "Your SDP output includes a public IP candidate. If it does not match your proxy exit, sites can link accounts to your real ISP. Use EasyBR to enforce per-profile WebRTC alignment with 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; verify results with your own test."
				}
			},
			ja: {
				name: "WebRTC 漏洩テスト",
				title: "WebRTC 漏洩テスト・ICE/SDP 解析ツール",
				eyebrow: "無料リアルタイム診断",
				h1: "WebRTC 漏洩テスト & ICE / SDP 候補解析",
				shortDesc: "STUN リアルタイム診断と Raw SDP オフライン解析で公衆 IP 漏洩を確認します。",
				description: "無料の WebRTC 漏洩テスト。ブラウザの STUN プローブと Raw SDP オフライン解析により、.local mDNS と実際の公衆 srflx IP を判別し、Chrome 強化フラグをコピーできます。",
				featuresHeading: "主な診断機能",
				features: ["本機 STUN プローブによる ICE 候補の取得", "Raw SDP（a=candidate:）のオフライン解析", ".local mDNS・内部 IP・公衆 IPv4/IPv6 の自動分類", "想定プロキシ出口 IP との差分チェック", "Chrome 非プロキシ UDP 制限フラグのコピー"],
				stepsHeading: "診断の手順",
				steps: ["ライブプローブを実行して ICE 候補を収集します。", "プロキシ利用時は想定出口 IP を入力し、不一致の公衆候補がないか確認します。", "漏洩が見つかった場合は Chrome 強化フラグまたはプロファイル単位の分離を適用します。"],
				sections: [{ heading: "プロキシ環境で WebRTC 漏洩が起きる理由", body: "HTTP プロキシは主に TCP を扱いますが、WebRTC は UDP 経由で STUN 要求を送信するため、プロキシ外のリアル IP が srflx 候補に現れることがあります。" }],
				faqHeading: "よくある質問（WebRTC）",
				faq: [{ question: "SDP データや IP はサーバーへ送信されますか？", answer: "いいえ。SDP 解析はブラウザ内メモリのみで処理され、BrowserHub には保存されません。" }],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "環境分離の提案",
					badgeRisk: "公衆候補 IP を検出",
					titleNormal: "アカウントごとに WebRTC とプロキシを分離しませんか？",
					titleRisk: "公衆 ICE 候補が検出されました。プロファイル単位で分離しましょう",
					bodyNormal: "EasyBR を使えば各プロファイルへ独立したプロキシと WebRTC 設定を割り当てられます。5 環境まで永久無料です。",
					bodyRisk: "想定出口 IP と異なる場合、実回線が露出する恐れがあります。EasyBR の 5 つの無料環境で非プロキシ UDP を適切に制御できます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "WebRTC 누출 테스트",
				title: "WebRTC 누출 테스트 및 ICE/SDP 분석기",
				eyebrow: "무료 실시간 진단",
				h1: "WebRTC 누출 테스트 & ICE / SDP 분석 도구",
				shortDesc: "실시간 STUN 프로브와 Raw SDP 오프라인 분석으로 실제 IP 노출을 점검합니다.",
				description: "무료 WebRTC 누출 테스트 도구로 브라우저 STUN 프로브와 Raw SDP 오프라인 파싱을 실행해 .local mDNS와 공인 srflx IP를 구분하고 Chrome 보안 플래그를 복사하세요.",
				featuresHeading: "핵심 진단 기능",
				features: ["실시간 브라우저 STUN 프로브 및 ICE 후보 수집", "네트워크 없는 Raw SDP 오프라인 분석", ".local mDNS, 사설 IP, 공인 IPv4/IPv6 자동 분류", "예상 프록시 출구 IP 비교", "Chrome 비프록시 UDP 차단 플래그 복사"],
				stepsHeading: "누출 점검 절차",
				steps: ["라이브 프로브를 실행해 ICE 후보를 수집합니다.", "프록시를 사용한다면 예상 출구 IP를 입력해 불일치를 확인합니다.", "공인 srflx 노출 시 Chrome 플래그 또는 프로필별 격리를 적용합니다."],
				sections: [{ heading: "프록시를 써도 WebRTC가 누출되는 이유", body: "일반 HTTP 프록시는 TCP만 처리하지만 WebRTC는 UDP 기반 STUN 요청을 보내므로 비프록시 경로로 실제 공인 IP가 노출될 수 있습니다." }],
				faqHeading: "자주 묻는 질문 (WebRTC)",
				faq: [{ question: "SDP나 IP가 서버에 저장되나요?", answer: "아니요. 모든 SDP 파싱은 브라우저 메모리에서 수행되며 저장되지 않습니다." }],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "환경 격리 안내",
					badgeRisk: "공인 후보 IP 감지됨",
					titleNormal: "계정별로 WebRTC와 프록시를 완전히 격리해야 하나요?",
					titleRisk: "공인 ICE 후보가 감지되었습니다. 프로필별 격리를 권장합니다",
					bodyNormal: "EasyBR은 프로필마다 독립 프록시와 WebRTC 정책을 제공합니다. 5개의 영구 무료 환경을 받을 수 있습니다.",
					bodyRisk: "프록시 출구와 다른 공인 주소가 보이면 실제 ISP가 노출될 수 있습니다. EasyBR의 5개 무료 환경으로 안전하게 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Test de fuga WebRTC",
				title: "Test de fuga WebRTC y analizador ICE/SDP",
				eyebrow: "Diagnóstico en vivo gratuito",
				h1: "Test de fuga WebRTC y analizador ICE / SDP",
				shortDesc: "Ejecuta una sonda STUN o analiza candidatos SDP sin conexión para detectar fugas de IP.",
				description: "Prueba gratuita de fugas WebRTC para ejecutar sondas STUN en vivo, analizar candidatos SDP sin conexión, distinguir .local mDNS de IP públicas srflx y copiar flags de Chrome.",
				featuresHeading: "Capacidades principales",
				features: ["Sonda STUN en vivo para capturar candidatos ICE", "Análisis SDP sin conexión para auditorías de registros", "Clasificación automática de mDNS, LAN y IP públicas", "Comparación opcional con la IP de salida del proxy", "Copia rápida de flags de endurecimiento de Chrome"],
				stepsHeading: "Cómo revisar fugas WebRTC",
				steps: ["Ejecuta la sonda en vivo para recopilar candidatos ICE.", "Introduce la IP esperada de tu proxy para resaltar discrepancias.", "Aplica los flags de Chrome o aísla cada perfil con política WebRTC propia."],
				sections: [{ heading: "Por qué los proxies HTTP filtran tráfico WebRTC", body: "Un proxy HTTP enruta conexiones TCP, mientras WebRTC usa UDP hacia servidores STUN y puede revelar la dirección real en candidatos srflx." }],
				faqHeading: "Preguntas frecuentes sobre WebRTC",
				faq: [{ question: "¿Se suben mis datos SDP o IP al servidor?", answer: "No. El análisis SDP ocurre localmente en memoria del navegador y no se almacena en BrowserHub." }],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Aislamiento de perfiles",
					badgeRisk: "Candidato público detectado",
					titleNormal: "¿Necesitas aislar WebRTC y proxies por cuenta?",
					titleRisk: "Candidato ICE público detectado: aísla WebRTC por perfil",
					bodyNormal: "EasyBR asigna salidas proxy y políticas WebRTC independientes por perfil. Consigue 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Si la IP pública no coincide con tu proxy, los sitios pueden vincular tu conexión real. Usa EasyBR con 5 perfiles gratuitos.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Teste de vazamento WebRTC",
				title: "Teste de vazamento WebRTC e analisador SDP",
				eyebrow: "Diagnóstico ao vivo gratuito",
				h1: "Teste de vazamento WebRTC e analisador ICE / SDP",
				shortDesc: "Execute sondas STUN ao vivo ou analise SDP offline para detectar vazamentos de IP.",
				description: "Teste gratuito de vazamento WebRTC com sonda STUN ao vivo, análise offline de SDP, separação entre .local mDNS e IPs públicos srflx e flags de proteção do Chrome.",
				featuresHeading: "Principais recursos",
				features: ["Sonda STUN em tempo real para capturar candidatos ICE", "Parser SDP offline sem envio para servidor", "Classificação de mDNS, rede local e IP público", "Comparação opcional com IP esperado do proxy", "Flags de bloqueio UDP do Chrome com cópia rápida"],
				stepsHeading: "Como auditar vazamentos WebRTC",
				steps: ["Execute a sonda ao vivo para coletar os candidatos ICE.", "Informe o IP esperado do proxy para destacar divergências.", "Aplique as flags do Chrome ou use perfis isolados com política WebRTC dedicada."],
				sections: [{ heading: "Por que proxies HTTP ainda vazam WebRTC", body: "Proxies HTTP normalmente redirecionam TCP, enquanto WebRTC utiliza UDP via STUN podendo expor o IP real como candidato srflx." }],
				faqHeading: "Dúvidas frequentes sobre WebRTC",
				faq: [{ question: "Meu IP ou SDP é salvo no servidor?", answer: "Não. O parsing SDP roda localmente na memória do navegador sem armazenamento." }],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Isolamento de ambiente",
					badgeRisk: "Candidato público detectado",
					titleNormal: "Precisa isolar WebRTC e proxy por conta?",
					titleRisk: "Candidato ICE público encontrado: isole cada perfil",
					bodyNormal: "O EasyBR vincula proxies e regras WebRTC independentes por perfil, com 5 perfis gratuitos para sempre.",
					bodyRisk: "Se o IP divergir do seu proxy, sites podem identificar sua rede real. Experimente o EasyBR com 5 perfis grátis.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Тест утечки WebRTC",
				title: "Тест утечки WebRTC и анализ ICE/SDP",
				eyebrow: "Бесплатная онлайн-проверка",
				h1: "Тест утечки WebRTC и анализатор ICE / SDP",
				shortDesc: "Запустите STUN-проверку или разберите SDP локально, чтобы выявить утечку реального IP.",
				description: "Бесплатный тест утечки WebRTC: живой STUN-зонд, оффлайн-разбор SDP-кандидатов, разделение .local mDNS и публичных srflx IP, плюс флаги защиты Chrome.",
				featuresHeading: "Ключевые возможности",
				features: ["Живой STUN-зонд для сбора ICE-кандидатов", "Оффлайн-разбор строк SDP без отправки на сервер", "Классификация mDNS, локальных и публичных адресов", "Сравнение с ожидаемым IP прокси", "Копирование флагов Chrome для ограничения UDP"],
				stepsHeading: "Как проверить утечку WebRTC",
				steps: ["Запустите живую проверку и получите список ICE-кандидатов.", "Укажите ожидаемый IP прокси, чтобы увидеть несовпадения.", "При выявлении утечки примените флаги Chrome или изоляцию профилей."],
				sections: [{ heading: "Почему HTTP-прокси не спасают от утечки WebRTC", body: "HTTP-прокси работают поверх TCP, а WebRTC обращается к STUN по UDP, из-за чего в srflx-кандидатах может появиться реальный IP." }],
				faqHeading: "Частые вопросы о WebRTC",
				faq: [{ question: "Сохраняются ли мой IP или SDP на сервере?", answer: "Нет. Разбор SDP выполняется полностью в памяти браузера и не сохраняется." }],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Изоляция профилей",
					badgeRisk: "Найден публичный кандидат",
					titleNormal: "Нужна изоляция WebRTC и прокси для каждого аккаунта?",
					titleRisk: "Обнаружен публичный ICE-кандидат — изолируйте профиль",
					bodyNormal: "EasyBR назначает отдельный прокси и политику WebRTC каждому профилю. Доступно 5 бесплатных профилей навсегда.",
					bodyRisk: "Если публичный адрес не совпадает с прокси, сайты увидят реального провайдера. Получите 5 бесплатных профилей EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR является связанным продуктом BrowserHub."
				}
			}
		}
	},
	{
		slug: "ip-purity-check",
		categorySlug: "ip-reputation",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["ipqualityscore", "proxydetect", "dnsleaktest"],
		relatedGuideSlugs: ["residential-vs-datacenter-proxies", "configure-socks5-proxy", "proxy-format-converter-cidr-checker"],
		relatedFingerprintSlugs: ["timezone", "language", "dns"],
		keywords: ["proxy ip checker", "ip proxy checker", "check ip is proxy", "free ip purity check", "ip purity check", "ip purity test", "ip纯净度检测", "proxy risk score", "ipqualityscore alternative"],
		copy: {
			"zh-cn": {
				name: "IP 纯净度与代理 IP 检测",
				title: "免费代理 IP 纯净度检测与风险评分工具",
				eyebrow: "11 套离线库 · 实时评分",
				h1: "免费代理 IP 检测与纯净度评分工具（住宅/机房/黑名单）",
				shortDesc: "接入 11 套免费离线库，实时核查代理 IP 的住宅/机房/Tor/黑名单/原生属性及浏览器时区语言一致性。",
				description: "免费在线代理 IP 检测与纯净度评分工具：整合 DB-IP Lite、RIR、Tor、X4BNet、FireHOL 与 Spamhaus 等 11 套离线库，快速识别代理 IPv4/IPv6 属性与风险。",
				featuresHeading: "核心核查维度",
				features: [
					"实时返回本机出口 IP 的 0–100 纯净度评分与住宅/移动/机房/Tor 分类",
					"整合 DB-IP Lite、RIR 归属、Tor、iCloud Relay、X4BNet、FireHOL、Spamhaus 与 StopForumSpam",
					"支持输入任意代理 IPv4 / IPv6 在线查询原生 vs 广播属性与反向 PTR",
					"交叉比对出口 IP 时区、国家语言与浏览器 Intl / HTTP UA 一致性",
					"附带主流海外服务地区可用性预估与第三方信誉站快速复查入口"
				],
				stepsHeading: "如何使用本工具核查代理质量",
				steps: [
					"打开页面即自动测算当前浏览器真实出口 IP 的纯净度与 11 套离线库命中情况。",
					"购买新代理前，可将 IPv4 或 IPv6 粘贴到查询框，检查是否为原生 IP 或机房/黑名单段。",
					"核对底部「IP 时区 vs Intl 时区」「国家 vs 语言」「HTTP UA vs JS UA」三项是否一致。"
				],
				sections: [
					{
						heading: "纯净度高为什么仍然会触发平台验证？",
						body: "IP 声誉只是风控维度之一。即便出口 IP 属于住宅宽带且未命中黑名单，如果浏览器 Intl 时区与 IP 所在地区不一致、HTTP 请求头 UA 与 navigator.userAgent 不同，或者同批次多个账号落在同一个 /24 C 段里，仍会触发 Cloudflare 或站点风控复核。\n\n建议配合「WebRTC 泄漏检测」与「JA4 / TLS 指纹解码」完成网络到浏览器全栈核验。"
					},
					{
						heading: "原生 IP 与广播 IP 的区别",
						body: "本工具通过比对 RIR（ARIN/RIPE/APNIC 等）注册地与实际 GeoIP 定位国判断原生属性。若注册国与定位国不同，通常会标注为广播 IP（Broadcast）。对于普通浏览影响有限，但在电商、社媒注册或支付风控敏感业务中，原生住宅 ISP 往往更稳定。"
					}
				],
				faqHeading: "IP 纯净度检测常见问题",
				faq: [
					{
						question: "这里的 IP 纯净度数据来自哪里？",
						answer: "由 BrowserHub 独立后端 /fpapi/ 基于 11 套每周更新的公开离线库实时计算（含 DB-IP Lite、RIR Delegated、Tor Exits、iCloud Relay、X4BNet、FireHOL、Spamhaus DROP 与 StopForumSpam），不依赖第三方收费 API。"
					},
					{
						question: "机房 IP（Hosting）一定会封号吗？",
						answer: "不一定。机房 IP 主要适合爬虫测试、接口调试和低敏感业务；若用于多账号登录电商、广告或社媒平台，多数站点会显著提高验证概率，建议优先使用静态住宅或移动 ISP 代理。"
					},
					{
						question: "需要注册或上传账号信息吗？",
						answer: "不需要。全部检测无需登录，/fpapi/ 仅返回本次请求的瞬时判定并标注 no-store，不建立历史画像。"
					},
					{
						question: "和 Scamalytics、IPQualityScore 查出来的分数一样吗？",
						answer: "不完全相同。各商业风控库采用私有权重且方向各异（本工具分值越高越纯净）；建议结合本页的 RIR 原生归属、ASN 类型与开源黑名单做交叉复核。"
					}
				],
				relatedHeading: "相关工具与代理指南",
				cta: {
					badge: "代理与环境对齐",
					badgeRisk: "检测到代理或一致性风险",
					titleNormal: "为每个账号自动对齐独立 IP、时区与语言环境",
					titleRisk: "检测到机房 / 风险标记或环境偏差，建议切换独立隔离环境",
					bodyNormal: "只换代理不隔离开浏览器指纹仍易串号。使用 EasyBR 可按环境绑定专属代理并自动同步时区、语言与地理位置，领取 5 个永久免费独立环境。",
					bodyRisk: "当前出口 IP 或时区/语言存在风控标记。使用 EasyBR 可在独立 Chromium 环境中自动匹配代理时区与语言，避免多账号关联，立即领取 5 个永久免费环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，建议结合多源工具交叉验证。"
				}
			},
			en: {
				name: "IP Purity & Proxy Checker",
				title: "Free Proxy IP Checker (IPQS & Purity Score)",
				eyebrow: "11 Offline DBs · Live Scoring",
				h1: "Free Proxy IP Checker — IPQualityScore (IPQS) & Scamalytics Alternative",
				shortDesc: "Live proxy IP checker scoring 0–100 purity across 11 offline DBs plus timezone and UA parity.",
				description: "Free IPQualityScore (IPQS) & Scamalytics alternative proxy IP checker backed by 11 offline DBs. Check residential, hosting, Tor, VPN, and blocklist flags — no login.",
				featuresHeading: "What This Check Inspects",
				features: [
					"Live 0–100 IP purity gauge classifying residential, mobile, hosting, and Tor exits",
					"11 weekly refreshed offline DBs: DB-IP Lite, RIR, Tor, iCloud Relay, X4BNet, FireHOL, Spamhaus DROP, StopForumSpam",
					"Manual IPv4 / IPv6 lookup for native vs broadcast origin and reverse PTR records",
					"Cross-layer comparison of IP timezone, country language, and HTTP vs JS User-Agent",
					"Estimated service availability hints plus quick third-party cross-check links"
				],
				stepsHeading: "How to Audit Proxy Quality",
				steps: [
					"Load the page to automatically score your current browser exit IP against all 11 offline DBs.",
					"Paste any candidate IPv4 or IPv6 proxy into the search bar before buying or deploying it.",
					"Review the three parity tiles below to verify IP timezone, language, and HTTP/JS UA alignment."
				],
				sections: [
					{
						heading: "Why Clean IPs Still Trigger Challenges",
						body: "IP reputation is only one signal. Even a residential exit triggers verification if Intl timezone mismatches the IP country, HTTP headers disagree with navigator.userAgent, or multiple accounts share the same /24 subnet.\n\nPair this check with the WebRTC Leak Test and JA4 / TLS Fingerprint Lookup to audit the full stack."
					},
					{
						heading: "Native IP vs Broadcast IP Explained",
						body: "This tool compares the RIR allocation country (ARIN, RIPE, APNIC, etc.) with GeoIP location. When the two differ, the address is labelled as broadcast (announced outside its original registry). Sensitive ecommerce and ad workflows typically see fewer challenges on native residential ISP exits."
					}
				],
				faqHeading: "IP Purity Check FAQ",
				faq: [
					{
						question: "Where does the IP purity score come from?",
						answer: "BrowserHub's standalone /fpapi/ backend computes scores locally from 11 weekly updated public offline databases (DB-IP Lite, RIR Delegated, Tor Exits, iCloud Relay, X4BNet, FireHOL, Spamhaus DROP, and StopForumSpam) with zero third-party lookup logging."
					},
					{
						question: "Are datacenter / hosting IPs always blocked?",
						answer: "No. Hosting IPs are fine for QA and low-sensitivity scripts, but ecommerce, social, and ad platforms routinely apply stricter verification to hosting ASNs than to residential or mobile ISPs."
					},
					{
						question: "Does this check store my queried proxy IPs?",
						answer: "No. Responses use no-store caching and require no login; queried addresses are not saved to any profile history."
					},
					{
						question: "How does this IP purity test compare to Scamalytics or IPQS?",
						answer: "Commercial APIs use proprietary fraud weights and opposite scales. Here higher means cleaner (0–100 purity), backed transparently by 11 public offline databases plus native vs broadcast RIR signals."
					},
					{
						question: "How can I check if an IP address is a proxy or datacenter host?",
						answer: "Paste the IPv4 or IPv6 into this proxy IP checker to inspect ASN classification (residential, mobile, hosting, Tor), VPN/relay CIDR lists, Spamhaus/FireHOL blocklists, and reverse PTR records."
					},
					{
						question: "What command runs a quick CLI iptest before binding a proxy?",
						answer: "Run curl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip to inspect exit IP, ipVersion, type, native RIR status, and the 0–100 IP purity score directly from your terminal."
					}
				],
				relatedHeading: "Related Tools & Proxy Guides",
				cta: {
					badge: "Proxy & Profile Alignment",
					badgeRisk: "Risk or Drift Detected",
					titleNormal: "Auto-align proxy exit, timezone & language per profile",
					titleRisk: "Flagged IP or locale mismatch — isolate profiles automatically",
					bodyNormal: "Rotating IPs alone cannot isolate browser fingerprints. EasyBR pairs each profile with its own proxy and syncs timezone, language, and geolocation — claim 5 free profiles forever.",
					bodyRisk: "Your exit IP triggered a risk flag or timezone/language mismatch. EasyBR isolates each account inside its own Chromium profile with automatic locale alignment — get 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; cross-check across multiple sources."
				}
			},
			ja: {
				name: "IP 純度チェック",
				title: "無料 IP 純度チェック・プロキシリスク診断",
				eyebrow: "11 種オフライン DB 連携",
				h1: "無料 IP 純度スコア & プロキシリスク診断",
				shortDesc: "11 種の無料オフライン DB で住宅/DC/Tor/ブラックリストとタイムゾーン一致を判定。",
				description: "DB-IP Lite、RIR、Tor、X4BNet、FireHOL、Spamhaus など 11 種のオフライン DB を活用した無料 IP 純度チェック。任意の IPv4/IPv6 と言語・タイムゾーン整合性も確認できます。",
				featuresHeading: "主なチェック項目",
				features: ["0–100 IP 純度ゲージと回線種別判定", "11 種の週次更新オフライン脅威 DB 照合", "任意プロキシ IPv4 / IPv6 のネイティブ・逆引き確認", "IP タイムゾーン・言語・HTTP/JS UA の一致確認", "外部レピュテーションサイトへの相互確認リンク"],
				stepsHeading: "プロキシ品質の確認手順",
				steps: ["ページを開くと現在の出口 IP が自動診断されます。", "購入予定のプロキシ IP を入力欄へ入れて DC/ブラックリスト判定を確認します。", "下部のタイムゾーン・言語・UA 整合性カードで乖離がないか見ます。"],
				sections: [{ heading: "クリーンな IP でも認証が出る理由", body: "住宅 IP でも、タイムゾーン不一致や HTTP UA と JS UA のズレ、同一 /24 サブネットへの集中があるとリスク判定が上昇します。" }],
				faqHeading: "よくある質問（IP 純度）",
				faq: [{ question: "データソースは何ですか？", answer: "DB-IP Lite、RIR、Tor、X4BNet、FireHOL、Spamhaus DROP、StopForumSpam など 11 種の公開オフライン DB からリアルタイム計算しています。" }],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "プロキシと環境の同期",
					badgeRisk: "IP リスク・乖離を検出",
					titleNormal: "アカウント別に IP・タイムゾーン・言語を自動同期",
					titleRisk: "DC 判定または乖離を検出。独立環境で管理しましょう",
					bodyNormal: "EasyBR は各プロファイルに専用プロキシとタイムゾーンを自動適用でき、5 環境まで永久無料です。",
					bodyRisk: "リスクフラグまたは地域情報のズレが見つかりました。EasyBR の 5 つの無料環境で自動整合できます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "IP 순수도 검사",
				title: "무료 IP 순수도 검사 및 프록시 위험 진단",
				eyebrow: "11개 오프라인 DB 실시간",
				h1: "무료 IP 순수도 점수 & 프록시 위험 검사",
				shortDesc: "11개 무료 오프라인 DB로 주거용/데이터센터/Tor/블랙리스트 및 시간대 일치 여부를 점검합니다.",
				description: "DB-IP Lite, RIR, Tor, X4BNet, FireHOL, Spamhaus 등 11개 오프라인 DB 기반 무료 IP 순수도 검사. 임의의 IPv4/IPv6 조회와 시간대/언어 일관성 검증을 지원합니다.",
				featuresHeading: "주요 검사 항목",
				features: ["0–100 IP 순수도 게이지 및 유형 분류", "11개 주간 갱신 오프라인 위협 DB 조회", "임의 프록시 IPv4/IPv6 네이티브/PTR 확인", "IP 시간대·언어·HTTP/JS UA 일치 검사", "타사 평판 도구 빠른 교차 확인 링크"],
				stepsHeading: "프록시 품질 점검 절차",
				steps: ["접속 즉시 현재 출구 IP의 순수도 점수를 계산합니다.", "구매 전 프록시 IP를 입력해 DC/차단 목록 여부를 확인합니다.", "하단 시간대·언어·UA 일치 카드를 점검합니다."],
				sections: [{ heading: "깨끗한 IP에도 인증이 뜨는 이유", body: "주거용 IP라도 브라우저 시간대나 언어가 IP 국가와 다르거나 HTTP와 JS UA가 불일치하면 탐지 위험이 커집니다." }],
				faqHeading: "자주 묻는 질문 (IP 순수도)",
				faq: [{ question: "점수 데이터는 어디서 오나요?", answer: "DB-IP Lite, RIR, Tor, X4BNet, FireHOL, Spamhaus DROP 등 11개 공개 오프라인 DB를 자체 백엔드에서 계산합니다." }],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "프록시·환경 정렬",
					badgeRisk: "위험 또는 불일치 감지",
					titleNormal: "계정별로 IP, 시간대, 언어를 자동 동기화하세요",
					titleRisk: "데이터센터 IP 또는 불일치가 감지되었습니다",
					bodyNormal: "EasyBR은 각 프로필에 프록시와 시간대를 자동 동기화합니다. 5개의 영구 무료 환경을 받아보세요.",
					bodyRisk: "위험 플래그가 감지되었습니다. EasyBR의 5개 무료 격리 프로필로 안전하게 관리할 수 있습니다.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Prueba de pureza IP",
				title: "Prueba gratis de pureza IP y riesgo proxy",
				eyebrow: "11 bases offline · En vivo",
				h1: "Prueba gratuita de pureza IP y riesgo de proxy",
				shortDesc: "Evalúa cualquier IPv4/IPv6 en 11 bases offline y verifica la coherencia de zona horaria.",
				description: "Comprobador gratuito de pureza IP con 11 bases offline (DB-IP Lite, RIR, Tor, X4BNet, FireHOL y Spamhaus). Analiza cualquier proxy IPv4/IPv6 y la coherencia de zona horaria y UA.",
				featuresHeading: "Qué analiza esta prueba",
				features: ["Medidor 0–100 de pureza IP y clasificación residencial/hosting/Tor", "11 bases offline actualizadas semanalmente", "Consulta manual de IPv4/IPv6, origen nativo y PTR", "Comparación de zona horaria, idioma y UA HTTP vs JS", "Enlaces rápidos de verificación cruzada"],
				stepsHeading: "Cómo evaluar un proxy",
				steps: ["Abre la página para puntuar tu IP de salida actual.", "Pega una IPv4 o IPv6 candidata para comprobar si es hosting o lista negra.", "Revisa las tarjetas de zona horaria, idioma y coherencia UA."],
				sections: [{ heading: "Por qué una IP limpia puede activar verificaciones", body: "Aunque uses una IP residencial, una zona horaria incoherente o diferencias entre HTTP UA y navigator.userAgent pueden activar controles antifraude." }],
				faqHeading: "Preguntas frecuentes sobre pureza IP",
				faq: [{ question: "¿De dónde salen los datos?", answer: "Se calculan localmente en /fpapi/ usando 11 bases públicas offline como DB-IP Lite, RIR, Tor, X4BNet, FireHOL y Spamhaus DROP." }],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Alineación de proxy",
					badgeRisk: "Riesgo o desajuste detectado",
					titleNormal: "Alinea IP, zona horaria e idioma en cada perfil",
					titleRisk: "IP marcada o desajuste detectado: aísla tus perfiles",
					bodyNormal: "EasyBR vincula un proxy por perfil y sincroniza zona horaria e idioma automáticamente. 5 perfiles gratis para siempre.",
					bodyRisk: "Tu salida muestra riesgo o desajuste regional. Usa EasyBR con 5 perfiles aislados gratuitos.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Teste de pureza de IP",
				title: "Teste grátis de pureza de IP e risco proxy",
				eyebrow: "11 bases offline · Ao vivo",
				h1: "Teste gratuito de pureza de IP e risco de proxy",
				shortDesc: "Avalie qualquer IPv4/IPv6 em 11 bases offline e confira fuso horário e idioma.",
				description: "Verificador gratuito de pureza de IP com 11 bases offline (DB-IP Lite, RIR, Tor, X4BNet, FireHOL e Spamhaus). Consulte proxies IPv4/IPv6 e consistência de fuso horário.",
				featuresHeading: "O que este teste verifica",
				features: ["Medidor 0–100 de pureza de IP e tipo de rede", "11 bases offline atualizadas semanalmente", "Consulta manual de IPv4/IPv6, origem nativa e PTR", "Comparação de fuso horário, idioma e UA HTTP/JS", "Links rápidos de validação cruzada"],
				stepsHeading: "Como avaliar a qualidade do proxy",
				steps: ["Abra a página para pontuar automaticamente seu IP atual.", "Cole qualquer IPv4/IPv6 candidato antes de contratar.", "Valide o alinhamento de fuso horário, idioma e UA abaixo."],
				sections: [{ heading: "Por que um IP limpo ainda gera desafios", body: "Mesmo com IP residencial, divergências entre fuso horário do navegador, idioma e HTTP/JS UA elevam o risco de verificação." }],
				faqHeading: "Dúvidas frequentes sobre pureza IP",
				faq: [{ question: "Qual é a origem da pontuação?", answer: "O backend /fpapi/ calcula o score com 11 bases públicas offline como DB-IP Lite, RIR, Tor, X4BNet, FireHOL e Spamhaus DROP." }],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Alinhamento de proxy",
					badgeRisk: "Risco ou divergência detectada",
					titleNormal: "Alinhe IP, fuso horário e idioma por perfil",
					titleRisk: "IP sinalizado ou divergência detectada: isole perfis",
					bodyNormal: "O EasyBR vincula proxies dedicados e sincroniza fuso e idioma em cada perfil. 5 perfis grátis para sempre.",
					bodyRisk: "Sua saída apresenta alerta de risco ou fuso divergente. Use o EasyBR com 5 perfis grátis.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Проверка чистоты IP",
				title: "Бесплатная проверка чистоты IP и прокси",
				eyebrow: "11 оффлайн-баз · Онлайн",
				h1: "Бесплатная проверка чистоты IP и риска прокси",
				shortDesc: "Оценка IPv4/IPv6 по 11 оффлайн-базам угроз и проверка совпадения часового пояса и UA.",
				description: "Бесплатная проверка чистоты IP на базе 11 оффлайн-баз (DB-IP Lite, RIR, Tor, X4BNet, FireHOL, Spamhaus). Проверка любого прокси IPv4/IPv6 и часового пояса.",
				featuresHeading: "Что проверяет инструмент",
				features: ["Шкала чистоты IP 0–100 и тип сети (Residential/Hosting/Tor)", "11 еженедельно обновляемых оффлайн-баз угроз", "Ручная проверка любого IPv4/IPv6, native/broadcast и PTR", "Сверка часового пояса, языка и HTTP/JS UA", "Быстрые ссылки для перекрёстной проверки"],
				stepsHeading: "Как проверить качество прокси",
				steps: ["Откройте страницу для автоматической оценки текущего IP.", "Вставьте адрес прокси перед покупкой, чтобы проверить хостинг и блок-листы.", "Проверьте совпадение часового пояса, языка и User-Agent."],
				sections: [{ heading: "Почему чистый IP всё равно вызывает проверки", body: "Даже резидентный IP вызывает капчу, если часовой пояс браузера не совпадает со страной IP или отличаются HTTP и JS User-Agent." }],
				faqHeading: "Частые вопросы о чистоте IP",
				faq: [{ question: "Откуда берутся данные?", answer: "Собственный сервис /fpapi/ вычисляет рейтинг по 11 открытым оффлайн-базам: DB-IP Lite, RIR, Tor, X4BNet, FireHOL, Spamhaus DROP и StopForumSpam." }],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Синхронизация прокси",
					badgeRisk: "Обнаружен риск или расхождение",
					titleNormal: "Синхронизируйте IP, часовой пояс и язык по профилям",
					titleRisk: "Найден риск IP или расхождение — изолируйте профили",
					bodyNormal: "EasyBR автоматически привязывает прокси, часовой пояс и язык к каждому профилю. 5 бесплатных профилей навсегда.",
					bodyRisk: "Текущий IP или локаль отмечены риском. Используйте 5 бесплатных изолированных профилей EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "cookie-converter",
		categorySlug: "privacy-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["playwright", "puppeteer", "browserscan"],
		relatedGuideSlugs: ["cookie-json-netscape-converter-guide", "browser-profile-storage-isolation-test", "multi-account-best-practices"],
		relatedFingerprintSlugs: ["storage"],
		keywords: ["netscape to json cookie converter", "cookies json to netscape", "netscape format cookies file", "cookie converter"],
		copy: {
			"zh-cn": {
				name: "Cookie 格式互转器",
				title: "Netscape 与 JSON Cookie 本地互转工具",
				eyebrow: "100% 本地内存转换 · 零上传",
				h1: "Netscape cookies.txt 与 JSON Cookie 本地互转工具",
				shortDesc: "浏览器本地双向转换 Netscape 与 JSON Cookie，避免把真实登录态上传到陌生在线站。",
				description: "免费本地 Netscape 与 JSON Cookie 互转工具：支持 cookies.txt 与 Playwright/Puppeteer/指纹浏览器 JSON 格式双向转换，100% 浏览器内存运行，严禁上传真实账号会话。",
				featuresHeading: "核心转换特性",
				features: [
					"支持 JSON 数组 → Netscape cookies.txt（兼容 curl / yt-dlp / wget）",
					"支持 Netscape 7 列制表符格式 → 标准 JSON（兼容 Playwright / 指纹浏览器导入）",
					"100% 在本地浏览器内存执行，零网络请求、零服务器端暂存",
					"支持一键复制与下载为 cookies.txt / cookies.json 文件",
					"自动处理子域名点号前缀（TRUE/FALSE）与过期时间戳取整"
				],
				stepsHeading: "安全转换步骤",
				steps: [
					"将导出的 JSON 数组或 Netscape 7 列制表符文本粘贴至左侧输入框。",
					"点击「JSON → Netscape」或「Netscape → JSON」立即在本地完成双向转换。",
					"使用「复制」或「下载」保存结果，并及时清空标签页或导入目标隔离环境。"
				],
				sections: [
					{
						heading: "为什么不要使用陌生在线网站转换 Cookie？",
						body: "登录态 Cookie 等价于明文账号密码凭证。很多来路不明的免费在线转换站会在后端记录 POST 请求体，一旦被盗取或泄漏，攻击者无需密码即可直接接管账号。BrowserHub 所有转换逻辑完全由前端静态 JavaScript 在本地内存运行，断网也可正常使用。"
					},
					{
						heading: "Netscape 7 列字段与 JSON 常见兼容坑点",
						body: "标准 Netscape cookies.txt 每行由制表符（TAB）分隔 7 列：domain、includeSubdomains、path、secure、expiration、name、value。常见失败原因包括：从网页复制时把 TAB 误变成空格、JSON 导出工具把 expirationDate 写成了浮点小数，或导回 Playwright 时缺少 sameSite / httpOnly 枚举规范。"
					}
				],
				faqHeading: "Cookie 格式转换常见问题",
				faq: [
					{
						question: "转换时我的 Cookie 会发送给服务器吗？",
						answer: "绝对不会。本页面为纯静态导出页面，转换函数直接在当前标签页内存中运行，不发出任何 fetch / XHR 请求。"
					},
					{
						question: "为什么转换 Netscape 时提示结果为空？",
						answer: "请确认每条记录使用制表符（TAB）分隔且至少有 7 列；以 # 开头的注释行和空行会被自动跳过。"
					},
					{
						question: "转换后的 JSON 能直接用于指纹浏览器导入吗？",
						answer: "可以作为标准字段基础；部分商业指纹浏览器要求 domain、name、value、path、expirationDate 完整，且 httpOnly/sameSite 视导出源而定，建议先在测试账号环境试导。"
					}
				],
				relatedHeading: "相关工具与教程",
				cta: {
					badge: "多账号登录态隔离",
					badgeRisk: "多账号隔离提示",
					titleNormal: "转换完 Cookie，还需要独立容器防止账号串联",
					titleRisk: "多账号共用浏览器导入 Cookie 极易触发关联风控",
					bodyNormal: "只转格式无法防止同浏览器共享 LocalStorage、IndexedDB 与硬件指纹。使用 EasyBR 为每个账号准备独立 Cookie 与指纹环境，免费领取 5 个永久独立环境。",
					bodyRisk: "在普通浏览器切换多个 Cookie 仍会共享缓存与硬件特征。使用 EasyBR 一键批量导入 Cookie 并隔离指纹、代理与存储，新用户永久免费 5 个环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，导入前请先用测试账号验证。"
				}
			},
			en: {
				name: "Cookie Converter",
				title: "Netscape to JSON Cookie Converter (Local)",
				eyebrow: "100% Local In-Memory · Zero Upload",
				h1: "Netscape to JSON & JSON to Netscape Cookie Converter",
				shortDesc: "Convert Netscape cookies.txt and JSON cookies bidirectionally inside local browser memory.",
				description: "Free local Netscape to JSON cookie converter (and cookies JSON to Netscape cookies.txt). Runs 100% in browser memory with zero uploads, ready for curl, Playwright, and anti-detect profiles.",
				featuresHeading: "Key Conversion Features",
				features: [
					"Converts JSON cookie arrays into Netscape cookies.txt for curl, wget, and yt-dlp",
					"Parses 7-column tab-separated Netscape files back into clean JSON",
					"Runs 100% locally in browser memory — zero backend calls or logging",
					"One-click copy or instant download as cookies.txt or cookies.json",
					"Handles leading-dot subdomain flags (TRUE/FALSE) and integer Unix expiry"
				],
				stepsHeading: "How to Convert Cookies Safely",
				steps: [
					"Paste your JSON array or 7-column tab-separated Netscape cookies text into the editor.",
					"Choose JSON → Netscape or Netscape → JSON to transform instantly inside local memory.",
					"Copy or download the result, then import it into an isolated browser profile or CLI tool."
				],
				sections: [
					{
						heading: "Never Upload Live Session Cookies to Unknown Sites",
						body: "Session cookies act as bearer credentials equivalent to an active login. Random web converters can silently log POST payloads on the server. Because this converter runs purely in static client-side JavaScript, you can even inspect it offline with zero network egress."
					},
					{
						heading: "Netscape 7-Column Format vs JSON Pitfalls",
						body: "Each Netscape row holds seven tab-separated fields: domain, includeSubdomains, path, secure, expiration, name, and value. Common breakage comes from spaces replacing TAB delimiters, floating-point expirationDate values, or missing sameSite/httpOnly fields required by Playwright or anti-detect importers."
					}
				],
				faqHeading: "Cookie Converter FAQ",
				faq: [
					{
						question: "Are my pasted cookies sent to BrowserHub servers?",
						answer: "No. Conversion executes purely in your tab's JavaScript memory with zero network uploads or storage."
					},
					{
						question: "Why did Netscape → JSON return an empty array?",
						answer: "Check that each cookie line uses TAB characters separating at least 7 columns. Comment lines starting with # and blank lines are intentionally skipped."
					},
					{
						question: "Can I import the converted JSON into anti-detect browsers or Playwright?",
						answer: "Yes, standard domain, name, value, path, secure, and expirationDate keys are preserved. Some tools also require explicit sameSite or httpOnly fields, so test with a non-production profile first."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Session Isolation",
					badgeRisk: "Multi-Account Warning",
					titleNormal: "Need isolated browser containers for imported cookies?",
					titleRisk: "Swapping cookies inside one browser still leaks shared fingerprints",
					bodyNormal: "Formatting cookies does not isolate LocalStorage, Canvas, or WebGL. EasyBR gives each account its own Cookie jar, proxy, and fingerprint — claim 5 free profiles forever.",
					bodyRisk: "Importing multiple account cookies into regular Chrome shares storage and hardware signals. Move each session into its own EasyBR profile — 5 permanently free isolated environments.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; test with disposable accounts first."
				}
			},
			ja: {
				name: "Cookie 変換ツール",
				title: "Netscape ↔ JSON Cookie ローカル変換",
				eyebrow: "100% ローカル処理・送信なし",
				h1: "Netscape cookies.txt ↔ JSON Cookie 変換ツール",
				shortDesc: "Netscape 形式と JSON 形式の Cookie をブラウザ内メモリだけで安全に相互変換します。",
				description: "無料の Netscape ↔ JSON Cookie 変換ツール。100% ブラウザ内メモリで動作しサーバー送信ゼロ。curl・Playwright・指紋ブラウザへのインポート形式へすぐ変換できます。",
				featuresHeading: "主な変換機能",
				features: ["JSON 配列から Netscape cookies.txt への変換", "7 列タブ区切り Netscape から JSON への逆変換", "サーバー通信ゼロの完全ローカル処理", "クリップボードコピーとファイルダウンロード", "サブドメインフラグと Unix 期限の自動整形"],
				stepsHeading: "安全な変換手順",
				steps: ["入力欄に JSON または Netscape テキストを貼り付けます。", "変換方向ボタンを押してメモリ内で即座に変換します。", "結果をコピーまたはダウンロードして隔離環境へインポートします。"],
				sections: [{ heading: "外部サーバーに Cookie を送ってはいけない理由", body: "セッション Cookie はログイン権限そのものです。本ツールは静的 JavaScript のみで動作するため、オフラインでも安全に利用できます。" }],
				faqHeading: "よくある質問（Cookie 変換）",
				faq: [{ question: "変換時に Cookie は送信されますか？", answer: "いいえ。通信は一切発生せず、ブラウザのメモリ内だけで処理されます。" }],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "セッション分離",
					badgeRisk: "複数アカウント注意",
					titleNormal: "変換後の Cookie を独立プロファイルで安全に管理",
					titleRisk: "同じブラウザで Cookie を切り替えると関連付けリスクが残ります",
					bodyNormal: "EasyBR なら Cookie・LocalStorage・指紋をアカウント別に分離できます。5 環境まで永久無料です。",
					bodyRisk: "通常ブラウザではストレージや指紋が共有されます。EasyBR の 5 つの無料環境で独立管理しましょう。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "Cookie 변환기",
				title: "Netscape ↔ JSON Cookie 로컬 변환기",
				eyebrow: "100% 로컬 처리 · 업로드 없음",
				h1: "Netscape cookies.txt ↔ JSON Cookie 변환기",
				shortDesc: "Netscape와 JSON 형식 쿠키를 서버 전송 없이 브라우저 메모리에서 양방향 변환합니다.",
				description: "무료 로컬 Netscape ↔ JSON 쿠키 변환기. 서버 업로드 없이 100% 브라우저 메모리에서 동작하며 curl, Playwright, 멀티 계정 브라우저 가져오기를 지원합니다.",
				featuresHeading: "주요 기능",
				features: ["JSON 배열 → Netscape cookies.txt 변환", "7열 탭 구분 Netscape → JSON 변환", "네트워크 요청 없는 완전 로컬 실행", "복사 및 파일 다운로드 지원", "서브도메인 플래그 및 만료 시간 자동 처리"],
				stepsHeading: "안전한 변환 방법",
				steps: ["JSON 배열이나 Netscape 텍스트를 붙여넣습니다.", "원하는 변환 버튼을 클릭해 로컬에서 변환합니다.", "결과를 복사하거나 다운로드해 격리된 프로필로 가져옵니다."],
				sections: [{ heading: "외부 사이트에 쿠키를 업로드하면 안 되는 이유", body: "세션 쿠키는 계정 인증 토큰과 동일합니다. 이 도구는 정적 JS로 메모리에서만 동작해 유출 위험을 줄입니다." }],
				faqHeading: "자주 묻는 질문 (Cookie 변환)",
				faq: [{ question: "쿠키가 서버로 전송되나요?", answer: "아니요. 어떤 요청도 보내지 않고 브라우저 메모리에서만 변환합니다." }],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "세션 격리 안내",
					badgeRisk: "다중 계정 주의",
					titleNormal: "변환한 쿠키를 독립된 브라우저 컨테이너에 보관하세요",
					titleRisk: "한 브라우저에서 쿠키를 바꾸면 지문이 공유됩니다",
					bodyNormal: "EasyBR은 계정마다 쿠키·스토리지·지문을 분리합니다. 5개의 영구 무료 환경을 받을 수 있습니다.",
					bodyRisk: "일반 브라우저는 LocalStorage와 하드웨어 신호가 공유됩니다. EasyBR의 5개 무료 환경으로 안전하게 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Convertidor de Cookies",
				title: "Convertidor Netscape a JSON Cookie local",
				eyebrow: "100% memoria local · Sin subidas",
				h1: "Convertidor local Netscape cookies.txt ↔ JSON",
				shortDesc: "Convierte cookies Netscape y JSON en ambas direcciones dentro de la memoria local del navegador.",
				description: "Convertidor gratuito de cookies Netscape a JSON y JSON a Netscape. Funciona 100% en memoria del navegador sin subir sesiones, ideal para curl, Playwright y perfiles aislados.",
				featuresHeading: "Funciones clave",
				features: ["JSON → Netscape cookies.txt para curl, wget y yt-dlp", "Netscape de 7 columnas → JSON limpio", "Procesamiento 100% local sin peticiones al servidor", "Copia o descarga instantánea de archivos", "Manejo correcto de subdominios y expiración Unix"],
				stepsHeading: "Cómo convertir cookies de forma segura",
				steps: ["Pega tu JSON o archivo Netscape separado por tabulaciones.", "Elige la dirección de conversión para procesar en memoria.", "Copia o descarga el resultado para importarlo en un perfil aislado."],
				sections: [{ heading: "No subas cookies de sesión a webs desconocidas", body: "Una cookie activa equivale a acceso directo a la cuenta. Este convertidor corre en JavaScript estático local sin envío de datos." }],
				faqHeading: "Preguntas frecuentes sobre Cookies",
				faq: [{ question: "¿Se envía algún dato a BrowserHub?", answer: "No. Todo se transforma en la memoria local de la pestaña." }],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Aislamiento de sesión",
					badgeRisk: "Aviso multicuenta",
					titleNormal: "Necesitas contenedores aislados para tus cookies?",
					titleRisk: "Alternar cookies en el mismo navegador filtra huellas",
					bodyNormal: "EasyBR separa cookies, proxy y huella por perfil. Consigue 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Importar varias cuentas en un solo navegador comparte almacenamiento y hardware. Usa 5 perfiles gratis en EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Conversor de Cookies",
				title: "Conversor Netscape para JSON Cookie local",
				eyebrow: "100% local · Sem envio",
				h1: "Conversor local Netscape cookies.txt ↔ JSON",
				shortDesc: "Converta cookies Netscape e JSON nos dois sentidos dentro da memória do navegador.",
				description: "Conversor gratuito de cookies Netscape para JSON e JSON para Netscape. Roda 100% na memória do navegador sem uploads, ideal para curl, Playwright e perfis isolados.",
				featuresHeading: "Recursos principais",
				features: ["JSON → Netscape cookies.txt para curl, wget e yt-dlp", "Netscape de 7 colunas → JSON estruturado", "Execução 100% local sem requisições ao servidor", "Cópia e download imediato de cookies.txt / .json", "Tratamento correto de subdomínios e expiração Unix"],
				stepsHeading: "Como converter cookies com segurança",
				steps: ["Cole seu JSON ou texto Netscape separado por TAB.", "Clique na direção desejada para converter na memória.", "Copie ou baixe e importe para um perfil isolado."],
				sections: [{ heading: "Nunca envie cookies ativos para sites desconhecidos", body: "Cookies de sessão funcionam como credenciais de acesso. Este conversor executa apenas JS local estático." }],
				faqHeading: "Dúvidas frequentes sobre Cookies",
				faq: [{ question: "Meus cookies saem do navegador?", answer: "Não. Nenhuma requisição é disparada durante a conversão." }],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Isolamento de sessão",
					badgeRisk: "Aviso multi-conta",
					titleNormal: "Precisa de contêineres isolados para os cookies?",
					titleRisk: "Trocar cookies no mesmo navegador compartilha fingerprint",
					bodyNormal: "O EasyBR isola cookies, proxy e fingerprint por perfil, com 5 perfis grátis para sempre.",
					bodyRisk: "Várias contas no mesmo navegador vazam LocalStorage e hardware. Use 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Конвертер Cookie",
				title: "Конвертер Netscape ↔ JSON Cookie локально",
				eyebrow: "100% в памяти браузера · Без отправки",
				h1: "Локальный конвертер Netscape cookies.txt ↔ JSON",
				shortDesc: "Двусторонняя конвертация Netscape и JSON Cookie прямо в памяти браузера без загрузки на сервер.",
				description: "Бесплатный локальный конвертер Netscape в JSON и JSON в Netscape. Работает 100% в памяти браузера без отправки данных — подходит для curl, Playwright и антидетект-профилей.",
				featuresHeading: "Возможности конвертера",
				features: ["JSON → Netscape cookies.txt для curl, wget и yt-dlp", "Netscape (7 столбцов с TAB) → валидный JSON", "100% локальное выполнение без сетевых запросов", "Мгновенное копирование и скачивание файла", "Корректная обработка поддоменов и Unix-времени"],
				stepsHeading: "Как безопасно конвертировать Cookie",
				steps: ["Вставьте JSON-массив или текст Netscape с разделителем TAB.", "Выберите направление конвертации для обработки в памяти.", "Скопируйте или скачайте файл и импортируйте в изолированный профиль."],
				sections: [{ heading: "Не загружайте живые Cookie на сторонние сайты", body: "Сессионные Cookie равны доступу к аккаунту. Наш конвертер работает только на статическом клиентском JS." }],
				faqHeading: "Частые вопросы о Cookie",
				faq: [{ question: "Передаются ли мои Cookie на сервер?", answer: "Нет. Конвертация происходит полностью в памяти текущей вкладки." }],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Изоляция сессий",
					badgeRisk: "Риск мультиаккаунта",
					titleNormal: "Нужны изолированные контейнеры для импорта Cookie?",
					titleRisk: "Подмена Cookie в одном браузере оставляет общие отпечатки",
					bodyNormal: "EasyBR разделяет Cookie, прокси и отпечатки по профилям. Доступно 5 бесплатных профилей навсегда.",
					bodyRisk: "Несколько аккаунтов в одном браузере делят LocalStorage и железо. Получите 5 бесплатных профилей EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "ja4-fingerprint-lookup",
		categorySlug: "network-fingerprint",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["tls-peet", "fingerbank", "curl-cffi"],
		relatedGuideSlugs: ["ja3-ja4-tls-fingerprint-checker-guide", "cloudflare-turnstile-antidetect-browser-troubleshooting", "patchright-vs-nodriver-vs-camoufox-antidetect"],
		relatedFingerprintSlugs: ["ja3-ja4", "http-headers"],
		keywords: ["ja4 fingerprint lookup", "ja4 fingerprint tool", "ja4指纹检测", "tls fingerprint decoder", "ja4 parser"],
		copy: {
			"zh-cn": {
				name: "JA4 / TLS 指纹解码器",
				title: "JA4 / TLS 指纹实时查询与在线解码",
				eyebrow: "服务端实时回显 + 36 位解码",
				h1: "JA4 / TLS 指纹实时查询与在线解码工具",
				shortDesc: "实时回显当前连接 HTTP/TLS 与请求头，并离线解码 36 位 JA4_a / JA4_b / JA4_c 指纹。",
				description: "免费 JA4 指纹查询与 TLS 解码工具：实时回显服务端看到的 HTTP 协议、TLS 版本、加密套件与有序请求头，支持离线解码 36 位 JA4 字符串并排查降级与缺失 h2 ALPN 异常。",
				featuresHeading: "核心检测与解码能力",
				features: [
					"实时调用 /fpapi/echo 回显服务端看到的 IP、HTTP 版本、TLS 与加密套件",
					"按接收顺序展示前 14 条原始请求头，辅助核对 Header 顺序与大小写异常",
					"离线解码 36 位 JA4_a_JA4_b_JA4_c 字符串，拆解协议、TLS、SNI、ALPN 与套件数",
					"自动预警 TLS 1.2 降级、缺少 h2 ALPN 与非浏览器少量 Cipher 异常",
					"零上传、无需安装 Wireshark 或抓包插件即可排查代理中间件降级"
				],
				stepsHeading: "如何使用 JA4 解码工具",
				steps: [
					"打开页面后先查看顶部「服务端实测」，确认当前浏览器到边缘节点的 HTTP/TLS 握手信息。",
					"将抓包、Cloudflare 日志或 TLS Peet 获取的 36 位 JA4 指纹粘贴到解码输入框。",
					"点击「解码 JA4」查看 JA4_a 各项字段及降级风险预警，核对是否与现代桌面浏览器特征一致。"
				],
				sections: [
					{
						heading: "JA4 与传统 JA3 相比解决了什么问题？",
						body: "Chrome 引入 TLS 扩展顺序随机化（TLS Extension Permutation）后，基于原始扩展顺序求 MD5 的 JA3 指纹频繁变化，误报率飙升。JA4 将指纹拆分为可读的 JA4_a（协议/TLS/SNI/套件数/扩展数/ALPN）、排序哈希的 JA4_b（加密套件）与 JA4_c（扩展与签名算法），既保持跨连接稳定性，又保留了人工可读性。"
					},
					{
						heading: "为什么只改 JS 指纹无法绕过 JA4 / TLS 检测？",
						body: "TLS ClientHello 发生在浏览器发送第一条 HTTP 请求之前，属于底层网络栈（BoringSSL / NSS / OpenSSL / Go crypto/tls）行为。任何前端 JS 插件或 Playwright initScript 都无法修改 TLS 套件列表与 ALPN。如果看到 h1、00 或 t12，通常说明使用了老旧代理、抓包解密中间件或非浏览器 HTTP 客户端。"
					}
				],
				faqHeading: "JA4 指纹查询常见问题",
				faq: [
					{
						question: "一条典型的现代桌面 Chrome JA4 长什么样？",
						answer: "通常以 t13d 开头（TCP + TLS 1.3 + 域名 SNI），cipher 数量一般在 15 以上，ALPN 结尾为 h2（例如页面预填示例 t13d1516h2_8daaf6152771_e5627efa2ab1）。具体哈希随内核小版本更新会微调。"
					},
					{
						question: "为什么我在服务端实测面板看不到原始 ClientHello 哈希？",
						answer: "因为 Cloudflare 等反向代理在边缘节点终止了 TLS 握手，源站仅能接收转发后的协商参数与 HTTP 请求头。若需采集原始 JA4 字符串，请配合 TLS Peet 或自建抓包日志再粘贴至本解码器分析。"
					},
					{
						question: "解码提示缺少 h2 ALPN 该怎么修复？",
						answer: "请排查是否经过了仅支持 HTTP/1.1 的代理/隧道、老旧企业网关或旧版抓包脚本。在多账号业务中应改用原生支持 TLS 1.3 与 HTTP/2 的桌面 Chromium 内核。"
					}
				],
				relatedHeading: "相关工具与 TLS 指南",
				cta: {
					badge: "原生内核隔离",
					badgeRisk: "检测到 TLS / ALPN 异常",
					titleNormal: "需要真实 Chromium 网络栈而非 JS 伪造？",
					titleRisk: "检测到 TLS 降级或非浏览器特征，建议切换原生内核环境",
					bodyNormal: "JA4 由底层网络栈决定，脚本和扩展难以仿造。使用 EasyBR 原生多内核 Chromium 隔离环境，保持 TLS 1.3 + h2 自然特征，新用户领取 5 个永久免费独立环境。",
					bodyRisk: "当前解码结果存在 TLS 降级、缺少 h2 或异常套件数量，极易触发 Cloudflare Turnstile 循环验证。改用 EasyBR 原生 Chromium 独立环境即可获得正常握手栈，免费领取 5 个环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，请在合规前提下核查网络链路。"
				}
			},
			en: {
				name: "JA4 Fingerprint Lookup",
				title: "JA4 Fingerprint Lookup & TLS Decoder Tool",
				eyebrow: "Live Server Echo + 36-Char Decoder",
				h1: "JA4 Fingerprint Lookup & Live TLS Echo Decoder",
				shortDesc: "Inspect live HTTP/TLS/header echoes and decode 36-char JA4_a / JA4_b / JA4_c strings offline.",
				description: "Free JA4 fingerprint lookup and TLS decoder tool. View live HTTP, TLS, cipher, and ordered header echoes from /fpapi/echo, then decode 36-char JA4 strings offline for downgrade warnings.",
				featuresHeading: "Key Lookup & Decoder Features",
				features: [
					"Live /fpapi/echo readout showing IP, HTTP protocol, TLS version, and cipher suite",
					"Displays up to 14 ordered request headers to catch case or ordering anomalies",
					"Offline 36-character JA4_a_JA4_b_JA4_c decoder covering protocol, TLS, SNI, ALPN, and counts",
					"Automatic warnings for TLS 1.2 downgrades, missing h2 ALPN, and low cipher counts",
					"No login, uploads, or Wireshark setup needed to debug proxy downgrade issues"
				],
				stepsHeading: "How to Decode a JA4 String",
				steps: [
					"Check the Live Server Echo panel at the top to see the HTTP/TLS traits observed from your current browser.",
					"Paste any 36-character JA4 string from Cloudflare logs, TLS Peet, or packet captures.",
					"Click Decode JA4 to inspect JA4_a fields and review any downgrade or non-browser alerts."
				],
				sections: [
					{
						heading: "How JA4 Improves on Legacy JA3",
						body: "Chrome TLS extension permutation broke raw JA3 hashes that depended on wire order. JA4 splits the fingerprint into a human-readable JA4_a header (protocol, TLS version, SNI, cipher/extension counts, ALPN) plus sorted hashes JA4_b and JA4_c, keeping fingerprints stable and readable."
					},
					{
						heading: "Why JS Spoofing Cannot Fix a Flagged JA4",
						body: "TLS ClientHello executes inside BoringSSL, NSS, or Go's TLS stack before any HTTP request or JavaScript runs. Extensions and Playwright init scripts cannot rewrite cipher order or ALPN. Flags like t12, h1, or low cipher counts usually point to a non-browser client or an older proxy interceptor."
					}
				],
				faqHeading: "JA4 Fingerprint Lookup FAQ",
				faq: [
					{
						question: "What does a typical desktop Chrome JA4 look like?",
						answer: "Modern desktop Chrome generally starts with t13d (TCP, TLS 1.3, domain SNI), advertises 15+ ciphers, and negotiates h2 ALPN — matching the prefilled example t13d1516h2_8daaf6152771_e5627efa2ab1. Minor hashes vary by build."
					},
					{
						question: "Why does the live echo panel not show the raw ClientHello hash?",
						answer: "Reverse proxies and CDNs terminate TLS at the edge, forwarding negotiated metadata and HTTP headers to origin. Capture raw JA4 strings via TLS Peet or your edge logs, then paste them here to decode."
					},
					{
						question: "How do I fix a missing h2 ALPN warning?",
						answer: "Check for HTTP/1.1-only proxies, outdated TLS interceptors, or Python/Node clients using default libraries. For interactive workflows, use a real Chromium stack supporting TLS 1.3 and HTTP/2."
					}
				],
				relatedHeading: "Related Tools & TLS Guides",
				cta: {
					badge: "Native Browser Stack",
					badgeRisk: "TLS / ALPN Warning Flagged",
					titleNormal: "Need real Chromium TLS handshakes instead of JS patches?",
					titleRisk: "TLS downgrade or non-browser JA4 flagged — use a native stack",
					bodyNormal: "JA4 originates inside the native TLS stack, not JavaScript. EasyBR runs isolated native Chromium profiles with natural TLS 1.3 + h2 handshakes — claim 5 free profiles forever.",
					bodyRisk: "Your decoded JA4 shows a TLS downgrade, missing h2 ALPN, or low cipher count that commonly triggers Turnstile loops. Switch to EasyBR native Chromium isolation with 5 permanently free profiles.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; always audit your proxy chain."
				}
			},
			ja: {
				name: "JA4 指紋デコーダー",
				title: "JA4 指紋ルックアップ・TLS デコードツール",
				eyebrow: "ライブ回音 + 36 文字デコード",
				h1: "JA4 指紋ルックアップ & TLS デコードツール",
				shortDesc: "サーバー側の HTTP/TLS/ヘッダー実測を表示し、36 文字の JA4 文字列をオフライン解析します。",
				description: "無料の JA4 指紋ルックアップ・TLS デコーダー。/fpapi/echo による HTTP/TLS/ヘッダーのリアルタイム表示と、36 文字 JA4_a / b / c のオフライン解析に対応します。",
				featuresHeading: "主な解析機能",
				features: ["/fpapi/echo による IP・HTTP・TLS・暗号スイート実測", "最大 14 個のリクエストヘッダー順序表示", "36 文字 JA4 文字列のオフライン分解", "TLS 1.2 ダウングレード・h2 ALPN 欠落の警告", "アップロードやパケットキャプチャ不要"],
				stepsHeading: "JA4 デコード手順",
				steps: ["上部のライブ回音で現在の接続状態を確認します。", "Cloudflare や TLS Peet の 36 文字 JA4 を入力欄に貼り付けます。", "デコードを実行して警告の有無を確認します。"],
				sections: [{ heading: "JS 偽装だけでは JA4 を隠せない理由", body: "TLS ClientHello は HTTP や JavaScript より先に送信されるため、ネイティブの Chromium スタック以外では整合性を保つのが難しくなります。" }],
				faqHeading: "よくある質問（JA4）",
				faq: [{ question: "一般的な Chrome の JA4 は？", answer: "通常 t13d（TLS 1.3 + ドメイン SNI）で始まり、h2 ALPN を含みます。" }],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "ネイティブカーネル分離",
					badgeRisk: "TLS / ALPN 異常を検出",
					titleNormal: "JS 偽装ではなく本物の Chromium TLS スタックを使う",
					titleRisk: "TLS ダウングレードまたは非ブラウザ特徴を検出しました",
					bodyNormal: "EasyBR はネイティブ Chromium による独立環境を提供し、5 環境まで永久無料です。",
					bodyRisk: "h2 欠落や TLS 1.2 判定は Turnstile ループの原因になりやすいです。EasyBR の 5 つの無料環境を利用できます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "JA4 핑거프린트 조회",
				title: "JA4 핑거프린트 조회 및 TLS 디코더",
				eyebrow: "실시간 에코 + 36자 디코딩",
				h1: "JA4 핑거프린트 조회 & 실시간 TLS 디코더",
				shortDesc: "서버 측 HTTP/TLS/헤더 에코를 확인하고 36자 JA4 문자열을 오프라인 디코딩합니다.",
				description: "무료 JA4 핑거프린트 조회 및 TLS 디코더. /fpapi/echo 실시간 HTTP·TLS·헤더 표시와 36자 JA4_a / b / c 오프라인 분석 및 다운그레이드 경고를 제공합니다.",
				featuresHeading: "핵심 분석 기능",
				features: ["/fpapi/echo 실시간 IP·HTTP·TLS·암호화 스위트 표시", "수신 순서대로 정렬된 요청 헤더 14개 표시", "36자 JA4 문자열 오프라인 구조 분해", "TLS 1.2 다운그레이드 및 h2 ALPN 누락 경고", "로그인·업로드 없이 즉시 분석"],
				stepsHeading: "JA4 디코딩 절차",
				steps: ["상단 실시간 에코에서 현재 연결 정보를 확인합니다.", "Cloudflare 로그나 TLS Peet의 36자 JA4를 붙여넣습니다.", "디코딩 버튼으로 구성 필드와 경고를 확인합니다."],
				sections: [{ heading: "JS 위조만으로 JA4를 속일 수 없는 이유", body: "TLS ClientHello는 JS 실행 이전에 전송되므로 실제 Chromium 네트워크 스택이 아니면 자연스러운 TLS 1.3 + h2 특징을 맞추기 어렵습니다." }],
				faqHeading: "자주 묻는 질문 (JA4)",
				faq: [{ question: "일반 데스크톱 Chrome JA4 형태는?", answer: "보통 t13d(TLS 1.3 + 도메인 SNI)로 시작하며 h2 ALPN을 협상합니다." }],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "네이티브 커널 격리",
					badgeRisk: "TLS / ALPN 경고 감지",
					titleNormal: "JS 위조 대신 네이티브 Chromium TLS 스택을 사용하세요",
					titleRisk: "TLS 다운그레이드 또는 비브라우저 특징이 감지되었습니다",
					bodyNormal: "EasyBR은 자연스러운 TLS 1.3 + h2 환경을 프로필별로 제공합니다. 5개의 영구 무료 환경을 받을 수 있습니다.",
					bodyRisk: "h2 누락이나 TLS 1.2는 Turnstile 반복 인증을 유발할 수 있습니다. EasyBR 5개 무료 환경을 사용해보세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Consulta JA4 / TLS",
				title: "Consulta JA4 y decodificador TLS gratis",
				eyebrow: "Eco en vivo + Decodificador 36 car.",
				h1: "Consulta de huella JA4 y decodificador TLS",
				shortDesc: "Revisa el eco HTTP/TLS/cabeceras en vivo y decodifica cadenas JA4 de 36 caracteres sin conexión.",
				description: "Herramienta gratuita de consulta JA4 y decodificación TLS. Muestra eco HTTP/TLS en vivo con /fpapi/echo y analiza cadenas JA4_a/b/c offline para detectar downgrades.",
				featuresHeading: "Funciones de análisis",
				features: ["Eco en vivo /fpapi/echo con IP, HTTP, TLS y cifrado", "Visualización ordenada de hasta 14 cabeceras HTTP", "Decodificador offline de JA4 de 36 caracteres", "Alertas de TLS 1.2, falta de h2 ALPN y pocos cifrados", "Sin inicio de sesión ni capturas de red"],
				stepsHeading: "Cómo decodificar una huella JA4",
				steps: ["Revisa el eco superior para observar los datos de tu navegador actual.", "Pega una cadena JA4 de 36 caracteres de Cloudflare o TLS Peet.", "Pulsa Decodificar JA4 para ver campos y posibles alertas."],
				sections: [{ heading: "Por qué el spoofing JS no corrige un JA4 sospechoso", body: "El ClientHello TLS se negocia antes de ejecutar JavaScript; los scripts no pueden modificar el orden de cifrados ni ALPN." }],
				faqHeading: "Preguntas frecuentes sobre JA4",
				faq: [{ question: "¿Cómo luce un JA4 típico de Chrome?", answer: "Suele empezar por t13d (TLS 1.3 + SNI de dominio) y terminar con ALPN h2." }],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Motor nativo aislado",
					badgeRisk: "Alerta TLS / ALPN",
					titleNormal: "¿Necesitas handshakes Chromium reales sin parches JS?",
					titleRisk: "Downgrade TLS detectado: usa un stack Chromium nativo",
					bodyNormal: "EasyBR ejecuta perfiles Chromium aislados con TLS 1.3 + h2 natural. 5 perfiles gratis para siempre.",
					bodyRisk: "La falta de h2 o TLS 1.2 suele disparar bucles de Turnstile. Cambia a 5 perfiles gratis en EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Consulta JA4 / TLS",
				title: "Consulta JA4 e decodificador TLS grátis",
				eyebrow: "Eco ao vivo + Decodificador 36 car.",
				h1: "Consulta de fingerprint JA4 e decodificador TLS",
				shortDesc: "Veja o eco HTTP/TLS/cabeçalhos ao vivo e decodifique strings JA4 de 36 caracteres offline.",
				description: "Ferramenta gratuita de consulta JA4 e decodificação TLS. Exibe eco HTTP/TLS ao vivo com /fpapi/echo e analisa strings JA4_a/b/c offline com alertas de downgrade.",
				featuresHeading: "Recursos de análise",
				features: ["Eco ao vivo /fpapi/echo com IP, HTTP, TLS e cifra", "Exibição ordenada de até 14 cabeçalhos HTTP", "Decodificador offline de JA4 de 36 caracteres", "Alertas para TLS 1.2, ausência de h2 ALPN e poucas cifras", "Sem login ou captura de pacotes"],
				stepsHeading: "Como decodificar um JA4",
				steps: ["Confira o painel superior de eco ao vivo.", "Cole um JA4 de 36 caracteres do Cloudflare ou TLS Peet.", "Clique em Decodificar JA4 para inspecionar alertas."],
				sections: [{ heading: "Por que JS não altera a assinatura JA4", body: "O ClientHello TLS acontece antes de qualquer script JS; extensões não conseguem reescrever ALPN nem cifras." }],
				faqHeading: "Dúvidas frequentes sobre JA4",
				faq: [{ question: "Como é um JA4 típico do Chrome?", answer: "Geralmente começa com t13d (TLS 1.3 + SNI de domínio) e usa ALPN h2." }],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Motor nativo isolado",
					badgeRisk: "Alerta TLS / ALPN",
					titleNormal: "Precisa de handshake Chromium real em vez de JS?",
					titleRisk: "Downgrade TLS detectado: use Chromium nativo",
					bodyNormal: "O EasyBR oferece perfis Chromium nativos com TLS 1.3 + h2. 5 perfis grátis para sempre.",
					bodyRisk: "Falta de h2 ou TLS 1.2 provoca loops no Turnstile. Use 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Проверка JA4 / TLS",
				title: "Проверка JA4 и декодер TLS бесплатно",
				eyebrow: "Живой эхо-тест + 36-симв. декодер",
				h1: "Проверка отпечатка JA4 и декодер TLS",
				shortDesc: "Живой эхо-вывод HTTP/TLS/заголовков и оффлайн-разбор 36-символьной строки JA4.",
				description: "Бесплатный инструмент проверки JA4 и декодер TLS: живой вывод HTTP/TLS/заголовков через /fpapi/echo и оффлайн-разбор строк JA4_a/b/c с предупреждениями.",
				featuresHeading: "Возможности анализа",
				features: ["Живой эхо-вывод /fpapi/echo (IP, HTTP, TLS, шифр)", "Показ первых 14 заголовков в исходном порядке", "Оффлайн-разбор 36-символьной строки JA4", "Предупреждения о TLS 1.2, отсутствии h2 ALPN и малом числе шифров", "Без входа, загрузок и Wireshark"],
				stepsHeading: "Как расшифровать JA4",
				steps: ["Посмотрите верхнюю панель живого эхо-соединения.", "Вставьте строку JA4 длиной 36 символов из логов Cloudflare или TLS Peet.", "Нажмите кнопку декодирования для анализа полей и предупреждений."],
				sections: [{ heading: "Почему JS-подмена не скрывает JA4", body: "TLS ClientHello отправляется до выполнения JavaScript, поэтому плагины не способны изменить порядок шифров или ALPN." }],
				faqHeading: "Частые вопросы о JA4",
				faq: [{ question: "Как выглядит обычный JA4 у Chrome?", answer: "Обычно начинается с t13d (TLS 1.3 + доменный SNI) и содержит ALPN h2." }],
				relatedHeading: "Связанные инструменты и гиды",
				cta: {
					badge: "Нативный движок",
					badgeRisk: "Предупреждение TLS / ALPN",
					titleNormal: "Нужен реальный TLS-стек Chromium вместо JS-патчей?",
					titleRisk: "Обнаружен downgrade TLS — используйте нативный Chromium",
					bodyNormal: "EasyBR запускает изолированные нативные профили Chromium с TLS 1.3 + h2. 5 бесплатных профилей навсегда.",
					bodyRisk: "Отсутствие h2 или TLS 1.2 часто вызывает циклы Turnstile. Получите 5 бесплатных профилей EasyBR.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		"slug": "2fa-authenticator",
		"categorySlug": "privacy-testing",
		"updatedAt": "2027-01-02",
		"relatedToolSlugs": [
			"browserscan",
			"browserleaks",
			"pixelscan"
		],
		"relatedGuideSlugs": [
			"browser-profile-storage-isolation-test",
			"best-antidetect-browsers-2026",
			"free-antidetect-browser-quotas-2026"
		],
		"relatedFingerprintSlugs": [
			"storage"
		],
		"keywords": [
			"2fa authenticator online",
			"2fa authenticator online free",
			"2fa authenticator",
			"2fa live",
			"totp generator online",
			"2fa 验证",
			"批量2fa验证码"
		],
		"copy": {
			"zh-cn": {
				"name": "2FA 离线批量验证码",
				"title": "免费 2FA 在线验证码生成器（本地零上传 · 批量）",
				"eyebrow": "纯本地 WebCrypto · 零上传",
				"h1": "免费 2FA 在线验证码与批量多账号 TOTP 生成器",
				"shortDesc": "纯浏览器本地计算 RFC 6238 动态码，支持单条与多账号批量导入密钥、30 秒倒计时与一键复制。",
				"description": "免费 2FA 在线验证码工具（零上传免登录）：使用浏览器原生 WebCrypto 在本地内存即时生成 6 位 TOTP 动态码，支持 otpauth:// 与 50 账号批量导入。",
				"featuresHeading": "为什么比普通在线 2FA 工具更强",
				"features": [
					"100% 本地 WebCrypto HMAC-SHA1 计算，密钥绝不发送到任何服务器",
					"同时支持单条密钥、otpauth:// 二维码链接与多行批量多账号模式",
					"自动识别空格、横杠、大小写，最多同时刷新 50 个账号验证码",
					"30 秒倒计时进度条与一键复制，适合跨境电商与社媒矩阵日常取码"
				],
				"stepsHeading": "如何使用批量 2FA 验证码工具",
				"steps": [
					"在「单条密钥」或「批量多账号」模式粘贴 Base32 密钥（或 备注|密钥 每行一条）。",
					"工具在本地实时计算 6 位 TOTP 动态码并与标准 30 秒时间窗口同步。",
					"点击任意卡片右侧「复制」按钮即可粘贴登录，多账号请配合独立浏览器环境使用。"
				],
				"sections": [
					{
						"heading": "为什么不要把 2FA 密钥交给会上传后端的网站",
						"body": "2FA 种子密钥等同于永久性的二步验证钥匙。一旦密钥被远端日志记录，攻击者即可无限生成验证码。本工具全程在浏览器 WebCrypto 内存运行，断网也可继续生成。"
					}
				],
				"faqHeading": "关于 2FA 离线验证码的常见问题",
				"faq": [
					{
						"question": "这个 2FA 工具会把我的密钥上传到服务器吗？",
						"answer": "绝对不会。所有 Base32 解码和 HMAC-SHA1 运算都在你的浏览器本地内存中完成，零网络上报、不写入后台存储。"
					},
					{
						"question": "为什么验证码偶尔提示不正确？",
						"answer": "TOTP 依赖设备系统时间。请确保电脑或手机开启了「自动设置日期和时间」，误差超过 30 秒会导致动态码不匹配。"
					},
					{
						"question": "支持一次性管理多个账号吗？",
						"answer": "支持。切换到「批量多账号」标签，按「备注|密钥」格式每行粘贴一条，最多可同时生成和一键复制 50 个账号的验证码。"
					}
				],
				"relatedHeading": "相关检测工具与指南",
				"cta": {
					"badge": "多账号隔离推荐",
					"badgeRisk": "多账号批量取码提示",
					"titleNormal": "不想每次登录多账号都反复输 2FA 和触发风控？",
					"titleRisk": "正在管理多个 2FA 账号？建议为每个号固定独立环境",
					"bodyNormal": "EasyBR 把每个账号的 Cookie、代理 IP 和指纹彻底隔开，本机持久化保存登录态，新用户永久免费 5 个独立环境。",
					"bodyRisk": "在同一个浏览器里切换多个带 2FA 的账号极易触发关联验证。EasyBR 提供 5 个永久免费本地隔离环境，开箱即用。",
					"primaryLabel": "领取 5 个免费独立环境",
					"secondaryLabel": "对比 36 款指纹浏览器",
					"disclosure": "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			"en": {
				"name": "2FA Batch Authenticator",
				"title": "Free 2FA Authenticator Online (Offline TOTP)",
				"eyebrow": "Local WebCrypto · Zero Upload",
				"h1": "Free 2FA Authenticator Online & Batch TOTP Generator",
				"shortDesc": "Instant 6-digit RFC 6238 codes online via local WebCrypto — free, offline-safe, up to 50 accounts.",
				"description": "Free 2FA authenticator online with zero upload — instant 6-digit RFC 6238 TOTP codes & batch import (up to 50 keys) via local browser WebCrypto.",
				"featuresHeading": "Key Advantages Over Basic 2FA Tools",
				"features": [
					"100% local WebCrypto HMAC-SHA1 calculation; secrets never leave your browser",
					"Single key, otpauth:// URI, and batch multi-account import in one screen",
					"Handles spaces, dashes, and mixed case for up to 50 live TOTP cards",
					"30-second countdown bar and one-click copy for operations teams"
				],
				"stepsHeading": "How to Generate TOTP Codes Offline",
				"steps": [
					"Switch between Single Key and Batch Multi-Account mode and paste your Base32 secret or Label|Secret lines.",
					"Read the synchronized 6-digit RFC 6238 code computed directly inside browser memory.",
					"Click Copy on any account card. Pair multi-account logins with isolated browser profiles to avoid repeated challenges."
				],
				"sections": [
					{
						"heading": "Why Local-Only 2FA Matters",
						"body": "A Base32 2FA seed acts as a permanent second-factor key. Never paste seeds into sites that transmit them to a backend. This tool runs purely inside your browser via WebCrypto and works offline once loaded."
					}
				],
				"faqHeading": "Frequently Asked Questions",
				"faq": [
					{
						"question": "Are my 2FA secrets uploaded anywhere?",
						"answer": "No. Decoding and HMAC-SHA1 signing execute purely inside your browser using window.crypto.subtle with zero server requests."
					},
					{
						"question": "Why would a generated 6-digit code fail?",
						"answer": "TOTP depends on accurate system clock time. Enable automatic date and time sync on your device if codes are off by one 30-second step."
					},
					{
						"question": "Can I view multiple accounts at once?",
						"answer": "Yes. Open the Batch Multi-Account tab and paste one account per line using Label|Secret to track up to 50 live codes side by side."
					},
					{
						"question": "How can I verify my 2FA clock offset via CLI?",
						"answer": "Run date -u on Linux/macOS (or w32tm /query /status on Windows) and confirm your system UTC time matches network time within 5 seconds so 30-second TOTP codes validate cleanly."
					},
					{
						"question": "Is this 2FA authenticator online tool really free and offline-safe?",
						answer: "Yes. This free online 2FA authenticator requires no signup, stores no keys, and continues generating 6-digit TOTP codes locally via browser WebCrypto even after you disconnect from the internet."
					}
				],
				"relatedHeading": "Related Tools and Guides",
				"cta": {
					"badge": "Profile Isolation",
					"badgeRisk": "Multi-Account Tip",
					"titleNormal": "Keep logged-in sessions stable with fewer 2FA prompts",
					"titleRisk": "Managing multiple 2FA accounts? Isolate every profile",
					"bodyNormal": "EasyBR isolates cookies, proxy IPs, and browser fingerprints locally per account with 5 permanent free profiles.",
					"bodyRisk": "Logging into multiple 2FA accounts inside one browser often triggers verification loops. Start with 5 permanent free profiles in EasyBR.",
					"primaryLabel": "Get 5 Free Profiles",
					"secondaryLabel": "Compare 36 Browsers",
					"disclosure": "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			"ja": {
				"name": "2FA オフライン認証",
				"title": "無料 2FA ライブ＆一括 TOTP コード生成ツール",
				"eyebrow": "ローカル WebCrypto · 送信なし",
				"h1": "無料 2FA ライブ＆一括 TOTP コード生成ツール",
				"shortDesc": "ブラウザ内の WebCrypto で6桁の RFC 6238 コードを一括生成。サーバー送信ゼロ。",
				"description": "無料の 2FA オフライン生成ツール。Base32 シークレットや otpauth:// URI、複数アカウント一括リストをローカル処理して6桁 TOTP コードを生成します。",
				"featuresHeading": "主な特長",
				"features": [
					"100% ローカル WebCrypto HMAC-SHA1 計算で秘密鍵を外部送信しません",
					"単一キー・otpauth:// URI・最大50件の一括アカウントモードに対応",
					"スペース・ハイフン・大文字小文字を自動正規化",
					"30秒カウントダウンとワンクリックコピー機能"
				],
				"stepsHeading": "使い方",
				"steps": [
					"単一キーまたは一括マルチアカウントに Base32 キーを入力します。",
					"ブラウザ内で即時計算された6桁コードを確認します。",
					"コピーボタンで取得し、複数アカウントは独立プロファイルで管理してください。"
				],
				"sections": [
					{
						"heading": "ローカル処理が安全な理由",
						"body": "2FA シークレットは恒久的な二要素認証鍵です。本ツールはサーバーへ一切送信せずブラウザメモリ内のみで動作します。"
					}
				],
				"faqHeading": "よくある質問",
				"faq": [
					{
						"question": "キーはサーバーに保存されますか？",
						"answer": "いいえ。すべてブラウザ内の WebCrypto API で完結し、外部送信はゼロです。"
					},
					{
						"question": "コードが一致しない場合は？",
						"answer": "端末の時刻同期を確認してください。30秒以上ずれると認証に失敗します。"
					}
				],
				"relatedHeading": "関連ツールとガイド",
				"cta": {
					"badge": "環境分離",
					"badgeRisk": "マルチアカウント注意",
					"titleNormal": "独立プロファイルで 2FA 再認証を減らす",
					"titleRisk": "複数の 2FA アカウントを管理中ですか？",
					"bodyNormal": "EasyBR は Cookie・プロキシ・指紋をローカルで完全分離。5プロファイル永久無料。",
					"bodyRisk": "同一ブラウザでの複数ログインは確認ループを招きます。EasyBR で5プロファイル無料開始。",
					"primaryLabel": "5つの無料環境を取得",
					"secondaryLabel": "36製品を比較",
					"disclosure": "開示: EasyBR は BrowserHub の関連製品です。"
				}
			},
			"ko": {
				"name": "2FA 오프라인 인증기",
				"title": "무료 2FA 라이브 및 일괄 TOTP 코드 생성기",
				"eyebrow": "로컬 WebCrypto · 업로드 없음",
				"h1": "무료 2FA 라이브 및 일괄 TOTP 생성기",
				"shortDesc": "브라우저 로컬 WebCrypto 로 6자리 RFC 6238 코드를 생성하며 일괄 멀티 계정을 지원합니다.",
				"description": "무료 오프라인 2FA 인증 도구. Base32 키, otpauth:// URI, 최대 50개 일괄 계정 목록을 서버 전송 없이 브라우저에서 즉시 계산합니다.",
				"featuresHeading": "핵심 기능",
				"features": [
					"100% 로컬 WebCrypto HMAC-SHA1 계산으로 키 유출 방지",
					"단일 키 및 일괄 멀티 계정 모드 지원 (최대 50개)",
					"공백·하이픈·대소문자 자동 정리",
					"30초 카운트다운 및 원클릭 복사"
				],
				"stepsHeading": "사용 방법",
				"steps": [
					"단일 또는 일괄 탭에 Base32 시크릿(라벨|시크릿)을 붙여넣습니다.",
					"즉시 계산되는 6자리 TOTP 코드를 확인합니다.",
					"복사 후 계정별 독립 브라우저 프로필에서 안전하게 로그인하세요."
				],
				"sections": [
					{
						"heading": "로컬 전용 계산의 중요성",
						"body": "2FA 시크릿은 영구적인 보안 키입니다. 본 도구는 외부 요청 없이 브라우저 메모리에서만 동작합니다."
					}
				],
				"faqHeading": "자주 묻는 질문",
				"faq": [
					{
						"question": "시크릿이 서버로 전송되나요?",
						"answer": "전혀 전송되지 않습니다. 모든 연산은 window.crypto.subtle 로 로컬에서만 수행됩니다."
					},
					{
						"question": "코드가 틀리다고 나오면 어떻게 하나요?",
						"answer": "기기 시계가 자동 시간 동기화로 설정되어 있는지 확인해 주세요."
					}
				],
				"relatedHeading": "관련 도구 및 가이드",
				"cta": {
					"badge": "프로필 격리",
					"badgeRisk": "멀티 계정 안내",
					"titleNormal": "독립 프로필로 2FA 재인증 최소화",
					"titleRisk": "여러 2FA 계정을 운영 중인가요?",
					"bodyNormal": "EasyBR 은 계정별 쿠키·프록시·지문을 로컬 격리합니다. 5개 프로필 영구 무료.",
					"bodyRisk": "한 브라우저에서 여러 계정을 전환하면 보안 확인이 반복됩니다. EasyBR 무료 5개 프로필로 분리하세요.",
					"primaryLabel": "무료 프로필 5개 받기",
					"secondaryLabel": "36개 브라우저 비교",
					"disclosure": "고지: EasyBR 은 BrowserHub 의 관련 제품입니다."
				}
			},
			"es": {
				"name": "Autenticador 2FA en lote",
				"title": "Generador 2FA Live y TOTP por lotes gratis (Offline)",
				"eyebrow": "WebCrypto local · Sin subidas",
				"h1": "Generador 2FA Live y TOTP por lotes offline",
				"shortDesc": "Calcula códigos RFC 6238 de 6 dígitos localmente con soporte individual y por lotes.",
				"description": "Herramienta gratuita 2FA offline con WebCrypto HMAC-SHA1. Pega claves Base32, enlaces otpauth:// o listas multicuenta sin subir datos a ningún servidor.",
				"featuresHeading": "Ventajas clave",
				"features": [
					"Cálculo 100% local con WebCrypto HMAC-SHA1 sin enviar secretos",
					"Modo individual, otpauth:// y lote de hasta 50 cuentas simultáneas",
					"Normaliza espacios, guiones y mayúsculas automáticamente",
					"Cuenta regresiva de 30 segundos y copia en un clic"
				],
				"stepsHeading": "Cómo usarlo",
				"steps": [
					"Elige modo clave única o lote y pega tus claves Base32 (Etiqueta|Secreto).",
					"Consulta el código TOTP de 6 dígitos generado en memoria local.",
					"Copia el código y usa perfiles aislados para gestionar varias cuentas."
				],
				"sections": [
					{
						"heading": "Por qué calcular 2FA solo en local",
						"body": "Una semilla 2FA equivale a la llave permanente de acceso. Esta herramienta funciona sin conexión una vez cargada."
					}
				],
				"faqHeading": "Preguntas frecuentes",
				"faq": [
					{
						"question": "¿Se suben mis claves a algún servidor?",
						"answer": "No. Todo el cálculo ocurre en la memoria del navegador mediante WebCrypto."
					},
					{
						"question": "¿Por qué falla un código generado?",
						"answer": "Revisa que el reloj del dispositivo esté sincronizado automáticamente."
					}
				],
				"relatedHeading": "Herramientas y guías relacionadas",
				"cta": {
					"badge": "Aislamiento local",
					"badgeRisk": "Aviso multicuenta",
					"titleNormal": "Reduce verificaciones 2FA repetidas con perfiles aislados",
					"titleRisk": "¿Gestionas varias cuentas 2FA? Aísla cada perfil",
					"bodyNormal": "EasyBR separa cookies, proxies y huellas por cuenta. 5 perfiles gratis para siempre.",
					"bodyRisk": "Alternar varias cuentas en un solo navegador dispara bloqueos. Empieza gratis en EasyBR.",
					"primaryLabel": "Obtener 5 perfiles gratis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			"pt": {
				"name": "Autenticador 2FA em lote",
				"title": "Gerador 2FA Live e TOTP em lote grátis (Offline)",
				"eyebrow": "WebCrypto local · Sem envio",
				"h1": "Gerador 2FA Live e TOTP em lote offline",
				"shortDesc": "Gere códigos RFC 6238 de 6 dígitos localmente em modo individual ou lote multiconta.",
				"description": "Ferramenta gratuita de autenticação 2FA offline com WebCrypto HMAC-SHA1. Cole chaves Base32, URIs otpauth:// ou listas em lote sem enviar dados.",
				"featuresHeading": "Principais diferenciais",
				"features": [
					"Cálculo 100% local via WebCrypto HMAC-SHA1 sem envio ao servidor",
					"Modo único, otpauth:// e lote com até 50 contas simultâneas",
					"Ignora espaços e hífens automaticamente",
					"Contagem regressiva de 30s e cópia rápida em um clique"
				],
				"stepsHeading": "Como usar",
				"steps": [
					"Cole sua chave Base32 ou linhas no formato Rótulo|Segredo.",
					"Veja os códigos de 6 dígitos gerados instantaneamente no navegador.",
					"Clique em copiar e mantenha cada conta em um perfil isolado."
				],
				"sections": [
					{
						"heading": "Por que usar 2FA apenas offline",
						"body": "Uma chave Base32 é permanente. Este utilitário roda inteiramente na memória do navegador."
					}
				],
				"faqHeading": "Perguntas frequentes",
				"faq": [
					{
						"question": "Meus segredos são enviados para algum servidor?",
						"answer": "Não. Todo o processo ocorre localmente via window.crypto.subtle."
					},
					{
						"question": "Por que o código pode dar erro?",
						"answer": "Verifique se a data e hora do aparelho estão em sincronização automática."
					}
				],
				"relatedHeading": "Ferramentas e guias relacionados",
				"cta": {
					"badge": "Isolamento local",
					"badgeRisk": "Dica multiconta",
					"titleNormal": "Mantenha sessões logadas com menos pedidos de 2FA",
					"titleRisk": "Gerencia várias contas 2FA? Isole cada ambiente",
					"bodyNormal": "EasyBR separa cookies, proxies e fingerprints por conta. 5 perfis grátis para sempre.",
					"bodyRisk": "Trocar contas no mesmo navegador gera bloqueios. Teste 5 perfis grátis no EasyBR.",
					"primaryLabel": "Obter 5 perfis grátis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			"ru": {
				"name": "Офлайн 2FA генератор",
				"title": "Бесплатный 2FA Live и пакетный TOTP генератор",
				"eyebrow": "Локальный WebCrypto · Без отправки",
				"h1": "Бесплатный 2FA Live и пакетный TOTP генератор",
				"shortDesc": "Локальный расчёт 6-значных кодов RFC 6238 для одного или сразу 50 аккаунтов.",
				"description": "Бесплатный офлайн-инструмент 2FA на базе браузерного WebCrypto HMAC-SHA1. Поддержка Base32, otpauth:// и пакетного ввода без отправки на сервер.",
				"featuresHeading": "Преимущества",
				"features": [
					"100% локальное вычисление WebCrypto HMAC-SHA1 без утечки ключей",
					"Режим одного ключа, otpauth:// и пакет до 50 аккаунтов",
					"Автоматическая очистка пробелов, дефисов и регистра",
					"Таймер 30 секунд и копирование в один клик"
				],
				"stepsHeading": "Как пользоваться",
				"steps": [
					"Вставьте Base32 ключ или строки Метка|Секрет.",
					"Получите синхронизированный 6-значный TOTP код в браузере.",
					"Копируйте коды и используйте изолированные профили для каждого аккаунта."
				],
				"sections": [
					{
						"heading": "Зачем нужен офлайн-генератор 2FA",
						"body": "Секрет 2FA — это постоянный ключ доступа. Инструмент работает полностью в памяти браузера."
					}
				],
				"faqHeading": "Частые вопросы",
				"faq": [
					{
						"question": "Отправляются ли ключи на сервер?",
						"answer": "Нет. Все вычисления выполняются локально через window.crypto.subtle."
					},
					{
						"question": "Почему код может не подойти?",
						"answer": "Проверьте автоматическую синхронизацию времени на устройстве."
					}
				],
				"relatedHeading": "Связанные инструменты",
				"cta": {
					"badge": "Изоляция профилей",
					"badgeRisk": "Совет для мультиаккаунтов",
					"titleNormal": "Меньше повторных запросов 2FA в изолированных профилях",
					"titleRisk": "Ведёте несколько 2FA аккаунтов? Изолируйте каждый",
					"bodyNormal": "EasyBR разделяет cookies, прокси и отпечатки локально. 5 профилей бесплатно навсегда.",
					"bodyRisk": "Вход в несколько аккаунтов из одного браузера вызывает проверки. Начните с 5 бесплатных профилей EasyBR.",
					"primaryLabel": "Получить 5 бесплатных профилей",
					"secondaryLabel": "Сравнить 36 браузеров",
					"disclosure": "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		"slug": "dns-leak-test",
		"categorySlug": "network-testing",
		"updatedAt": "2027-01-02",
		"relatedToolSlugs": [
			"dnsleaktest",
			"browserleaks",
			"proxydetect"
		],
		"relatedGuideSlugs": [
			"dns-leak-test-browser-proxy",
			"webrtc-leak-check",
			"configure-socks5-proxy"
		],
		"relatedFingerprintSlugs": [
			"dns",
			"webrtc",
			"timezone"
		],
		"keywords": [
			"dns leak test",
			"check for dns leaks",
			"dns leak detector",
			"ipv6 dns leak test",
			"what is dns leak",
			"vpn dns leak",
			"dns泄漏检测",
			"dns泄露",
			"socks5 dns leak"
		],
		"copy": {
			"zh-cn": {
				"name": "DNS 泄漏与时区检测",
				"title": "DNS 泄漏检测与 IPv6 排查工具",
				"eyebrow": "实时探测 · 11 套离线库",
				"h1": "DNSLeakTest & BrowserLeaks DNS 免费替代（IPv6 + SOCKS5 参数）",
				"shortDesc": "联动 /fpapi/ 实时核查出口 IP、ASN 属性、IP 时区与浏览器语言一致性，检测 WebRTC IPv4/IPv6 并生成加固命令。",
				"description": "免费 DNSLeakTest 与 BrowserLeaks DNS 替代工具：检查出口 IP、机房/住宅 ASN、时区语言错配与 IPv6 泄漏，附 Chrome socks5h:// 强制远程解析参数。",
				"featuresHeading": "核心排查维度",
				"features": [
					"实时调用 11 套离线库识别出口 IP、国家城市与 ASN 机房/住宅类型",
					"自动对比 IP 时区与浏览器 Intl 时区、出口国家与语言头是否一致",
					"并发触发 WebRTC IPv4 / IPv6 STUN 探测，排查真实公网 IP 是否绕过代理暴露",
					"内置 Chrome 启动参数、curl socks5h://、Playwright 与跨系统 Flush DNS 命令"
				],
				"stepsHeading": "如何使用本工具排查 DNS 泄漏",
				"steps": [
					"打开本页即可自动完成出口 IP、HTTP/TLS 与时区语言核查。",
					"重点查看三张状态卡：出现黄色或红色告警代表存在地域错配或 IPv4/IPv6 公网泄漏。",
					"切换下方命令标签页复制 Chrome、curl socks5h://、Playwright 或本地刷新 DNS 命令复测。"
				],
				"sections": [
					{
						"heading": "什么是 DNS 泄漏与 IPv6 双栈暴露风险？",
						"body": "当你连接代理或 VPN 后，如果操作系统或浏览器仍把域名解析请求发往本地运营商 DNS（ISP Resolver），或双栈网络通过未代理的 IPv6 / WebRTC 暴露真实地址，就会形成 DNS 或双栈泄漏。网站把 HTTP 出口、时区与语言交叉比对时，很容易识别出环境异常。"
					},
					{
						"heading": "SOCKS5、socks5h:// 与 Chrome DoH 该怎么配？",
						"body": "在 curl 或脚本中使用 `socks5://` 时域名默认仍在本地解析，改用 `socks5h://`（或 `--socks5-hostname`）才会把解析交给远端代理。Chromium 启动时配合 `--host-resolver-rules` 与 `--disable-features=DnsOverHttpsUpgrade`，可防止浏览器私自绕过代理走本地 DoH。"
					}
				],
				"faqHeading": "常见问题",
				"faq": [
					{
						"question": "什么是 DNS 泄漏？",
						"answer": "DNS 泄漏是指流量虽然走了代理或 VPN，但域名查询仍直接发给本地宽带运营商 DNS，从而暴露你的真实地区或访问目标。"
					},
					{
						"question": "IPv6 网络也会造成代理或 WebRTC 泄漏吗？",
						"answer": "会。不少本地宽带默认开启 IPv6 双栈，若代理只接管了 IPv4，浏览器仍可能通过 WebRTC 或直连 IPv6 暴露真实地址。本页会自动检测公网 IPv6 候选。"
					},
					{
						"question": "VPN 浏览器插件出现 DNS 泄漏怎么排查？",
						"answer": "先关闭浏览器内置的「安全 DNS / DoH」，再在本页对照出口 IP 国家、时区、语言及 WebRTC IPv4/IPv6 候选是否仍停留在本地地区。"
					},
					{
						"question": "使用 SOCKS5 代理怎么防止本地 DNS 泄漏？",
						"answer": "在 Chromium 启动参数中加入 --host-resolver-rules 强制关闭本地解析，或在 curl/脚本中改用 socks5h:// 协议头让域名解析在代理服务器端完成。"
					},
					{
						"question": "IP 时区和系统时区不一致会被封号吗？",
						"answer": "跨境电商、广告和社媒平台会把时区与 IP 归属错配当作高风险信号。建议每个独立环境按代理所在城市自动对齐时区和语言。"
					}
				],
				"relatedHeading": "相关工具与教程",
				"cta": {
					"badge": "环境自动对齐",
					"badgeRisk": "检测到错配/泄漏风险",
					"titleNormal": "每个账号自动对齐代理 IP、DNS、时区与语言",
					"titleRisk": "发现代理/时区/WebRTC 异常？立即用独立环境隔离",
					"bodyNormal": "EasyBR 支持原生 SOCKS5 远程解析与按代理自动匹配时区语言，注册永久免费 5 个独立环境。",
					"bodyRisk": "手工改参数极易遗漏。EasyBR 自动对齐 DNS、WebRTC 与时区语言，免费提供 5 个永久隔离环境。",
					"primaryLabel": "领取 5 个免费独立环境",
					"secondaryLabel": "对比 36 款指纹浏览器",
					"disclosure": "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			"en": {
				"name": "DNS Leak Test",
				"title": "DNSLeakTest & BrowserLeaks DNS Free Alt",
				"eyebrow": "Live /fpapi/ · 11 Databases",
				"h1": "DNSLeakTest & BrowserLeaks DNS Free Alternative — IPv6 + SOCKS5 Flags",
				"shortDesc": "Check for DNS leaks, exit IP/ASN, timezone parity, and WebRTC IPv4/IPv6 candidates with copy-ready SOCKS5h recipes.",
				"description": "Free DNSLeakTest and BrowserLeaks DNS alternative — instant exit IP, IPv6 WebRTC exposure, timezone parity, and copy-ready Chrome SOCKS5h flags. No login.",
				"featuresHeading": "What This Test Checks",
				"features": [
					"Live exit IP, country/city, and residential vs datacenter ASN via 11 offline DBs",
					"Automatic IP timezone vs browser Intl timezone mismatch detection",
					"Exit country vs Accept-Language / navigator.languages check",
					"Parallel WebRTC IPv4/IPv6 STUN probe plus Chrome, curl socks5h://, Playwright & flush-DNS recipes"
				],
				"stepsHeading": "How to Check for DNS Leaks",
				"steps": [
					"Let the automatic scan fetch your exit IP, HTTP/TLS version, and local WebRTC IPv4/IPv6 candidates.",
					"Inspect the three consistency cards for amber or red mismatch warnings.",
					"Switch recipe tabs to copy Chrome flags, curl socks5h://, Playwright args, or OS DNS flush commands."
				],
				"sections": [
					{
						"heading": "What Is a DNS Leak & IPv6 Dual-Stack Risk?",
						"body": "A DNS leak happens when your browser or OS sends domain lookups to your local ISP resolver instead of routing them through your proxy or VPN. Dual-stack IPv6 networks can expose a real public address even when IPv4 traffic is proxied—this tool checks both IPv4 and IPv6 WebRTC candidates alongside timezone and language parity."
					},
					{
						"heading": "SOCKS5 vs socks5h:// vs Chrome DoH",
						"body": "In curl and automation libraries, `socks5://` still resolves hostnames locally by default; switch to `socks5h://` (or `--socks5-hostname`) so DNS runs on the proxy server. In Chromium, pair `--host-resolver-rules` with `--disable-features=DnsOverHttpsUpgrade` so built-in DoH does not bypass your proxy."
					}
				],
				"faqHeading": "Frequently Asked Questions",
				"faq": [
					{
						"question": "What is a DNS leak?",
						"answer": "A DNS leak occurs when HTTP traffic routes through a proxy or VPN while DNS queries still go directly to your local ISP resolver, revealing your real region and requested domains."
					},
					{
						"question": "How do I test for an IPv6 DNS or WebRTC leak?",
						"answer": "This detector inspects both public IPv4 and public IPv6 WebRTC ICE candidates (skipping .local mDNS and private ranges). If an IPv6 address differs from your proxy exit IP, disable IPv6 leaking or enforce disable_non_proxied_udp."
					},
					{
						"question": "Why do VPN Chrome extensions sometimes leak DNS?",
						"answer": "Browser-level extensions can be bypassed by Chromium Secure DNS (DoH) or background system requests. Verify both your browser timezone/language cards and WebRTC candidates after changing extension settings."
					},
					{
						"question": "How do I prevent DNS leaks with SOCKS5 in Chrome?",
						"answer": "Pass --host-resolver-rules to disable local resolution and use socks5h:// in curl or automation scripts so hostnames resolve on the proxy server."
					},
					{
						"question": "Does a timezone mismatch really matter?",
						"answer": "Yes. Ecommerce, ads, and social platforms treat an IP in one timezone paired with a browser in another as a strong anomaly signal."
					}
				],
				"relatedHeading": "Related Tools and Guides",
				"cta": {
					"badge": "Auto-Aligned Profiles",
					"badgeRisk": "Leak or Mismatch Detected",
					"titleNormal": "Auto-align DNS, timezone, language, and proxy per profile",
					"titleRisk": "Fix proxy, timezone, or WebRTC mismatches automatically",
					"bodyNormal": "EasyBR aligns remote DNS, WebRTC policy, timezone, and language to every proxy IP with 5 permanent free profiles.",
					"bodyRisk": "Manual flags are easy to miss. Use EasyBR to auto-align DNS and locale per account with 5 permanent free profiles.",
					"primaryLabel": "Get 5 Free Profiles",
					"secondaryLabel": "Compare 36 Browsers",
					"disclosure": "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			"ja": {
				"name": "DNS リークテスト",
				"title": "無料 DNS リーク検出＆タイムゾーン整合性チェック",
				"eyebrow": "リアルタイム診断 · 11 DB",
				"h1": "無料 DNS リーク検出＆プロキシ整合性チェック",
				"shortDesc": "出口 IP・ASN・タイムゾーン・言語・WebRTC を一括診断し、Chrome 防止フラグを生成。",
				"description": "無料の DNS リークテスト。出口 IP、住宅/DC 回線判定、タイムゾーン・言語の不一致、WebRTC 漏洩を即時確認できます。",
				"featuresHeading": "主なチェック項目",
				"features": [
					"11個のオフライン DB による出口 IP / ASN 判定",
					"IP タイムゾーンとブラウザ時刻の整合確認",
					"WebRTC STUN 候補の漏洩チェック",
					"Chrome DNS リーク防止フラグのワンクリックコピー"
				],
				"stepsHeading": "使い方",
				"steps": [
					"ページを開くと自動で診断が実行されます。",
					"3つの整合性カードで警告を確認します。",
					"必要に応じて防止フラグをコピーまたは分離プロファイルを利用します。"
				],
				"sections": [
					{
						"heading": "クリーンなプロキシでも検出される理由",
						"body": "IP 自体が正常でも、DNS 出口・タイムゾーン・言語がローカルと食い違うと高リスク判定になります。"
					}
				],
				"faqHeading": "よくある質問",
				"faq": [
					{
						"question": "SOCKS5 で DNS リークを防ぐには？",
						"answer": "--host-resolver-rules でローカル解決を無効化するか、socks5h:// を使用してください。"
					}
				],
				"relatedHeading": "関連ツール",
				"cta": {
					"badge": "自動整合",
					"badgeRisk": "不一致を検出",
					"titleNormal": "プロキシに合わせて DNS とタイムゾーンを自動統一",
					"titleRisk": "環境不一致が検出されました",
					"bodyNormal": "EasyBR は 5 つの独立プロファイルを永久無料で提供します。",
					"bodyRisk": "手動設定の漏れを防ぐため、EasyBR の自動整合をお試しください。",
					"primaryLabel": "5つの無料環境を取得",
					"secondaryLabel": "36製品を比較",
					"disclosure": "開示: EasyBR は BrowserHub の関連製品です。"
				}
			},
			"ko": {
				"name": "DNS 유출 테스트",
				"title": "무료 DNS 유출 검사 및 시간대 일치 확인",
				"eyebrow": "실시간 진단 · 11개 DB",
				"h1": "무료 DNS 유출 검사 및 프록시 일치 확인",
				"shortDesc": "출구 IP, ASN, 시간대/언어 일치 및 WebRTC 후보를 즉시 확인하고 Chrome 방지 플래그를 제공합니다.",
				"description": "무료 DNS 유출 테스트 도구. 프록시 사용 시 시간대 불일치, 데이터센터 여부, WebRTC 공인 IP 노출을 한 번에 점검합니다.",
				"featuresHeading": "주요 점검 항목",
				"features": [
					"11개 오프라인 DB 기반 출구 IP / ASN 판별",
					"IP 시간대 vs 브라우저 시간대 비교",
					"WebRTC STUN 후보 유출 확인",
					"Chrome DNS 유출 방지 플래그 복사"
				],
				"stepsHeading": "사용 방법",
				"steps": [
					"페이지 접속 시 자동으로 검사가 실행됩니다.",
					"경고 카드에서 시간대/언어/WebRTC 불일치를 확인합니다.",
					"플래그를 복사하거나 독립 프로필에서 자동 정렬합니다."
				],
				"sections": [
					{
						"heading": "정상 프록시가 차단되는 이유",
						"body": "IP 가 깨끗해도 DNS·시간대·언어가 서로 다르면 이상 신호로 감지됩니다."
					}
				],
				"faqHeading": "자주 묻는 질문",
				"faq": [
					{
						"question": "SOCKS5 DNS 유출은 어떻게 막나요?",
						"answer": "--host-resolver-rules 플래그를 사용하거나 socks5h:// 스킴을 사용하세요."
					}
				],
				"relatedHeading": "관련 도구",
				"cta": {
					"badge": "자동 정렬",
					"badgeRisk": "불일치 감지됨",
					"titleNormal": "프록시 IP 에 맞춰 DNS·시간대·언어 자동 정렬",
					"titleRisk": "프록시/시간대 불일치가 감지되었습니다",
					"bodyNormal": "EasyBR 은 5개 독립 프로필을 영구 무료 제공합니다.",
					"bodyRisk": "수동 설정 누락 없이 EasyBR 로 자동 정렬해 보세요.",
					"primaryLabel": "무료 프로필 5개 받기",
					"secondaryLabel": "36개 브라우저 비교",
					"disclosure": "고지: EasyBR 은 BrowserHub 의 관련 제품입니다."
				}
			},
			"es": {
				"name": "Test de fuga DNS",
				"title": "Test de fuga DNS gratis y verificación de zona horaria",
				"eyebrow": "Diagnóstico en vivo · 11 BD",
				"h1": "Test de fuga DNS y consistencia de proxy",
				"shortDesc": "Comprueba IP de salida, ASN, zona horaria, idioma y WebRTC con flags para Chrome.",
				"description": "Verifica fugas DNS, desajustes de zona horaria e idioma y candidatos WebRTC en tiempo real. Incluye parámetros Chromium para proxies SOCKS5.",
				"featuresHeading": "Qué analiza",
				"features": [
					"IP de salida y tipo de red con 11 bases locales",
					"Comparación de zona horaria IP vs navegador",
					"Chequeo de país de salida vs idioma",
					"Flags Chromium anti-fuga DNS listos para copiar"
				],
				"stepsHeading": "Cómo usarlo",
				"steps": [
					"El análisis se ejecuta automáticamente al abrir la página.",
					"Revisa las alertas en las tarjetas de consistencia.",
					"Copia los parámetros o usa perfiles aislados con DNS remoto."
				],
				"sections": [
					{
						"heading": "Por qué se detecta un proxy limpio",
						"body": "Los sistemas antifraude cruzan IP, DNS, WebRTC, zona horaria e idioma. Un solo desajuste delata el proxy."
					}
				],
				"faqHeading": "Preguntas frecuentes",
				"faq": [
					{
						"question": "¿Cómo evitar fugas DNS con SOCKS5?",
						"answer": "Usa --host-resolver-rules o socks5h:// para resolver DNS en el servidor proxy."
					}
				],
				"relatedHeading": "Herramientas relacionadas",
				"cta": {
					"badge": "Perfiles alineados",
					"badgeRisk": "Riesgo detectado",
					"titleNormal": "Alinea DNS, zona horaria e idioma automáticamente",
					"titleRisk": "Desajuste detectado en tu entorno",
					"bodyNormal": "EasyBR ofrece 5 perfiles aislados gratis para siempre.",
					"bodyRisk": "Corrige fugas automáticamente con 5 perfiles gratis en EasyBR.",
					"primaryLabel": "Obtener 5 perfiles gratis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			"pt": {
				"name": "Teste de vazamento DNS",
				"title": "Teste de vazamento DNS grátis e checagem de fuso",
				"eyebrow": "Diagnóstico ao vivo · 11 BD",
				"h1": "Teste de vazamento DNS e consistência de proxy",
				"shortDesc": "Verifique IP de saída, ASN, fuso horário, idioma e WebRTC com flags para Chrome.",
				"description": "Ferramenta gratuita para detectar vazamento DNS, divergência de fuso/idioma e exposição WebRTC. Inclui flags Chromium para SOCKS5.",
				"featuresHeading": "O que é verificado",
				"features": [
					"IP de saída e ASN via 11 bases offline",
					"Comparação de fuso horário IP vs navegador",
					"Verificação de país vs idioma",
					"Flags Chromium anti-vazamento DNS prontos para copiar"
				],
				"stepsHeading": "Como usar",
				"steps": [
					"A varredura inicia automaticamente ao abrir a página.",
					"Confira os alertas nos três cartões de consistência.",
					"Copie os parâmetros ou utilize perfis isolados."
				],
				"sections": [
					{
						"heading": "Por que proxies limpos ainda disparam alertas",
						"body": "Sistemas antifraude cruzam IP, DNS, WebRTC e fuso horário. Qualquer divergência gera sinal de risco."
					}
				],
				"faqHeading": "Perguntas frequentes",
				"faq": [
					{
						"question": "Como evitar vazamento DNS no SOCKS5?",
						"answer": "Use --host-resolver-rules ou socks5h:// para resolver domínios no proxy."
					}
				],
				"relatedHeading": "Ferramentas relacionadas",
				"cta": {
					"badge": "Perfis alinhados",
					"badgeRisk": "Risco detectado",
					"titleNormal": "Alinhe DNS, fuso e idioma automaticamente",
					"titleRisk": "Divergência detectada no ambiente",
					"bodyNormal": "EasyBR oferece 5 perfis isolados grátis para sempre.",
					"bodyRisk": "Evite erros manuais com 5 perfis grátis no EasyBR.",
					"primaryLabel": "Obter 5 perfis grátis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			"ru": {
				"name": "Тест утечки DNS",
				"title": "Бесплатный тест утечки DNS и проверка часового пояса",
				"eyebrow": "Онлайн-проверка · 11 баз",
				"h1": "Тест утечки DNS и согласованности прокси",
				"shortDesc": "Проверка выходного IP, ASN, часового пояса, языка и WebRTC с флагами для Chrome.",
				"description": "Бесплатный тест утечки DNS: анализ выходного IP, несовпадений часового пояса и языка, проверка WebRTC и готовые флаги Chromium для SOCKS5.",
				"featuresHeading": "Что проверяется",
				"features": [
					"Выходной IP и тип сети по 11 локальным базам",
					"Сравнение часового пояса IP и браузера",
					"Соответствие страны выхода и языка",
					"Готовые флаги Chromium против утечки DNS"
				],
				"stepsHeading": "Как проверить",
				"steps": [
					"Дождитесь автоматического завершения проверки при открытии.",
					"Оцените три карточки согласованности.",
					"Скопируйте флаги или настройте изолированный профиль."
				],
				"sections": [
					{
						"heading": "Почему даже чистые прокси попадают под фильтры",
						"body": "Антифрод сверяет IP, DNS, WebRTC, часовой пояс и язык. Любое расхождение выдаёт прокси."
					}
				],
				"faqHeading": "Частые вопросы",
				"faq": [
					{
						"question": "Как убрать утечку DNS в SOCKS5?",
						"answer": "Используйте --host-resolver-rules или протокол socks5h://."
					}
				],
				"relatedHeading": "Связанные инструменты",
				"cta": {
					"badge": "Автонастройка",
					"badgeRisk": "Обнаружено расхождение",
					"titleNormal": "Автоматическое выравнивание DNS, пояса и языка",
					"titleRisk": "Обнаружен риск утечки или несовпадения",
					"bodyNormal": "EasyBR даёт 5 бесплатных изолированных профилей навсегда.",
					"bodyRisk": "Устраните расхождения автоматически в 5 бесплатных профилях EasyBR.",
					"primaryLabel": "Получить 5 бесплатных профилей",
					"secondaryLabel": "Сравнить 36 браузеров",
					"disclosure": "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		"slug": "whoer-alternative",
		"categorySlug": "fingerprint-detection",
		"updatedAt": "2027-01-02",
		"relatedToolSlugs": [
			"browserscan",
			"pixelscan",
			"browserleaks"
		],
		"relatedGuideSlugs": [
			"browser-fingerprint-testing-checklist",
			"browserleaks-vs-creepjs",
			"browser-timezone-language-check"
		],
		"relatedFingerprintSlugs": [
			"canvas",
			"webgl",
			"webrtc"
		],
		"keywords": [
			"whoer",
			"whoer net",
			"whoer alternative",
			"whoer ip",
			"whoer替代检测"
		],
		"copy": {
			"zh-cn": {
				"name": "Whoer 替代实时检测",
				"title": "Whoer 替代工具：免费 8 合 1 伪装度与指纹实时检测",
				"eyebrow": "免登录开箱即测 · 替代 Whoer",
				"h1": "Whoer 替代工具：免费 8 合 1 浏览器指纹实时检测",
				"shortDesc": "免排队、无广告干扰，打开即测伪装度总分、IP 纯净度、WebRTC、Canvas/WebGL 与跨线程一致性。",
				"description": "免费 Whoer 替代实时检测台：不仅给出 IP 与时区对比，更内置 11 套离线库 IP 风险评分、12 项反自动化护盾与 5 上下文跨线程一致性矩阵。",
				"featuresHeading": "相比传统 Whoer 的升级点",
				"features": [
					"无弹窗广告，打开即出五维伪装度评分环与扣分证据",
					"自带 11 套离线库 IP 评分与任意代理 IP 查验框",
					"同步检查 Worker / Iframe 跨线程指纹是否穿帮",
					"内置 JA4 / TLS 回显与本地 Cookie 互转等 8 大工作台模块"
				],
				"stepsHeading": "如何使用",
				"steps": [
					"打开页面等待自动完成 8 合 1 全面扫描。",
					"展开红色或黄色扣分项查看具体冲突字段与证据。",
					"切换顶部标签页深入排查 IP、反自动化或 WebRTC。"
				],
				"sections": [
					{
						"heading": "为什么很多 Whoer 100% 伪装度环境还是会被封？",
						"body": "传统伪装度只看 IP、时区和语言表面字段，忽略了 Worker 线程一致性、CDP 自动化痕迹和 TLS JA4 握手特征。本工作台直接把这几项盲区全部补齐。"
					}
				],
				"faqHeading": "常见问题",
				"faq": [
					{
						"question": "和 Whoer.net 相比哪个更全面？",
						"answer": "本工具免费包含 IP 纯净度多库核查、12 项 CreepJS/CDP 护盾与跨线程对比，更适合多账号与自动化环境深度排错。"
					},
					{
						"question": "为什么 Whoer 显示 100% 伪装度仍会触发验证？",
						"answer": "单一伪装度百分比主要看 IP、时区和语言表面字段，而现代风控会继续核查 TLS JA4 握手、Worker/Iframe 线程一致性以及代理是否为机房/广播 ASN。"
					},
					{
						"question": "JS 伪装插件和原生指纹浏览器得分有什么区别？",
						"answer": "JS 注入插件通常只覆盖主窗口对象，容易在 Web Worker 或 Function.prototype.toString() 检测中露馅；内核级隔离方案的跨上下文参数更一致。"
					},
					{
						"question": "测试结果会保存我的隐私数据吗？",
						"answer": "不会。浏览器指纹探测在本地内存运行，/fpapi/ 仅回显本次请求的网络元数据。"
					}
				],
				"relatedHeading": "相关检测工具与指南",
				"cta": {
					"badge": "原生隔离方案",
					"badgeRisk": "环境扣分提示",
					"titleNormal": "把指纹检测分稳定拉满的原生 Chromium 多开方案",
					"titleRisk": "发现冲突项？使用原生隔离环境一次性对齐",
					"bodyNormal": "EasyBR 提供双内核与自动时区语言对齐，新用户永久免费 5 个独立环境。",
					"bodyRisk": "靠插件改参数容易被跨线程穿帮。试试 EasyBR 的 5 个永久免费原生环境。",
					"primaryLabel": "领取 5 个免费独立环境",
					"secondaryLabel": "对比 36 款指纹浏览器",
					"disclosure": "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			"en": {
				"name": "Whoer Alternative Lab",
				"title": "Whoer Alternative: Live 8-in-1 Fingerprint Test",
				"eyebrow": "No Login · Whoer Alternative",
				"h1": "Whoer Alternative: Free Live 8-in-1 Anonymity Lab",
				"shortDesc": "Run live IP purity, WebRTC, timezone alignment, Canvas/WebGL, and Worker consistency checks with zero clutter.",
				"description": "A faster, deeper Whoer.net alternative. Instantly inspect your browser anonymity score, 11-DB IP purity, 12 anti-bot shields, and cross-context Worker isolation.",
				"featuresHeading": "Beyond Basic Anonymity Percentage",
				"features": [
					"5-dimension live score ring with exact deduction evidence",
					"11-database IP risk lookup supporting manual proxy IP checks",
					"Window vs Worker vs Iframe consistency matrix",
					"8-in-1 tabs covering WebRTC, Fonts, Proxy /24, Cookies, and JA4"
				],
				"stepsHeading": "How to Test Your Setup",
				"steps": [
					"Let the automatic scan finish across network, browser, and hardware signals.",
					"Review any amber or red deductions to pinpoint conflicts.",
					"Switch tabs to inspect IP purity, anti-bot shields, or TLS headers."
				],
				"sections": [
					{
						"heading": "Why 100% on Legacy Checkers Still Fails",
						"body": "Simple anonymity scores only verify surface IP and timezone headers. Modern antifraud compares Web Workers, iframes, CDP traces, and TLS JA4 handshakes—all visible right here."
					}
				],
				"faqHeading": "Frequently Asked Questions",
				"faq": [
					{
						"question": "Is this Whoer alternative free?",
						"answer": "Yes. Every lab module runs live for free with no registration required."
					},
					{
						"question": "Why does it check Workers and iframes?",
						"answer": "JS-only spoofing extensions frequently patch window while leaking real values inside Web Workers or sandboxed iframes."
					},
					{
						"question": "Why can a 100% anonymity score still trigger challenges?",
						"answer": "Surface percentages miss TLS JA4 downgrades, hosting/broadcast ASNs, and prototype tampering. Checking all 8 tabs exposes the exact layer leaking."
					},
					{
						"question": "Does this Whoer alternative store my IP or fingerprint?",
						"answer": "No. Browser probes run in local memory and /fpapi/ returns no-store echo metadata without building a tracking history."
					}
				],
				"relatedHeading": "Related Tools and Guides",
				"cta": {
					"badge": "Native Isolation",
					"badgeRisk": "Fix Conflicts",
					"titleNormal": "Need clean, consistent scores across every account?",
					"titleRisk": "Detected inconsistencies? Move to native isolated profiles",
					"bodyNormal": "EasyBR ships native Chromium profiles with automatic timezone, language, and proxy alignment—5 free forever.",
					"bodyRisk": "Skip brittle JS spoofers. Get 5 permanent free native profiles in EasyBR.",
					"primaryLabel": "Get 5 Free Profiles",
					"secondaryLabel": "Compare 36 Browsers",
					"disclosure": "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			"ja": {
				"name": "Whoer 代替ライブ診断",
				"title": "Whoer 代替ツール：無料 8-in-1 指紋・IP 診断",
				"eyebrow": "ログイン不要 · Whoer 代替",
				"h1": "Whoer 代替ツール：無料 8-in-1 リアルタイム診断",
				"shortDesc": "IP 純度・WebRTC・タイムゾーン・Canvas/WebGL・Worker 整合性を広告なしで一括診断。",
				"description": "無料の Whoer.net 代替ラボ。11個の DB による IP 判定と12項目のボット対策チェックをリアルタイム実行します。",
				"featuresHeading": "主な特長",
				"features": [
					"5軸スコアと減点根拠を即時表示",
					"11 DB オフライン IP リスク評価",
					"Worker / Iframe 整合性マトリクス",
					"8つの診断タブを統合"
				],
				"stepsHeading": "使い方",
				"steps": [
					"自動でスキャンが開始されます。",
					"減点項目を開いて原因を確認します。",
					"タブを切り替えて詳細を確認します。"
				],
				"sections": [
					{
						"heading": "表面スコアだけでは防げない理由",
						"body": "現代の検知は Worker・Iframe・TLS JA4 まで横断比較します。"
					}
				],
				"faqHeading": "よくある質問",
				"faq": [
					{
						"question": "無料で使えますか？",
						"answer": "はい、登録不要で全モジュールを無料で利用できます。"
					}
				],
				"relatedHeading": "関連ツール",
				"cta": {
					"badge": "ネイティブ分離",
					"badgeRisk": "不整合を修正",
					"titleNormal": "すべてのアカウントで安定したスコアを維持",
					"titleRisk": "不整合が検出されました",
					"bodyNormal": "EasyBR は 5 つの無料独立環境を永久提供します。",
					"bodyRisk": "EasyBR のネイティブ環境で自動整合をお試しください。",
					"primaryLabel": "5つの無料環境を取得",
					"secondaryLabel": "36製品を比較",
					"disclosure": "開示: EasyBR は BrowserHub の関連製品です。"
				}
			},
			"ko": {
				"name": "Whoer 대체 실시간 진단",
				"title": "Whoer 대체 도구: 무료 8-in-1 지문 및 IP 검사",
				"eyebrow": "로그인 불필요 · Whoer 대체",
				"h1": "Whoer 대체 도구: 무료 8-in-1 실시간 검사",
				"shortDesc": "IP 청정도, WebRTC, 시간대, Canvas/WebGL 및 Worker 일관성을 즉시 진단합니다.",
				"description": "무료 Whoer.net 대체 실험실. 11개 DB 기반 IP 위험 점수와 12가지 봇 탐지 테스트를 제공합니다.",
				"featuresHeading": "핵심 장점",
				"features": [
					"5차원 점수 링과 구체적인 감점 근거",
					"11개 DB 오프라인 IP 위험 평가",
					"Worker / Iframe 일관성 매트릭스",
					"8가지 통합 진단 탭"
				],
				"stepsHeading": "사용 방법",
				"steps": [
					"페이지 접속 시 자동 스캔이 진행됩니다.",
					"감점 항목을 눌러 충돌 원인을 확인합니다.",
					"탭을 전환해 세부 진단을 수행합니다."
				],
				"sections": [
					{
						"heading": "단순 익명성 점수만으로 부족한 이유",
						"body": "최신 탐지는 Worker·Iframe·TLS JA4 까지 교차 검증합니다."
					}
				],
				"faqHeading": "자주 묻는 질문",
				"faq": [
					{
						"question": "무료로 이용할 수 있나요?",
						"answer": "네, 회원가입 없이 모든 기능을 무료로 사용할 수 있습니다."
					}
				],
				"relatedHeading": "관련 도구",
				"cta": {
					"badge": "네이티브 격리",
					"badgeRisk": "충돌 해결",
					"titleNormal": "계정마다 안정적인 환경 점수 유지",
					"titleRisk": "환경 충돌이 감지되었습니다",
					"bodyNormal": "EasyBR 은 5개 독립 프로필을 영구 무료 제공합니다.",
					"bodyRisk": "확장 패치 대신 EasyBR 네이티브 프로필로 격리하세요.",
					"primaryLabel": "무료 프로필 5개 받기",
					"secondaryLabel": "36개 브라우저 비교",
					"disclosure": "고지: EasyBR 은 BrowserHub 의 관련 제품입니다."
				}
			},
			"es": {
				"name": "Alternativa a Whoer",
				"title": "Alternativa a Whoer: Test 8-en-1 de huella e IP gratis",
				"eyebrow": "Sin registro · Alternativa Whoer",
				"h1": "Alternativa a Whoer: Test 8-en-1 en vivo",
				"shortDesc": "Evalúa pureza IP, WebRTC, zona horaria, Canvas/WebGL y coherencia entre Workers.",
				"description": "Alternativa gratuita y más profunda a Whoer.net con 11 bases de datos de IP y 12 escudos anti-bot en vivo.",
				"featuresHeading": "Qué mejora frente a Whoer",
				"features": [
					"Puntuación en 5 dimensiones con evidencia exacta",
					"Búsqueda IP en 11 bases locales",
					"Matriz Window vs Worker vs Iframe",
					"8 pestañas de diagnóstico integradas"
				],
				"stepsHeading": "Cómo usarlo",
				"steps": [
					"Espera al escaneo automático inicial.",
					"Abre cada deducción para ver el conflicto.",
					"Cambia de pestaña para revisar IP o TLS."
				],
				"sections": [
					{
						"heading": "Por qué no basta un 100% superficial",
						"body": "Los sistemas antifraude cruzan Workers, iframes y TLS JA4 además de la IP y zona horaria."
					}
				],
				"faqHeading": "Preguntas frecuentes",
				"faq": [
					{
						"question": "¿Es completamente gratis?",
						"answer": "Sí, sin cuenta ni límite básico."
					}
				],
				"relatedHeading": "Herramientas relacionadas",
				"cta": {
					"badge": "Aislamiento nativo",
					"badgeRisk": "Corregir conflictos",
					"titleNormal": "Mantén puntuaciones limpias en cada cuenta",
					"titleRisk": "Se detectaron inconsistencias",
					"bodyNormal": "EasyBR ofrece 5 perfiles nativos gratis para siempre.",
					"bodyRisk": "Prueba 5 perfiles gratuitos en EasyBR.",
					"primaryLabel": "Obtener 5 perfiles gratis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			"pt": {
				"name": "Alternativa ao Whoer",
				"title": "Alternativa ao Whoer: Teste 8-em-1 de IP e fingerprint",
				"eyebrow": "Sem login · Alternativa Whoer",
				"h1": "Alternativa ao Whoer: Teste 8-em-1 ao vivo",
				"shortDesc": "Analise pureza de IP, WebRTC, fuso, Canvas/WebGL e consistência de Workers.",
				"description": "Alternativa gratuita ao Whoer.net com 11 bases de IP e 12 escudos anti-bot em tempo real.",
				"featuresHeading": "Diferenciais",
				"features": [
					"Nota em 5 dimensões com evidências",
					"Consulta de IP em 11 bases offline",
					"Matriz Window vs Worker vs Iframe",
					"8 abas de laboratório integradas"
				],
				"stepsHeading": "Como usar",
				"steps": [
					"Aguarde a varredura automática.",
					"Clique nos descontos para ver detalhes.",
					"Alterne as abas para investigar IP ou TLS."
				],
				"sections": [
					{
						"heading": "Por que 100% superficial não basta",
						"body": "Plataformas modernas verificam Workers, iframes e TLS JA4 além do IP."
					}
				],
				"faqHeading": "Perguntas frequentes",
				"faq": [
					{
						"question": "É gratuito?",
						"answer": "Sim, sem cadastro."
					}
				],
				"relatedHeading": "Ferramentas relacionadas",
				"cta": {
					"badge": "Isolamento nativo",
					"badgeRisk": "Corrigir conflitos",
					"titleNormal": "Tenha perfis consistentes em todas as contas",
					"titleRisk": "Conflitos detectados",
					"bodyNormal": "EasyBR inclui 5 perfis grátis para sempre.",
					"bodyRisk": "Experimente 5 perfis nativos grátis no EasyBR.",
					"primaryLabel": "Obter 5 perfis grátis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			"ru": {
				"name": "Альтернатива Whoer",
				"title": "Альтернатива Whoer: тест отпечатка и IP 8-в-1",
				"eyebrow": "Без входа · Альтернатива Whoer",
				"h1": "Альтернатива Whoer: бесплатный тест 8-в-1",
				"shortDesc": "Проверка чистоты IP, WebRTC, часового пояса, Canvas/WebGL и согласованности Worker.",
				"description": "Бесплатная альтернатива Whoer.net с 11 базами IP и 12 тестами защиты от антибота в реальном времени.",
				"featuresHeading": "Преимущества",
				"features": [
					"Оценка по 5 осям с точными причинами снижения",
					"Проверка IP по 11 локальным базам",
					"Матрица Window / Worker / Iframe",
					"8 встроенных вкладок диагностики"
				],
				"stepsHeading": "Как пользоваться",
				"steps": [
					"Дождитесь автоматического сканирования.",
					"Откройте пункты с предупреждениями.",
					"Переключайте вкладки для глубокой проверки."
				],
				"sections": [
					{
						"heading": "Почему старых тестов уже недостаточно",
						"body": "Современный антифрод проверяет Workers, iframes и TLS JA4."
					}
				],
				"faqHeading": "Частые вопросы",
				"faq": [
					{
						"question": "Это бесплатно?",
						"answer": "Да, без регистрации."
					}
				],
				"relatedHeading": "Связанные инструменты",
				"cta": {
					"badge": "Нативная изоляция",
					"badgeRisk": "Исправить конфликты",
					"titleNormal": "Чистые показатели для каждого аккаунта",
					"titleRisk": "Обнаружены несовпадения",
					"bodyNormal": "EasyBR даёт 5 бесплатных профилей навсегда.",
					"bodyRisk": "Попробуйте 5 бесплатных нативных профилей EasyBR.",
					"primaryLabel": "Получить 5 бесплатных профилей",
					"secondaryLabel": "Сравнить 36 браузеров",
					"disclosure": "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		"slug": "iphey-alternative",
		"categorySlug": "anti-bot-testing",
		"updatedAt": "2027-01-02",
		"relatedToolSlugs": [
			"creepjs",
			"pixelscan",
			"sannysoft"
		],
		"relatedGuideSlugs": [
			"browserleaks-vs-creepjs",
			"read-creepjs-results",
			"patchright-vs-nodriver-vs-camoufox-antidetect"
		],
		"relatedFingerprintSlugs": [
			"webdriver",
			"canvas",
			"webgl"
		],
		"keywords": [
			"iphey",
			"iphey alternative",
			"iphey fingerprint test",
			"iphey替代检测",
			"anti-bot test"
		],
		"copy": {
			"zh-cn": {
				"name": "Iphey 替代反检测测试",
				"title": "Iphey 替代工具：12 项反自动化护盾与跨线程实时检测",
				"eyebrow": "替代 Iphey · 实测反检测",
				"h1": "Iphey 替代工具：免费 12 项反自动化与跨线程检测",
				"shortDesc": "直击 Iphey/CreepJS 核心检测面，实时核查 CDP 痕迹、webdriver、无头特征与 5 上下文一致性。",
				"description": "免费 Iphey 替代检测页：区别于只有静态文案的介绍页，打开即测 12 项反自动化护盾与 Window/Worker/Iframe 跨线程指纹一致性。",
				"featuresHeading": "核心检测项目",
				"features": [
					"12 项 CreepJS / CDP / Brotector / Headless 压力测试",
					"5 种上下文（主页面 / Dedicated Worker / Iframe 等）交叉对比",
					"实时显示真实 GPU 渲染器、CPU 核心与 webdriver 异常",
					"零登录、零安装，直接用于验证 Playwright / 指纹浏览器配置"
				],
				"stepsHeading": "如何使用",
				"steps": [
					"打开页面直接查看「反自动化 & 跨线程」实时矩阵结果。",
					"对照红色 Fail 与黄色 Warn 项定位插件或启动参数破绽。",
					"修复后刷新复测，直到全部上下文参数保持一致。"
				],
				"sections": [
					{
						"heading": "为什么很多环境过得了基础检测却过不了 Iphey？",
						"body": "Iphey 类风控最看重跨上下文一致性与浏览器原型链篡改痕迹。普通 JS 插件只改了主窗口，很容易在 Worker 线程或 toString() 原型链检查中露馅。"
					}
				],
				"faqHeading": "常见问题",
				"faq": [
					{
						"question": "这个页面和竞品的 Iphey 文章有什么区别？",
						"answer": "同行多用静态说明文承接关键词，本页直接内嵌实时 12 项反自动化与跨线程测试，打开就能查出真实问题。"
					},
					{
						"question": "12 项反自动化护盾具体检查哪些破绽？",
						"answer": "重点覆盖 navigator.webdriver、CDP 运行时痕迹、Headless 无头特征、原型链篡改（toDataURL/getParameter）以及 Brotector 常见自动化信号。"
					},
					{
						"question": "可以直接用于测试 Playwright 或 Puppeteer 吗？",
						"answer": "可以。直接用自动化脚本打开本页，即可对比不同启动参数、Patchright/Camoufox 或指纹浏览器内核下的真实通过情况。"
					},
					{
						"question": "跨线程测试通过后还需要注意什么？",
						"answer": "还需联动 DNS 泄漏检测与 IP 纯净度查询，确保网络出口 IP、ASN 属性、时区语言和 WebRTC IPv4/IPv6 候选同样一致。"
					}
				],
				"relatedHeading": "相关工具与指南",
				"cta": {
					"badge": "内核级防护",
					"badgeRisk": "检测到异常痕迹",
					"titleNormal": "用原生双内核替代容易露馅的 JS 伪造插件",
					"titleRisk": "跨线程或 CDP 暴露？试试原生内核隔离",
					"bodyNormal": "EasyBR 基于 Chromium 146/119 内核级修改，永久免费 5 个独立环境。",
					"bodyRisk": "JS 注入容易被原型链检测识别。免费试用 EasyBR 的 5 个原生隔离环境。",
					"primaryLabel": "领取 5 个免费独立环境",
					"secondaryLabel": "对比 36 款指纹浏览器",
					"disclosure": "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			"en": {
				"name": "Iphey Alternative Test",
				"title": "Iphey Alternative: Free Live Anti-Bot & Worker Test",
				"eyebrow": "Live Anti-Bot · Iphey Alternative",
				"h1": "Iphey Alternative: Free 12-Shield Anti-Bot & Worker Lab",
				"shortDesc": "Inspect CDP traces, webdriver leaks, headless signals, and 5-context Worker/Iframe consistency live.",
				"description": "A live Iphey.com alternative. Instead of a static explainer article, run 12 real CreepJS, CDP, and Brotector anti-bot checks plus cross-context Worker isolation right in your browser.",
				"featuresHeading": "What Gets Tested Live",
				"features": [
					"12 CreepJS, CDP, Brotector, and headless browser shields",
					"5-context comparison across Window, Workers, and iframes",
					"Instant GPU renderer, CPU core, and webdriver verification",
					"Zero signup—built for Playwright, Selenium, and anti-detect QA"
				],
				"stepsHeading": "How to Verify Trustworthiness",
				"steps": [
					"Wait a moment for the 12 anti-bot shields and context snapshots to populate.",
					"Focus on red Fail or amber Warn checks exposing patched APIs.",
					"Re-run after updating your browser profile or automation flags."
				],
				"sections": [
					{
						"heading": "Why JS Spoofers Fail Iphey-Style Checks",
						"body": "Modern trust checkers compare main-window APIs against Web Workers and inspect native function prototypes. Browser-level implementations avoid these mismatches far better than extension hooks."
					}
				],
				"faqHeading": "Frequently Asked Questions",
				"faq": [
					{
						"question": "How is this better than a static Iphey guide?",
						"answer": "It executes real client-side anti-bot probes immediately instead of only describing them."
					},
					{
						"question": "What do the 12 anti-bot shields check?",
						"answer": "They probe navigator.webdriver, CDP runtime traces, headless Chrome traits, prototype tampering (such as toDataURL and getParameter), and Brotector-style automation traps."
					},
					{
						"question": "Can I use this to audit Playwright or Puppeteer?",
						"answer": "Yes. Open the page from your automated browser to compare launch flags, Patchright, Camoufox, or native antidetect browser engines side by side."
					},
					{
						"question": "What should I check after passing the Worker matrix?",
						"answer": "Follow up with the DNS Leak Test and IP Purity Check so your exit IP, ASN type, timezone/language parity, and WebRTC IPv4/IPv6 candidates match too."
					}
				],
				"relatedHeading": "Related Tools and Guides",
				"cta": {
					"badge": "Kernel-Level Engine",
					"badgeRisk": "Trace Detected",
					"titleNormal": "Replace brittle JS hooks with native Chromium isolation",
					"titleRisk": "Automated trace or Worker drift detected",
					"bodyNormal": "EasyBR uses native Chromium 146/119 builds with 5 permanent free isolated profiles.",
					"bodyRisk": "Switch from JS extensions to native Chromium profiles in EasyBR—5 free forever.",
					"primaryLabel": "Get 5 Free Profiles",
					"secondaryLabel": "Compare 36 Browsers",
					"disclosure": "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			"ja": {
				"name": "Iphey 代替ボット診断",
				"title": "Iphey 代替ツール：12項目アンチボット＆Worker 診断",
				"eyebrow": "ライブ検証 · Iphey 代替",
				"h1": "Iphey 代替：12項目アンチボット・クロスコンテキスト診断",
				"shortDesc": "CDP 痕跡・webdriver・ヘッドレス特徴・Worker 整合性をブラウザ内で即時検証。",
				"description": "無料の Iphey 代替リアルタイム診断ツール。12項目のボット対策プローブ、CDP 痕跡、Window・Worker・Iframe の 5 コンテキスト整合性をブラウザ内で即時検証できます。",
				"featuresHeading": "主なチェック",
				"features": [
					"12項目の CreepJS / CDP / Brotector 診断",
					"Window / Worker / Iframe 比較",
					"GPU・CPU・webdriver の即時確認",
					"登録不要ですぐ利用可能"
				],
				"stepsHeading": "使い方",
				"steps": [
					"自動スキャン結果を確認します。",
					"警告項目から原因を特定します。",
					"修正後に再テストします。"
				],
				"sections": [
					{
						"heading": "JS 偽装が Iphey 系に弱い理由",
						"body": "Worker とメイン画面の不一致やプロトタイプ改変が高精度に検知されるためです。"
					}
				],
				"faqHeading": "よくある質問",
				"faq": [
					{
						"question": "静的記事との違いは？",
						"answer": "開くだけで実際のアンチボット検査が動作します。"
					}
				],
				"relatedHeading": "関連ツール",
				"cta": {
					"badge": "カーネル級分離",
					"badgeRisk": "痕跡を検出",
					"titleNormal": "JS 拡張ではなくネイティブ Chromium を利用",
					"titleRisk": "自動化の痕跡が検出されました",
					"bodyNormal": "EasyBR は 5 プロファイル永久無料で利用できます。",
					"bodyRisk": "EasyBR のネイティブ環境をお試しください。",
					"primaryLabel": "5つの無料環境を取得",
					"secondaryLabel": "36製品を比較",
					"disclosure": "開示: EasyBR は BrowserHub の関連製品です。"
				}
			},
			"ko": {
				"name": "Iphey 대체 봇 탐지 테스트",
				"title": "Iphey 대체 도구: 12종 안티봇 및 Worker 검사",
				"eyebrow": "실시간 검사 · Iphey 대체",
				"h1": "Iphey 대체: 12종 안티봇 및 컨텍스트 일관성 검사",
				"shortDesc": "CDP 흔적, webdriver, 헤드리스 신호 및 Worker 일관성을 즉시 점검합니다.",
				"description": "무료 Iphey 대체 실시간 테스트. 12종 안티봇 방패와 5개 컨텍스트 비교를 바로 실행합니다.",
				"featuresHeading": "주요 검사",
				"features": [
					"12종 CreepJS / CDP / Brotector 테스트",
					"Window / Worker / Iframe 교차 비교",
					"GPU·CPU·webdriver 즉시 확인",
					"로그인 불필요"
				],
				"stepsHeading": "사용 방법",
				"steps": [
					"자동으로 채워지는 테스트 결과를 확인합니다.",
					"경고/실패 항목을 점검합니다.",
					"설정 수정 후 재실행합니다."
				],
				"sections": [
					{
						"heading": "JS 스푸핑이 탐지되는 이유",
						"body": "Worker 와 메인 창 불일치 및 프로토타입 변조가 즉시 드러납니다."
					}
				],
				"faqHeading": "자주 묻는 질문",
				"faq": [
					{
						"question": "단순 가이드 페이지와 다른 점은?",
						"answer": "접속 즉시 실제 브라우저 안티봇 검사가 실행됩니다."
					}
				],
				"relatedHeading": "관련 도구",
				"cta": {
					"badge": "네이티브 엔진",
					"badgeRisk": "흔적 감지",
					"titleNormal": "확장 패치 대신 네이티브 Chromium 격리 사용",
					"titleRisk": "자동화 흔적이 감지되었습니다",
					"bodyNormal": "EasyBR 은 5개 독립 프로필을 영구 무료 제공합니다.",
					"bodyRisk": "EasyBR 네이티브 프로필로 전환해 보세요.",
					"primaryLabel": "무료 프로필 5개 받기",
					"secondaryLabel": "36개 브라우저 비교",
					"disclosure": "고지: EasyBR 은 BrowserHub 의 관련 제품입니다."
				}
			},
			"es": {
				"name": "Alternativa a Iphey",
				"title": "Alternativa a Iphey: Test anti-bot y Worker en vivo",
				"eyebrow": "En vivo · Alternativa Iphey",
				"h1": "Alternativa a Iphey: 12 escudos anti-bot y Workers",
				"shortDesc": "Detecta rastros CDP, webdriver, modo headless y consistencia en 5 contextos.",
				"description": "Alternativa gratuita en vivo a Iphey.com con 12 pruebas CreepJS/CDP/Brotector y matriz Worker/Iframe.",
				"featuresHeading": "Qué evalúa",
				"features": [
					"12 escudos CreepJS, CDP y Brotector",
					"Comparación en 5 contextos",
					"Verificación de GPU, CPU y webdriver",
					"Sin registro"
				],
				"stepsHeading": "Cómo usarlo",
				"steps": [
					"Observa la matriz automática.",
					"Revisa avisos rojos o amarillos.",
					"Vuelve a probar tras ajustar tu perfil."
				],
				"sections": [
					{
						"heading": "Por qué fallan las extensiones JS",
						"body": "Los detectores comparan Workers y prototipos nativos contra el hilo principal."
					}
				],
				"faqHeading": "Preguntas frecuentes",
				"faq": [
					{
						"question": "¿Funciona en tiempo real?",
						"answer": "Sí, ejecuta pruebas reales en el navegador."
					}
				],
				"relatedHeading": "Herramientas relacionadas",
				"cta": {
					"badge": "Nivel de núcleo",
					"badgeRisk": "Rastro detectado",
					"titleNormal": "Sustituye parches JS por Chromium nativo",
					"titleRisk": "Se detectaron rastros de automatización",
					"bodyNormal": "EasyBR ofrece 5 perfiles gratis para siempre.",
					"bodyRisk": "Prueba 5 perfiles nativos gratis en EasyBR.",
					"primaryLabel": "Obtener 5 perfiles gratis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			"pt": {
				"name": "Alternativa ao Iphey",
				"title": "Alternativa ao Iphey: Teste anti-bot e Worker ao vivo",
				"eyebrow": "Ao vivo · Alternativa Iphey",
				"h1": "Alternativa ao Iphey: 12 escudos anti-bot e Workers",
				"shortDesc": "Verifique rastros CDP, webdriver, headless e consistência em 5 contextos.",
				"description": "Alternativa gratuita ao Iphey.com com 12 testes CreepJS/CDP/Brotector e matriz Worker/Iframe.",
				"featuresHeading": "O que testa",
				"features": [
					"12 escudos CreepJS, CDP e Brotector",
					"Comparação entre 5 contextos",
					"Verificação de GPU, CPU e webdriver",
					"Sem login"
				],
				"stepsHeading": "Como usar",
				"steps": [
					"Veja o resultado automático da matriz.",
					"Corrija itens com alerta.",
					"Refaça o teste."
				],
				"sections": [
					{
						"heading": "Por que hooks JS falham",
						"body": "Detectores comparam Workers e protótipos nativos com a janela principal."
					}
				],
				"faqHeading": "Perguntas frequentes",
				"faq": [
					{
						"question": "Roda ao vivo?",
						"answer": "Sim, executa testes reais no cliente."
					}
				],
				"relatedHeading": "Ferramentas relacionadas",
				"cta": {
					"badge": "Nível de kernel",
					"badgeRisk": "Rastro detectado",
					"titleNormal": "Troque extensões JS por Chromium nativo",
					"titleRisk": "Rastro de automação detectado",
					"bodyNormal": "EasyBR inclui 5 perfis grátis para sempre.",
					"bodyRisk": "Teste 5 perfis nativos grátis no EasyBR.",
					"primaryLabel": "Obter 5 perfis grátis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			"ru": {
				"name": "Альтернатива Iphey",
				"title": "Альтернатива Iphey: тест антибота и Worker онлайн",
				"eyebrow": "Живой тест · Альтернатива Iphey",
				"h1": "Альтернатива Iphey: 12 щитов антибота и Worker",
				"shortDesc": "Проверка следов CDP, webdriver, headless и согласованности 5 контекстов.",
				"description": "Бесплатная альтернатива Iphey.com: 12 тестов CreepJS, CDP и Brotector прямо в браузере.",
				"featuresHeading": "Что проверяется",
				"features": [
					"12 тестов CreepJS, CDP и Brotector",
					"Сравнение 5 контекстов",
					"Проверка GPU, CPU и webdriver",
					"Без регистрации"
				],
				"stepsHeading": "Как использовать",
				"steps": [
					"Дождитесь результатов матрицы.",
					"Исправьте отмеченные предупреждения.",
					"Повторите проверку."
				],
				"sections": [
					{
						"heading": "Почему JS-патчи палятся",
						"body": "Проверки сравнивают Workers и нативные прототипы с основным окном."
					}
				],
				"faqHeading": "Частые вопросы",
				"faq": [
					{
						"question": "Тест реальный?",
						"answer": "Да, выполняется прямо в вашем браузере."
					}
				],
				"relatedHeading": "Связанные инструменты",
				"cta": {
					"badge": "Нативное ядро",
					"badgeRisk": "Обнаружен след",
					"titleNormal": "Замените JS-хуки нативным Chromium",
					"titleRisk": "Обнаружены следы автоматизации",
					"bodyNormal": "EasyBR даёт 5 бесплатных профилей навсегда.",
					"bodyRisk": "Попробуйте 5 бесплатных профилей EasyBR.",
					"primaryLabel": "Получить 5 бесплатных профилей",
					"secondaryLabel": "Сравнить 36 браузеров",
					"disclosure": "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		"slug": "scamalytics-alternative",
		"categorySlug": "ip-reputation",
		"updatedAt": "2027-01-02",
		"relatedToolSlugs": [
			"ipqualityscore",
			"proxydetect",
			"dnsleaktest"
		],
		"relatedGuideSlugs": [
			"dns-leak-test-browser-proxy",
			"configure-socks5-proxy",
			"proxy-vs-vpn-vs-antidetect-browser"
		],
		"relatedFingerprintSlugs": [
			"dns",
			"webrtc",
			"timezone"
		],
		"keywords": [
			"scamalytics",
			"scamalytics alternative",
			"proxy ip checker",
			"proxy location checker",
			"ip fraud score",
			"ip purity check",
			"ip纯净度查询",
			"代理ip风险检测"
		],
		"copy": {
			"zh-cn": {
				"name": "Scamalytics 替代查分",
				"title": "IPQS 与 Scamalytics 免费替代：IP 纯净度查询",
				"eyebrow": "替代 IPQS / Scamalytics · 11 库",
				"h1": "IPQualityScore (IPQS) & Scamalytics 免费替代查分工具",
				"shortDesc": "免排队、无次数卡壳，支持输入任意 IPv4/IPv6 查询住宅/机房属性、黑名单命中与海外服务可用性。",
				"description": "免费 IPQualityScore (IPQS) 与 Scamalytics 替代查询工具：直连 11 套本地离线库，免登录实时输出 IP 纯净度得分、ASN 判定、原生/广播与黑名单状态。",
				"featuresHeading": "为什么选本工具替代 Scamalytics",
				"features": [
					"直连 11 套开源与离线 IP 库，实时得出 0-100 纯净度评分",
					"支持手动粘贴任意 IPv4/IPv6 批量前置排查代理质量",
					"标出原生 IP / 广播 IP、Tor、代理段与黑名单命中详情",
					"提供常用海外平台地区可用性参考与第三方交叉复查直链"
				],
				"stepsHeading": "如何使用",
				"steps": [
					"进入页面自动检测当前出口 IP 的风险评分。",
					"在上方输入框填入待测代理 IPv4/IPv6 点击查询即可验证。",
					"发现机房或广播风险后，建议更换住宅静态 ISP 并搭配独立环境。"
				],
				"sections": [
					{
						"heading": "为什么单看一个欺诈分容易误判？",
						"body": "不同风控厂商对同一段住宅 IP 的打分可能完全不同。本工具同时呈现多库地理定位、ASN 类型与开源黑名单命中，并附上第三方交叉复查入口，判断更客观。"
					}
				],
				"faqHeading": "常见问题",
				"faq": [
					{
						"question": "分数越高越好还是越低越好？",
						"answer": "本工具 0-100 分代表纯净度（越高越干净、接近真实住宅宽带），与 Scamalytics 的欺诈分方向相反。"
					},
					{
						"question": "支持检测待购代理的任意 IPv4 或 IPv6 吗？",
						"answer": "支持。在页面查询框直接粘贴任意 IPv4/IPv6，即可即时返回 11 套离线库的住宅/机房分类、Tor/VPN 标记与黑名单命中情况。"
					},
					{
						"question": "原生 IP 和广播 IP 对纯净度有多大影响？",
						"answer": "若 RIR 注册国与 GeoIP 定位国不一致即标注为广播 IP。普通访问影响不大，但在电商、支付和社媒注册风控场景中原生住宅 ISP 往往更稳定。"
					},
					{
						"question": "查询过的代理 IP 会被平台记录吗？",
						"answer": "不会。/fpapi/ 全部接口返回 no-store 响应头且免登录，不持久化保存用户查询历史。"
					}
				],
				"relatedHeading": "相关工具与指南",
				"cta": {
					"badge": "纯净环境方案",
					"badgeRisk": "检测到代理风险",
					"titleNormal": "配合独立指纹环境，让优质住宅 IP 发挥最大价值",
					"titleRisk": "IP 纯净度偏低？立即搭配独立隔离环境降风控",
					"bodyNormal": "EasyBR 支持每环境绑定独享代理并自动对齐时区语言，永久免费 5 个独立环境。",
					"bodyRisk": "低分 IP 再配合串号浏览器必触发风控。免费领取 5 个 EasyBR 隔离环境。",
					"primaryLabel": "领取 5 个免费独立环境",
					"secondaryLabel": "对比 36 款指纹浏览器",
					"disclosure": "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			"en": {
				"name": "Scamalytics Alternative",
				"title": "IPQS & Scamalytics Free Alternative (2027)",
				"eyebrow": "11 Offline DBs · IPQS & Scamalytics Alt",
				"h1": "IPQualityScore (IPQS) & Scamalytics Free Alternative",
				"shortDesc": "Check any proxy IPv4/IPv6 against 11 offline DBs for location, datacenter flags, native status, and blocklists.",
				"description": "Free IPQualityScore (IPQS) & Scamalytics alternative — instant proxy IPv4/IPv6 purity score across 11 offline DBs for ASN, Tor/VPN, native status, and blocklists.",
				"featuresHeading": "Key Capabilities",
				"features": [
					"0-100 live IP purity speedometer backed by 11 offline databases",
					"Manual IPv4/IPv6 lookup to vet proxies before importing them",
					"Detects hosting/datacenter, Tor, VPN ranges, broadcast IPs, and blocklists",
					"Quick cross-check links to external IP reputation services"
				],
				"stepsHeading": "How to Vet a Proxy IP",
				"steps": [
					"View your current exit IP purity score automatically on load.",
					"Paste any candidate proxy IPv4 or IPv6 into the lookup box.",
					"Avoid hosting or blocklisted ranges for sensitive accounts and align locale per profile."
				],
				"sections": [
					{
						"heading": "Why Cross-Checking Matters",
						"body": "No single fraud score tells the whole story. Combining multi-source geolocation, native vs broadcast registration, ASN type, and blocklist hits gives clearer evidence before risking an account."
					}
				],
				"faqHeading": "Frequently Asked Questions",
				"faq": [
					{
						"question": "Is a higher score better here?",
						"answer": "Yes. Here 0-100 measures purity (higher is cleaner residential/ISP), opposite to Scamalytics fraud risk points."
					},
					{
						"question": "Can I run an IP purity test on any proxy before buying?",
						"answer": "Yes. Paste any IPv4 or IPv6 address into the lookup box to check hosting/datacenter flags, Tor/VPN ranges, reverse PTR, and blocklist hits across 11 offline databases."
					},
					{
						"question": "How does broadcast vs native status affect IP purity?",
						"answer": "A broadcast IP is announced in a country different from its RIR registry origin. Sensitive ecommerce, ad, and social accounts generally face fewer challenges on native residential ISPs."
					},
					{
						"question": "Are queried proxy IPs stored or rate-limited by login?",
						"answer": "No login is required and /fpapi/ sends no-store headers, returning live stateless lookups without saving query histories."
					}
				],
				"relatedHeading": "Related Tools and Guides",
				"cta": {
					"badge": "Clean Multi-Account Setup",
					"badgeRisk": "Risk Signal Flagged",
					"titleNormal": "Pair clean residential proxies with isolated native profiles",
					"titleRisk": "Flagged hosting or low-purity IP? Isolate every profile",
					"bodyNormal": "EasyBR binds one proxy per native Chromium profile and aligns timezone automatically—5 free forever.",
					"bodyRisk": "Low-purity IPs inside shared browsers trigger quick blocks. Get 5 free EasyBR profiles.",
					"primaryLabel": "Get 5 Free Profiles",
					"secondaryLabel": "Compare 36 Browsers",
					"disclosure": "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			"ja": {
				"name": "Scamalytics 代替チェック",
				"title": "Scamalytics 代替：無料 11 DB IP リスク・純度診断",
				"eyebrow": "11 DB · Scamalytics 代替",
				"h1": "Scamalytics 代替：無料 IP リスク・純度スコア診断",
				"shortDesc": "任意の IPv4/IPv6 を11個の DB で判定し、DC・VPN・ブラックリストを即時確認。",
				"description": "無料の Scamalytics 代替ツール。11 DB による IP 純度スコアと ASN・ネイティブ/ブロードキャスト判定を提供します。",
				"featuresHeading": "主な機能",
				"features": [
					"0-100 純度メーター",
					"任意 IPv4/IPv6 手動検索",
					"DC/VPN/Tor/ブラックリスト判定",
					"外部サービスへのクロスチェックリンク"
				],
				"stepsHeading": "使い方",
				"steps": [
					"表示と同時に出口 IP を診断します。",
					"検索欄にプロキシ IP を入力します。",
					"リスク判定を確認して環境を調整します。"
				],
				"sections": [
					{
						"heading": "複数 DB で確認する理由",
						"body": "単一スコアは誤判定が起こるため、ASN・地域・ブラックリストを併用して確認します。"
					}
				],
				"faqHeading": "よくある質問",
				"faq": [
					{
						"question": "スコアは高い方が良いですか？",
						"answer": "はい、100 に近いほどクリーンな住宅回線です。"
					}
				],
				"relatedHeading": "関連ツール",
				"cta": {
					"badge": "クリーン環境",
					"badgeRisk": "IP リスク検出",
					"titleNormal": "良質なプロキシを独立環境で最大限活用",
					"titleRisk": "低スコア IP が検出されました",
					"bodyNormal": "EasyBR は 5 プロファイル永久無料です。",
					"bodyRisk": "EasyBR で環境を分離してリスクを下げましょう。",
					"primaryLabel": "5つの無料環境を取得",
					"secondaryLabel": "36製品を比較",
					"disclosure": "開示: EasyBR は BrowserHub の関連製品です。"
				}
			},
			"ko": {
				"name": "Scamalytics 대체 검사",
				"title": "Scamalytics 대체: 무료 11 DB IP 위험·청정도 조회",
				"eyebrow": "11 DB · Scamalytics 대체",
				"h1": "Scamalytics 대체: 무료 IP 위험 및 청정도 조회",
				"shortDesc": "임의의 IPv4/IPv6 를 11개 DB 로 조회해 데이터센터·VPN·블랙리스트 여부를 확인합니다.",
				"description": "무료 Scamalytics 대체 도구. 실시간 IP 청정도 점수와 ASN·네이티브/브로드캐스트 판별을 제공합니다.",
				"featuresHeading": "핵심 기능",
				"features": [
					"0-100 실시간 청정도 점수",
					"수동 IPv4/IPv6 검색",
					"호스팅·VPN·블랙리스트 감지",
					"외부 교차 검증 링크"
				],
				"stepsHeading": "사용 방법",
				"steps": [
					"로드 시 현재 IP 를 자동 검사합니다.",
					"프록시 IP 를 입력해 사전 검증합니다.",
					"위험 IP 는 교체 후 독립 환경에 연결합니다."
				],
				"sections": [
					{
						"heading": "교차 검증이 필요한 이유",
						"body": "단일 위험 점수만으로는 오탐이 많아 다중 DB 와 ASN 유형을 함께 확인해야 합니다."
					}
				],
				"faqHeading": "자주 묻는 질문",
				"faq": [
					{
						"question": "점수가 높을수록 좋은가요?",
						"answer": "네, 100 에 가까울수록 깨끗한 가정용 IP 입니다."
					}
				],
				"relatedHeading": "관련 도구",
				"cta": {
					"badge": "클린 멀티계정",
					"badgeRisk": "IP 위험 감지",
					"titleNormal": "고품질 프록시와 독립 프로필 결합",
					"titleRisk": "낮은 청정도 IP 감지됨",
					"bodyNormal": "EasyBR 은 5개 프로필을 영구 무료 제공합니다.",
					"bodyRisk": "EasyBR 로 계정별 환경을 분리하세요.",
					"primaryLabel": "무료 프로필 5개 받기",
					"secondaryLabel": "36개 브라우저 비교",
					"disclosure": "고지: EasyBR 은 BrowserHub 의 관련 제품입니다."
				}
			},
			"es": {
				"name": "Alternativa a Scamalytics",
				"title": "Alternativa a Scamalytics: Score IP y pureza gratis",
				"eyebrow": "11 BD · Alternativa Scamalytics",
				"h1": "Alternativa a Scamalytics: Test de riesgo y pureza IP",
				"shortDesc": "Consulta cualquier IPv4/IPv6 en 11 bases para detectar datacenter, VPN y listas negras.",
				"description": "Alternativa gratuita a Scamalytics e IPQS con puntuación de pureza 0-100 y comprobación de ASN, Tor y listas negras.",
				"featuresHeading": "Funciones clave",
				"features": [
					"Velocímetro de pureza 0-100",
					"Búsqueda manual de IPv4/IPv6",
					"Detección de datacenter, Tor y listas negras",
					"Enlaces de verificación cruzada"
				],
				"stepsHeading": "Cómo usarlo",
				"steps": [
					"Revisa la puntuación automática al cargar.",
					"Introduce cualquier IP de proxy para evaluarla.",
					"Evita rangos de hosting en cuentas sensibles."
				],
				"sections": [
					{
						"heading": "Por qué contrastar varias fuentes",
						"body": "Un solo índice de fraude puede equivocarse; cruzar ASN, ubicación y listas negras es mucho más fiable."
					}
				],
				"faqHeading": "Preguntas frecuentes",
				"faq": [
					{
						"question": "¿Una puntuación alta es mejor?",
						"answer": "Sí, 0-100 mide pureza (más alto = más limpio)."
					}
				],
				"relatedHeading": "Herramientas relacionadas",
				"cta": {
					"badge": "Entorno limpio",
					"badgeRisk": "Riesgo de IP",
					"titleNormal": "Combina proxies limpios con perfiles aislados",
					"titleRisk": "IP de baja pureza detectada",
					"bodyNormal": "EasyBR incluye 5 perfiles gratis para siempre.",
					"bodyRisk": "Aísla cada cuenta en EasyBR con 5 perfiles gratis.",
					"primaryLabel": "Obtener 5 perfiles gratis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			"pt": {
				"name": "Alternativa ao Scamalytics",
				"title": "Alternativa ao Scamalytics: Score e pureza de IP grátis",
				"eyebrow": "11 BD · Alternativa Scamalytics",
				"h1": "Alternativa ao Scamalytics: Risco e pureza de IP ao vivo",
				"shortDesc": "Consulte qualquer IPv4/IPv6 em 11 bases para checar datacenter, VPN e blocklists.",
				"description": "Alternativa gratuita ao Scamalytics e IPQS com nota 0-100 de pureza, ASN, Tor e verificação em listas negras.",
				"featuresHeading": "Recursos principais",
				"features": [
					"Medidor de pureza 0-100",
					"Consulta manual IPv4/IPv6",
					"Detecção de hosting, Tor e blocklists",
					"Links para checagem cruzada"
				],
				"stepsHeading": "Como usar",
				"steps": [
					"Veja a pontuação automática ao abrir.",
					"Digite o IP do proxy para validar antes de usar.",
					"Evite IPs de datacenter em contas críticas."
				],
				"sections": [
					{
						"heading": "Por que cruzar múltiplas bases",
						"body": "Um único score pode distorcer; combinar ASN, geo e listas negras melhora a decisão."
					}
				],
				"faqHeading": "Perguntas frequentes",
				"faq": [
					{
						"question": "Nota alta é melhor?",
						"answer": "Sim, quanto mais próximo de 100, mais limpo é o IP."
					}
				],
				"relatedHeading": "Ferramentas relacionadas",
				"cta": {
					"badge": "Ambiente limpo",
					"badgeRisk": "Risco de IP",
					"titleNormal": "Combine proxies residenciais com perfis isolados",
					"titleRisk": "IP de baixa pureza detectado",
					"bodyNormal": "EasyBR oferece 5 perfis grátis para sempre.",
					"bodyRisk": "Use 5 perfis grátis no EasyBR para reduzir bloqueios.",
					"primaryLabel": "Obter 5 perfis grátis",
					"secondaryLabel": "Comparar 36 navegadores",
					"disclosure": "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			"ru": {
				"name": "Альтернатива Scamalytics",
				"title": "Альтернатива Scamalytics: бесплатная проверка чистоты IP",
				"eyebrow": "11 баз · Альтернатива Scamalytics",
				"h1": "Альтернатива Scamalytics: риск и чистота IP онлайн",
				"shortDesc": "Проверьте любой IPv4/IPv6 по 11 базам на датацентр, VPN и чёрные списки.",
				"description": "Бесплатная альтернатива Scamalytics и IPQS с оценкой чистоты IP 0-100, проверкой ASN, Tor и чёрных списков.",
				"featuresHeading": "Основные возможности",
				"features": [
					"Шкала чистоты IP 0-100",
					"Ручная проверка IPv4/IPv6",
					"Поиск хостинга, Tor и чёрных списков",
					"Ссылки на перекрёстную проверку"
				],
				"stepsHeading": "Как использовать",
				"steps": [
					"Посмотрите оценку текущего IP при загрузке.",
					"Введите любой прокси IP для проверки.",
					"Избегайте хостинг-подсетей для важных аккаунтов."
				],
				"sections": [
					{
						"heading": "Зачем сверять несколько баз",
						"body": "Один скоринг может ошибаться; сочетание ASN, гео и чёрных списков даёт точную картину."
					}
				],
				"faqHeading": "Частые вопросы",
				"faq": [
					{
						"question": "Выше оценка — лучше?",
						"answer": "Да, 100 означает максимально чистый резидентный IP."
					}
				],
				"relatedHeading": "Связанные инструменты",
				"cta": {
					"badge": "Чистая среда",
					"badgeRisk": "Риск IP",
					"titleNormal": "Сочетайте чистые прокси с изолированными профилями",
					"titleRisk": "Обнаружен IP с низким рейтингом",
					"bodyNormal": "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					"bodyRisk": "Изолируйте аккаунты в 5 бесплатных профилях EasyBR.",
					"primaryLabel": "Получить 5 бесплатных профилей",
					"secondaryLabel": "Сравнить 36 браузеров",
					"disclosure": "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	}
];

export const standaloneToolSlugs = new Set<string>(standaloneTools.map(item => item.slug));

export function standaloneToolBySlug(slug?: string): StandaloneToolDef | undefined {
	if (!slug) return undefined;
	return standaloneTools.find(item => item.slug === slug);
}

export function standaloneToolCopy(slug: StandaloneToolSlug, locale: Locale): StandaloneToolLocaleCopy {
	const item = standaloneTools.find(entry => entry.slug === slug);
	if (!item) throw new Error(`Unknown standalone tool: ${slug}`);
	return item.copy[locale] ?? item.copy.en;
}
