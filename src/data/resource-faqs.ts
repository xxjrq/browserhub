/**
 * Shared, fact-grounded FAQs for Browser, Tool and Fingerprint detail pages.
 * All answers derive strictly from reviewed catalogue/verified fields and never
 * invent benchmark scores, unverified prices or detection outcomes.
 * Zero React imports so standalone Node scripts can transpile it safely.
 */
import type { Locale } from "@/lib/locale-ui";

export type ResourceFaqItem = { question: string; answer: string };

const faqHeadingByLocale: Record<Locale, string> = {
	"zh-cn": "常见问题",
	en: "Frequently asked questions",
	ja: "よくある質問",
	ko: "자주 묻는 질문",
	es: "Preguntas frecuentes",
	pt: "Perguntas frequentes",
	ru: "Часто задаваемые вопросы"
};

export const resourceFaqHeading = (locale: Locale) => faqHeadingByLocale[locale] ?? faqHeadingByLocale.en;

export function browserDetailFaqs(
	locale: Locale,
	item: { name: string; free: string; price: string; platforms: string[]; storage: string; api: boolean; automation: boolean }
): ResourceFaqItem[] {
	const plat = item.platforms.join(", ") || "desktop";
	const autoText = {
		"zh-cn": item.api || item.automation ? "公开资料记录了 API 或自动化相关能力，接入前请核对当前文档权限与配额。" : "本次资料快照尚未确认 API 或自动化能力，请以官网最新文档为准。",
		en: item.api || item.automation ? "Public documentation references API or automation capabilities; confirm exact endpoints and plan limits on the vendor site." : "API or automation support was not confirmed in this snapshot; verify directly in the current vendor documentation.",
		ja: item.api || item.automation ? "公開資料に API または自動化関連の記載があります。最新の仕様と制限は公式サイトで確認してください。" : "このスナップショットでは API や自動化の対応を確認できていません。公式ドキュメントでご確認ください。",
		ko: item.api || item.automation ? "공개 문서에 API 또는 자동화 기능이 언급되어 있습니다. 정확한 사양과 요금제 한도는 공식 사이트에서 확인하세요." : "이 스냅샷에서는 API 또는 자동화 지원이 확인되지 않았습니다. 최신 공식 문서를 확인하세요.",
		es: item.api || item.automation ? "La documentación pública menciona capacidades de API o automatización; confirma límites y planes en el sitio oficial." : "El soporte de API o automatización no se confirmó en esta revisión; compruébalo en la documentación oficial.",
		pt: item.api || item.automation ? "A documentação pública menciona recursos de API ou automação; confirme limites e planos no site oficial." : "O suporte a API ou automação não foi confirmado nesta revisão; verifique na documentação oficial.",
		ru: item.api || item.automation ? "В открытой документации упоминаются API или функции автоматизации; уточните лимиты на официальном сайте." : "Поддержка API или автоматизации не подтверждена в этом снимке; проверьте актуальную документацию."
	}[locale];

	if (locale === "zh-cn") return [
		{ question: `${item.name} 的免费额度与价格快照是什么？`, answer: `当前记录：免费额度「${item.free}」，价格「${item.price}」。套餐可能随时间调整，请以官网最新价格页为准。` },
		{ question: `${item.name} 支持哪些操作系统和存储方式？`, answer: `支持平台包括 ${plat}；存储模式记录为「${item.storage}」。部署前建议确认数据备份与团队权限边界。` },
		{ question: `${item.name} 是否支持 API 或浏览器自动化？`, answer: autoText }
	];
	if (locale === "ja") return [
		{ question: `${item.name} の無料枠と料金スナップショットは？`, answer: `現在の記録では無料枠「${item.free}」、料金「${item.price}」です。最新条件は公式サイトで確認してください。` },
		{ question: `${item.name} の対応OSと保存方式は？`, answer: `対応環境は ${plat}、保存方式は「${item.storage}」と記録されています。` },
		{ question: `${item.name} は API や自動化に対応していますか？`, answer: autoText }
	];
	if (locale === "ko") return [
		{ question: `${item.name}의 무료 한도와 가격 스냅샷은?`, answer: `현재 기록: 무료 한도 "${item.free}", 가격 "${item.price}". 최신 조건은 공식 사이트에서 확인하세요.` },
		{ question: `${item.name}의 지원 플랫폼과 저장 방식은?`, answer: `지원 플랫폼은 ${plat}이며 저장 방식은 "${item.storage}"로 기록되어 있습니다.` },
		{ question: `${item.name}는 API 또는 자동화를 지원하나요?`, answer: autoText }
	];
	if (locale === "es") return [
		{ question: `¿Cuál es el plan gratuito y precio registrado de ${item.name}?`, answer: `Registro actual: plan gratuito "${item.free}", precio "${item.price}". Confirma los términos vigentes en el sitio oficial.` },
		{ question: `¿Qué plataformas y almacenamiento ofrece ${item.name}?`, answer: `Plataformas listadas: ${plat}. Modelo de almacenamiento registrado: "${item.storage}".` },
		{ question: `¿${item.name} admite API o automatización?`, answer: autoText }
	];
	if (locale === "pt") return [
		{ question: `Qual é o plano gratuito e preço registrado do ${item.name}?`, answer: `Registro atual: plano gratuito "${item.free}", preço "${item.price}". Confirme os valores atuais no site oficial.` },
		{ question: `Quais plataformas e armazenamento o ${item.name} utiliza?`, answer: `Plataformas listadas: ${plat}. Armazenamento registrado: "${item.storage}".` },
		{ question: `O ${item.name} oferece API ou automação?`, answer: autoText }
	];
	if (locale === "ru") return [
		{ question: `Какой бесплатный лимит и цена указаны для ${item.name}?`, answer: `Текущий снимок: бесплатный план «${item.free}», цена «${item.price}». Актуальные условия проверяйте на официальном сайте.` },
		{ question: `Какие платформы и тип хранилища поддерживает ${item.name}?`, answer: `Платформы: ${plat}. Модель хранения: «${item.storage}».` },
		{ question: `Есть ли у ${item.name} API или автоматизация?`, answer: autoText }
	];
	return [
		{ question: `What is the recorded free plan and pricing for ${item.name}?`, answer: `Current catalogue snapshot: free tier "${item.free}", pricing "${item.price}". Always confirm current terms on the vendor pricing page.` },
		{ question: `Which platforms and storage model does ${item.name} list?`, answer: `Listed platforms: ${plat}. Documented storage model: "${item.storage}". Confirm backup and team-permission limits before migration.` },
		{ question: `Does ${item.name} support API or browser automation?`, answer: autoText }
	];
}

