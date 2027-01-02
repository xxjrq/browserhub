import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave19: StandaloneToolDef[] = [
	{
		slug: "currency-converter",
		categorySlug: "privacy-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserscan", "adspower", "gologin"],
		relatedGuideSlugs: ["free-antidetect-browser-quotas-2026", "antidetect-browser-for-amazon-ecommerce", "best-antidetect-browsers-2026"],
		relatedFingerprintSlugs: ["timezone", "language"],
		keywords: [
			"currency converter",
			"fx fee calculator",
			"usd to brl calculator",
			"cny to usd calculator",
			"汇率换算",
			"出海汇损计算器"
		],
		copy: {
			"zh-cn": {
				name: "多币种汇率与汇损计算器",
				title: "多币种汇率与出海汇损计算器",
				eyebrow: "可编辑参考汇率 · 纯本地计算",
				h1: "多币种汇率与出海广告/SaaS 汇损计算器",
				shortDesc: "支持 10 大主流出海币种（USD/EUR/BRL/CNY/GBP/JPY/RUB/IDR/HKD/SGD），可自定义参考汇率与刷卡汇损%。",
				description: "纯浏览器本地多币种汇率与出海汇损计算器：支持 10 种常用币种、可编辑参考汇率、手续费 % 测算与一键复制汇总表。请以银行实时牌价为准。",
				featuresHeading: "核心计算能力",
				features: [
					"覆盖 USD、EUR、BRL、CNY、GBP、JPY、RUB、IDR、HKD、SGD 10 大常用出海币种",
					"支持手动编辑参考汇率，直接填银行或虚拟卡实时报价测算",
					"内置刷卡/结汇手续费 %（汇损）测算，同步展示折算额、手续费与扣费后净额",
					"10 币种汇总表与一键复制摘要，全程纯本地运算零上传"
				],
				stepsHeading: "如何使用汇损计算器",
				steps: [
					"选择源币种与目标币种，输入金额或点击快捷预设。",
					"按你的支付通道填写汇损/手续费 %，或手动输入实际参考汇率。",
					"查看 10 币种对比表并点击「复制换算摘要」留存预算记录。"
				],
				sections: [
					{
						heading: "为什么必须标注「可编辑参考汇率」",
						body: "广告平台扣款、跨境 SaaS 订阅和虚拟卡结汇往往采用卡组织或银行当日牌价，并额外叠加 1%–4% 货币转换费。本工具不伪造实时银行 API，默认提供便于估算的可编辑参考汇率，建议在大额付款前手动填入银行或支付平台真实牌价。"
					}
				],
				faqHeading: "常见问题",
				faq: [
					{
						question: "这里的汇率是银行实时牌价吗？",
						answer: "不是。本工具使用可编辑参考汇率并标明提示，请以银行、卡组织或支付渠道的实时牌价为准。"
					},
					{
						question: "如何计算广告账户或 SaaS 订阅的刷卡汇损？",
						answer: "输入账单金额后，在「汇损 / 刷卡手续费 (%)」栏填入银行或虚拟卡标示的手续费比例，即可查看折算额、预估费用与含费有效汇率。"
					},
					{
						question: "支持哪些币种互相换算？",
						answer: "支持 USD、EUR、BRL、CNY、GBP、JPY、RUB、IDR、HKD、SGD 共 10 种币种双向互换及同步汇总。"
					}
				],
				relatedHeading: "相关工具与指南",
				cta: {
					badge: "跨境预算与多账号隔离",
					badgeRisk: "预算测算完成",
					titleNormal: "核算完出海成本？为每个店铺/广告号隔离独立环境",
					titleRisk: "多币种账户管理请配合独立代理与指纹环境",
					bodyNormal: "EasyBR 提供 5 个永久免费本地隔离环境，方便将不同国家店铺与广告账户彻底隔离。",
					bodyRisk: "避免不同国家账单与浏览器环境混用，可使用 EasyBR 免费 5 个隔离环境。",
					primaryLabel: "领取 5 个免费独立环境",
					secondaryLabel: "对比 36 款指纹浏览器",
					disclosure: "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			en: {
				name: "Currency & FX Fee Converter",
				title: "Currency Converter & FX Fee Calculator",
				eyebrow: "Editable Reference Rates · Local",
				h1: "Multi-Currency Converter & FX Fee Calculator",
				shortDesc: "Convert 10 currencies (USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD, SGD) with editable rates and FX fee %.",
				description: "Free local currency converter & FX fee calculator for SaaS and ad spend across 10 currencies with editable reference rates and copyable summaries.",
				featuresHeading: "Key Features",
				features: [
					"10 key currencies: USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD, and SGD",
					"Editable reference rate field — override defaults with your exact bank or card quote",
					"Built-in FX / card-conversion fee % showing gross amount, fee cost, net total, and effective rate",
					"10-currency comparison table and one-click copyable summary — 100% browser-local"
				],
				stepsHeading: "How to Calculate FX Cost",
				steps: [
					"Pick source and target currencies and enter an amount or choose a preset.",
					"Enter your card or payment FX fee % and optionally override the reference rate.",
					"Review the 10-currency summary table and copy the breakdown for budgeting."
				],
				sections: [
					{
						heading: "Why Editable Reference Rates Are More Honest",
						body: "Card networks, ad platforms, and banks each settle international invoices at slightly different spreads plus 1%–4% FX fees. Instead of pretending to stream a live bank feed, this calculator ships editable reference rates so you can plug in your exact invoice quote and see the real fee impact locally."
					}
				],
				faqHeading: "Frequently Asked Questions",
				faq: [
					{
						question: "Are these live bank exchange rates?",
						answer: "No. They are editable reference rates for quick budgeting. Always verify live quotes with your bank, card network, or payment provider before transacting."
					},
					{
						question: "How do I model card FX markup or settlement fees?",
						answer: "Enter the percentage in the FX / Card Fee (%) input to inspect gross conversion, estimated fee cost, net amount after fee, and the effective rate."
					},
					{
						question: "Does this converter send my numbers to a server?",
						answer: "No. All math runs locally in your browser with zero uploads or tracking of entered amounts."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Multi-Region Setup",
					badgeRisk: "Budget Ready",
					titleNormal: "Managing ad accounts or stores across multiple currencies?",
					titleRisk: "Isolate each regional account in its own browser profile",
					bodyNormal: "EasyBR offers 5 free isolated local browser profiles to keep regional cookies, proxies, and sessions separated.",
					bodyRisk: "Keep multi-currency billing sessions cleanly separated with EasyBR (5 free profiles).",
					primaryLabel: "Get 5 Free Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			ja: {
				name: "通貨換算・為替手数料計算",
				title: "通貨換算・為替手数料シミュレーター",
				eyebrow: "編集可能な参考レート · ローカル",
				h1: "多通貨換算・広告/SaaS 為替手数料計算ツール",
				shortDesc: "USD・EUR・BRL・CNY・GBP・JPY・RUB・IDR・HKD・SGD の10通貨を参考レートと手数料%で試算。",
				description: "10通貨対応のローカル通貨換算・為替手数料計算ツール。編集可能な参考レートとコピー可能な要約表を提供。決済前に銀行レートを確認してください。",
				featuresHeading: "主な機能",
				features: [
					"USD・EUR・BRL・CNY・GBP・JPY・RUB・IDR・HKD・SGD の10通貨に対応",
					"参考レートを手動編集し、実際の銀行・カード会社の提示値で試算可能",
					"為替・決済手数料(%)を含めた総額・手数料・控除後・実効レートを表示",
					"10通貨一覧とワンクリック要約コピー（ブラウザ内ローカル計算）"
				],
				stepsHeading: "使い方",
				steps: [
					"変換元・変換先の通貨と金額（またはプリセット）を選びます。",
					"手数料(%)やカスタムレートを必要に応じて入力します。",
					"10通貨の一覧表を確認し、要約をコピーして予算管理に活用します。"
				],
				sections: [
					{
						heading: "参考レートを明示する理由",
						body: "実際の請求額はカード会社や銀行の決済時点スプレッドと手数料に左右されます。本ツールはリアルタイムAPIを装わず、編集可能な参考レートで安全に試算できます。"
					}
				],
				faqHeading: "よくある質問",
				faq: [
					{
						question: "表示されているレートはリアルタイムの銀行レートですか？",
						answer: "いいえ。編集可能な参考レートです。実際の取引前に銀行・決済事業者の最新レートを確認してください。"
					},
					{
						question: "入力した金額は外部に送信されますか？",
						answer: "いいえ。計算はすべてブラウザのローカル環境で完結します。"
					},
					{
						question: "手数料(%)はどう計算されますか？",
						answer: "参考換算額から指定した割合を差し引き、控除後の金額と実効レートを自動計算します。"
					}
				],
				relatedHeading: "関連ツール・ガイド",
				cta: {
					badge: "複数地域アカウント管理",
					badgeRisk: "試算完了",
					titleNormal: "複数通貨・複数地域のアカウントを安全に分離",
					titleRisk: "地域ごとのブラウザ環境を個別に管理",
					bodyNormal: "EasyBR は5つの無料分離プロファイルを提供し、Cookie とプロキシを地域別に管理できます。",
					bodyRisk: "EasyBR の5つの無料プロファイルで作業環境を整理できます。",
					primaryLabel: "無料5プロファイルを取得",
					secondaryLabel: "36製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "환율 및 수수료 계산기",
				title: "다중 통화 환율 및 환전 수수료 계산기",
				eyebrow: "편집 가능 참고 환율 · 로컬",
				h1: "10개 통화 환율 및 해외 결제 수수료 계산기",
				shortDesc: "USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD, SGD 환산과 수수료(%) 시뮬레이션.",
				description: "브라우저 로컬에서 10개 통화 환산과 해외 광고/SaaS 환전 수수료를 계산하세요. 편집 가능한 참고 환율이며 실제 은행 환율을 별도 확인하세요.",
				featuresHeading: "주요 기능",
				features: [
					"USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD, SGD 10개 통화 지원",
					"참고 환율을 직접 수정해 실제 은행/카드사 환율 반영 가능",
					"수수료(%) 기반 환산액, 수수료 비용, 실수령액 및 실효 환율 계산",
					"10개 통화 요약표 및 원클릭 복사(서버 전송 없음)"
				],
				stepsHeading: "사용 방법",
				steps: [
					"기준 통화와 대상 통화를 선택하고 금액을 입력합니다.",
					"수수료(%)와 필요 시 사용자 지정 환율을 입력합니다.",
					"10개 통화 요약표를 확인하고 결과를 복사합니다."
				],
				sections: [
					{
						heading: "편집 가능한 참고 환율을 제공하는 이유",
						body: "해외 결제는 카드사와 은행마다 스프레드와 수수료가 다릅니다. 본 도구는 실시간 은행 API를 가장하지 않고 편집 가능한 참고 환율로 투명하게 비용을 추정합니다."
					}
				],
				faqHeading: "자주 묻는 질문",
				faq: [
					{
						question: "실시간 은행 환율인가요?",
						answer: "아니요. 편집 가능한 참고 환율입니다. 실제 결제 전 은행 또는 결제사 실시간 환율을 확인하세요."
					},
					{
						question: "입력 값이 서버로 전송되나요?",
						answer: "아니요. 모든 계산은 브라우저 내부에서만 수행됩니다."
					},
					{
						question: "수수료(%) 계산은 어떻게 되나요?",
						answer: "환산 금액에 입력한 수수료율을 적용해 수수료 비용과 차감 후 금액, 실효 환율을 계산합니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "다중 지역 계정 분리",
					badgeRisk: "계산 완료",
					titleNormal: "여러 국가 계정을 별도 브라우저 프로필로 분리",
					titleRisk: "결제 환경과 프록시를 깔끔하게 격리하세요",
					bodyNormal: "EasyBR은 5개의 무료 격리 프로필을 제공해 지역별 세션을 분리합니다.",
					bodyRisk: "EasyBR 무료 5개 프로필로 계정을 안전하게 관리하세요.",
					primaryLabel: "무료 프로필 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Conversor de divisas y FX",
				title: "Conversor de divisas y calculadora FX",
				eyebrow: "Tipos editables · Cálculo local",
				h1: "Conversor de 10 divisas y calculadora de comisiones FX",
				shortDesc: "Convierte USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD y SGD con tipos editables y comisión %.",
				description: "Calculadora local de divisas y comisiones FX para publicidad y SaaS en 10 monedas. Tipos de referencia editables: confirma la cotización bancaria real.",
				featuresHeading: "Funciones clave",
				features: [
					"10 divisas: USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD y SGD",
					"Tipos de referencia editables para introducir la cotización exacta de tu banco",
					"Cálculo de comisión / spread (%) con bruto, coste, neto y tipo efectivo",
					"Tabla comparativa y copia de resumen en un clic (100% local)"
				],
				stepsHeading: "Cómo usarlo",
				steps: [
					"Elige divisa de origen y destino e introduce el importe.",
					"Ajusta el % de comisión y, si quieres, el tipo personalizado.",
					"Revisa la tabla de 10 divisas y copia el resumen."
				],
				sections: [
					{
						heading: "Por qué usamos tipos de referencia editables",
						body: "Los cargos internacionales varían según banco, tarjeta y comisiones de conversión. Esta calculadora prioriza la transparencia permitiéndote editar el tipo exacto de tu factura sin prometer una API bancaria en vivo."
					}
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{
						question: "¿Son tipos de cambio bancarios en vivo?",
						answer: "No. Son tipos de referencia editables. Confirma siempre el tipo real con tu banco o proveedor de pago."
					},
					{
						question: "¿Se envían mis datos a algún servidor?",
						answer: "No. Todo se calcula localmente en tu navegador."
					},
					{
						question: "¿Cómo se aplica la comisión %?",
						answer: "Se descuenta sobre el importe convertido de referencia para mostrar el coste estimado, el neto y el tipo efectivo."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Operación multiregión",
					badgeRisk: "Presupuesto listo",
					titleNormal: "Separa tus cuentas por región y moneda",
					titleRisk: "Evita mezclar sesiones de distintos países",
					bodyNormal: "EasyBR ofrece 5 perfiles locales gratuitos para aislar cookies, proxies y zona horaria.",
					bodyRisk: "Gestiona cuentas internacionales con 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			pt: {
				name: "Conversor de moedas e taxas",
				title: "Conversor de moedas e taxas FX (local)",
				eyebrow: "Taxas editáveis · 100% local",
				h1: "Conversor de 10 moedas e calculadora de spread / FX",
				shortDesc: "Converta USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD e SGD com taxa editável e cálculo de spread %.",
				description: "Calculadora local de câmbio e taxas FX para anúncios e SaaS em 10 moedas. Taxas de referência editáveis — confirme sempre no seu banco.",
				featuresHeading: "Principais recursos",
				features: [
					"10 moedas essenciais: USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD e SGD",
					"Campo de taxa editável para usar a cotação exata do seu banco ou cartão",
					"Simulação de spread/taxa (%) mostrando valor bruto, custo, líquido e taxa efetiva",
					"Tabela com 10 moedas e botão para copiar o resumo localmente"
				],
				stepsHeading: "Como calcular câmbio e taxas",
				steps: [
					"Escolha a moeda de origem e destino e informe o valor desejado.",
					"Defina o percentual de taxa/spread (%) e ajuste a taxa se necessário.",
					"Confira a tabela de 10 moedas e copie o resumo para seu controle."
				],
				sections: [
					{
						heading: "Por que exibimos taxas de referência editáveis",
						body: "Cada banco, cartão internacional ou plataforma de anúncios aplica seu próprio spread e IOF/taxa de conversão. Em vez de simular uma API bancária ao vivo, permitimos editar a taxa real para uma estimativa transparente."
					}
				],
				faqHeading: "Perguntas frequentes",
				faq: [
					{
						question: "Estas taxas são cotações bancárias ao vivo?",
						answer: "Não. São taxas de referência editáveis. Sempre consulte o valor real do seu banco ou meio de pagamento antes de pagar."
					},
					{
						question: "Meus números são enviados para algum servidor?",
						answer: "Não. Todo o cálculo roda localmente no seu navegador."
					},
					{
						question: "Como estimar spread ou taxa de cartão?",
						answer: "Informe o percentual no campo Spread / taxa (%) para ver o desconto estimado, o valor líquido e a taxa efetiva."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Gestão multirregional",
					badgeRisk: "Orçamento pronto",
					titleNormal: "Separe contas de anúncios e lojas em perfis isolados",
					titleRisk: "Mantenha sessões e proxies organizados por país",
					bodyNormal: "O EasyBR oferece 5 perfis isolados grátis para separar cookies, proxy e fuso horário.",
					bodyRisk: "Evite misturar contas de moedas diferentes com 5 perfis grátis no EasyBR.",
					primaryLabel: "Obter 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			ru: {
				name: "Конвертер валют и комиссий",
				title: "Конвертер валют и расчёт комиссии FX",
				eyebrow: "Редактируемый курс · Локально",
				h1: "Конвертер 10 валют и калькулятор комиссии FX",
				shortDesc: "Пересчёт USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD и SGD с редактируемым курсом и комиссией %.",
				description: "Локальный конвертер 10 валют и калькулятор комиссии для рекламы и SaaS. Курсы ориентировочные и редактируемые — уточняйте реальный курс банка.",
				featuresHeading: "Возможности",
				features: [
					"10 валют: USD, EUR, BRL, CNY, GBP, JPY, RUB, IDR, HKD и SGD",
					"Ручное редактирование ориентировочного курса под реальную котировку банка",
					"Расчёт комиссии (%) с отображением суммы до и после списания и эффективного курса",
					"Сводная таблица и копирование результата в один клик — 100% локально"
				],
				stepsHeading: "Как пользоваться",
				steps: [
					"Выберите исходную и целевую валюты и введите сумму.",
					"Укажите процент комиссии и при необходимости задайте свой курс.",
					"Проверьте таблицу по 10 валютам и скопируйте сводку."
				],
				sections: [
					{
						heading: "Почему используются редактируемые ориентиры",
						body: "Банки, карты и рекламные кабинеты конвертируют суммы со своим спредом и комиссией. Инструмент не подменяет банковский API и даёт прозрачный локальный расчёт по вашим данным."
					}
				],
				faqHeading: "Частые вопросы",
				faq: [
					{
						question: "Это онлайн-курсы банков?",
						answer: "Нет. Это редактируемые ориентировочные курсы — перед операцией всегда проверяйте актуальные условия банка или платёжного сервиса."
					},
					{
						question: "Уходят ли введённые суммы на сервер?",
						answer: "Нет. Все вычисления выполняются локально в вашем браузере."
					},
					{
						question: "Как рассчитать потери на конвертации?",
						answer: "Введите комиссию в процентах — калькулятор покажет сумму комиссии, итог после удержания и эффективный курс."
					}
				],
				relatedHeading: "Связанные инструменты и гайды",
				cta: {
					badge: "Работа с регионами",
					badgeRisk: "Расчёт готов",
					titleNormal: "Разделяйте рекламные кабинеты по странам и валютам",
					titleRisk: "Изолируйте профили и прокси для каждого региона",
					bodyNormal: "EasyBR предоставляет 5 бесплатных изолированных профилей для разделения cookies, прокси и часовых поясов.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR для аккуратной работы с региональными аккаунтами.",
					primaryLabel: "5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
				}
			}
		}
	}
];
