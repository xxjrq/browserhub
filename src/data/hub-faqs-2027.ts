import type { Locale } from "@/lib/locale-ui";

export type HubFaqItem = { q: string; a: string };

export const HOME_HUB_FAQ: Partial<Record<Locale, HubFaqItem[]>> = {
	"zh-cn": [
		{ q: "BrowserHub 是什么平台？需要注册或收费吗？", a: "BrowserHub 是免费免登录的指纹浏览器数据库与实时环境检测实验室，提供 20 款在线诊断工具（WebRTC、DNS、IP 纯净度、Canvas/WebGL、2FA、网速 RTT、汇率换算等）以及 36+ 款反检测浏览器横向对比。" },
		{ q: "本站的检测工具会上传我的真实 IP、Cookie 或 2FA 密钥吗？", a: "不会。Canvas、WebGL、Cookie 转换、2FA 动态码与汇率计算均在浏览器本地内存完成；/fpapi/ 仅用于实时回显当次请求的出口 IP 与 HTTP/TLS 元数据，不留存检测记录。" }
	],
	en: [
		{ q: "What is BrowserHub and is it free to use?", a: "BrowserHub is a free, no-login anti-detect browser database and live diagnostic lab featuring 20 browser tools (WebRTC, DNS, IP purity, Canvas/WebGL, 2FA TOTP, RTT speed test, currency FX calculator) and side-by-side comparisons of 36+ browsers." },
		{ q: "Do BrowserHub tools upload my 2FA secrets, cookies, or test results?", a: "No. Canvas/WebGL, cookie conversion, 2FA TOTP, proxy formatting, and currency calculations run 100% locally in browser memory. Echo endpoints only return request metadata for the current session without storing logs." }
	],
	ja: [
		{ q: "BrowserHub は無料で利用できますか？", a: "はい。登録不要・無料で 20 種類のリアルタイム診断ツールと 36 種以上のアンチディテクトブラウザ比較データを利用できます。" },
		{ q: "入力した 2FA キーや Cookie はサーバーに送信されますか？", a: "いいえ。2FA 計算、Cookie 変換、Canvas/WebGL 検査などはすべてブラウザのローカルメモリで完結します。" }
	],
	ko: [
		{ q: "BrowserHub는 무료로 사용할 수 있나요?", a: "네. 로그인 없이 20개 실시간 진단 도구와 36개 이상의 안티디텍트 브라우저 비교 정보를 무료로 이용할 수 있습니다." },
		{ q: "입력한 2FA 키나 쿠키가 서버로 업로드되나요?", a: "아니요. 2FA 계산, 쿠키 변환, Canvas/WebGL 검사 등은 모두 브라우저 로컬 메모리에서만 처리됩니다." }
	],
	ru: [
		{ q: "BrowserHub бесплатен и нужна ли регистрация?", a: "Да. Все 20 онлайн-инструментов диагностики и сравнения 36+ антидетект-браузеров доступны бесплатно без регистрации." },
		{ q: "Отправляются ли мои 2FA-ключи или cookies на сервер?", a: "Нет. Генерация 2FA, конвертация cookies, проверка Canvas/WebGL и расчёт валют выполняются полностью локально в браузере." }
	]
};

export const COMPARE_EXTRA_FAQ: Partial<Record<Locale, HubFaqItem[]>> = {
	ja: [
		{ q: "比較ページの価格や無料枠はそのまま確定値ですか？", a: "プラン料金や無料プロファイル数は頻繁に改定されます。契約前に必ず各公式サイトの最新料金ページを確認してください。" },
		{ q: "ブラウザ選定後にリーク有無をどう確認しますか？", a: "BrowserScan Alternative、WebRTC リーク検査、DNS リーク検査、IPCheck を使って IP・タイムゾーン・言語・WebRTC の一致を確認できます。" }
	],
	ko: [
		{ q: "비교표의 가격과 무료 한도는 최신 확정 금액인가요?", a: "요금제와 무료 프로필 한도는 수시로 변경되므로 결제 전 반드시 각 공식 사이트의 가격 페이지를 확인하세요." },
		{ q: "브라우저 선택 후 누출 여부는 어떻게 점검하나요?", a: "BrowserScan Alternative, WebRTC/DNS 누출 테스트, IPCheck 도구로 IP·시간대·언어·WebRTC 일관성을 확인하세요." }
	],
	ru: [
		{ q: "Являются ли цены в сравнениях окончательными?", a: "Нет. Тарифы и лимиты бесплатных профилей регулярно меняются — проверяйте актуальные тарифы на официальном сайте каждого сервиса." },
		{ q: "Как проверить выбранный браузер на утечки?", a: "Запустите внутри профиля BrowserScan Alternative, тесты утечек WebRTC и DNS, а также IPCheck для сверки часового пояса и языка." }
	]
};

