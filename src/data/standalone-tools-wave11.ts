import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave11: StandaloneToolDef[] = [
	{
		slug: "canvas-fingerprint-test",
		categorySlug: "fingerprint-detection",
		updatedAt: "2026-12-28",
		relatedToolSlugs: ["creepjs", "browserscan", "browserleaks"],
		relatedGuideSlugs: ["canvas-fingerprint-test", "webgl-fingerprint-test", "browser-fingerprint-testing-checklist"],
		relatedFingerprintSlugs: ["canvas", "webgl"],
		keywords: ["canvas fingerprint test", "vpn canvas fingerprinting test", "canvas fingerprint defender", "webgl fingerprint test", "canvas noise detector", "toDataURL tamper check", "canvas指纹检测"],
		copy: {
			"zh-cn": {
				name: "Canvas 与 WebGL 指纹检测",
				title: "免费 Canvas 与 WebGL 指纹及噪声篡改检测",
				eyebrow: "纯本地双次渲染 · 零上传",
				h1: "免费 Canvas 2D 与 WebGL 指纹、噪声与原型篡改检测",
				shortDesc: "实时计算 Canvas 2D/WebGL SHA-256 哈希、本地图像熵值、双次渲染噪声与 toDataURL 原型篡改。",
				description: "免费在线 Canvas 与 WebGL 指纹检测工具：在本地浏览器执行双次渲染对比噪声随机化、评估图像熵值，并校验 toDataURL / getImageData / getParameter 原型完整性。",
				featuresHeading: "核心 Canvas 与 WebGL 检测能力",
				features: [
					"实时计算 Canvas 2D toDataURL 与像素缓冲区的 SHA-256 哈希",
					"同场景双次离屏渲染逐像素对比，识别随机噪声注入扩展",
					"基于实测 RGB 分布与唯一色数评估本地图像熵值（不虚构全网唯一率）",
					"读取 WebGL Unmasked Renderer / Vendor / 扩展数量并标记软件渲染器",
					"检测 HTMLCanvasElement.prototype.toDataURL 等三个关键 API 的 native code 与 Illegal invocation"
				],
				stepsHeading: "如何解读 Canvas 与 WebGL 风险信号",
				steps: [
					"打开页面自动完成双次 Canvas 渲染与 WebGL 采集，确认哈希是否稳定。",
					"若显示「检测到随机噪声」或原型「疑似篡改」，请排查是否启用了低质量防指纹插件。",
					"点击「复制 JSON 报告」留存基线，并在切换浏览器内核或显卡驱动后复测。"
				],
				sections: [
					{
						heading: "为什么简单的 Canvas 加噪插件反而更容易暴露？",
						body: "许多浏览器扩展通过在每次调用 toDataURL 时注入随机像素来“隐藏”指纹，但这会导致同一页面连续两次渲染得到截然不同的哈希。现代反爬与风控脚本只需双次绘制比对，或检查 Function.prototype.toString 是否仍包含 native code，就能瞬间识别人为篡改。\n\n更稳妥的做法是在隔离环境中保持硬件与渲染栈的一致性，而不是依赖粗糙的 JS 像素抖动。"
					},
					{
						heading: "图像熵值与全网唯一性的区别",
						body: "本工具展示的熵值（bits）与唯一色数是基于当前 300×96 测试画布的实测像素分布计算而来，用来衡量画布细节复杂度。真正的全网唯一率需要千万级样本库统计，因此我们如实标注本地实测口径，绝不编造虚假比例。"
					},
					{
						heading: "VPN Canvas 指纹测试与 Canvas Fingerprint Defender 插件实测区别",
						body: "开启 VPN 只会改变网络出口 IP 与路由，无法阻止网页在浏览器本地调用 Canvas 2D 与 WebGL 渲染接口——因此连接 VPN 前后 Canvas 哈希通常完全不变（这就是为什么 VPN 用户仍需做 VPN Canvas fingerprinting test）。\n\n另一方面，类似 Canvas Fingerprint Defender 的随机加噪插件会在每次读取像素时注入微小扰动，但双次渲染比对（Render #1 vs Render #2）会立即发现像素差异，且 JS 包装函数往往无法通过 native code 与描述符校验。相比之下，真正稳妥的方案是按账号使用独立隔离环境，保持单环境内渲染栈稳定一致。"
					}
				],
				faqHeading: "Canvas 指纹检测常见问题",
				faq: [
					{ question: "我的 Canvas 图像或 GPU 型号会被上传吗？", answer: "不会。全部绘制、SHA-256 哈希、噪声对比与原型检查都在浏览器本地内存中完成，零服务器上传。" },
					{ question: "开启 VPN 能通过 Canvas 指纹测试吗？", answer: "不能。VPN 只隐藏公网 IP，不改变操作系统字体、GPU 驱动和 Chromium 渲染结果。断开或开启 VPN 后 Canvas 哈希通常完全一致。" },
					{ question: "Canvas Fingerprint Defender 类加噪插件安全吗？", answer: "它能改变默认哈希，但在双次渲染噪声检测（dual-render diff）和原型篡改校验面前容易暴露随机扰动痕迹，部分站点会把不稳定哈希标记为异常。" },
					{ question: "双次渲染哈希不一致说明什么？", answer: "说明有扩展或浏览器防追踪策略在动态修改 Canvas 像素输出。某些站点会把不稳定噪声直接标记为可疑篡改信号。" },
					{ question: "看到 SwiftShader 或 llvmpipe 会有风险吗？", answer: "是的，它们属于软件渲染器，常见于服务器无头浏览器或虚拟机环境，建议结合 WebGL 与 CreepJS 替代工具交叉排查。" }
				],
				relatedHeading: "相关检测工具与指南",
				cta: {
					badge: "硬件渲染一致性",
					badgeRisk: "检测到噪声 / 原型篡改风险",
					titleNormal: "需要为多账号提供稳定且独立的 Canvas/WebGL 环境？",
					titleRisk: "检测到噪声注入、软件 GPU 或原型篡改，易触发验证",
					bodyNormal: "与其依赖容易被双次渲染抓包的加噪插件，不如使用 EasyBR 按独立环境管理一致的指纹与代理，永久免费 5 个隔离环境。",
					bodyRisk: "当前 Canvas 或 WebGL 出现异常信号。切换到 EasyBR 独立隔离环境可避免粗糙 JS 改写暴露，免费领取 5 个永久环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，请结合多工具实测核验。"
				}
			},
			en: {
				name: "Canvas Fingerprint Test",
				title: "Free Canvas & WebGL Fingerprint Test",
				eyebrow: "Local Dual-Render · Zero Upload",
				h1: "Free Canvas 2D & WebGL Fingerprint Test & Noise Detector",
				shortDesc: "Compute live Canvas/WebGL SHA-256 hashes, local entropy, dual-render noise & prototype tampering.",
				description: "Free local Canvas & WebGL fingerprint test: run dual-render noise detection, measure image entropy, inspect GPU renderers, and audit toDataURL prototype tampering.",
				featuresHeading: "Key Canvas & WebGL Audit Features",
				features: [
					"Computes live SHA-256 hashes for Canvas 2D toDataURL and raw pixel buffers",
					"Dual-render pixel comparison detects randomized canvas noise extensions",
					"Measures real local RGB image entropy & unique color count (no fake uniqueness %)",
					"Reads WebGL unmasked vendor, renderer, extensions, and flags software GPUs",
					"Checks native code, descriptors, and Illegal invocation on toDataURL, getImageData & getParameter"
				],
				stepsHeading: "How to Read Your Canvas & WebGL Results",
				steps: [
					"Wait for automatic dual-render execution and check whether both hashes match.",
					"If noise or prototype tampering appears, review privacy/spoofing extensions that alter canvas APIs.",
					"Copy or download the JSON report as your baseline after driver or browser updates."
				],
				sections: [
					{
						heading: "Why Random Canvas Noise Extensions Backfire",
						body: "Basic anti-fingerprinting extensions inject random pixel jitter on every toDataURL call. Drawing the identical scene twice instantly exposes changing hashes, and Function.prototype.toString checks catch non-native wrappers.\n\nConsistent per-profile hardware configuration is far cleaner than unstable JS-level pixel randomization."
					},
					{
						heading: "Local Image Entropy vs Population Uniqueness",
						body: "Entropy bits and unique color counts shown here are measured directly from the 300×96 test canvas rendered in your browser. Real global uniqueness requires massive cross-device datasets, so BrowserHub discloses this as local measured entropy without inventing percentages."
					},
					{
						heading: "VPN Canvas Fingerprinting Test vs Canvas Fingerprint Defender",
						body: "Running a VPN canvas fingerprinting test reveals an important limit: a VPN only tunnels network traffic and swaps your exit IP. It does not change your GPU driver, OS fonts, or Chromium 2D rendering pipeline, so your Canvas hash stays identical with the VPN on or off.\n\nExtensions such as Canvas Fingerprint Defender try to mask that hash by injecting tiny pixel offsets into `toDataURL` or `getImageData`. Under a dual-render diff (Render #1 vs Render #2) and prototype `native code` check, dynamic noise stands out immediately as an unstable override. Dedicated isolated browser profiles keep each account's rendering environment deterministic instead of oscillating on every call."
					}
				],
				faqHeading: "Canvas Fingerprint Test FAQ",
				faq: [
					{ question: "Are my Canvas pixels or GPU specs uploaded?", answer: "No. Every render, SHA-256 hash, noise comparison, and prototype audit runs purely in local browser memory with zero uploads." },
					{ question: "Does a VPN stop Canvas fingerprinting?", answer: "No. A VPN only changes your IP address and routing; run a VPN canvas fingerprinting test with your VPN on and off and you will normally see the exact same local Canvas 2D hash." },
					{ question: "Are Canvas Fingerprint Defender extensions detectable?", answer: "Often yes. If the extension adds fresh random noise on every call, our dual-render diff flags differing pixels and prototype checks inspect whether toDataURL still passes native code integrity." },
					{ question: "What does a dual-render hash mismatch mean?", answer: "An extension or privacy shield is injecting random noise into Canvas output. Many anti-bot systems flag unstable double-render outputs as tampering." },
					{ question: "Why are SwiftShader or llvmpipe flagged?", answer: "They are software renderers typical of headless servers or virtual machines. Verify your full stack with CreepJS Alternative and BrowserScan Alternative." }
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Rendering Consistency",
					badgeRisk: "Canvas / WebGL Risk Detected",
					titleNormal: "Need consistent, isolated Canvas & WebGL per account?",
					titleRisk: "Noise, software GPU, or prototype tampering detected",
					bodyNormal: "Skip brittle noise extensions. EasyBR isolates profiles with matched rendering settings and proxies — claim 5 permanently free isolated profiles.",
					bodyRisk: "Your Canvas or WebGL check triggered a risk signal. Switch to EasyBR isolated profiles to keep browser APIs consistent — 5 free profiles forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; verify results across tools."
				}
			},
			ja: {
				name: "Canvas・WebGL 指紋テスト",
				title: "無料 Canvas & WebGL フィンガープリント検査",
				eyebrow: "ローカル二重描画 · 送信ゼロ",
				h1: "無料 Canvas 2D & WebGL フィンガープリント・ノイズ検証",
				shortDesc: "Canvas/WebGL ハッシュ、実測エントロピー、2 回描画ノイズ、toDataURL 改ざんをローカル検査。",
				description: "無料の Canvas & WebGL フィンガープリント診断。二重描画ノイズ検出、画像エントロピー算出、toDataURL 原型チェックをアップロードなしで実行します。",
				featuresHeading: "主な検出機能",
				features: [
					"Canvas 2D とピクセルバッファの SHA-256 ハッシュ算出",
					"同一シーン 2 回描画でランダムノイズ拡張を検出",
					"実測 RGB 分布に基づくローカルエントロピー算出",
					"WebGL Unmasked Renderer とソフトウェア GPU 判定",
					"toDataURL / getImageData / getParameter のネイティブ検証"
				],
				stepsHeading: "結果の見方",
				steps: [
					"自動実行後に 2 回のハッシュが一致するか確認します。",
					"ノイズや改ざん警告が出た場合は拡張機能の設定を確認してください。",
					"JSON レポートを保存し、ブラウザ更新後の比較に活用します。"
				],
				sections: [
					{ heading: "ランダムノイズ拡張が逆効果になる理由", body: "毎回異なるノイズを混ぜる拡張機能は、2 回描画の比較や native code チェックで簡単に改ざんとして検出されます。" },
					{ heading: "VPN 利用時の Canvas 指紋テストと Defender 拡張の限界", body: "VPN は IP アドレスを変えるだけで、GPU や OS フォントによる Canvas 2D 描画ハッシュ自体は変わりません。Canvas Fingerprint Defender 系のノイズ拡張は二重描画差分で検知されやすく、安定した分離プロファイル運用が推奨されます。" }
				],
				faqHeading: "よくある質問（Canvas 指紋）",
				faq: [
					{ question: "画像や GPU 情報は送信されますか？", answer: "いいえ。すべての描画・ハッシュ計算・検証はブラウザ内メモリのみで完結します。" },
					{ question: "VPN をオンにすると Canvas フィンガープリントは防げますか？", answer: "防げません。VPN はネットワーク経路のみを変更するため、Canvas 2D ハッシュは通常同一のままです。" },
					{ question: "Canvas Fingerprint Defender 系の拡張は検知されますか？", answer: "毎回ランダムなノイズを加える場合、2 回描画の差分検証や native code 検証で不自然な改変として検出されることがあります。" }
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "描画整合性",
					badgeRisk: "ノイズ・改ざん検出",
					titleNormal: "アカウントごとに安定した描画環境を分離",
					titleRisk: "ノイズまたは改ざんシグナルが見つかりました",
					bodyNormal: "EasyBR は 5 つの独立プロファイルを永久無料で利用できます。",
					bodyRisk: "EasyBR の 5 つの無料環境で不自然な JS 改ざんリスクを抑えられます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "Canvas·WebGL 핑거프린트 테스트",
				title: "무료 Canvas & WebGL 핑거프린트 검사",
				eyebrow: "로컬 이중 렌더링 · 업로드 없음",
				h1: "무료 Canvas 2D & WebGL 핑거프린트 및 노이즈 검사",
				shortDesc: "Canvas/WebGL 해시, 로컬 엔트로피, 이중 렌더링 노이즈 및 toDataURL 변조를 검사합니다.",
				description: "무료 로컬 Canvas & WebGL 핑거프린트 테스트: 이중 렌더링 노이즈 탐지, 엔트로피 측정, toDataURL 프로토타입 무결성 검사를 제공합니다.",
				featuresHeading: "핵심 검사 기능",
				features: [
					"Canvas 2D 및 픽셀 버퍼 SHA-256 해시 계산",
					"2회 동일 렌더링 비교로 무작위 노이즈 탐지",
					"실측 RGB 분포 기반 로컬 엔트로피 계산",
					"WebGL 렌더러 조회 및 소프트웨어 GPU 경고",
					"toDataURL / getImageData / getParameter 네이티브 검증"
				],
				stepsHeading: "결과 확인 방법",
				steps: [
					"자동 실행 후 두 렌더링 해시가 동일한지 확인합니다.",
					"노이즈나 변조가 표시되면 관련 확장 프로그램을 점검하세요.",
					"JSON 보고서를 복사해 업데이트 전후 기준으로 보관합니다."
				],
				sections: [
					{ heading: "무작위 Canvas 노이즈 확장이 위험한 이유", body: "매번 픽셀을 무작위로 바꾸면 이중 렌더링 비교와 native code 검사에서 즉시 변조로 식별됩니다." },
					{ heading: "VPN Canvas 테스트와 Fingerprint Defender 확장의 한계", body: "VPN은 IP와 네트워크 경로만 바꾸므로 로컬 GPU와 폰트로 계산되는 Canvas 2D 해시는 동일하게 유지됩니다. Canvas Fingerprint Defender류 노이즈 확장은 이중 렌더링 차이 검사로 드러날 수 있습니다." }
				],
				faqHeading: "자주 묻는 질문 (Canvas)",
				faq: [
					{ question: "캔버스 이미지가 서버로 전송되나요?", answer: "아니요. 모든 렌더링과 해시 계산은 브라우저 메모리에서만 수행됩니다." },
					{ question: "VPN을 켜면 Canvas 핑거프린팅을 막을 수 있나요?", answer: "아니요. VPN은 IP만 바꾸며 로컬 그래픽 렌더링 해시는 그대로 남습니다." },
					{ question: "Canvas Fingerprint Defender 확장도 탐지되나요?", answer: "호출마다 무작위 노이즈를 주입하는 방식은 이중 렌더링 차이와 native code 검사에서 흔적이 남기 쉽습니다." }
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "렌더링 일관성",
					badgeRisk: "노이즈·변조 감지",
					titleNormal: "계정별로 안정적인 Canvas/WebGL 환경 유지",
					titleRisk: "노이즈 또는 프로토타입 변조가 감지되었습니다",
					bodyNormal: "EasyBR에서 5개의 영구 무료 격리 프로필을 사용할 수 있습니다.",
					bodyRisk: "EasyBR 무료 환경 5개로 깔끔하게 프로필을 분리하세요.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Prueba Canvas y WebGL",
				title: "Prueba gratis de huella Canvas y WebGL",
				eyebrow: "Doble render local · Sin subidas",
				h1: "Prueba gratis de huella Canvas 2D y WebGL con detección de ruido",
				shortDesc: "Calcula hashes SHA-256, entropía local, ruido en doble render y alteración de toDataURL.",
				description: "Prueba local gratuita de huella Canvas y WebGL: detecta ruido aleatorio en doble render, mide entropía real y audita prototipos toDataURL sin subir datos.",
				featuresHeading: "Funciones clave de auditoría",
				features: [
					"Hashes SHA-256 de Canvas 2D toDataURL y píxeles",
					"Comparación de doble render para detectar ruido aleatorio",
					"Entropía RGB local real y conteo de colores únicos",
					"Inspector WebGL con alerta de renderizadores por software",
					"Auditoría native code en toDataURL, getImageData y getParameter"
				],
				stepsHeading: "Cómo interpretar los resultados",
				steps: [
					"Revisa si los dos renders producen exactamente el mismo hash.",
					"Si aparece ruido o alteración, revisa extensiones de privacidad.",
					"Descarga el informe JSON como línea base."
				],
				sections: [
					{ heading: "Por qué el ruido aleatorio en Canvas suele delatarse", body: "Inyectar ruido en cada llamada toDataURL rompe la consistencia entre dos renders idénticos y falla las verificaciones de código nativo." },
					{ heading: "Prueba de Canvas con VPN vs extensiones Fingerprint Defender", body: "Una VPN solo cambia la dirección IP; no modifica la GPU ni el renderizado Canvas 2D local, por lo que el hash sigue siendo idéntico. Extensiones tipo Canvas Fingerprint Defender suelen ser visibles mediante comparación de doble render y revisión native code." }
				],
				faqHeading: "Preguntas frecuentes sobre Canvas",
				faq: [
					{ question: "¿Se suben mis imágenes o datos GPU?", answer: "No. Todo el análisis ocurre localmente en la memoria del navegador." },
					{ question: "¿Una VPN bloquea el fingerprinting de Canvas?", answer: "No. La VPN oculta tu IP pero deja intacto el hash local de Canvas 2D." },
					{ question: "¿Se detectan extensiones como Canvas Fingerprint Defender?", answer: "Sí, si alteran píxeles aleatoriamente en cada llamada, el doble render y la verificación native code lo detectan fácilmente." }
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Coherencia de render",
					badgeRisk: "Ruido o alteración detectada",
					titleNormal: "Aísla Canvas y WebGL de forma estable por cuenta",
					titleRisk: "Se detectaron señales de ruido o GPU por software",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Evita alteraciones bruscas usando 5 perfiles gratis en EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Teste Canvas e WebGL",
				title: "Teste grátis de fingerprint Canvas e WebGL",
				eyebrow: "Render duplo local · Sem envio",
				h1: "Teste grátis de fingerprint Canvas 2D e WebGL com detector de ruído",
				shortDesc: "Calcule hashes SHA-256, entropia local, ruído em render duplo e adulteração de toDataURL.",
				description: "Teste local gratuito de fingerprint Canvas e WebGL: detecte ruído aleatório, meça entropia real e verifique protótipos toDataURL sem enviar dados.",
				featuresHeading: "Principais recursos",
				features: [
					"Hashes SHA-256 de toDataURL e buffer de pixels",
					"Comparação dupla para identificar ruído aleatório",
					"Entropia RGB real medida localmente",
					"Leitura WebGL com alerta para GPU por software",
					"Checagem native code em toDataURL, getImageData e getParameter"
				],
				stepsHeading: "Como interpretar",
				steps: [
					"Confira se os dois hashes Canvas coincidem.",
					"Se houver ruído ou adulteração, revise extensões de mascaramento.",
					"Copie o relatório JSON para referência."
				],
				sections: [
					{ heading: "Por que extensões de ruído podem falhar", body: "Adicionar ruído aleatório em cada chamada toDataURL gera hashes instáveis detectáveis facilmente por renderização dupla." },
					{ heading: "Teste de Canvas com VPN vs Canvas Fingerprint Defender", body: "Uma VPN troca apenas o IP de saída e não impede a coleta local de Canvas 2D. Já extensões do tipo Canvas Fingerprint Defender costumam falhar no teste de renderização dupla e na checagem native code." }
				],
				faqHeading: "Dúvidas sobre Canvas",
				faq: [
					{ question: "Meus dados de GPU são enviados?", answer: "Não. Tudo roda localmente na memória do navegador." },
					{ question: "A VPN impede o fingerprinting de Canvas?", answer: "Não. O hash local de Canvas permanece igual com ou sem VPN." },
					{ question: "Extensões Canvas Fingerprint Defender são detectáveis?", answer: "Sim, quando injetam ruído diferente a cada leitura, o diff de renderização dupla expõe a alteração." }
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Coerência gráfica",
					badgeRisk: "Ruído ou adulteração",
					titleNormal: "Mantenha Canvas e WebGL consistentes por perfil",
					titleRisk: "Sinais de ruído ou GPU virtual detectados",
					bodyNormal: "EasyBR inclui 5 perfis isolados grátis para sempre.",
					bodyRisk: "Reduza sinais artificiais com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Тест Canvas и WebGL",
				title: "Бесплатный тест отпечатка Canvas и WebGL",
				eyebrow: "Двойной рендер · Без загрузок",
				h1: "Бесплатный тест Canvas 2D и WebGL с проверкой шума",
				shortDesc: "Хэши SHA-256, локальная энтропия, проверка случайного шума и подмены прототипа toDataURL.",
				description: "Бесплатная локальная проверка отпечатка Canvas и WebGL: двойной рендер на шум, реальная энтропия, анализ GPU и аудит toDataURL без отправки данных.",
				featuresHeading: "Возможности проверки",
				features: [
					"Хэши SHA-256 для Canvas 2D toDataURL и пикселей",
					"Двойной рендер для выявления случайного шума",
					"Локальная энтропия RGB и число уникальных цветов",
					"Инспектор WebGL и детектор программного GPU",
					"Проверка native code для toDataURL, getImageData и getParameter"
				],
				stepsHeading: "Как читать результаты",
				steps: [
					"Убедитесь, что оба рендера дают идентичный хэш.",
					"При выявлении шума проверьте установленные анти-фингерпринт расширения.",
					"Сохраните JSON-отчёт как эталон."
				],
				sections: [
					{ heading: "Почему случайный шум в Canvas легко палится", body: "Рандомизация пикселей при каждом вызове toDataURL сразу выявляется двойной отрисовкой и проверкой native code." },
					{ heading: "Тест Canvas с VPN и ограничения Fingerprint Defender", body: "VPN меняет только IP-адрес и не влияет на локальный рендер Canvas 2D, поэтому хэш остаётся прежним. Плагины класса Canvas Fingerprint Defender часто видны по разнице двойного рендера и проверке native code." }
				],
				faqHeading: "Вопросы о Canvas",
				faq: [
					{ question: "Отправляются ли изображения на сервер?", answer: "Нет, все вычисления выполняются локально в памяти браузера." },
					{ question: "Защищает ли VPN от Canvas-фингерпринтинга?", answer: "Нет. VPN скрывает IP, но локальный хэш Canvas 2D обычно остаётся идентичным." },
					{ question: "Обнаруживается ли Canvas Fingerprint Defender?", answer: "Да, при случайном шуме на каждом вызове двойной рендер и проверка native code фиксируют нестабильность." }
				],
				relatedHeading: "Связанные инструменты",
				cta: {
					badge: "Стабильный рендер",
					badgeRisk: "Найден шум или подмена",
					titleNormal: "Изолируйте Canvas и WebGL для каждого аккаунта",
					titleRisk: "Обнаружены признаки шума или программного GPU",
					bodyNormal: "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR без грубого JS-спуфинга.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	},
	{
		slug: "timezone-language-checker",
		categorySlug: "privacy-testing",
		updatedAt: "2026-12-28",
		relatedToolSlugs: ["whoer", "browserleaks", "browserscan"],
		relatedGuideSlugs: ["browser-timezone-language-check", "dns-leak-test-browser-proxy", "webrtc-leak-check"],
		relatedFingerprintSlugs: ["dns", "webrtc"],
		keywords: ["timezone leak test", "check timezone linux", "how to check timezone in meta business suite", "browser timezone checker", "language mismatch checker", "chrome --lang TZ", "时区语言一致性检测"],
		copy: {
			"zh-cn": {
				name: "时区与语言一致性检测",
				title: "免费浏览器时区、语言与 GeoIP 一致性检测",
				eyebrow: "联动 /fpapi/ip · 附 Chrome 启动参数",
				h1: "免费时区、UTC 偏移、语言与出口 GeoIP 一致性检测",
				shortDesc: "实时比对 Intl 时区、UTC 偏移、navigator.language 与出口 IP / Accept-Language，一键复制 Chrome --lang 与 TZ。",
				description: "免费在线检测浏览器时区、UTC 偏移量、navigator.languages 与出口 IP 归属及 Accept-Language 请求头是否一致，支持手动选定目标国家并生成 Chrome --lang 与 TZ 启动参数。",
				featuresHeading: "核心一致性排查能力",
				features: [
					"读取 Intl.DateTimeFormat 时区、UTC 偏移量与 navigator.language / languages",
					"联动同源只读 /fpapi/ip 与 /fpapi/echo 核对出口 IP 国家与 HTTP Accept-Language",
					"支持手动切换 18 个常见代理国家/地区，离线也可提前校验",
					"自动高亮时区、UTC 偏移与语言冲突项，并如实注明 tz 数据来源",
					"一键复制 macOS/Linux 与 Windows PowerShell Chrome --lang & TZ 启动命令"
				],
				stepsHeading: "如何使用本工具校准时区与语言",
				steps: [
					"连接代理后打开本页，查看当前浏览器时区与出口 IP 归属是否匹配。",
					"如离线库未返回 tz 或想预先演练，可在下拉框手动选择目标代理国家。",
					"存在冲突时复制下方 Chrome --lang 与 TZ 参数或在独立指纹环境中自动对齐。"
				],
				sections: [
					{
						heading: "为什么代理 IP 很干净仍会因为时区和语言露馅？",
						body: "许多用户只关心住宅 IP 纯净度，却忽略了系统时区仍是东八区（Asia/Shanghai）、语言仍是 zh-CN 而出口 IP 位于美国纽约。站点通过 Intl.DateTimeFormat、Date.getTimezoneOffset 与 HTTP Accept-Language 即可低成本判定环境异常。\n\n对齐时区、UTC 偏移与首选语言是最容易补齐却经常被忽视的风控环节。"
					},
					{
						heading: "离线库未提供 tz 字段时如何解读？",
						body: "当同源离线 IP 库（DB-IP）某段 IP 的 tz 字段为空时，本工具会如实标注「按国家代码参考常用 IANA 时区」，并允许你手动选定准确的目标地区进行比对。"
					},
					{
						heading: "Linux 终端查看时区命令（timedatectl / date）",
						body: "在 Linux 服务器或无头自动化容器排查时区前，建议先运行只读系统命令核对：\n\n```bash\ntimedatectl\ndate +%Z%z\n```\n\n`timedatectl` 会显示当前 IANA 时区（如 `UTC` 或 `America/New_York`）与 NTP 同步状态，`date +%Z%z` 则直接输出缩写与 UTC 偏移（如 `EST-0500`）。确认后再与本页的浏览器 `Intl.DateTimeFormat` 时区对齐。"
					},
					{
						heading: "如何在 Meta Business Suite 查看广告账户时区并与浏览器对齐",
						body: "运营跨区广告账户时，可在 Meta Business Suite / 广告管理工具的账户设置或账单设置（不同 UI 版本入口文案可能微调，通常位于 Account settings 或 Billing & payments）中查看该广告账户绑定的时区。确认目标时区后，在本页手动下拉选择对应国家，检查浏览器 `Intl` 时区、UTC 偏移与代理出口 IP 是否一致。"
					}
				],
				faqHeading: "时区与语言检测常见问题",
				faq: [
					{ question: "修改系统时区会影响本机其他软件吗？", answer: "会的。如果不想改动整机时间，可使用本页提供的 TZ 环境变量与 Chrome --lang 参数仅作用于目标浏览器进程。" },
					{ question: "Linux 下如何快速查看当前系统时区？", answer: "在终端执行 timedatectl 或 date +%Z%z 即可读取 IANA 时区、NTP 同步状态与精确 UTC 偏移量。" },
					{ question: "如何在 Meta Business Suite 检查广告账户时区？", answer: "打开 Meta Business Suite 或广告管理工具的账户设置 / 账单设置（具体菜单名随改版可能略有变化），查看绑定的 Time zone 后再在本页与浏览器 Intl 时区及代理 IP 核对。" },
					{ question: "Accept-Language 与 navigator.languages 有何区别？", answer: "前者是 HTTP 请求头（服务端可见），后者是 JavaScript 属性。两者首选语言不一致时极易被风控识别为扩展伪造。" },
					{ question: "这个工具会记录我的 IP 或位置吗？", answer: "不会。仅做同源只读回显与客户端计算，零日志落盘。" }
				],
				relatedHeading: "相关工具与排查指南",
				cta: {
					badge: "时区语言自动对齐",
					badgeRisk: "检测到时区 / 语言冲突",
					titleNormal: "想让每个账号随代理自动匹配时区与语言？",
					titleRisk: "当前时区、偏移量或语言与目标地区不一致",
					bodyNormal: "每次手动改 TZ 与 --lang 既繁琐又容易漏。使用 EasyBR 按代理出口自动对齐每个独立环境的时区与语言，永久免费 5 个环境。",
					bodyRisk: "时区或语言冲突是触发二次验证的高频诱因。切换 EasyBR 自动匹配代理地区，免费领取 5 个永久独立环境。",
					primaryLabel: "领取 5 个永久免费环境",
					secondaryLabel: "对比 36 款产品",
					disclosure: "披露：EasyBR 为 BrowserHub 关联产品，结论请结合自身实测核验。"
				}
			},
			en: {
				name: "Timezone & Language Check",
				title: "Free Timezone & Language Leak Checker",
				eyebrow: "Live GeoIP Check · Chrome Flags",
				h1: "Free Browser Timezone, UTC Offset & Language Consistency Checker",
				shortDesc: "Compare Intl timezone, UTC offset & navigator.languages vs exit IP GeoIP and Accept-Language.",
				description: "Free timezone & language leak checker: compare Intl timeZone, UTC offset, and navigator.languages against exit IP GeoIP and Accept-Language, plus copy Chrome --lang & TZ flags.",
				featuresHeading: "Key Consistency Checks",
				features: [
					"Reads Intl.DateTimeFormat timeZone, UTC offset, and navigator.languages live",
					"Compares against same-origin read-only /fpapi/ip GeoIP & HTTP Accept-Language",
					"Includes manual target region selector for 18 common proxy countries",
					"Flags timezone, UTC offset, language, and HTTP/JS header mismatches honestly",
					"Generates copy-ready macOS/Linux & Windows Chrome --lang and TZ commands"
				],
				stepsHeading: "How to Align Timezone & Language",
				steps: [
					"Open this page over your active proxy to compare browser values against exit GeoIP.",
					"Optionally override the target country if you want to verify before switching proxies.",
					"If a mismatch appears, copy the Chrome --lang and TZ launch flags or isolate per profile."
				],
				sections: [
					{
						heading: "Why Clean Proxies Still Trigger Checks on Timezone Mismatch",
						body: "Even with a residential proxy, leaving your browser in a different timezone or Accept-Language creates a trivial contradiction. Comparing Intl.DateTimeFormat, getTimezoneOffset, and HTTP headers takes one millisecond on any site.\n\nAligning TZ, UTC offset, and primary language removes one of the most common multi-account flags."
					},
					{
						heading: "Transparent Handling When GeoIP Omits tz",
						body: "When an offline IP database omits a granular tz field, this checker transparently discloses that it is matching against common IANA timezones for that country code and lets you pick a target manually."
					},
					{
						heading: "How to Check Timezone on Linux (timedatectl & date)",
						body: "When debugging headless browsers or Docker containers on Linux, check the host timezone before comparing against your browser's `Intl` reading:\n\n```bash\ntimedatectl\ndate +%Z%z\n```\n\n`timedatectl` prints the active IANA timezone and NTP sync status, while `date +%Z%z` prints the compact abbreviation and UTC offset (for example `EST-0500` or `UTC+0000`)."
					},
					{
						heading: "How to Check Timezone in Meta Business Suite & Align Browser Intl",
						body: "When managing regional ad accounts, check the account timezone inside Meta Business Suite / Ads Manager settings (exact menu labels vary slightly by UI rollout, typically under Account settings or Billing & payments). Then select that target country in this checker to confirm your browser `Intl` timezone, UTC offset, `Accept-Language`, and exit proxy IP all agree."
					}
				],
				faqHeading: "Timezone & Language Checker FAQ",
				faq: [
					{ question: "Does setting TZ change my entire OS clock?", answer: "No. Prefixing TZ before launching Chrome on macOS/Linux (or in a dedicated PowerShell session) scopes it to that browser process." },
					{ question: "How do I check timezone on Linux quickly?", answer: "Run timedatectl to inspect the full IANA timezone and NTP status, or date +%Z%z to print the exact timezone abbreviation and UTC offset." },
					{ question: "How do I check timezone in Meta Business Suite?", answer: "Open Meta Business Suite or Ads Manager settings (under Account settings or Billing & payments depending on UI version) to confirm the ad account timezone, then compare it with your browser Intl timezone above." },
					{ question: "Why check both navigator.languages and HTTP Accept-Language?", answer: "Extensions often alter JS values without updating HTTP headers, creating an instant header-vs-JS mismatch." },
					{ question: "Does BrowserHub store my IP or timezone?", answer: "No. Checks rely on browser APIs and same-origin read-only echo endpoints with zero storage." }
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Auto TZ & Language Sync",
					badgeRisk: "Timezone / Language Mismatch",
					titleNormal: "Auto-match timezone & language to every proxy exit",
					titleRisk: "Timezone, UTC offset, or language conflict detected",
					bodyNormal: "Stop editing TZ and --lang manually. EasyBR auto-aligns timezone and language per isolated profile — claim 5 permanently free environments.",
					bodyRisk: "A mismatch between IP region and browser locale frequently triggers challenges. Use EasyBR to auto-sync every profile — 5 free forever.",
					primaryLabel: "Get 5 Free Isolated Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is affiliated with BrowserHub; verify results across tools."
				}
			},
			ja: {
				name: "タイムゾーン・言語整合チェック",
				title: "無料 タイムゾーン & 言語リーク診断",
				eyebrow: "GeoIP 照合 · Chrome フラグ付",
				h1: "無料ブラウザタイムゾーン・UTC・言語 & GeoIP 整合性検査",
				shortDesc: "Intl タイムゾーン、UTC オフセット、言語設定を出口 IP と Accept-Language と比較。",
				description: "無料のタイムゾーン・言語整合性チェッカー。ブラウザ値と出口 IP 地域・HTTP Accept-Language を照合し、Chrome --lang / TZ フラグを生成します。",
				featuresHeading: "主なチェック機能",
				features: [
					"Intl タイムゾーン・UTC オフセット・navigator.languages を取得",
					"同源 /fpapi/ip と HTTP Accept-Language を照合",
					"18 の主要国を手動で比較対象に設定可能",
					"不一致リスクを色分け警告し出典を明記",
					"macOS/Linux・Windows 用 Chrome --lang / TZ コマンド生成"
				],
				stepsHeading: "使い方",
				steps: [
					"プロキシ接続状態でページを開き一致状況を確認します。",
					"必要に応じて比較対象国を手動選択します。",
					"不一致時は起動フラグをコピーして適用します。"
				],
				sections: [
					{ heading: "IP が綺麗でもタイムゾーン不一致で検出される理由", body: "住宅プロキシでもブラウザのタイムゾーンと言語が国と異なると即座に矛盾が露見します。" },
					{ heading: "Linux のタイムゾーン確認と Meta Business Suite 整合", body: "Linux では `timedatectl` と `date +%Z%z` でホストのタイムゾーンを確認できます。Meta Business Suite / 広告マネージャのアカウント設定（UI 版により表記は変動）で広告アカウントのタイムゾーンを確認し、ブラウザの Intl 値と一致させましょう。" }
				],
				faqHeading: "よくある質問（タイムゾーン）",
				faq: [
					{ question: "TZ 指定で OS 全体の時計が変わりますか？", answer: "いいえ。対象プロセス起動時のみに適用されます。" },
					{ question: "Linux でタイムゾーンを確認するコマンドは？", answer: "timedatectl または date +%Z%z を実行してください。" },
					{ question: "Meta Business Suite のタイムゾーン確認手順は？", answer: "アカウント設定または請求設定内の Time zone を確認し、本ページのブラウザ Intl 値と比較します。" }
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "自動同期",
					badgeRisk: "不一致検出",
					titleNormal: "プロキシ地域に合わせてタイムゾーンと言語を自動調整",
					titleRisk: "タイムゾーンまたは言語の不一致が見つかりました",
					bodyNormal: "EasyBR は 5 つの独立プロファイルを永久無料で提供します。",
					bodyRisk: "EasyBR の 5 つの無料環境で自動同期できます。",
					primaryLabel: "5 つの無料環境を受け取る",
					secondaryLabel: "36 製品を比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "시간대·언어 일치 검사",
				title: "무료 시간대 & 언어 누출 검사기",
				eyebrow: "GeoIP 비교 · Chrome 플래그",
				h1: "무료 브라우저 시간대·UTC 오프셋·언어 및 GeoIP 검사",
				shortDesc: "Intl 시간대, UTC 오프셋, 언어를 출구 IP 및 Accept-Language와 비교합니다.",
				description: "무료 시간대 및 언어 일관성 검사 도구: 브라우저 설정과 출구 IP, Accept-Language를 비교하고 Chrome --lang / TZ 실행 플래그를 생성합니다.",
				featuresHeading: "주요 점검 항목",
				features: [
					"Intl 시간대, UTC 오프셋, navigator.languages 실시간 읽기",
					"동일 출처 /fpapi/ip 및 HTTP Accept-Language 대조",
					"18개 주요 프록시 국가 수동 비교 지원",
					"시간대·언어 불일치 경고 및 출처 명시",
					"macOS/Linux·Windows Chrome --lang / TZ 명령 복사"
				],
				stepsHeading: "사용 방법",
				steps: [
					"프록시 연결 상태에서 현재 일치 여부를 확인합니다.",
					"필요하면 대상 국가를 수동으로 선택해 미리 검증합니다.",
					"불일치가 있으면 Chrome 실행 플래그를 복사합니다."
				],
				sections: [
					{ heading: "깨끗한 IP라도 시간대 불일치로 탐지되는 이유", body: "주거용 IP를 써도 브라우저 시간대와 언어가 국가와 다르면 쉽게 이상 환경으로 분류됩니다." },
					{ heading: "Linux 시간대 확인 명령과 Meta Business Suite 정렬", body: "Linux에서는 `timedatectl`과 `date +%Z%z` 명령으로 시스템 시간대를 확인합니다. Meta Business Suite / 광고 관리자의 계정 또는 결제 설정(UI 버전에 따라 메뉴명 상이)에서 시간대를 확인한 뒤 브라우저 Intl 값과 맞추세요." }
				],
				faqHeading: "자주 묻는 질문 (시간대)",
				faq: [
					{ question: "TZ 플래그가 시스템 전체 시간을 바꾸나요?", answer: "아니요. 지정한 Chrome 프로세스에만 적용됩니다." },
					{ question: "Linux에서 시간대를 어떻게 확인하나요?", answer: "터미널에서 timedatectl 또는 date +%Z%z를 실행하세요." },
					{ question: "Meta Business Suite 시간대는 어디서 확인하나요?", answer: "광고 계정 설정이나 결제 설정의 시간대 항목을 확인해 이 페이지의 브라우저 Intl 값과 비교하세요." }
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "자동 동기화",
					badgeRisk: "불일치 감지",
					titleNormal: "프록시에 맞춰 시간대와 언어를 자동 정렬",
					titleRisk: "시간대 또는 언어 불일치가 감지되었습니다",
					bodyNormal: "EasyBR에서 5개의 영구 무료 격리 프로필을 이용하세요.",
					bodyRisk: "EasyBR의 무료 환경 5개로 자동 일치시킬 수 있습니다.",
					primaryLabel: "무료 환경 5개 받기",
					secondaryLabel: "36개 제품 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Zona horaria e idioma",
				title: "Verificador gratis de zona horaria e idioma",
				eyebrow: "Comparación GeoIP · Flags Chrome",
				h1: "Verificador gratis de zona horaria, UTC e idioma vs GeoIP",
				shortDesc: "Compara zona horaria Intl, UTC e idiomas con la IP de salida y Accept-Language.",
				description: "Comprobador gratuito de zona horaria e idioma: contrasta Intl, UTC y navigator.languages con GeoIP y Accept-Language, y genera comandos Chrome --lang y TZ.",
				featuresHeading: "Verificaciones clave",
				features: [
					"Lectura en vivo de zona horaria Intl, UTC y navigator.languages",
					"Comparación con /fpapi/ip y encabezado HTTP Accept-Language",
					"Selector manual de 18 países habituales de proxy",
					"Alertas honestas de discrepancia y origen de datos",
					"Comandos listos Chrome --lang y TZ para Unix y Windows"
				],
				stepsHeading: "Cómo alinear tu entorno",
				steps: [
					"Abre esta página con tu proxy activo.",
					"Selecciona un país manual si deseas probar antes de cambiar.",
					"Copia los parámetros Chrome --lang y TZ si hay alertas."
				],
				sections: [
					{ heading: "Por qué una IP limpia falla si la zona horaria no coincide", body: "Dejar el navegador en otra zona horaria o idioma respecto a la IP es una de las señales antifraude más fáciles de detectar." },
					{ heading: "Cómo ver la zona horaria en Linux y Meta Business Suite", body: "En Linux usa `timedatectl` o `date +%Z%z` para revisar la zona y el desfase UTC del host. En Meta Business Suite / Administrador de anuncios, revisa la zona horaria en configuración de cuenta o facturación y compárala con Intl del navegador." }
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{ question: "¿Cambiar TZ altera el reloj del sistema?", answer: "No, solo afecta al proceso de Chrome lanzado con esa variable." },
					{ question: "¿Cómo comprobar la zona horaria en Linux?", answer: "Ejecuta timedatectl o date +%Z%z en la terminal." },
					{ question: "¿Cómo revisar la zona horaria en Meta Business Suite?", answer: "Consulta la configuración de la cuenta publicitaria o facturación y compárala con la zona horaria Intl de esta página." }
				],
				relatedHeading: "Herramientas relacionadas",
				cta: {
					badge: "Sincronización automática",
					badgeRisk: "Discrepancia detectada",
					titleNormal: "Alinea zona horaria e idioma con cada proxy",
					titleRisk: "Se detectó un desajuste de zona horaria o idioma",
					bodyNormal: "EasyBR incluye 5 perfiles aislados gratis para siempre.",
					bodyRisk: "Sincroniza automáticamente con 5 perfiles gratis en EasyBR.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto afiliado a BrowserHub."
				}
			},
			pt: {
				name: "Fuso horário e idioma",
				title: "Verificador grátis de fuso horário e idioma",
				eyebrow: "Checagem GeoIP · Flags Chrome",
				h1: "Verificador grátis de fuso horário, UTC e idioma vs GeoIP",
				shortDesc: "Compare fuso Intl, UTC e idiomas com o IP de saída e o cabeçalho Accept-Language.",
				description: "Verificador gratuito de fuso horário e idioma: compare Intl, UTC e navigator.languages com GeoIP e Accept-Language e copie flags Chrome --lang e TZ.",
				featuresHeading: "Recursos de verificação",
				features: [
					"Leitura em tempo real de fuso Intl, UTC e navigator.languages",
					"Comparação com /fpapi/ip e HTTP Accept-Language",
					"Seletor manual para 18 países comuns de proxy",
					"Alertas claros de divergência e transparência da fonte",
					"Comandos Chrome --lang e TZ para macOS/Linux e Windows"
				],
				stepsHeading: "Como alinhar",
				steps: [
					"Abra a página usando seu proxy ativo.",
					"Escolha um país manualmente se quiser simular.",
					"Copie as flags Chrome --lang e TZ caso haja conflito."
				],
				sections: [
					{ heading: "Por que o fuso horário importa mesmo com IP residencial", body: "Divergência entre fuso horário/idioma do navegador e país do IP é uma inconsistência simples e muito vigiada." },
					{ heading: "Como conferir o fuso no Linux e no Meta Business Suite", body: "No Linux execute `timedatectl` ou `date +%Z%z` para ver o fuso e deslocamento UTC. No Meta Business Suite / Gerenciador de Anúncios, verifique o fuso nas configurações da conta ou cobrança e alinhe com o Intl do navegador." }
				],
				faqHeading: "Dúvidas frequentes",
				faq: [
					{ question: "Definir TZ muda o relógio do sistema?", answer: "Não, afeta apenas o processo do navegador iniciado." },
					{ question: "Como verificar o fuso horário no Linux?", answer: "Execute timedatectl ou date +%Z%z no terminal." },
					{ question: "Como ver o fuso horário no Meta Business Suite?", answer: "Abra as configurações da conta de anúncios ou faturamento e compare com o fuso Intl exibido aqui." }
				],
				relatedHeading: "Ferramentas relacionadas",
				cta: {
					badge: "Sincronia automática",
					badgeRisk: "Divergência detectada",
					titleNormal: "Sincronize fuso e idioma com cada proxy",
					titleRisk: "Conflito de fuso horário ou idioma detectado",
					bodyNormal: "EasyBR oferece 5 perfis grátis para sempre.",
					bodyRisk: "Ajuste automaticamente com 5 perfis grátis no EasyBR.",
					primaryLabel: "Garantir 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é afiliado ao BrowserHub."
				}
			},
			ru: {
				name: "Часовой пояс и язык",
				title: "Бесплатная проверка пояса и языка браузера",
				eyebrow: "Сверка GeoIP · Флаги Chrome",
				h1: "Бесплатная проверка часового пояса, UTC и языка vs GeoIP",
				shortDesc: "Сравните Intl-пояс, смещение UTC и языки с выходным IP и Accept-Language.",
				description: "Бесплатный инструмент проверки часового пояса и языка: сравнение Intl, UTC и navigator.languages с GeoIP и Accept-Language, готовые флаги Chrome --lang и TZ.",
				featuresHeading: "Ключевые проверки",
				features: [
					"Чтение Intl часового пояса, UTC и navigator.languages",
					"Сравнение с /fpapi/ip и HTTP Accept-Language",
					"Ручной выбор из 18 популярных стран прокси",
					"Подсветка конфликтов и прозрачность источника tz",
					"Готовые команды Chrome --lang и TZ для Unix и Windows"
				],
				stepsHeading: "Как выровнять настройки",
				steps: [
					"Откройте страницу через активный прокси.",
					"При необходимости выберите страну вручную.",
					"Скопируйте флаги Chrome --lang и TZ при обнаружении конфликта."
				],
				sections: [
					{ heading: "Почему даже чистый IP палится при чужом поясе", body: "Несовпадение часового пояса и языка браузера со страной IP — один из самых простых триггеров антифрод-систем." },
					{ heading: "Проверка пояса в Linux и Meta Business Suite", body: "В Linux выполните `timedatectl` или `date +%Z%z`, чтобы увидеть IANA-пояс и смещение UTC. В Meta Business Suite / Ads Manager проверьте часовой пояс в настройках аккаунта или биллинга и сверьте его со значением Intl браузера." }
				],
				faqHeading: "Частые вопросы",
				faq: [
					{ question: "Переменная TZ меняет системные часы?", answer: "Нет, она применяется только к запущенному процессу Chrome." },
					{ question: "Как проверить часовой пояс в Linux?", answer: "Запустите timedatectl или date +%Z%z в терминале." },
					{ question: "Как узнать часовой пояс в Meta Business Suite?", answer: "Откройте настройки рекламного аккаунта или раздела оплаты и сравните пояс со значением Intl на этой странице." }
				],
				relatedHeading: "Связанные инструменты",
				cta: {
					badge: "Автосинхронизация",
					badgeRisk: "Найдено несоответствие",
					titleNormal: "Подбирайте пояс и язык под каждый прокси автоматически",
					titleRisk: "Обнаружен конфликт пояса или языка",
					bodyNormal: "EasyBR предоставляет 5 бесплатных профилей навсегда.",
					bodyRisk: "Используйте 5 бесплатных профилей EasyBR с автоподстройкой.",
					primaryLabel: "Получить 5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный продукт BrowserHub."
				}
			}
		}
	}
];
