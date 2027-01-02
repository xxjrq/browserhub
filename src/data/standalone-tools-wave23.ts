import type { StandaloneToolDef } from "./standalone-tools";

export const standaloneToolsWave23: StandaloneToolDef[] = [
	{
		slug: "cidr-subnet-calculator",
		categorySlug: "network-testing",
		updatedAt: "2027-01-02",
		relatedToolSlugs: ["proxydetect", "dnsleaktest", "browserleaks"],
		relatedGuideSlugs: [
			"proxy-format-converter-cidr-checker",
			"proxy-leak-debugging-2027",
			"residential-vs-datacenter-proxies",
			"multi-account-best-practices"
		],
		relatedFingerprintSlugs: ["webrtc", "dns"],
		keywords: [
			"subnet calculator",
			"subnet mask calculator",
			"ip subnet calculator",
			"cidr calculator",
			"cidr notation calculator",
			"ipv6 subnet calculator",
			"proxy /24 subnet dedup",
			"子网掩码计算器",
			"cidr计算器",
			"代理/24去重"
		],
		copy: {
			"zh-cn": {
				name: "子网掩码与 CIDR 计算器（/24 去重）",
				title: "子网掩码与 CIDR 计算器（/24 代理去重）",
				eyebrow: "100% 本地 BigInt 算法 · 零 API 上传 · 代理池体检",
				h1: "IP 子网掩码与 CIDR 计算器（IPv4/IPv6 与代理 /24·/64 去重）",
				shortDesc: "免费 IP 子网掩码与 CIDR 计算器：支持 IPv4/IPv6 范围计算、路由聚合及代理池 /24·/64 碰撞去重，零上传免登录。",
				description: "免费在线 IP 子网掩码与 CIDR 计算器（零上传免登录）：支持 IPv4/IPv6 CIDR 网络与可用主机计算（含 RFC 3021 /31）、路由聚合及代理池 /24·/64 碰撞去重，默认剥离账密凭证。",
				featuresHeading: "核心计算与去重能力",
				features: [
					"支持从 host:port:user:pass、socks5:// 与纯 IP/CIDR 中秒级提取并按 /24 或 /64 去重",
					"自动统计重复 IP 与同 C 段碰撞数量，按碰撞严重度排序方便排查代理池",
					"默认开启代理账号密码剥离，导出 CSV/JSON/TXT 时不泄露认证凭证",
					"精确计算 IPv4/IPv6 CIDR 网络地址、广播地址、掩码与可用主机数（含 RFC 3021 /31）",
					"内置 CIDR 最小化路由聚合（如相邻两个 /24 自动合并为 /23）与重叠包含检测",
					"纯浏览器 BigInt 位运算实现，无外部 API 调用、无服务器日志"
				],
				stepsHeading: "如何计算子网掩码或去重代理池",
				steps: [
					"在「批量去重」粘贴代理列表或 IP/CIDR 清单（默认自动剥离账密且零上传）。",
					"选择去重粒度（IPv4 推荐 /24，IPv6 推荐 /64）并点击「开始去重与检测」，或切换到单段 CIDR 计算器。",
					"核对碰撞子网明细或聚合路由结果，一键复制 TXT、CSV 或 JSON。"
				],
				sections: [
					{
						heading: "为什么代理池需要检查同 /24 C 段碰撞",
						body: "部分共享或机房代理池会在同一个 /24（256 个相邻 IPv4）内批量切分端口或节点。虽然表面 IP 地址不同，但在路由归属与子网维度上仍然高度聚集。导入多账号环境前先做 /24（或 IPv6 /64）去重，能显著降低资产同段聚集风险。"
					}
				],
				faqHeading: "常见问题",
				faq: [
					{
						question: "粘贴带用户名密码的代理列表安全吗？",
						answer: "安全。所有解析、去重与导出均在浏览器本地内存中完成，零网络上传。且工具默认开启「剥离账号密码」，导出的 CSV/JSON/TXT 仅包含 IP 或 CIDR 网段。"
					},
					{
						question: "为什么工具不解析域名型代理（如 proxy.example.com）？",
						answer: "纯浏览器沙盒无法直接发起本地 DNS A/AAAA 解析，且我们绝不伪造或代理查询第三方 DNS。域名行会被明确统计到「跳过域名」计数中。"
					},
					{
						question: "CIDR 聚合会把两个相邻的 /24 合并吗？",
						answer: "会。当区间边界对齐且相邻（例如 198.51.100.0/24 与 198.51.101.0/24），路由聚合算法会自动合并为 198.51.100.0/23。"
					},
					{
						question: "支持 RFC 3021 /31 点对点与 IPv6 /64 吗？",
						answer: "支持。IPv4 /31 精确返回 2 个可用主机，并通过原生 BigInt 128 位运算准确展开 :: 压缩格式支持 IPv6 /64、/56、/48 与 /128。"
					}
				],
				relatedHeading: "相关工具与指南",
				cta: {
					badge: "一账号一独立网段",
					badgeRisk: "检测到同段代理碰撞",
					titleNormal: "为每个独立环境绑定干净且不撞段的专属代理",
					titleRisk: "代理池存在同 /24 或 /64 碰撞，建议清洗后再分配独立环境",
					bodyNormal: "EasyBR 支持为 5 个免费独立环境分别绑定专属代理与独立存储目录。",
					bodyRisk: "先使用上方工具剔除撞段节点，再在 EasyBR 的 5 个免费隔离环境中实现一对一绑定。",
					primaryLabel: "领取 5 个免费独立环境",
					secondaryLabel: "对比 36 款指纹浏览器",
					disclosure: "说明：EasyBR 为 BrowserHub 关联产品，页面仅作本地辅助推荐。"
				}
			},
			en: {
				name: "Subnet & CIDR Calculator",
				title: "Subnet & CIDR Calculator: Mask & /24 Dedup",
				eyebrow: "100% Local BigInt · Zero API · Proxy Pool QA",
				h1: "Subnet & CIDR Calculator: IPv4/IPv6 Mask & Proxy /24 Dedup",
				shortDesc: "Free IP subnet mask & CIDR calculator for IPv4/IPv6, route collapse, and local proxy /24 or /64 deduplication.",
				description: "Free IP subnet & CIDR calculator (subnet mask, IPv4/IPv6 CIDR notation, RFC 3021 /31, route collapse) plus local proxy /24 dedup — zero upload.",
				featuresHeading: "Core Subnet & Deduplication Features",
				features: [
					"Extracts IPs/CIDRs from host:port:user:pass, socks5:// URLs, or plain lists and dedups by /24 or /64",
					"Flags exact duplicates and shared subnet collisions ranked by count",
					"Strips proxy usernames/passwords by default before CSV, JSON, or TXT export",
					"Computes exact IPv4/IPv6 network, broadcast, subnet mask, and usable host counts (RFC 3021 /31 ready)",
					"Collapses adjacent or overlapping CIDRs into minimal summarized prefixes",
					"100% local BigInt math with zero external API calls or server logging"
				],
				stepsHeading: "How to Calculate Subnets or Deduplicate Proxies",
				steps: [
					"Paste your proxy list or IP/CIDR blocks (credentials are stripped locally by default).",
					"Choose a prefix bucket (/24 for IPv4, /64 for IPv6) and run dedup, or switch to the Single CIDR Calculator tab.",
					"Inspect collision groups or collapsed routes and export clean TXT, CSV, or JSON."
				],
				sections: [
					{
						heading: "Why Check /24 & /64 Collisions Before Bulk Assignment?",
						body: "Budget proxy pools often assign consecutive ports or exits from the same /24 IPv4 block or /64 IPv6 allocation. Deduplicating by subnet prefix before importing proxies ensures cleaner separation across isolated profiles and firewall rules."
					}
				],
				faqHeading: "Frequently Asked Questions",
				faq: [
					{
						question: "Is it safe to paste proxies containing usernames and passwords?",
						answer: "Yes. Everything runs in local browser memory with zero uploads, and credential stripping is enabled by default so exports contain only IPs or CIDRs."
					},
					{
						question: "Why are hostname proxies skipped instead of resolved?",
						answer: "Browsers cannot perform raw DNS resolution natively without calling third-party services. Hostnames are honestly counted under Skipped Hostnames rather than fabricated."
					},
					{
						question: "Can it merge adjacent CIDRs like two /24 blocks?",
						answer: "Yes. Aligned adjacent ranges such as 198.51.100.0/24 and 198.51.101.0/24 collapse cleanly into 198.51.100.0/23."
					},
					{
						question: "Does it support RFC 3021 /31 and IPv6 subnet calculation?",
						answer: "Yes. IPv4 /31 accurately reports 2 usable hosts per RFC 3021, and 128-bit BigInt math expands compressed :: notation for IPv6 /64, /56, /48, and /128 blocks."
					}
				],
				relatedHeading: "Related Tools & Guides",
				cta: {
					badge: "Clean 1:1 Routing",
					badgeRisk: "Subnet Collision Found",
					titleNormal: "Bind distinct, non-overlapping proxies per isolated profile",
					titleRisk: "Shared /24 or /64 collisions detected — clean before importing",
					bodyNormal: "EasyBR gives you 5 free isolated profiles to map dedicated proxies, cookies, and timezones.",
					bodyRisk: "Remove colliding subnets above, then assign cleaned 1:1 routes inside EasyBR's 5 free profiles.",
					primaryLabel: "Get 5 Free Profiles",
					secondaryLabel: "Compare 36 Browsers",
					disclosure: "Disclosure: EasyBR is a related product of BrowserHub."
				}
			},
			ja: {
				name: "サブネットマスク・CIDR 計算機（/24 重複除去）",
				title: "無料 サブネットマスク & CIDR 計算機：IPv4/IPv6・/24 重複除去",
				eyebrow: "100%ローカル BigInt 演算 · API不要 · 認証情報除去",
				h1: "サブネットマスク & CIDR 計算機（IPv4/IPv6・/24・/64 重複除去）",
				shortDesc: "IPv4/IPv6 のサブネットマスク・CIDR 範囲計算、ルート集約、プロキシ /24・/64 重複衝突の一括検出をブラウザ内で完結。",
				description: "登録不要・ゼロアップロードの無料サブネットマスク & CIDR 計算機。プロキシリストの同一 C クラス衝突検査、認証情報の自動除去、IPv4/IPv6 CIDR 集約に対応。",
				featuresHeading: "主な計算・重複除去機能",
				features: [
					"host:port:user:pass や socks5:// から IP/CIDR を抽出し /24・/64 単位で重複除去",
					"完全一致 IP および同一サブネット衝突件数を降順で集計表示",
					"デフォルトでユーザー名・パスワードを除去して CSV/JSON/TXT 出力",
					"IPv4/IPv6 のネットワーク・ブロードキャスト・利用可能ホスト数を正確計算（/31対応）",
					"隣接・重複 CIDR の最小ルート集約と包含チェック",
					"ブラウザ内 BigInt 演算のみで完結（外部 API 通信ゼロ）"
				],
				stepsHeading: "使い方",
				steps: [
					"プロキシ一覧または IP/CIDR リストを貼り付けます（認証情報は標準で除去されます）。",
					"IPv4 /24 や IPv6 /64 の粒度を選び「重複除去」を実行するか、CIDR 計算タブへ切り替えます。",
					"衝突サブネットを確認し、クリーンな一覧を TXT/CSV/JSON でコピー・保存します。"
				],
				sections: [
					{
						heading: "/24・/64 の衝突チェックが必要な理由",
						body: "安価なプロキシプールでは同じ /24（連続する256個）から複数ポートや IP を割り当てることがあります。事前にサブネット単位で重複除去することで、プロファイル間の分離精度を高められます。"
					}
				],
				faqHeading: "よくある質問",
				faq: [
					{
						question: "認証情報付きプロキシリストを貼り付けても安全ですか？",
						answer: "はい。処理はすべてブラウザ内メモリで完結し、外部送信はありません。標準で認証情報を除去した IP/CIDR のみを出力します。"
					},
					{
						question: "ドメイン形式のプロキシはなぜスキップされますか？",
						answer: "外部 DNS API への不要な通信を避けるため、ドメイン行は件数のみ集計して安全にスキップします。"
					},
					{
						question: "隣接する2つの /24 を /23 に集約できますか？",
						answer: "はい。ルート集約タブで自動的に最小の CIDR プレフィックスへ統合されます。"
					}
				],
				relatedHeading: "関連ツールとガイド",
				cta: {
					badge: "1プロファイル1回線",
					badgeRisk: "同一サブネット衝突を検出",
					titleNormal: "重複のないプロキシを各分離プロファイルに割り当て",
					titleRisk: "/24・/64 の衝突が見つかりました",
					bodyNormal: "EasyBR は5つの無料分離プロファイルでプロキシと Cookie を個別に管理できます。",
					bodyRisk: "衝突 IP を除外してから EasyBR の無料5プロファイルへ1対1で設定してください。",
					primaryLabel: "無料5プロファイルを取得",
					secondaryLabel: "36ブラウザを比較",
					disclosure: "開示：EasyBR は BrowserHub の関連製品です。"
				}
			},
			ko: {
				name: "서브넷 마스크 · CIDR 계산기 (/24 중복 제거)",
				title: "무료 서브넷 마스크 및 CIDR 계산기: IPv4/IPv6·/24 중복 제거",
				eyebrow: "100% 로컬 BigInt · 외부 API 없음 · 계정 정보 자동 제거",
				h1: "서브넷 마스크 및 CIDR 계산기 (IPv4/IPv6 · /24·/64 중복 제거)",
				shortDesc: "IPv4/IPv6 서브넷 마스크·CIDR 범위 계산, 경로 병합, 프록시 목록의 /24·/64 충돌 중복 제거를 브라우저에서 바로 실행하세요.",
				description: "업로드 없는 무료 서브넷 마스크 및 IPv4/IPv6 CIDR 계산기. 프록시 계정 정보 자동 제거, 충돌 서브넷 집계, 최소 CIDR 병합, CSV/JSON 내보내기를 지원합니다.",
				featuresHeading: "핵심 계산 및 중복 제거 기능",
				features: [
					"host:port:user:pass, socks5:// 및 일반 IP/CIDR에서 /24·/64 기준 중복 제거",
					"동일 IP 중복 및 같은 서브넷 충돌 건수를 정렬하여 빠르게 확인",
					"기본값으로 프록시 인증 정보를 제거하고 CSV/JSON/TXT로 안전하게 내보내기",
					"IPv4/IPv6 네트워크·브로드캐스트·사용 가능 호스트 수 정확 계산 (RFC 3021 /31 지원)",
					"인접·중복 CIDR 최소 경로 병합 및 포함 관계 탐지",
					"외부 API 없이 브라우저 BigInt 비트 연산으로만 처리"
				],
				stepsHeading: "사용 방법",
				steps: [
					"프록시 목록 또는 IP/CIDR 블록을 붙여넣습니다(계정 정보는 기본 제거).",
					"중복 제거 단위(IPv4 /24, IPv6 /64)를 선택하고 실행하거나 단일 CIDR 계산 탭을 이용합니다.",
					"충돌 서브넷을 확인하고 정리된 목록을 TXT/CSV/JSON으로 저장합니다."
				],
				sections: [
					{
						heading: "/24 및 /64 충돌 점검이 중요한 이유",
						body: "공유 프록시 풀은 종종 하나의 /24 대역에서 여러 포트와 IP를 할당합니다. 프로필에 배정하기 전에 서브넷 단위로 중복을 제거하면 환경 분리 품질을 높일 수 있습니다."
					}
				],
				faqHeading: "자주 묻는 질문",
				faq: [
					{
						question: "아이디·비밀번호가 포함된 프록시 목록도 안전한가요?",
						answer: "네. 모든 계산은 브라우저 메모리에서만 수행되며 기본값으로 인증 정보를 제거하고 IP/CIDR만 내보냅니다."
					},
					{
						question: "도메인 주소 프록시는 왜 건너뛰나요?",
						answer: "외부 DNS API 호출을 하지 않기 위해 도메인 행은 임의로 변환하지 않고 건너뛴 수에 정확히 집계합니다."
					},
					{
						question: "인접한 /24 두 개를 /23으로 합칠 수 있나요?",
						answer: "네. 경로 병합 탭에서 자동으로 최소 CIDR 목록으로 집계됩니다."
					}
				],
				relatedHeading: "관련 도구 및 가이드",
				cta: {
					badge: "1:1 전용 라우팅",
					badgeRisk: "서브넷 충돌 감지됨",
					titleNormal: "겹치지 않는 프록시를 격리 프로필마다 배정하세요",
					titleRisk: "동일 /24·/64 충돌이 발견되었습니다",
					bodyNormal: "EasyBR은 무료 격리 프로필 5개로 프록시와 쿠키를 개별 관리할 수 있습니다.",
					bodyRisk: "충돌 노드를 정리한 뒤 EasyBR 무료 프로필 5개에 1:1로 배정하세요.",
					primaryLabel: "무료 프로필 5개 받기",
					secondaryLabel: "36개 브라우저 비교",
					disclosure: "고지: EasyBR은 BrowserHub 관련 제품입니다."
				}
			},
			es: {
				name: "Calculadora de subred y CIDR (/24)",
				title: "Calculadora de subred y CIDR gratis: /24",
				eyebrow: "BigInt 100% local · Sin API · Limpieza de proxies",
				h1: "Calculadora de subred y CIDR (IPv4/IPv6 y dedup /24·/64)",
				shortDesc: "Calcula máscaras de subred y rangos CIDR IPv4/IPv6, resume rutas y detecta colisiones /24 o /64 en proxies.",
				description: "Calculadora de subred y CIDR gratuita sin subidas: máscara de subred, RFC 3021 /31, agregación de rutas, limpieza de credenciales y dedup /24.",
				featuresHeading: "Funciones principales",
				features: [
					"Extrae IP/CIDR desde host:port:user:pass, socks5:// o listas planas y deduplica por /24 o /64",
					"Agrupa duplicados exactos y colisiones de subred ordenadas por cantidad",
					"Elimina usuarios y contraseñas por defecto antes de exportar CSV, JSON o TXT",
					"Calcula red, broadcast, máscara y hosts útiles en IPv4/IPv6 (incluye RFC 3021 /31)",
					"Resume rangos CIDR adyacentes o solapados y detecta inclusiones",
					"100% cálculo local con BigInt sin llamadas externas ni registros"
				],
				stepsHeading: "Cómo calcular subredes o deduplicar proxies",
				steps: [
					"Pega tu lista de proxies o bloques IP/CIDR (las credenciales se ocultan por defecto).",
					"Elige el prefijo (/24 en IPv4, /64 en IPv6) y pulsa Ejecutar dedup.",
					"Revisa las colisiones y descarga la lista limpia en TXT, CSV o JSON."
				],
				sections: [
					{
						heading: "Por qué revisar colisiones /24 y /64 antes de asignar proxies",
						body: "Muchos proveedores entregan salidas dentro del mismo bloque /24. Deduplicar por prefijo antes de importar evita agrupar múltiples perfiles bajo la misma subred."
					}
				],
				faqHeading: "Preguntas frecuentes",
				faq: [
					{
						question: "¿Es seguro pegar proxies con usuario y contraseña?",
						answer: "Sí. Todo ocurre en tu navegador sin subidas, y por defecto las credenciales se eliminan antes de exportar."
					},
					{
						question: "¿Por qué se omiten dominios en lugar de resolverlos?",
						answer: "Para evitar llamadas DNS a terceros. Se muestran honestamente en el contador de dominios omitidos."
					},
					{
						question: "¿Permite unir dos bloques /24 adyacentes en un /23?",
						answer: "Sí. La pestaña de agregación combina rangos contiguos en prefijos mínimos."
					}
				],
				relatedHeading: "Herramientas y guías relacionadas",
				cta: {
					badge: "Rutas 1:1 limpias",
					badgeRisk: "Colisión de subred detectada",
					titleNormal: "Asigna proxies distintos por cada perfil aislado",
					titleRisk: "Se detectaron colisiones /24 o /64 en tu lista",
					bodyNormal: "EasyBR ofrece 5 perfiles aislados gratis con proxies, cookies e idioma separados.",
					bodyRisk: "Limpia las subredes repetidas arriba y asigna rutas 1:1 en EasyBR gratis.",
					primaryLabel: "Obtener 5 perfiles gratis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Aviso: EasyBR es un producto relacionado con BrowserHub."
				}
			},
			pt: {
				name: "Calculadora de sub-rede e CIDR (/24)",
				title: "Calculadora de sub-rede e CIDR grátis: /24",
				eyebrow: "BigInt 100% local · Sem API · Auditoria de proxies",
				h1: "Calculadora de sub-rede e CIDR (IPv4/IPv6 e dedup /24·/64)",
				shortDesc: "Calcule máscaras de sub-rede e faixas CIDR IPv4/IPv6, agregue rotas e remova colisões /24 ou /64 em proxies.",
				description: "Calculadora de sub-rede e CIDR gratuita sem upload: máscara, RFC 3021 /31, agregação de rotas, remoção de credenciais e dedup /24.",
				featuresHeading: "Principais recursos",
				features: [
					"Extrai IP/CIDR de host:port:user:pass, socks5:// ou listas simples e deduplica por /24 ou /64",
					"Lista duplicatas exatas e colisões de sub-rede ordenadas por volume",
					"Remove usuário e senha por padrão antes de exportar CSV, JSON ou TXT",
					"Calcula rede, broadcast, máscara e hosts úteis IPv4/IPv6 (inclui RFC 3021 /31)",
					"Agrega blocos CIDR adjacentes ou sobrepostos e detecta inclusões",
					"Cálculo BigInt 100% no navegador sem API externa ou logs"
				],
				stepsHeading: "Como calcular sub-redes ou deduplicar proxies",
				steps: [
					"Cole sua lista de proxies ou blocos IP/CIDR (credenciais removidas por padrão).",
					"Escolha o prefixo (/24 IPv4, /64 IPv6) e execute a deduplicação.",
					"Confira os grupos em colisão e exporte a lista limpa em TXT, CSV ou JSON."
				],
				sections: [
					{
						heading: "Por que checar colisões /24 e /64 antes de importar proxies",
						body: "Pools compartilhados costumam entregar saídas no mesmo bloco /24. Deduplicar por sub-rede melhora a separação entre perfis isolados."
					}
				],
				faqHeading: "Perguntas frequentes",
				faq: [
					{
						question: "É seguro colar proxies com login e senha?",
						answer: "Sim. Tudo roda localmente no navegador sem envio ao servidor, e credenciais são removidas por padrão na exportação."
					},
					{
						question: "Por que proxies por domínio são ignorados?",
						answer: "Para evitar consultas DNS externas. Domínios são contabilizados separadamente de forma transparente."
					},
					{
						question: "Consigo unir dois /24 vizinhos em um /23?",
						answer: "Sim. A aba de agregação resume automaticamente blocos adjacentes."
					}
				],
				relatedHeading: "Ferramentas e guias relacionados",
				cta: {
					badge: "Rotas 1:1 limpas",
					badgeRisk: "Colisão de sub-rede encontrada",
					titleNormal: "Vincule proxies exclusivos por perfil isolado",
					titleRisk: "Colisões /24 ou /64 detectadas na sua lista",
					bodyNormal: "O EasyBR oferece 5 perfis isolados grátis com proxy, cookies e idioma separados.",
					bodyRisk: "Limpe as sub-redes duplicadas acima e configure rotas 1:1 no EasyBR grátis.",
					primaryLabel: "Pegar 5 perfis grátis",
					secondaryLabel: "Comparar 36 navegadores",
					disclosure: "Divulgação: EasyBR é um produto relacionado ao BrowserHub."
				}
			},
			ru: {
				name: "Калькулятор подсетей и CIDR (/24)",
				title: "Калькулятор подсетей и CIDR: маска и /24",
				eyebrow: "100% локально BigInt · Без API · Очистка прокси",
				h1: "Калькулятор подсетей и CIDR (IPv4/IPv6 и дедуп /24·/64)",
				shortDesc: "Рассчитывайте маски подсетей и CIDR IPv4/IPv6, объединяйте маршруты и убирайте пересечения /24 или /64 в прокси.",
				description: "Бесплатный локальный калькулятор подсетей и CIDR без загрузки: маска, RFC 3021 /31, агрегация маршрутов, удаление паролей и дедуп /24.",
				featuresHeading: "Основные возможности",
				features: [
					"Извлекает IP/CIDR из host:port:user:pass, socks5:// и списков с дедупликацией по /24 или /64",
					"Показывает точные дубли и пересечения подсетей с сортировкой по числу совпадений",
					"По умолчанию удаляет логины и пароли перед экспортом в CSV, JSON и TXT",
					"Точно считает сеть, broadcast, маску и число хостов IPv4/IPv6 (RFC 3021 /31)",
					"Объединяет смежные и пересекающиеся CIDR в минимальные префиксы",
					"Чистые вычисления BigInt в браузере без внешних API и логов"
				],
				stepsHeading: "Как рассчитать подсеть или очистить прокси",
				steps: [
					"Вставьте список прокси или IP/CIDR (логины и пароли удаляются по умолчанию).",
					"Выберите префикс (/24 для IPv4, /64 для IPv6) и запустите проверку.",
					"Изучите коллизии и экспортируйте очищенный список в TXT, CSV или JSON."
				],
				sections: [
					{
						heading: "Зачем проверять пересечения /24 и /64 перед импортом",
						body: "Бюджетные пулы часто выдают адреса из одной подсети /24. Дедупликация по префиксу перед привязкой к профилям снижает риск пересечений."
					}
				],
				faqHeading: "Частые вопросы",
				faq: [
					{
						question: "Безопасно ли вставлять прокси с логином и паролем?",
						answer: "Да. Все вычисления проходят локально в браузере, а учётные данные удаляются по умолчанию при экспорте."
					},
					{
						question: "Почему доменные прокси пропускаются?",
						answer: "Чтобы не обращаться к сторонним DNS API. Такие строки честно учитываются в счётчике пропущенных доменов."
					},
					{
						question: "Можно ли объединить два смежных /24 в один /23?",
						answer: "Да. Вкладка агрегации автоматически сворачивает смежные блоки."
					}
				],
				relatedHeading: "Связанные инструменты и руководства",
				cta: {
					badge: "Чистые маршруты 1:1",
					badgeRisk: "Найдены пересечения подсетей",
					titleNormal: "Назначайте уникальные прокси на каждый профиль",
					titleRisk: "В списке обнаружены пересечения /24 или /64",
					bodyNormal: "EasyBR предоставляет 5 бесплатных изолированных профилей с отдельными прокси и cookie.",
					bodyRisk: "Уберите дублирующиеся подсети выше и настройте чистую схему 1:1 в EasyBR.",
					primaryLabel: "5 бесплатных профилей",
					secondaryLabel: "Сравнить 36 браузеров",
					disclosure: "Раскрытие: EasyBR — связанный с BrowserHub продукт."
				}
			}
		}
	}
];
