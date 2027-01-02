import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave21: StandaloneToolDef[] = [
	{
		slug: "ipcheck",
		categorySlug: "fingerprint-detection",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["browserscan", "browserleaks", "dnsleaktest"],
		relatedGuideSlugs: ["browser-timezone-language-check", "webrtc-leak-check", "dns-leak-test-browser-proxy"],
		relatedFingerprintSlugs: ["webrtc", "timezone", "dns"],
		keywords: [
			"ipcheck",
			"ip check",
			"proxy ip check",
			"ip asn timezone check",
			"ip综合检测",
			"ip一致性检测"
		],
		copy: {
			"zh-cn": {
				name: "IP 综合一致性工作台",
				title: "IP 综合检测：ASN 时区语言与 WebRTC",
				eyebrow: "真实回显 · 零虚假风控分",
				h1: "IP 综合检测工作台（ASN / 归属地 / 时区 / 语言 / WebRTC）",
				shortDesc: "聚合 /fpapi/ip 与 /fpapi/echo 真实回显及浏览器 WebRTC、Intl 时区、语言、UA 一致性核查，零虚假评分。",
				description: "免费 IP 综合检测工作台：实时展示出口 IP、ASN、归属地、HTTP/TLS 协议，并与浏览器 Intl 时区、Accept-Language、UA 及 WebRTC 候选地址逐项核对。",
				featuresHeading: "与普通 IP 查询页的差异",
				features: [
					"只呈现真实 /fpapi/ip、/fpapi/echo 回显与本地探针，绝不编造欺诈百分比",
					"一表对比出口 IP 时区 vs Intl 时区、Accept-Language vs JS 语言、HTTP UA vs JS UA",
					"自动执行本机 WebRTC STUN 探测，区分 .local mDNS 与异常公网 IP 候选",
					"诚实提示 JS 无法直读系统 DNS 解析器，并直链专项 DNS 泄漏检测页"
				],
				stepsHeading: "如何使用 IP 综合检测工作台",
				steps: [
					"打开页面自动发起出口 IP、请求头回显与 WebRTC ICE 探测。",
					"检查 6 维核查表中是否存在「不一致」黄色提醒项。",
					"点击底部专项工具按钮继续核验 DNS 泄漏、时区参数与网速延迟。"
				],
				sections: [
					{
						heading: "为什么一致比所谓的「风险百分比」更重要",
						body: "许多站点给出不透明的 0–100 欺诈分却不说来源。对于多账号与代理排错而言，最直接有效的第一步是核对客观事实：IP 归属地是否与浏览器 Intl 时区一致、HTTP Accept-Language 是否匹配 navigator.languages、WebRTC 是否绕过代理暴露真实宽带地址。"
					}
				],
				faqHeading: "常见问题",
				faq: [
					{
						question: "这个 IPCheck 页面会生成虚假风险分吗？",
						answer: "不会。本工作台只展示真实服务端回显和本地浏览器实测一致性结论，不伪造任何风控或欺诈分数。"
					},
					{
						question: "为什么页面里不直接列出我的 DNS 服务器？",
						answer: "浏览器出于安全沙盒限制无法通过 JavaScript 读取操作系统 DNS 解析器地址，需要通过专项 DNS 泄漏检测页配合随机子域回显完成核验。"
					},
					{
						question: "和 IP 纯净度检测、我的 IP 查询有什么区别？",
						answer: "本页侧重「IP + 时区 + 语言 + UA + WebRTC」的一体化事实核对工作台；如需查 11 套离线库风险命中或手动输入任意 IP，可配合 IP 纯净度检测与我的 IP 查询页。"
					}
				],
				relatedHeading: "相关工具与指南",
				cta: {
					badge: "原生环境隔离",
					badgeRisk: "检测到跨层不一致",
					titleNormal: "为每个代理 IP 自动对齐时区、语言与隔离目录",
					titleRisk: "发现时区、语言或 WebRTC 不一致？建议用隔离环境统一对齐",
					bodyNormal: "EasyBR 支持为每个独立环境单独绑定代理、时区和语言，新用户永久免费 5 个环境。",
					bodyRisk: "避免手动漏配导致的跨层矛盾，在 EasyBR 的 5 个免费隔离环境中一键隔离验证。",
					primaryLabel: "领取 5 个免费独立环境",
					secondaryLabel: "对比 36 款指纹浏览器",
					disclosure: "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			en: {
				name: "IPCheck Parity Workbench",
				title: "IP Check: ASN, Timezone, WebRTC & Parity",
				eyebrow: "Real Echo · Zero Fake Scores",
				h1: "IPCheck: All-in-One IP, ASN, Timezone & WebRTC Audit",
				shortDesc: "Fact-based parity audit combining live exit IP, ASN, location, timezone, Accept-Language, UA, and WebRTC checks.",
				description: "Free IP check workbench pairing real exit IP, ASN, location, and HTTP/TLS echo with browser Intl timezone, language, UA, and WebRTC parity — zero fake fraud scores.",
				featuresHeading: "What Makes This Workbench Different",
				features: [
					"Real /fpapi/ip and /fpapi/echo responses with zero fabricated fraud scores",
					"Side-by-side parity table: IP TZ vs Intl TZ, Accept-Language vs JS, HTTP UA vs JS UA",
					"Live browser WebRTC STUN check separating .local mDNS from public IP leaks",
					"Honest DNS reminder linking directly to our dedicated DNS Leak Test"
				],
				stepsHeading: "How to Audit Your Connection",
				steps: [
					"Let the page probe your exit IP, HTTP headers, and WebRTC ICE candidates.",
					"Review any amber Mismatch badges inside the parity matrix.",
					"Jump to DNS Leak Test, Whoer Alternative, or Speed Test for deeper checks."
				],
				sections: [
					{
						heading: "Why Factual Parity Beats Opaque Fraud Percentages",
						body: "Before trusting any single risk number, inspect the objective facts: does your browser Intl timezone match the exit IP region, does HTTP Accept-Language align with navigator.languages, and is WebRTC hiding behind .local mDNS? Fixing those cross-layer contradictions resolves most proxy setup issues immediately."
					}
				],
				faqHeading: "Frequently Asked Questions",
				faq: [
					{
						question: "Does this IP check invent a fraud or risk score?",
						answer: "No. It shows factual echo data and browser parity checks (Match / Mismatch) without fabricating opaque fraud percentages."
					},
					{
						question: "Why is DNS checked on a separate page?",
						answer: "Browser JavaScript cannot read OS DNS resolvers directly. Our DNS Leak Test guides you through proper resolver verification."
					},
					{
						question: "How does IPCheck differ from My IP Lookup?",
						answer: "IPCheck focuses on an all-in-one parity matrix covering exit IP, headers, timezone, language, UA, and WebRTC side by side."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Isolated Profiles",
					badgeRisk: "Parity Mismatch Found",
					titleNormal: "Align proxy IP, timezone, and language per profile",
					titleRisk: "Timezone, language, or WebRTC mismatch detected",
					bodyNormal: "EasyBR gives you 5 free isolated browser profiles with per-profile proxy, timezone, and locale controls.",
					bodyRisk: "Fix cross-layer contradictions cleanly inside EasyBR (5 free isolated profiles).",
					primaryLabel: "Get 5 Free Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			ja: {
				name: "IP・整合性チェック台",
				title: "IPCheck: ASN・タイムゾーン・WebRTC 検査",
				eyebrow: "実応答 · 架空スコアなし",
				h1: "IPCheck 総合診断（ASN / 所在地 / タイムゾーン / WebRTC）",
				shortDesc: "出口 IP、ASN、所在地、タイムゾーン、言語、UA、WebRTC の整合性を実応答で一括確認。",
				description: "架空の不正スコアを使わず、実応答の出口 IP・ASN・HTTP/TLS 情報とブラウザの Intl タイムゾーン・言語・UA・WebRTC を比較する無料診断台。",
				featuresHeading: "主なチェック項目",
				features: [
					"/fpapi/ip と /fpapi/echo の実応答のみを使用（架空スコアなし）",
					"IP タイムゾーン vs Intl、Accept-Language vs JS、UA 一致性を一覧比較",
					"WebRTC STUN 候補を確認し .local mDNS と公開 IP 露出を判別",
					"DNS リーク検査・Whoer 代替・速度テストへ即座に連携"
				],
				stepsHeading: "使い方",
				steps: [
					"ページを開くと出口 IP・ヘッダー・WebRTC の確認が自動開始されます。",
					"整合性表に不一致の警告がないか確認します。",
					"DNS リークや詳細診断は下部の関連ツールへ進んでください。"
				],
				sections: [
					{
						heading: "不透明なスコアより客観的な整合性が重要な理由",
						body: "プロキシ環境のトラブルは、IP 地域とタイムゾーン・言語・WebRTC の矛盾から生じます。まず客観的な一致状態を確認することが確実な第一歩です。"
					}
				],
				faqHeading: "よくある質問",
				faq: [
					{
						question: "架空のリスクスコアを表示しますか？",
						answer: "いいえ。実応答データと一致/不一致の事実のみを表示します。"
					},
					{
						question: "DNS はなぜ別ページで確認するのですか？",
						answer: "ブラウザの JS からは OS の DNS リゾルバを直接読めないため、専用ページでの確認を案内しています。"
					},
					{
						question: "My IP Lookup との違いは？",
						answer: "IPCheck は IP・ヘッダー・タイムゾーン・言語・UA・WebRTC を1画面で突き合わせる整合性ワークベンチです。"
					}
				],
				relatedHeading: "関連ツール・ガイド",
				cta: {
					badge: "プロファイル分離",
					badgeRisk: "不一致を検出",
					titleNormal: "プロキシ・タイムゾーン・言語を環境別に統一",
					titleRisk: "整合性の不一致が見つかりました",
					bodyNormal: "EasyBR は5つの無料分離プロファイルで地域設定を個別管理できます。",
					bodyRisk: "EasyBR の5つの無料環境で設定の矛盾を解消しましょう。",
					primaryLabel: "無料5プロファイルを取得",
					secondaryLabel: "36製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "IPCheck 통합 점검",
				title: "IPCheck: ASN·시간대·WebRTC 일관성 검사",
				eyebrow: "실제 응답 · 가상 점수 없음",
				h1: "IPCheck 통합 점검 (ASN / 위치 / 시간대 / 언어 / WebRTC)",
				shortDesc: "출구 IP, ASN, 위치, 시간대, 언어, UA, WebRTC 일관성을 한 번에 확인하세요.",
				description: "가상 위험 점수 없이 실제 /fpapi/ip 및 /fpapi/echo 응답과 브라우저 Intl 시간대, 언어, UA, WebRTC를 비교하는 무료 점검 도구입니다.",
				featuresHeading: "주요 기능",
				features: [
					"실제 /fpapi/ 응답만 표시하며 가상 사기 점수를 생성하지 않음",
					"IP 시간대 vs Intl, Accept-Language vs JS, HTTP UA vs JS UA 비교표",
					"WebRTC STUN 후보를 점검해 mDNS와 공인 IP 노출을 구분",
					"DNS 누출, Whoer 대안, 속도 테스트로 바로 이동"
				],
				stepsHeading: "사용 방법",
				steps: [
					"페이지가 열리면 IP, 헤더, WebRTC 확인이 자동 실행됩니다.",
					"표에서 불일치 경고가 있는지 확인하세요.",
					"DNS 누출 및 추가 점검은 하단 링크로 이어가세요."
				],
				sections: [
					{
						heading: "불투명한 점수보다 일관성 사실이 중요한 이유",
						body: "프록시 오류의 대부분은 IP 지역과 시간대, 언어, WebRTC 후보 간의 불일치에서 비롯됩니다. 객관적 사실을 먼저 확인하세요."
					}
				],
				faqHeading: "자주 묻는 질문",
				faq: [
					{
						question: "가상 위험 점수를 표시하나요?",
						answer: "아니요. 실제 응답과 일치/불일치 결과만 제공합니다."
					},
					{
						question: "DNS를 별도 페이지에서 확인하는 이유는?",
						answer: "브라우저 JS는 OS DNS 리졸버를 직접 읽을 수 없어 전용 페이지 안내를 제공합니다."
					},
					{
						question: "IP 조회 도구와 무엇이 다른가요?",
						answer: "IPCheck는 IP, 헤더, 시간대, 언어, UA, WebRTC를 한눈에 비교하는 일관성 워크벤치입니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "프로필 격리",
					badgeRisk: "불일치 감지됨",
					titleNormal: "프록시 IP와 시간대·언어를 프로필별로 정렬",
					titleRisk: "시간대, 언어 또는 WebRTC 불일치가 발견되었습니다",
					bodyNormal: "EasyBR은 5개의 무료 격리 프로필로 지역 설정을 분리 관리합니다.",
					bodyRisk: "EasyBR 무료 5개 프로필에서 설정을 깔끔하게 맞추세요.",
					primaryLabel: "무료 프로필 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "IPCheck coherencia",
				title: "IPCheck: ASN, zona horaria y WebRTC",
				eyebrow: "Eco real · Sin notas falsas",
				h1: "IPCheck: auditoría de IP, ASN, zona horaria y WebRTC",
				shortDesc: "Auditoría factual de IP de salida, ASN, ubicación, zona horaria, idioma, UA y WebRTC.",
				description: "Panel gratuito IPCheck con respuestas reales /fpapi/ip y /fpapi/echo junto a zona horaria Intl, idioma, UA y WebRTC — sin puntuaciones falsas.",
				featuresHeading: "Diferencias clave",
				features: [
					"Solo respuestas reales de servidor y navegador, cero puntuaciones ficticias",
					"Tabla comparativa de zona horaria, Accept-Language y User-Agent",
					"Sonda WebRTC STUN en vivo para distinguir mDNS de IP pública",
					"Recordatorio honesto de DNS con enlace al test dedicado"
				],
				stepsHeading: "Cómo revisar tu conexión",
				steps: [
					"Deja que la página consulte tu IP, cabeceras y WebRTC.",
					"Revisa cualquier estado de divergencia en la tabla.",
					"Continúa con DNS, Whoer Alternative o Test de velocidad."
				],
				sections: [
					{
						heading: "Por qué la coherencia factual supera al porcentaje opaco",
						body: "La mayoría de problemas con proxies provienen de contradicciones entre región de IP, zona horaria, idioma y WebRTC."
					}
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{
						question: "¿Este IPCheck inventa una puntuación de fraude?",
						answer: "No. Solo muestra hechos y comparaciones objetivas de coincidencia o divergencia."
					},
					{
						question: "¿Por qué DNS se comprueba aparte?",
						answer: "El navegador no permite leer el resolver DNS del sistema desde JavaScript."
					},
					{
						question: "¿En qué se diferencia de My IP Lookup?",
						answer: "IPCheck agrupa en una sola matriz IP, cabeceras, zona horaria, idioma, UA y WebRTC."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Perfiles aislados",
					badgeRisk: "Divergencia detectada",
					titleNormal: "Alinea proxy, zona horaria e idioma por perfil",
					titleRisk: "Se detectaron discrepancias entre red y navegador",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratuitos con controles independientes.",
					bodyRisk: "Corrige contradicciones con 5 perfiles gratuitos de EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			pt: {
				name: "IPCheck consistência",
				title: "IPCheck: ASN, fuso horário e WebRTC",
				eyebrow: "Eco real · Sem notas falsas",
				h1: "IPCheck: auditoria de IP, ASN, fuso horário e WebRTC",
				shortDesc: "Auditoria real de IP de saída, ASN, local, fuso horário, idioma, UA e WebRTC sem nota falsa.",
				description: "Painel gratuito IPCheck com dados reais de /fpapi/ip e /fpapi/echo comparados ao fuso horário Intl, idioma, UA e WebRTC — sem score de fraude inventado.",
				featuresHeading: "Diferenciais do painel",
				features: [
					"Apenas respostas reais de eco e sondas locais, sem notas fictícias",
					"Tabela comparando fuso horário, Accept-Language e User-Agent",
					"Teste WebRTC STUN ao vivo diferenciando mDNS de IP público",
					"Aviso transparente sobre DNS com link para teste dedicado"
				],
				stepsHeading: "Como auditar seu IP",
				steps: [
					"Aguarde a coleta automática de IP, cabeçalhos e WebRTC.",
					"Verifique possíveis alertas de divergência na matriz.",
					"Continue nos testes de DNS, Whoer Alternative ou velocidade."
				],
				sections: [
					{
						heading: "Por que consistência vale mais que score opaco",
						body: "Conflitos entre país do proxy, fuso horário, idioma e WebRTC explicam grande parte das verificações em operações multilogin."
					}
				],
				faqHeading: "Perguntas frequentes",
				faq: [
					{
						question: "O IPCheck gera nota falsa de fraude?",
						answer: "Não. Exibimos apenas dados reais de rede e comparações objetivas de consistência."
					},
					{
						question: "Por que o DNS tem uma página separada?",
						answer: "O JavaScript do navegador não acessa diretamente o resolvedor DNS do sistema operacional."
					},
					{
						question: "Qual a diferença para o My IP Lookup?",
						answer: "O IPCheck concentra a matriz de consistência entre IP, cabeçalhos, fuso, idioma, UA e WebRTC."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Perfis isolados",
					badgeRisk: "Divergência detectada",
					titleNormal: "Alinhe proxy, fuso horário e idioma por perfil",
					titleRisk: "Encontrou divergência entre rede e navegador?",
					bodyNormal: "O EasyBR oferece 5 perfis isolados grátis com controle independente de proxy e idioma.",
					bodyRisk: "Resolva conflitos usando 5 perfis grátis no EasyBR.",
					primaryLabel: "Obter 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			ru: {
				name: "IPCheck: сверка профиля",
				title: "IPCheck: ASN, часовой пояс и WebRTC",
				eyebrow: "Реальный ответ · Без фейк-скоринга",
				h1: "IPCheck: проверка IP, ASN, часового пояса и WebRTC",
				shortDesc: "Комплексная сверка внешнего IP, ASN, локации, часового пояса, языка, UA и WebRTC.",
				description: "Бесплатный IPCheck: реальные данные /fpapi/ip и /fpapi/echo в сравнении с Intl timezone, языком, UA и WebRTC — без выдуманных оценок риска.",
				featuresHeading: "Особенности проверки",
				features: [
					"Только реальные ответы сервера и браузера, без выдуманных баллов риска",
					"Сравнение часового пояса, Accept-Language и User-Agent в одной таблице",
					"Живая проба WebRTC STUN с разделением mDNS и публичного IP",
					"Честная заметка о DNS и переход к отдельному тесту утечек"
				],
				stepsHeading: "Как проверить подключение",
				steps: [
					"Дождитесь автоматического опроса IP, заголовков и WebRTC.",
					"Проверьте, есть ли расхождения в матрице.",
					"При необходимости откройте тесты DNS, Whoer Alternative и скорости."
				],
				sections: [
					{
						heading: "Почему факты важнее непрозрачных процентов риска",
						body: "Большинство проблем с прокси возникает из-за расхождения страны IP, часового пояса, языка и WebRTC. Исправление этих противоречий даёт немедленный результат."
					}
				],
				faqHeading: "Частые вопросы",
				faq: [
					{
						question: "Показывает ли IPCheck выдуманный fraud score?",
						answer: "Нет. Отображаются только реальные параметры и статус совпадения/расхождения."
					},
					{
						question: "Почему DNS проверяется на отдельной странице?",
						answer: "JavaScript в браузере не имеет прямого доступа к системному DNS-резолверу."
					},
					{
						question: "Чем отличается от My IP Lookup?",
						answer: "IPCheck объединяет сверку IP, заголовков, часового пояса, языка, UA и WebRTC в одной матрице."
					}
				],
				relatedHeading: "Связанные инструменты и гайды",
				cta: {
					badge: "Изоляция профилей",
					badgeRisk: "Найдено расхождение",
					titleNormal: "Согласуйте прокси, часовой пояс и язык по профилям",
					titleRisk: "Обнаружено расхождение между сетью и браузером",
					bodyNormal: "EasyBR предоставляет 5 бесплатных изолированных профилей с гибкой настройкой прокси.",
					bodyRisk: "Устраните противоречия в 5 бесплатных профилях EasyBR.",
					primaryLabel: "5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
				}
			}
		}
	}
];