export const COLLECTION_HUB_FAQ: Record<"browsers" | "tools" | "fingerprint" | "guides", Record<Locale, HubFaqItem[]>> = {
	browsers: {
		"zh-cn": [
			{ q: "如何筛选适合团队的指纹浏览器？", a: "建议优先核对操作系统支持、Chromium/Firefox 内核更新节奏、代理协议（HTTP/SOCKS5）、Local API/自动化能力及官方最新套餐额度。" },
			{ q: "目录中的 EasyBR 和其他产品有何关系？", a: "EasyBR 为 BrowserHub 关联产品，已在相关页面单独披露；所有候选产品的字段对比均按统一标准列示，价格以官网为准。" }
		],
		en: [
			{ q: "How should teams shortlist an anti-detect browser?", a: "Verify supported operating systems, Chromium/Firefox engine updates, HTTP/SOCKS5 proxy bindings, Local API/automation access, and current vendor pricing." },
			{ q: "Is EasyBR affiliated with BrowserHub?", a: "Yes — EasyBR is disclosed as a related product of BrowserHub. Every browser in the catalogue uses standardized fields and official documentation links." }
		],
		ja: [
			{ q: "指紋ブラウザはどう選べばよいですか？", a: "対応OS、エンジン更新頻度、HTTP/SOCKS5 プロキシ対応、API/自動化機能、公式料金プランを同一基準で比較してください。" },
			{ q: "EasyBR と BrowserHub の関係は？", a: "EasyBR は BrowserHub の関連製品として明示しています。料金や仕様は各公式サイトの最新情報を確認してください。" }
		],
		ko: [
			{ q: "안티디텍트 브라우저는 어떤 기준으로 고르나요?", a: "지원 OS, 엔진 업데이트 주기, HTTP/SOCKS5 프록시, API/자동화 지원, 공식 요금제를 동일한 기준으로 비교하세요." },
			{ q: "EasyBR은 BrowserHub와 어떤 관계인가요?", a: "EasyBR은 BrowserHub의 관련 제품으로 별도 고지되어 있으며, 모든 가격은 공식 사이트 확인이 필요합니다." }
		],
		es: [
			{ q: "¿Cómo elegir un navegador antidetect adecuado?", a: "Revisa sistemas operativos, actualizaciones de motor, soporte HTTP/SOCKS5, API de automatización y planes oficiales vigentes." },
			{ q: "¿EasyBR tiene relación con BrowserHub?", a: "Sí, EasyBR se divulga transparentemente como producto relacionado. Confirma siempre precios y límites en las webs oficiales." }
		],
		pt: [
			{ q: "Como escolher um navegador antidetect?", a: "Compare sistemas suportados, atualização do motor, proxies HTTP/SOCKS5, API de automação e planos oficiais atualizados." },
			{ q: "O EasyBR é relacionado ao BrowserHub?", a: "Sim, o EasyBR é divulgado como produto relacionado. Consulte os planos oficiais de todas as ferramentas antes de assinar." }
		],
		ru: [
			{ q: "Как выбрать антидетект-браузер?", a: "Сравнивайте поддерживаемые ОС, обновления ядра, работу с HTTP/SOCKS5 прокси, API для автоматизации и официальные тарифы." },
			{ q: "Связан ли EasyBR с BrowserHub?", a: "Да, EasyBR открыто указан как связанный продукт BrowserHub. Актуальные цены проверяйте на официальных сайтах." }
		]
	},
	tools: {
		"zh-cn": [
			{ q: "这些在线检测工具需要登录或安装插件吗？", a: "不需要。打开任意工具页即可在浏览器内运行检测，零登录、零安装插件，关键数据支持一键复制报告。" },
			{ q: "检测工具的结果会被平台保存吗？", a: "不会。本地检测（Canvas/WebGL/2FA/Cookie/汇率等）仅在浏览器内存运行，/fpapi/ 仅回显本次请求元数据。" }
		],
		en: [
			{ q: "Do these browser diagnostic tools require login or extensions?", a: "No. Every interactive tool runs directly in your browser with zero login or extension install, and outputs copyable diagnostic reports." },
			{ q: "Are diagnostic results stored on BrowserHub servers?", a: "No. Local tools run strictly in browser memory, and /fpapi/ echo routes return current request metadata without storing logs." }
		],
		ja: [
			{ q: "診断ツールはログインや拡張機能が必要ですか？", a: "いいえ。ブラウザから開くだけですぐに使え、結果レポートもワンクリックでコピーできます。" },
			{ q: "検査結果はサーバーに保存されますか？", a: "いいえ。ローカル診断はブラウザメモリ内で完結し、ログは保存されません。" }
		],
		ko: [
			{ q: "진단 도구 사용 시 로그인이나 확장 프로그램이 필요한가요?", a: "아니요. 브라우저에서 열면 바로 실행되며 결과 리포트를 한 번에 복사할 수 있습니다." },
			{ q: "검사 결과가 서버에 저장되나요?", a: "아니요. 로컬 도구는 브라우저 메모리에서만 동작하며 기록을 저장하지 않습니다." }
		],
		es: [
			{ q: "¿Las herramientas requieren registro o extensiones?", a: "No. Funcionan directamente en el navegador sin registro y permiten copiar informes fácilmente." },
			{ q: "¿Se guardan los resultados en el servidor?", a: "No. Los diagnósticos locales se ejecutan en la memoria del navegador sin almacenar registros." }
		],
		pt: [
			{ q: "As ferramentas exigem cadastro ou extensão?", a: "Não. Todas rodam direto no navegador sem login e permitem copiar o relatório de diagnóstico." },
			{ q: "Os resultados ficam salvos no servidor?", a: "Não. Os testes locais rodam apenas na memória do navegador sem armazenar logs." }
		],
		ru: [
			{ q: "Нужны ли регистрация или расширения для проверки?", a: "Нет. Все инструменты работают прямо в браузере без входа и позволяют копировать отчёты." },
			{ q: "Сохраняются ли результаты проверок?", a: "Нет. Локальные инструменты работают только в памяти браузера без хранения логов." }
		]
	},
	fingerprint: {
		"zh-cn": [
			{ q: "浏览器指纹由哪些核心信号组成？", a: "常见维度包括 Canvas、WebGL、AudioContext、字体列表、WebRTC、TLS/JA3/JA4、User-Agent/Client Hints、时区语言及存储隔离状态。" },
			{ q: "如何实测本机某项指纹信号？", a: "进入对应技术详情页即可查看原理说明，并联动内置交互实验室或独立工具页做实时复测。" }
		],
		en: [
			{ q: "Which signals make up a browser fingerprint?", a: "Key signals include Canvas, WebGL, AudioContext, installed fonts, WebRTC, TLS/JA3/JA4, User-Agent/Client Hints, timezone/language, and storage partitioning." },
			{ q: "How can I inspect these signals in my own browser?", a: "Open any signal guide below to read the specification and run the embedded interactive lab directly on your browser." }
		],
		ja: [
			{ q: "ブラウザ指紋はどの要素で構成されますか？", a: "Canvas、WebGL、AudioContext、フォント、WebRTC、TLS/JA3/JA4、Client Hints、タイムゾーンと言語、ストレージ分離などが含まれます。" },
			{ q: "自分のブラウザで実測できますか？", a: "各技術ページから解説を読み、内蔵ラボや無料ツールでそのまま確認できます。" }
		],
		ko: [
			{ q: "브라우저 핑거프린트는 어떤 신호로 구성되나요?", a: "Canvas, WebGL, AudioContext, 폰트, WebRTC, TLS/JA3/JA4, Client Hints, 시간대/언어, 저장소 분리 등이 핵심 신호입니다." },
			{ q: "내 브라우저에서 직접 측정할 수 있나요?", a: "각 기술 상세 페이지의 내장 랩이나 무료 도구로 바로 테스트할 수 있습니다." }
		],
		es: [
			{ q: "¿Qué señales forman la huella del navegador?", a: "Incluye Canvas, WebGL, AudioContext, fuentes, WebRTC, TLS/JA3/JA4, Client Hints, zona horaria, idioma y almacenamiento." },
			{ q: "¿Puedo probar estas señales en mi navegador?", a: "Sí, cada guía enlaza al laboratorio interactivo para medir tu navegador en tiempo real." }
		],
		pt: [
			{ q: "Quais sinais compõem o fingerprint do navegador?", a: "Canvas, WebGL, AudioContext, fontes, WebRTC, TLS/JA3/JA4, Client Hints, fuso horário, idioma e isolamento de armazenamento." },
			{ q: "Posso testar esses sinais ao vivo?", a: "Sim, cada página técnica conecta você diretamente aos laboratórios gratuitos do BrowserHub." }
		],
		ru: [
			{ q: "Из каких сигналов состоит отпечаток браузера?", a: "Основные сигналы: Canvas, WebGL, AudioContext, шрифты, WebRTC, TLS/JA3/JA4, Client Hints, часовой пояс, язык и хранилище." },
			{ q: "Можно ли проверить их вживую?", a: "Да, на страницах технологий доступны встроенные лаборатории и бесплатные инструменты диагностики." }
		]
	},
	guides: {
		"zh-cn": [
			{ q: "指南专栏覆盖哪些核心主题？", a: "覆盖指纹浏览器选型、环境检测与反自动化、代理与团队实践、AI 浏览器与 MCP 接入，以及 36 篇 Chromium 内核开发原创专栏。" },
			{ q: "文章中的源码路径和官方资料会标注核查来源吗？", a: "会。每篇深度指南均列出官方文档、规范或仓库来源与核查日期，确保客观可追溯。" }
		],
		en: [
			{ q: "What topics do BrowserHub guides cover?", a: "Guides cover browser selection, fingerprint/anti-bot detection, proxy & team workflows, AI browser/MCP automation, and a 36-guide Chromium engineering column." },
			{ q: "Are claims backed by official sources?", a: "Yes. Every editorial guide lists official documentation, specs, or repository links with explicit review dates." }
		],
		ja: [
			{ q: "ガイドではどのようなテーマを扱っていますか？", a: "指紋ブラウザ選定、環境検出、プロキシ運用、AI ブラウザ自動化、および Chromium エンジニアリング解説を扱っています。" },
			{ q: "公式ソースは明記されていますか？", a: "はい。各ガイドに公式ドキュメントやリポジトリの参照元と確認日を記載しています。" }
		],
		ko: [
			{ q: "가이드는 어떤 주제를 다루나요?", a: "브라우저 선택, 핑거프린트 탐지, 프록시/팀 운영, AI 브라우저 자동화 및 Chromium 엔지니어링 주제를 다룹니다." },
			{ q: "공식 출처가 표시되나요?", a: "네. 모든 심층 가이드에 공식 문서와 저장소 링크, 확인일을 함께 기재합니다." }
		],
		es: [
			{ q: "¿Qué temas cubren las guías de BrowserHub?", a: "Selección de navegadores, detección de huellas, proxies y equipos, automatización con IA/MCP e ingeniería de Chromium." },
			{ q: "¿Las guías citan fuentes oficiales?", a: "Sí. Cada guía editorial incluye enlaces a documentación oficial o repositorios con fecha de revisión." }
		],
		pt: [
			{ q: "Quais temas os guias cobrem?", a: "Seleção de navegadores, detecção de fingerprint, proxies e equipes, automação com IA/MCP e engenharia do Chromium." },
			{ q: "Os guias citam fontes oficiais?", a: "Sim. Cada guia editorial lista documentação oficial e repositórios com data de revisão." }
		],
		ru: [
			{ q: "Какие темы охватывают руководства?", a: "Выбор браузеров, проверка отпечатков, прокси и командная работа, автоматизация AI/MCP и архитектура Chromium." },
			{ q: "Указаны ли официальные источники?", a: "Да. Каждое руководство содержит ссылки на официальную документацию и репозитории с датой проверки." }
		]
	}
};