export function toolDetailFaqs(
	locale: Locale,
	item: { name: string; platforms: string[]; pricing: string }
): ResourceFaqItem[] {
	const plat = item.platforms.join(", ") || "Web";
	if (locale === "zh-cn") return [
		{ question: `${item.name} 的定位和运行平台是什么？`, answer: `${item.name} 收录于 BrowserHub 检测与自动化工具库，主要运行平台为 ${plat}，使用前请核对官方文档与最新授权条件。` },
		{ question: `${item.name} 的检测结果能代替风控结论吗？`, answer: `不能。公开工具只反映特定浏览器 API、网络或自动化信号，应结合真实业务场景与多维度对比综合判断。` }
	];
	if (locale === "ja") return [
		{ question: `${item.name} の対応環境は？`, answer: `${item.name} の対応環境は ${plat} です。最新の仕様と利用条件は公式サイトで確認してください。` },
		{ question: `${item.name} の結果はそのまま判定基準になりますか？`, answer: `いいえ。公開ツールは特定の API やネットワーク信号のみを示します。複数の指標と組み合わせて確認してください。` }
	];
	if (locale === "ko") return [
		{ question: `${item.name}의 실행 환경은 무엇인가요?`, answer: `${item.name}의 주요 플랫폼은 ${plat}입니다. 최신 기능과 라이선스는 공식 문서를 확인하세요.` },
		{ question: `${item.name} 결과를 최종 차단 기준으로 봐도 되나요?`, answer: `아니요. 공개 도구는 특정 API나 네트워크 신호만 보여 주므로 여러 항목을 함께 검토해야 합니다.` }
	];
	if (locale === "es") return [
		{ question: `¿En qué plataformas se ejecuta ${item.name}?`, answer: `${item.name} figura con soporte principal para ${plat}. Confirma los requisitos y licencias actuales en su documentación oficial.` },
		{ question: `¿Equivale el resultado de ${item.name} a un veredicto de riesgo?`, answer: `No. Las herramientas públicas muestran señales técnicas concretas y deben interpretarse junto con otras comprobaciones.` }
	];
	if (locale === "pt") return [
		{ question: `Em quais plataformas o ${item.name} funciona?`, answer: `O ${item.name} lista suporte principal para ${plat}. Confirme requisitos e licenças na documentação oficial.` },
		{ question: `O resultado do ${item.name} substitui uma análise de risco?`, answer: `Não. Ferramentas públicas exibem apenas sinais técnicos específicos e devem ser avaliadas em conjunto.` }
	];
	if (locale === "ru") return [
		{ question: `На каких платформах работает ${item.name}?`, answer: `Для ${item.name} указаны платформы: ${plat}. Актуальные условия и лицензию уточняйте на официальном сайте.` },
		{ question: `Можно ли считать результат ${item.name} окончательным вердиктом?`, answer: `Нет. Открытые инструменты показывают лишь отдельные технические сигналы и не заменяют комплексную проверку.` }
	];
	return [
		{ question: `Which platforms does ${item.name} run on?`, answer: `${item.name} is catalogued for ${plat}. Confirm current requirements, pricing and licence terms on the official website.` },
		{ question: `Does a ${item.name} result guarantee platform risk outcomes?`, answer: `No. Public diagnostic tools only report specific browser, network or automation signals and should be combined with broader checks.` }
	];
}

