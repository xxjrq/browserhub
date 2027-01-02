import Link from "next/link";
import { ArrowRight, Activity, Check, Coins, FileCode2, Network, Radio, ShieldCheck, ArrowLeftRight, Lock, KeyRound, Globe, Globe2, Radar, ShieldAlert, Gauge, Terminal, MapPin, Fingerprint } from "lucide-react";
import { SectionBody } from "@/components/section-body";
import { WebrtcLeakLab } from "@/components/lab/webrtc-leak-lab";
import { IpPurityLab } from "@/components/lab/ip-purity-lab";
import { CookieConverterLab } from "@/components/lab/cookie-converter-lab";
import { Ja4TlsLab } from "@/components/lab/ja4-tls-lab";
import { Totp2faLab } from "@/components/lab/totp-2fa-lab";
import { DnsLeakLab } from "@/components/lab/dns-leak-lab";
import { ProxySpeedTestLab } from "@/components/lab/proxy-speed-test-lab";
import { ProxyFormatConverterLab } from "@/components/lab/proxy-format-converter-lab";
import { MyIpLookupLab } from "@/components/lab/my-ip-lookup-lab";
import { UserAgentParserLab } from "@/components/lab/user-agent-parser-lab";
import { BrowserscanAlternativeLab } from "@/components/lab/browserscan-alternative-lab";
import { CreepjsAlternativeLab } from "@/components/lab/creepjs-alternative-lab";
import { CanvasFingerprintTestLab } from "@/components/lab/canvas-fingerprint-test-lab";
import { TimezoneLanguageCheckerLab } from "@/components/lab/timezone-language-checker-lab";
import { CurrencyConverterLab } from "@/components/lab/currency-converter-lab";
import { SpeedTestLab } from "@/components/lab/speed-test-lab";
import { IpcheckLab } from "@/components/lab/ipcheck-lab";
import { HttpHeaderAnalyzerLab } from "@/components/lab/http-header-analyzer-lab";
import { CidrSubnetCalculatorLab } from "@/components/lab/cidr-subnet-calculator-lab";
import { FlagshipGuideBlock } from "@/components/lab/flagship-guide-block";
import { CiteToolBox } from "@/components/lab/cite-tool-box";
import { WorkbenchLab } from "@/components/lab/workbench-lab";
import { standaloneTools, type StandaloneToolDef } from "@/data/standalone-tools";
import { guides, technologies, tools } from "@/data/resources";
import { localizedGuideCopy } from "@/data/guide-translations";
import { contentPath, localePath, localizedResourceDescription, type Locale } from "@/lib/i18n";

function ToolEyebrowIcon({ slug }: { slug: StandaloneToolDef["slug"] }) {
	switch (slug) {
		case "webrtc-leak-test": return <Radio className="h-3.5 w-3.5" aria-hidden="true" />;
		case "ip-purity-check": return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
		case "cookie-converter": return <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />;
		case "ja4-fingerprint-lookup": return <Lock className="h-3.5 w-3.5" aria-hidden="true" />;
		case "2fa-authenticator": return <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />;
		case "dns-leak-test": return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
		case "whoer-alternative": return <Radar className="h-3.5 w-3.5" aria-hidden="true" />;
		case "iphey-alternative": return <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />;
		case "scamalytics-alternative": return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
		case "proxy-speed-test": return <Gauge className="h-3.5 w-3.5" aria-hidden="true" />;
		case "proxy-format-converter": return <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />;
		case "my-ip-lookup": return <MapPin className="h-3.5 w-3.5" aria-hidden="true" />;
		case "user-agent-parser": return <Terminal className="h-3.5 w-3.5" aria-hidden="true" />;
		case "browserscan-alternative": return <Radar className="h-3.5 w-3.5" aria-hidden="true" />;
		case "creepjs-alternative": return <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />;
		case "canvas-fingerprint-test": return <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />;
		case "timezone-language-checker": return <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />;
		case "currency-converter": return <Coins className="h-3.5 w-3.5" aria-hidden="true" />;
		case "speed-test": return <Activity className="h-3.5 w-3.5" aria-hidden="true" />;
		case "ipcheck": return <MapPin className="h-3.5 w-3.5" aria-hidden="true" />;
		case "http-header-analyzer": return <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />;
		case "cidr-subnet-calculator": return <Network className="h-3.5 w-3.5" aria-hidden="true" />;
	}
}