export function fingerprintDetailFaqs(
	locale: Locale,
	item: { name: string }
): ResourceFaqItem[] {
	if (locale === "zh-cn") return [
		{ question: `${item.name} 信号为什么会被用于浏览器识别？`, answer: `浏览器暴露的 ${item.name} 特征常与操作系统、硬件、网络路径或运行时环境强相关，与其它信号组合后能显著提高环境区分度。` },
		{ question: `如何正确排查 ${item.name} 的一致性问题？`, answer: `建议先用 BrowserHub 本地工具箱或公开检测站记录基线值，再核对 UA、平台、时区、字体与代理出口是否自相矛盾。` }
	];
	if (locale === "ja") return [
		{ question: `${item.name} がブラウザ識別に使われる理由は？`, answer: `${item.name} の値は OS、ハードウェア、ネットワーク環境と結び付きやすく、他の信号と組み合わせて識別精度を高めます。` },
		{ question: `${item.name} の整合性を確認する方法は？`, answer: `基準値を記録し、UA、プラットフォーム、タイムゾーン、フォント、プロキシ出口の矛盾を順番に確認します。` }
	];
	if (locale === "ko") return [
		{ question: `${item.name} 신호가 브라우저 식별에 쓰이는 이유는?`, answer: `${item.name} 값은 운영체제, 하드웨어, 네트워크 특성과 연결되기 쉬워 다른 신호와 결합하면 환경 구분력이 높아집니다.` },
		{ question: `${item.name} 일관성은 어떻게 점검하나요?`, answer: `기준값을 기록한 뒤 UA, 플랫폼, 시간대, 폰트, 프록시 출구 간 모순 여부를 순서대로 확인합니다.` }
	];
	if (locale === "es") return [
		{ question: `¿Por qué se utiliza ${item.name} en el fingerprinting?`, answer: `Los valores de ${item.name} suelen reflejar rasgos del sistema, hardware o red y, combinados con otras señales, ayudan a diferenciar entornos.` },
		{ question: `¿Cómo verificar la coherencia de ${item.name}?`, answer: `Registra una línea base y contrasta ${item.name} con el User-Agent, plataforma, zona horaria, fuentes y salida de proxy.` }
	];
	if (locale === "pt") return [
		{ question: `Por que ${item.name} é usado em fingerprinting?`, answer: `Os sinais de ${item.name} costumam refletir características do sistema, hardware ou rede e aumentam a diferenciação quando combinados.` },
		{ question: `Como verificar a consistência de ${item.name}?`, answer: `Registre uma linha de base e compare ${item.name} com User-Agent, plataforma, fuso horário, fontes e saída de proxy.` }
	];
	if (locale === "ru") return [
		{ question: `Почему сигнал ${item.name} используется для идентификации?`, answer: `Значения ${item.name} часто зависят от ОС, железа и сети и в сочетании с другими параметрами помогают различать профили.` },
		{ question: `Как проверять согласованность ${item.name}?`, answer: `Зафиксируйте базовые значения и сравните ${item.name} с User-Agent, платформой, часовым поясом, шрифтами и прокси.` }
	];
	return [
		{ question: `Why is ${item.name} used in browser fingerprinting?`, answer: `${item.name} values often correlate with OS, hardware, network path or runtime traits; combined with other signals they help distinguish browser profiles.` },
		{ question: `How should you audit ${item.name} consistency?`, answer: `Record a baseline with BrowserHub's local diagnostic lab or public checkers, then compare ${item.name} against UA, platform, timezone, fonts and proxy exit.` }
	];
}