export function StandaloneToolPage({ tool, locale }: { tool: StandaloneToolDef; locale: Locale }) {
	const copy = tool.copy[locale] ?? tool.copy.en;

	const otherStandalone = standaloneTools
		.filter(item => item.slug !== tool.slug)
		.map(item => ({
			href: localePath(locale, `tools/${item.slug}`),
			title: (item.copy[locale] ?? item.copy.en).name,
			description: (item.copy[locale] ?? item.copy.en).shortDesc
		}));

	const relatedGuides = tool.relatedGuideSlugs
		.map(slug => guides.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof guides)[number] => Boolean(entry))
		.map(entry => ({
			href: contentPath(locale, `guides/${entry.slug}`),
			title: localizedGuideCopy(locale, entry.slug, entry).title,
			description: localizedResourceDescription(locale, "guides", entry)
		}));

	const relatedCatalogTools = tool.relatedToolSlugs
		.map(slug => tools.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof tools)[number] => Boolean(entry))
		.slice(0, 2)
		.map(entry => ({
			href: localePath(locale, `tools/${entry.slug}`),
			title: entry.name,
			description: localizedResourceDescription(locale, "tools", entry)
		}));

	const relatedSignals = tool.relatedFingerprintSlugs
		.map(slug => technologies.find(entry => entry.slug === slug))
		.filter((entry): entry is (typeof technologies)[number] => Boolean(entry))
		.slice(0, 1)
		.map(entry => ({
			href: localePath(locale, `fingerprint/${entry.slug}`),
			title: entry.name,
			description: localizedResourceDescription(locale, "fingerprint", entry)
		}));

	const relatedCards = [...relatedGuides.slice(0, 3), ...relatedCatalogTools, ...relatedSignals].slice(0, 6);

	const bridgeCopy: Record<Locale, { toolsHeading: string; compareTitle: string; compareDesc: string; compareCta: string }> = {
		"zh-cn": {
			toolsHeading: "其他免费实时诊断工具",
			compareTitle: "正在选型多账号指纹浏览器？",
			compareDesc: "按免费额度、内核版本、本地 API 与代理绑定机制横向对比 36+ 款多账号浏览器（Multi-Account Browser）。",
			compareCta: "查看多账号浏览器对比"
		},
		en: {
			toolsHeading: "More Free Live Diagnostic Tools",
			compareTitle: "Choosing the Best Multi Account Browser?",
			compareDesc: "Compare 36+ multi-account and antidetect browsers side by side across free profile quotas, Chromium/Firefox engines, APIs, and proxy support.",
			compareCta: "Compare Multi Account Browsers"
		},
		ja: {
			toolsHeading: "その他の無料診断ツール",
			compareTitle: "無料の指紋ブラウザを比較中ですか？",
			compareDesc: "36種以上のアンチディテクトブラウザを無料枠・価格・エンジン・APIで横並び比較。",
			compareCta: "指紋ブラウザ比較を見る"
		},
		ko: {
			toolsHeading: "다른 무료 실시간 진단 도구",
			compareTitle: "무료 안티디텍트 브라우저를 찾고 계신가요?",
			compareDesc: "36개 이상의 핑거프린트 브라우저를 무료 한도, 가격, 엔진 및 API 기준으로 비교하세요.",
			compareCta: "브라우저 비교 보기"
		},
		es: {
			toolsHeading: "Más herramientas de diagnóstico gratuitas",
			compareTitle: "¿Buscas el mejor navegador antidetect gratis?",
			compareDesc: "Compara más de 36 navegadores antidetect por planes gratuitos, motor, API y soporte proxy.",
			compareCta: "Comparar navegadores"
		},
		pt: {
			toolsHeading: "Mais ferramentas gratuitas de diagnóstico",
			compareTitle: "Procurando o melhor navegador antidetect grátis?",
			compareDesc: "Compare mais de 36 navegadores antidetect por cota gratuita, engine, API e suporte a proxy.",
			compareCta: "Comparar navegadores"
		},
		ru: {
			toolsHeading: "Другие бесплатные онлайн-инструменты",
			compareTitle: "Выбираете бесплатный антидетект-браузер?",
			compareDesc: "Сравните более 36 антидетект-браузеров по бесплатным профилям, движку, API и прокси.",
			compareCta: "Сравнить браузеры"
		}
	};
	const bridge = bridgeCopy[locale] ?? bridgeCopy.en;
	const featuredComparisons = [
		{ slug: "adspower-vs-gologin", label: "AdsPower vs GoLogin" },
		{ slug: "gologin-vs-multilogin", label: "GoLogin vs Multilogin" },
		{ slug: "camoufox-vs-gologin", label: "Camoufox vs GoLogin" }
	];

	const tldrMap: Partial<Record<StandaloneToolDef["slug"], Partial<Record<Locale, { label: string; text: string }>>>> = {
		"my-ip-lookup": {
			"zh-cn": { label: "速答 TL;DR", text: "本工具是免费实时代理 IP 与位置检测工具：打开即显示 IPv4/IPv6、国家城市、ASN、RIR 原生/广播属性与 11 库纯净度，同时核对 WebRTC 与时区是否一致，免登录无日志。" },
			en: { label: "Quick Answer", text: "This live proxy location checker and proxy IP checker reveals your IPv4/IPv6, country/city, ASN, native vs broadcast RIR status, 11-DB purity score, and WebRTC/timezone parity with zero login or logging." }
		},
		"ip-purity-check": {
			"zh-cn": { label: "速答 TL;DR", text: "输入任意 IPv4/IPv6 即可用 11 套公开离线库（DB-IP、RIR、Tor、FireHOL、Spamhaus 等）判断是否为住宅、机房、VPN 或黑名单 IP；分值越高（0–100）越纯净。" },
			en: { label: "Quick Answer", text: "A proxy IP checker identifies whether an IPv4/IPv6 belongs to a residential ISP, mobile network, hosting/datacenter ASN, Tor exit, or blocklist across 11 public offline DBs — higher scores (0–100) mean cleaner IPs." }
		},
		"scamalytics-alternative": {
			"zh-cn": { label: "速答 TL;DR", text: "与 Scamalytics 欺诈分方向相反，本页 0–100 分越高代表越纯净；支持任意代理 IPv4/IPv6 位置与风险实时复查，并附第三方交叉验证入口。" },
			en: { label: "Quick Answer", text: "Unlike Scamalytics fraud points, higher scores here (0–100) mean cleaner residential IPs. Combine this proxy IP & location checker with multi-source cross-checks before using sensitive accounts." }
		},
		"proxy-speed-test": {
			"zh-cn": { label: "速答 TL;DR", text: "实测当前浏览器代理出口到 4 个真实 HTTPS 端点的 RTT、P95、抖动、失败率与下载 Mbps，并回显实际接入 POP 位置，绝不虚构海外节点。" },
			en: { label: "Quick Answer", text: "Run a real browser proxy speed test to measure RTT, P95 latency, jitter, packet loss, concurrent download Mbps, and observed edge POP location over your live egress path — zero fake regional nodes." }
		},
		"user-agent-parser": {
			"zh-cn": { label: "速答 TL;DR", text: "免费本地 User-Agent 解析器：秒看 parsed user agent 浏览器/系统/内核字段，对比 navigator.userAgentData、Sec-CH-UA 与 HTTP 请求头，并附可复制 JS/Python 解析代码。" },
			en: { label: "Quick Answer", text: "Free online user agent parser: inspect parsed user agent fields (browser, version, OS, engine), copy zero-dependency JavaScript/Python parsing code, and compare Client Hints (Sec-CH-UA) vs HTTP headers with zero upload." }
		},
		"browserscan-alternative": {
			"zh-cn": { label: "速答 TL;DR", text: "免登录跑通 8 合 1 实时指纹总分、11 套公开离线 IP 库、WebRTC/DNS、Canvas/WebGL/Audio 与 TLS/JA4 诊断，并附与 BrowserScan 的诚实功能对比。" },
			en: { label: "Quick Answer", text: "Free BrowserScan alternative with instant 8-in-1 fingerprint score, 11 disclosed offline IP DBs, WebRTC/DNS, Canvas/WebGL/Audio, TLS/JA4, and a 5-context Worker/Iframe matrix — no login." }
		},
		"creepjs-alternative": {
			"zh-cn": { label: "速答 TL;DR", text: "实时执行 10 项原型篡改测谎（toDataURL/getParameter/webdriver 等 native code 与 Illegal invocation）、12 项 Brotector/CDP 护盾与 5 上下文矩阵。" },
			en: { label: "Quick Answer", text: "Free CreepJS alternative checking 10 prototype lie invariants (toDataURL, getParameter, webdriver), 12 Brotector/CDP probes, and Window/Worker/Iframe drift in browser memory." }
		},
		"webrtc-leak-test": {
			"zh-cn": { label: "速答 TL;DR", text: "免费在线实时 WebRTC 泄漏检测（零上传）：秒发起 STUN 探测并离线解析 Raw SDP，区分 .local mDNS 与真实公网 srflx，附 Chrome 加固参数。" },
			en: { label: "Quick Answer", text: "Free online WebRTC leak test with zero upload: run an instant STUN probe, parse raw SDP candidates offline, separate harmless .local mDNS placeholders from public IPv4/IPv6 leaks, and copy Chrome disable_non_proxied_udp flags." }
		},
		"2fa-authenticator": {
			"zh-cn": { label: "速答 TL;DR", text: "免费在线 2FA 验证码生成器（纯本地 WebCrypto 零上传）：离线计算 RFC 6238 动态码，支持单条与最多 50 个多账号批量卡片一键复制。" },
			en: { label: "Quick Answer", text: "Free 2FA authenticator online with zero upload: local browser WebCrypto HMAC-SHA1 computes instant 6-digit RFC 6238 TOTP codes for single keys, otpauth:// URIs, or up to 50 batch accounts offline." }
		},
		"canvas-fingerprint-test": {
			"zh-cn": { label: "速答 TL;DR", text: "纯本地双次离屏渲染计算 Canvas 2D 与 WebGL SHA-256 哈希、实测图像熵值、检测随机噪声注入，并审计 toDataURL/getImageData/getParameter 原型完整性。" },
			en: { label: "Quick Answer", text: "Free local Canvas 2D & WebGL fingerprint test: computes SHA-256 hashes, measures local RGB entropy, catches random noise extensions via dual-render comparison, and audits toDataURL prototype tampering." }
		},
		"timezone-language-checker": {
			"zh-cn": { label: "速答 TL;DR", text: "实时比对 Intl 时区、UTC 偏移、navigator.languages 与出口 IP 归属及 HTTP Accept-Language，一键复制 Chrome --lang 与 TZ 启动参数。" },
			en: { label: "Quick Answer", text: "Free timezone & language leak checker: compares Intl timeZone, UTC offset, and navigator.languages against exit GeoIP and Accept-Language headers with copyable Chrome --lang & TZ flags." }
		},
		"currency-converter": {
			"zh-cn": { label: "速答 TL;DR", text: "纯本地 10 币种（USD/EUR/BRL/CNY/GBP/JPY/RUB/IDR/HKD/SGD）汇率与出海汇损计算器，支持自定义参考汇率与手续费 %，请以银行实时牌价为准。" },
			en: { label: "Quick Answer", text: "Free local 10-currency converter & FX fee calculator with editable reference rates, card fee % impact, and copyable summary. Always verify live bank quotes before transacting." }
		},
		"speed-test": {
			"zh-cn": { label: "速答 TL;DR", text: "同源轻量 HTTP RTT、P95、抖动（Jitter）与失败率实测工具，直读浏览器 navigator.connection，零第三方追踪脚本，不虚构千兆带宽。" },
			en: { label: "Quick Answer", text: "Free same-origin browser speed test measuring real HTTP RTT, average, P95, jitter, failure rate, and navigator.connection — zero trackers and no fake 1000 Mbps numbers." }
		},
		"ipcheck": {
			"zh-cn": { label: "速答 TL;DR", text: "聚合 /fpapi/ip 与 /fpapi/echo 真实回显及浏览器 WebRTC、Intl 时区、语言、UA 一致性核查工作台，零虚假风控分。" },
			en: { label: "Quick Answer", text: "All-in-one factual IPCheck workbench combining real exit IP, ASN, location, HTTP/TLS echo, Intl timezone, language, UA, and WebRTC parity — zero fabricated risk scores." }
		},
		"http-header-analyzer": {
			"zh-cn": { label: "速答 TL;DR", text: "100% 浏览器本地解析 DevTools、curl -i 与 JSON 原始头部，核查 UA 与 Sec-CH-UA 一致性、9 项响应安全头与 Set-Cookie 属性，默认凭证脱敏导出。" },
			en: { label: "Quick Answer", text: "100% local HTTP header analyzer parsing DevTools, curl -i, or JSON dumps to verify UA vs Sec-CH-UA parity, 9 response security headers, and Set-Cookie flags with default credential redaction." },
			ja: { label: "要点", text: "DevTools・curl -i・JSON の生ヘッダーをローカル解析し、UA/Sec-CH-UA 整合性と9種のセキュリティヘッダーを自動マスク付きで確認します。" },
			ko: { label: "요약", text: "DevTools·curl -i·JSON 원본 헤더를 로컬에서 분석해 UA/Sec-CH-UA 일치 여부와 보안 헤더 9종을 자동 마스킹과 함께 점검합니다." },
			es: { label: "Resumen", text: "Analiza cabeceras de DevTools, curl -i o JSON localmente: paridad UA vs Sec-CH-UA, 9 cabeceras de seguridad y ocultación automática." },
			pt: { label: "Resumo", text: "Analise cabeçalhos do DevTools, curl -i ou JSON localmente: paridade UA vs Sec-CH-UA, 9 cabeçalhos de segurança e mascaramento padrão." },
			ru: { label: "Кратко", text: "Локальный разбор заголовков из DevTools, curl -i и JSON: сверка UA и Sec-CH-UA, 9 заголовков безопасности и автомаскировка секретов." }
		},
		"cidr-subnet-calculator": {
			"zh-cn": { label: "速答 TL;DR", text: "100% 浏览器本地 BigInt 计算 IPv4/IPv6 子网掩码与 CIDR 可用主机（含 RFC 3021 /31），支持代理池 /24·/64 碰撞去重与最小路由聚合，默认剥离账密。" },
			en: { label: "Quick Answer", text: "100% local BigInt IP subnet mask & CIDR calculator (IPv4/IPv6, RFC 3021 /31, route collapse) plus batch proxy /24 and /64 collision deduplication with credentials stripped by default." },
			ja: { label: "要点", text: "100% ローカル BigInt 演算で IPv4/IPv6 サブネットマスク・CIDR 計算、ルート集約、プロキシ /24・/64 重複除去を認証情報除去付きで実行します。" },
			ko: { label: "요약", text: "100% 로컬 BigInt 연산으로 IPv4/IPv6 서브넷 마스크·CIDR 계산, 경로 병합 및 프록시 /24·/64 충돌 중복 제거를 수행합니다." },
			es: { label: "Resumen", text: "Calculadora local de subred y CIDR (IPv4/IPv6, RFC 3021 /31, agregación) y dedup /24·/64 de proxies sin subir credenciales." },
			pt: { label: "Resumo", text: "Calculadora local de sub-rede e CIDR (IPv4/IPv6, RFC 3021 /31, agregação) e dedup /24·/64 de proxies sem enviar credenciais." },
			ru: { label: "Кратко", text: "Локальный BigInt-калькулятор подсетей и CIDR (IPv4/IPv6, RFC 3021 /31, агрегация) и дедуп /24·/64 с удалением паролей по умолчанию." }
		}
	};
	const tldr = tldrMap[tool.slug]?.[locale];

	return (
		<article className="mx-auto max-w-6xl" data-standalone-tool={tool.slug}>
			<header className="mb-8">
				<p className="eyebrow inline-flex items-center gap-2 text-primary">
					<ToolEyebrowIcon slug={tool.slug} />
					{copy.eyebrow}
				</p>
				<h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{copy.h1}</h1>
				<p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{copy.description}</p>
				{tldr && (
					<div className="mt-4 max-w-3xl rounded-r-xl border-l-2 border-primary bg-primary/[0.06] px-4 py-3 text-sm leading-6 text-foreground/90">
						<span className="mr-2 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">{tldr.label}:</span>
						<span>{tldr.text}</span>
					</div>
				)}
			</header>

			<div className="mb-12">
				{tool.slug === "webrtc-leak-test" && (
					<>
						<WebrtcLeakLab locale={locale} standaloneSlug="webrtc-leak-test" />
						{(() => {
							const ebUrl = locale === "pt"
								? "https://www.ebrower.com/pt/navegador-antidetect-gratis/"
								: locale === "es"
									? "https://www.ebrower.com/es/navegador-antidetect-gratis/"
									: "https://www.ebrower.com/en/free-antidetect-browser/";
							const c = {
								"zh-cn": { h: "2027 WebRTC 泄漏排查与关联工具", p: "重点核查：非代理 UDP（disable_non_proxied_udp）、IPv6 双栈旁路、.local mDNS 占位符与实际公网 srflx 候选地址。", note: "披露：EasyBR 为 BrowserHub 关联产品。", eb: "EasyBR 免费隔离环境" },
								en: { h: "2027 WebRTC Hardening Checklist & Related Tools", p: "Check non-proxied UDP flags (disable_non_proxied_udp), IPv6 dual-stack bypass, .local mDNS placeholders, and public srflx candidates.", note: "Disclosure: EasyBR is a related product of BrowserHub.", eb: "EasyBR Free Profiles" },
								ja: { h: "2027 WebRTC 対策チェックと関連ツール", p: "非プロキシ UDP 制限、IPv6 デュアルスタック漏れ、.local mDNS と公開 srflx 候補の違いを確認してください。", note: "開示：EasyBR は BrowserHub の関連製品です。", eb: "EasyBR 無料プロファイル" },
								ko: { h: "2027 WebRTC 차단 체크리스트 및 관련 도구", p: "비프록시 UDP 제한, IPv6 이중 스택 누출, .local mDNS 및 공인 srflx 후보를 함께 확인하세요.", note: "고지: EasyBR은 BrowserHub 관련 제품입니다.", eb: "EasyBR 무료 프로필" },
								es: { h: "Lista WebRTC 2027 y herramientas relacionadas", p: "Revisa disable_non_proxied_udp, fugas IPv6 de doble pila, marcadores .local mDNS y candidatos srflx públicos.", note: "Aviso: EasyBR es un producto relacionado con BrowserHub.", eb: "EasyBR gratis" },
								pt: { h: "Checklist WebRTC 2027 e ferramentas relacionadas", p: "Confira disable_non_proxied_udp, vazamento IPv6 dual-stack, placeholders .local mDNS e candidatos srflx públicos.", note: "Divulgação: EasyBR é um produto relacionado ao BrowserHub.", eb: "EasyBR grátis" },
								ru: { h: "Чеклист WebRTC 2027 и связанные инструменты", p: "Проверьте флаг disable_non_proxied_udp, утечки IPv6 dual-stack, .local mDNS и публичные srflx-кандидаты.", note: "Раскрытие: EasyBR — связанный с BrowserHub продукт.", eb: "EasyBR бесплатно" }
							}[locale];
							return (
								<div className="mt-6 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 [overflow-wrap:anywhere]" data-leak-crosslinks="webrtc">
									<p className="text-sm font-semibold">{c.h}</p>
									<p className="mt-1 text-xs leading-6 text-muted-foreground">{c.p}</p>
									<div className="mt-3 flex flex-wrap gap-2">
										<Link href={localePath(locale, "tools/ipcheck")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">IPCheck</Link>
										<Link href={localePath(locale, "tools/dns-leak-test")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">DNS Leak Test</Link>
										<Link href={localePath(locale, "tools/speed-test")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Speed Test</Link>
										<Link href={localePath(locale, "tools/whoer-alternative")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Whoer Alternative</Link>
										<Link href={localePath(locale, "tools/2fa-authenticator")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">2FA</Link>
										<Link href={localePath(locale, "tools/currency-converter")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">FX Converter</Link>
										<a href={ebUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">{c.eb}</a>
									</div>
									<p className="mt-2 text-xs text-muted-foreground">{c.note}</p>
								</div>
							);
						})()}
					</>
				)}
				{tool.slug === "ip-purity-check" && <IpPurityLab locale={locale} standaloneSlug="ip-purity-check" />}
				{tool.slug === "cookie-converter" && <CookieConverterLab locale={locale} standaloneSlug="cookie-converter" />}
				{tool.slug === "ja4-fingerprint-lookup" && <Ja4TlsLab locale={locale} standaloneSlug="ja4-fingerprint-lookup" />}
				{tool.slug === "2fa-authenticator" && <Totp2faLab locale={locale} />}
				{tool.slug === "dns-leak-test" && (
					<>
						<DnsLeakLab locale={locale} />
						{(() => {
							const ebUrl = locale === "pt"
								? "https://www.ebrower.com/pt/navegador-antidetect-gratis/"
								: locale === "es"
									? "https://www.ebrower.com/es/navegador-antidetect-gratis/"
									: "https://www.ebrower.com/en/free-antidetect-browser/";
							const c = {
								"zh-cn": { h: "2027 DNS 泄漏排查要点与关联工具", p: "重点核查：SOCKS5 远端解析（socks5h:// / --host-resolver-rules）、浏览器安全 DNS / DoH 冲突（DnsOverHttpsUpgrade）及 IPv6 双栈绕过。", note: "披露：EasyBR 为 BrowserHub 关联产品。", eb: "EasyBR 免费隔离环境" },
								en: { h: "2027 DNS Leak Checklist & Related Tools", p: "Verify SOCKS5 remote DNS (socks5h:// / --host-resolver-rules), DoH (DnsOverHttpsUpgrade) proxy conflicts, and IPv6 dual-stack leaks.", note: "Disclosure: EasyBR is a related product of BrowserHub.", eb: "EasyBR Free Profiles" },
								ja: { h: "2027 DNS リーク対策チェックと関連ツール", p: "SOCKS5 リモート DNS（socks5h://）、DoH 競合、IPv6 デュアルスタック漏れを確認してください。", note: "開示：EasyBR は BrowserHub の関連製品です。", eb: "EasyBR 無料プロファイル" },
								ko: { h: "2027 DNS 누출 체크리스트 및 관련 도구", p: "SOCKS5 원격 DNS(socks5h://), DoH 충돌 및 IPv6 이중 스택 누출을 확인하세요.", note: "고지: EasyBR은 BrowserHub 관련 제품입니다.", eb: "EasyBR 무료 프로필" },
								es: { h: "Lista DNS 2027 y herramientas relacionadas", p: "Verifica DNS remoto SOCKS5 (socks5h://), conflictos DoH y fugas IPv6 de doble pila.", note: "Aviso: EasyBR es un producto relacionado con BrowserHub.", eb: "EasyBR gratis" },
								pt: { h: "Checklist DNS 2027 e ferramentas relacionadas", p: "Verifique DNS remoto SOCKS5 (socks5h://), conflitos DoH e vazamentos IPv6 dual-stack.", note: "Divulgação: EasyBR é um produto relacionado ao BrowserHub.", eb: "EasyBR grátis" },
								ru: { h: "Чеклист DNS 2027 и связанные инструменты", p: "Проверьте удалённый DNS SOCKS5 (socks5h://), конфликты DoH и утечки IPv6 dual-stack.", note: "Раскрытие: EasyBR — связанный с BrowserHub продукт.", eb: "EasyBR бесплатно" }
							}[locale];
							return (
								<div className="mt-6 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 [overflow-wrap:anywhere]" data-leak-crosslinks="dns">
									<p className="text-sm font-semibold">{c.h}</p>
									<p className="mt-1 text-xs leading-6 text-muted-foreground">{c.p}</p>
									<div className="mt-3 flex flex-wrap gap-2">
										<Link href={localePath(locale, "tools/ipcheck")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">IPCheck</Link>
										<Link href={localePath(locale, "tools/webrtc-leak-test")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">WebRTC Leak Test</Link>
										<Link href={localePath(locale, "tools/speed-test")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Speed Test</Link>
										<Link href={localePath(locale, "tools/whoer-alternative")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Whoer Alternative</Link>
										<Link href={localePath(locale, "tools/2fa-authenticator")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">2FA</Link>
										<Link href={localePath(locale, "tools/currency-converter")} className="rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">FX Converter</Link>
										<a href={ebUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">{c.eb}</a>
									</div>
									<p className="mt-2 text-xs text-muted-foreground">{c.note}</p>
								</div>
							);
						})()}
					</>
				)}
				{tool.slug === "whoer-alternative" && (
					<>
						<WorkbenchLab locale={locale} defaultTab="overview" standaloneSlug="whoer-alternative" />
						{(() => {
							const ebrowerUrl = locale === "pt"
								? "https://www.ebrower.com/pt/navegador-antidetect-gratis/"
								: locale === "es"
									? "https://www.ebrower.com/es/navegador-antidetect-gratis/"
									: "https://www.ebrower.com/en/free-antidetect-browser/";
							const whoerLinks = {
								"zh-cn": { heading: "继续深度排查与免费隔离方案", webrtc: "WebRTC 泄漏检测", dns: "DNS 泄漏检测", tz: "时区与语言检测", ebrower: "EasyBR 免费隔离环境", note: "披露：EasyBR 为 BrowserHub 关联产品。" },
								en: { heading: "Run Deep Leak Checks & Free Isolation", webrtc: "WebRTC Leak Test", dns: "DNS Leak Test", tz: "Timezone & Language Checker", ebrower: "EasyBR Free Antidetect Browser", note: "Disclosure: EasyBR is a related product of BrowserHub." },
								ja: { heading: "詳細リーク診断と無料分離環境", webrtc: "WebRTC リーク検査", dns: "DNS リーク検査", tz: "タイムゾーンと言語検査", ebrower: "EasyBR 無料アンチディテクト", note: "開示：EasyBR は BrowserHub の関連製品です。" },
								ko: { heading: "심층 누출 진단 및 무료 격리 환경", webrtc: "WebRTC 누출 테스트", dns: "DNS 누출 테스트", tz: "시간대 및 언어 확인", ebrower: "EasyBR 무료 안티디텍트", note: "고지: EasyBR은 BrowserHub 관련 제품입니다." },
								es: { heading: "Diagnósticos avanzados y perfil aislado gratis", webrtc: "Test de fuga WebRTC", dns: "Test de fuga DNS", tz: "Zona horaria e idioma", ebrower: "EasyBR: navegador antidetect gratis", note: "Aviso: EasyBR es un producto relacionado con BrowserHub." },
								pt: { heading: "Testes avançados e navegador antidetect grátis", webrtc: "Teste de vazamento WebRTC", dns: "Teste de vazamento DNS", tz: "Fuso horário e idioma", ebrower: "EasyBR: navegador antidetect grátis", note: "Divulgação: EasyBR é um produto relacionado ao BrowserHub." },
								ru: { heading: "Глубокая проверка утечек и бесплатные профили", webrtc: "Тест утечек WebRTC", dns: "Тест утечек DNS", tz: "Часовой пояс и язык", ebrower: "EasyBR: бесплатные профили", note: "Раскрытие: EasyBR — связанный с BrowserHub продукт." }
							}[locale];
							return (
								<div className="mt-6 rounded-xl border border-primary/25 bg-primary/[0.04] p-4 [overflow-wrap:anywhere]" data-whoer-crosslinks={locale}>
									<p className="text-sm font-semibold">{whoerLinks.heading}</p>
									<div className="mt-3 flex flex-wrap gap-2">
										<Link href={localePath(locale, "tools/webrtc-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{whoerLinks.webrtc}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
										<Link href={localePath(locale, "tools/dns-leak-test")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{whoerLinks.dns}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
										<Link href={localePath(locale, "tools/timezone-language-checker")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">{whoerLinks.tz}<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
										<a href={ebrowerUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10">{whoerLinks.ebrower}<ArrowRight className="h-3 w-3" aria-hidden="true" /></a>
									</div>
									<p className="mt-2 text-xs text-muted-foreground">{whoerLinks.note}</p>
								</div>
							);
						})()}
					</>
				)}
				{tool.slug === "iphey-alternative" && <WorkbenchLab locale={locale} defaultTab="antibot" standaloneSlug="iphey-alternative" />}
				{tool.slug === "scamalytics-alternative" && <IpPurityLab locale={locale} standaloneSlug="scamalytics-alternative" />}
				{tool.slug === "proxy-speed-test" && <ProxySpeedTestLab locale={locale} />}
				{tool.slug === "proxy-format-converter" && <ProxyFormatConverterLab locale={locale} />}
				{tool.slug === "my-ip-lookup" && <MyIpLookupLab locale={locale} />}
				{tool.slug === "user-agent-parser" && <UserAgentParserLab locale={locale} />}
				{tool.slug === "browserscan-alternative" && <BrowserscanAlternativeLab locale={locale} />}
				{tool.slug === "creepjs-alternative" && <CreepjsAlternativeLab locale={locale} />}
				{tool.slug === "canvas-fingerprint-test" && <CanvasFingerprintTestLab locale={locale} />}
				{tool.slug === "timezone-language-checker" && <TimezoneLanguageCheckerLab locale={locale} />}
				{tool.slug === "currency-converter" && <CurrencyConverterLab locale={locale} />}
				{tool.slug === "speed-test" && <SpeedTestLab locale={locale} />}
				{tool.slug === "ipcheck" && <IpcheckLab locale={locale} />}
				{tool.slug === "http-header-analyzer" && <HttpHeaderAnalyzerLab locale={locale} />}
				{tool.slug === "cidr-subnet-calculator" && (
					<>
						<CidrSubnetCalculatorLab locale={locale} />
						<div className="mt-5 flex flex-wrap gap-2 rounded-xl border border-primary/20 bg-primary/[0.04] p-3.5 [overflow-wrap:anywhere]" data-cidr-crosslinks={locale}>
							<Link href={localePath(locale, "tools/proxy-format-converter")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Proxy Format Converter<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
							<Link href={localePath(locale, "tools/ipcheck")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">IPCheck<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
							<Link href={localePath(locale, "tools/http-header-analyzer")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">HTTP Header Analyzer<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
							<Link href={contentPath(locale, "guides/proxy-leak-debugging-2027")} className="inline-flex items-center gap-1 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary/50 hover:text-primary">Proxy Leak Debugging (2027)<ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
						</div>
					</>
				)}
			</div>

			<section className="mt-10">
				<h2 className="text-xl font-semibold">{copy.featuresHeading}</h2>
				<ul className="mt-5 grid gap-3 sm:grid-cols-2">
					{copy.features.map(feature => (
						<li key={feature} className="bento-card rounded-lg px-4 py-3 text-sm leading-6">
							<Check className="mr-2 inline h-4 w-4 text-success" aria-hidden="true" />
							{feature}
						</li>
					))}
				</ul>
			</section>

			<section className="mt-10">
				<h2 className="text-xl font-semibold">{copy.stepsHeading}</h2>
				<ol className="mt-4 list-decimal space-y-3 pl-6 text-sm leading-7 text-muted-foreground">
					{copy.steps.map(step => (
						<li key={step}>{step}</li>
					))}
				</ol>
			</section>

			<div className="mt-10 space-y-8">
				{copy.sections.map(section => (
					<section key={section.heading}>
						<h2 className="text-xl font-semibold">{section.heading}</h2>
						<SectionBody body={section.body} className="mt-4" />
					</section>
				))}
			</div>

			<section className="mt-12 border-t pt-8" id="faq">
				<h2 className="text-xl font-semibold">{copy.faqHeading}</h2>
				<dl className="mt-4 divide-y">
					{copy.faq.map(row => (
						<div key={row.question} className="py-4">
							<dt className="font-semibold">{row.question}</dt>
							<dd className="mt-2 text-sm leading-7 text-muted-foreground">{row.answer}</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="mt-12 border-t pt-8">
				<h2 className="text-xl font-semibold">{copy.relatedHeading}</h2>
				<div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{relatedCards.map(entry => (
						<Link key={entry.href} href={entry.href} className="group flex h-full flex-col rounded-xl border bg-card p-4 transition-colors hover:border-primary/40">
							<div className="flex items-center justify-between gap-3">
								<h3 className="font-semibold tracking-tight">{entry.title}</h3>
								<ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
							</div>
							<p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{entry.description}</p>
						</Link>
					))}
				</div>
			</section>

			<section className="mt-10 border-t pt-8">
				<h2 className="text-lg font-semibold">{bridge.toolsHeading}</h2>
				<div className="mt-4 flex flex-wrap gap-2">
					{otherStandalone.map(entry => (
						<Link
							key={entry.href}
							href={entry.href}
							className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
						>
							<span>{entry.title}</span>
							<ArrowRight className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
						</Link>
					))}
				</div>
			</section>

			{(tool.slug === "browserscan-alternative" || tool.slug === "creepjs-alternative") && (
				<FlagshipGuideBlock slug={tool.slug} locale={locale} />
			)}

			{(tool.slug === "browserscan-alternative" || tool.slug === "webrtc-leak-test" || tool.slug === "dns-leak-test" || tool.slug === "canvas-fingerprint-test" || tool.slug === "2fa-authenticator" || tool.slug === "whoer-alternative" || tool.slug === "currency-converter" || tool.slug === "speed-test" || tool.slug === "ipcheck" || tool.slug === "http-header-analyzer" || tool.slug === "cidr-subnet-calculator") && (
				<CiteToolBox slug={tool.slug} toolName={copy.name} locale={locale} />
			)}

			<section className="mt-10 rounded-xl border border-primary/25 bg-primary/[0.04] p-5">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div className="max-w-2xl">
						<h2 className="text-base font-semibold">{bridge.compareTitle}</h2>
						<p className="mt-1 text-sm leading-6 text-muted-foreground">{bridge.compareDesc}</p>
					</div>
					<Link
						href={localePath(locale, "compare")}
						className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-card px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
					>
						<span>{bridge.compareCta}</span>
						<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
					</Link>
				</div>
				<div className="mt-3 flex flex-wrap gap-2">
					{featuredComparisons.map(item => (
						<Link
							key={item.slug}
							href={localePath(locale, `compare/${item.slug}`)}
							className="rounded-md border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
						>
							{item.label}
						</Link>
					))}
				</div>
			</section>
		</article>
	);
}
