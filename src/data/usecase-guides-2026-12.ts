/**
 * Four high-commercial-intent vertical scenario bilingual guides (EN + ZH)
 * added on 2026-12-21 to close keyword gaps identified by competitor analysis.
 * Zero React imports so standalone Node scripts (check-llms-txt.mjs) can transpile it.
 */
import type { EditorialGuide, EditorialGuideCopy, EditorialLocale, EditorialSource } from "./editorial-guides";

type BilingualSpec = {
	slug: string;
	date: string;
	relatedBrowsers: string[];
	relatedTools: string[];
	sources: EditorialSource[];
	relatedGuides: string[];
	copy: Record<EditorialLocale, EditorialGuideCopy>;
};

const src = {
	amazonPolicy: { title: "Amazon Seller Central: Multiple seller account policy", url: "https://sellercentral.amazon.com/help/hub/reference/external/G1801" },
	adspower: { title: "AdsPower official website & documentation", url: "https://www.adspower.com/" },
	multilogin: { title: "Multilogin official website", url: "https://multilogin.com/" },
	gologin: { title: "GoLogin official website", url: "https://gologin.com/" },
	dolphin: { title: "Dolphin Anty official website", url: "https://dolphin-anty.com/" },
	easybr: { title: "EasyBR official product website", url: "https://www.ebrower.com/" },
	metaAds: { title: "Meta Business Help Center: Account policies", url: "https://www.facebook.com/business/help" },
	tiktokAds: { title: "TikTok for Business Help Center", url: "https://ads.tiktok.com/help" },
	camoufox: { title: "Camoufox official GitHub repository", url: "https://github.com/daijro/camoufox" },
	geelark: { title: "GeeLark official website", url: "https://www.geelark.com/" },
	chromiumLinux: { title: "Chromium Docs: Linux sandboxing and dependencies", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/linux/sandboxing.md" },
	mdnStorage: { title: "MDN: Web Storage API isolation", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API" },
	owaspAuth: { title: "OWASP: Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "antidetect-browser-for-amazon-ecommerce",
		date: "2026-12-21",
		relatedBrowsers: ["adspower", "multilogin", "gologin", "easybr"],
		relatedTools: ["browserleaks", "pixelscan", "dnsleaktest"],
		sources: [src.amazonPolicy, src.adspower, src.multilogin, src.gologin, src.easybr],
		relatedGuides: ["best-antidetect-browsers-2026", "free-antidetect-browser-quotas-2026", "proxy-format-converter-cidr-checker"],
		copy: {
			en: {
				title: "Antidetect Browsers for Amazon & Ecommerce (2026)",
				description: "Practical guide to choosing an antidetect browser for legitimate multi-store Amazon and ecommerce workflows: isolation, proxies, team roles and backup drills.",
				category: "Selection guide",
				content: "Operating multiple authorized ecommerce storefronts—such as separate regional brands or agency-managed seller accounts—requires strict browser, cookie and network isolation. A single accidental cross-login or shared subnet can trigger policy reviews across unrelated stores. This guide explains how to evaluate antidetect browsers for Amazon and marketplace teams without relying on unverified vendor promises.",
				sections: [
					{ heading: "Policy reality before technical setup", body: "Always confirm whether your business case complies with marketplace rules. Amazon documents legitimate reasons to operate separate selling accounts (such as distinct brands with separate business needs) provided each stays in good standing. Browser isolation protects operational hygiene between approved accounts; it never replaces real business compliance, distinct payment methods or accurate tax documentation." },
					{ heading: "Four isolation layers ecommerce teams must verify", body: "Marketplace sessions correlate far more than cookies:\n\n- **Dedicated profile storage**: Separate cookies, IndexedDB, localStorage and cached assets per store.\n- **Static residential/ISP IP hygiene**: Avoid rotating IPs mid-session or clustering unrelated storefronts inside the same /24 IPv4 subnet.\n- **Locale and timezone alignment**: Match Intl timezone and Accept-Language to the storefront market.\n- **Team access boundaries**: Assign named seats and role permissions rather than passing raw vendor passwords over chat." },
					{ heading: "Shortlist comparison for multi-store workflows", body: "| Browser | Strength to evaluate | Check before migration |\n| --- | --- | --- |\n| AdsPower | Built-in RPA & team-permission features popular with ecommerce teams | Pricing per seat/profile and macOS build parity |\n| Multilogin | Mature desktop profile management and enterprise controls | Current tier pricing and onboarding needs |\n| GoLogin | Simple cloud sync for distributed store managers | Storage exportability and API limits |\n| EasyBR | Local-first storage & isolated profile workflows (affiliated product) | Confirm plan quota, OS support and recovery steps |\n\nDisclosure: EasyBR is affiliated with BrowserHub. Run an identical pilot on two or three tools before committing live stores." },
					{ heading: "Proxy selection pitfalls for seller accounts", body: "The biggest mistake ecommerce operators make is buying cheap shared datacenter proxies that cycle exit IPs every few minutes. Seller dashboards favor steady, long-lived static residential or ISP assignments tied to the store's operating region. Use our local Proxy & /24 CIDR tool to verify no two storefronts accidentally share the same /24 prefix." },
					{ heading: "Safe team handoff and backup discipline", body: "Before handing a store profile to a new VA or regional manager, export a clean recovery record containing the profile ID, assigned proxy endpoint, timezone expectation and owner. Test closing and reopening the profile on a secondary device (if using cloud sync) or restoring from encrypted local backups before turning off legacy laptops." },
					{ heading: "Pre-login verification routine", body: "Every time you assign a new proxy or move machines, run BrowserHub's quick local check alongside WebRTC and DNS leak diagnostics. Confirm zero unproxied public candidates, matching GPU/OS hints and consistent timezone before typing real marketplace credentials. Keeping a timestamped verification note alongside each store record turns reactive troubleshooting into a predictable ten-second habit across the entire operations team." }
				],
				faq: [
					{ question: "Does an antidetect browser replace separate business documents on Amazon?", answer: "No. Technical isolation prevents accidental browser/network overlap, but business entities, tax info and payment compliance must still follow marketplace policy." },
					{ question: "Should ecommerce stores use rotating proxies or static ISP proxies?", answer: "Static residential or ISP proxies are generally preferred for long-lived store logins because sudden country or ASN jumps frequently trigger security reviews." },
					{ question: "Can I manage Amazon stores safely with plain Chrome profiles?", answer: "Plain Chrome separates cookies and bookmarks, yet shares identical system fonts, WebGL GPU strings, network IP and WebRTC behavior across every profile." }
				]
			},
			"zh-cn": {
				title: "2026 亚马逊与跨境电商多店铺指纹浏览器选型指南",
				description: "面向合法多品牌与代运营团队，拆解亚马逊及跨境多店铺防关联隔离要点、静态住宅 IP 规范、团队交接与选型对比。",
				category: "选型指南",
				content: "合规运营多个品牌店铺或代运营客户店铺时，最怕因误登、串用代理或同一 /24 网段引发连锁审核。本文从平台规则边界出发，梳理跨境电商团队筛选指纹浏览器的 4 层核心标准、代理避坑与交接备份流程。",
				sections: [
					{ heading: "先确认平台合规边界，再谈技术隔离", body: "以亚马逊为例，官方文档明确存在因独立品牌或业务需要合规持有多个卖家账户的场景，前提是各账户独立合规经营、资料真实。指纹浏览器的价值是防止「环境串号与网络误关联」，不能替代真实的营业主体、收款账户与合规资料。" },
					{ heading: "跨境多店铺必须核验的 4 层隔离", body: "- **独立存储目录**：确保各店铺 Cookie、IndexedDB、LocalStorage 与缓存完全隔离。\n- **静态住宅 / ISP 代理**：避免登录中途 IP 频繁切换，更不要把无关店铺挤在同一个 /24 C 段里。\n- **时区与语言对齐**：让 Intl 时区、Accept-Language 与站点国家保持合理一致。\n- **团队权限与撤权**：按员工分配独立席位与操作权限，禁止微信群直接转发总账号密码。" },
					{ heading: "主流候选对比与试用重点", body: "| 浏览器 | 重点关注方向 | 迁移前必查项 |\n| --- | --- | --- |\n| AdsPower | 电商 RPA 与团队协作功能完善 | 席位与环境单价、Mac 兼容性 |\n| Multilogin | 成熟的桌面环境与企业权限体系 | 套餐价格与团队上手成本 |\n| GoLogin | 轻便的云端同步体验 | Cookie 导出自由度与 API 限流 |\n| EasyBR | 本地优先存储与多账号隔离（关联产品） | 免费/付费配额、系统支持与备份流程 |\n\n披露：EasyBR 为本站关联产品。正式迁移前建议用测试账号并行试跑 2–3 款候选。" },
					{ heading: "卖家账号最常踩的代理坑", body: "很多新手为了省钱购买廉价共享机房代理，结果每几分钟换一次出口 IP，反而加速触发风控复核。长期店铺账号更适合稳定的静态住宅或 ISP 独享 IP，上线前可用本站本地「代理 & /24 检测」排查是否存在同 C 段聚集。同时务必核对代理协议与客户端支持情况：例如带用户名密码的 SOCKS5 节点若直接填进原生 Chrome 启动参数，很容易因为缺乏内联鉴权而连接失败或退化为直连暴露真实出口。建议为每间核心店铺建立专属绑定关系，不要在多个站点之间临时借用节点，更不要在刚解封或刚注册的新号上频繁更换国家与城市。" },
					{ heading: "团队交接与防丢号备份习惯", body: "每张店铺环境应建立台账：环境 ID、绑定代理节点、所属市场时区、负责人与最近备份日期。更换电脑或人员离职时，先验证能否无损导出/恢复登录态，再执行旧权限回收。对于涉及多人协作的运营组，还应把主管理权限与日常客服、上货、财务席位彻底拆分，定期导出操作审计记录检查是否存在异地登录或异常批量导出 Cookie 的行为，这样既能减少误操作也能在出现问题时迅速定位原因。" },
					{ heading: "每次登录前的快检流程", body: "更换代理或重装系统后，打开本站首页快检条与 WebRTC 工具复核：无异常公网 STUN 候选、WebGL/系统字体无跨 OS 矛盾、时区语言匹配后再输入正式后台账密。建议同时保留一份简洁的店铺验收记录表，注明代理到期时间、对应环境编号与最近一次全检结果，避免团队扩容后出现多店铺误登或重复使用同一批历史 IP 的隐患。" }
				],
				faq: [
					{ question: "用了指纹浏览器就不用区分营业主体和收款卡了吗？", answer: "不行。浏览器隔离解决的是环境与网络层误关联，平台仍要求真实的业务主体、税务与收款合规。" },
					{ question: "跨境店铺应该用动态轮换代理还是静态 ISP 代理？", answer: "长期店铺登录通常优先静态住宅/ISP 代理，避免频繁切换地区或 ASN 触发安全验证。" },
					{ question: "普通 Chrome 多开能用于亚马逊多店铺吗？", answer: "普通多开仅隔离 Cookie，共享相同公网 IP、WebRTC、显卡渲染器与系统字体，隔离边界明显不足。" }
				]
			}
		}
	},
	{
		slug: "antidetect-browser-for-tiktok-facebook-ads",
		date: "2026-12-21",
		relatedBrowsers: ["dolphin-anty", "adspower", "gologin", "easybr"],
		relatedTools: ["pixelscan", "browserscan", "creepjs"],
		sources: [src.metaAds, src.tiktokAds, src.dolphin, src.adspower, src.easybr],
		relatedGuides: ["best-antidetect-browsers-2026", "cloudflare-turnstile-antidetect-browser-troubleshooting", "webrtc-leak-check"],
		copy: {
			en: {
				title: "Antidetect Browsers for TikTok & Facebook Ads",
				description: "Compare workflow needs for media buyers managing authorized TikTok and Facebook Ads accounts: profile hygiene, team roles, proxy matching and audits.",
				category: "Selection guide",
				content: "Media buying agencies managing dozens of authorized client ad accounts face constant risk from overlapping sessions, stale team logins and mismatched regional proxies. Selecting an antidetect browser for TikTok or Meta advertising teams is as much about fast profile handoff and permission auditing as it is about browser fingerprint consistency.",
				sections: [
					{ heading: "Why ad-buying teams need structured profile ops", body: "Unlike solo scraping scripts, ad buyers click inside complex Business Manager dashboards daily, upload creative assets and share access across strategists and contractors. Losing track of which profile maps to which client ad account causes costly mistakes and billing confusion." },
					{ heading: "Essential features for TikTok & Meta workflows", body: "- **Clear tagging & folders**: Group profiles by client, region, currency and owner.\n- **Consistent WebRTC & timezone behavior**: Prevent local ISP leaks when operating regional ad managers remotely.\n- **Granular team revocation**: Remove a departing contractor's access immediately without resetting the client's 2FA.\n- **Fast launch & crash recovery**: Restore dozens of open tabs and saved sessions reliably after updates." },
					{ heading: "Evaluating Dolphin Anty, AdsPower, GoLogin and EasyBR", body: "Dolphin Anty is widely adopted by affiliate and media-buying teams for clean UI tags and team sync. AdsPower stands out when bulk RPA tasks reduce repetitive creative checks. GoLogin suits distributed teams preferring lightweight cloud management, while EasyBR emphasizes local-first control alongside AI WebBridge automation (disclosure: affiliated product). Validate each with your exact OS and extension list." },
					{ heading: "Avoiding proxy and billing overlap mistakes", body: "Never reuse a proxy assigned to a suspended client workspace on a fresh client account. Keep strict naming conventions linking each proxy lease, browser profile and ad account ID. Run BrowserHub's /24 CIDR overlap checker whenever importing a fresh batch of ISP proxies." },
					{ heading: "Handling WebRTC, fonts and mobile-vs-desktop signals", body: "Ad dashboards frequently compare browser viewport, font stack, timezone and WebRTC ICE candidates. If your team operates remotely from a different country than the client account, ensure your desktop profile aligns timezone, language and WebGL traits naturally rather than stacking aggressive random-noise extensions." },
					{ heading: "Weekly hygiene audit for agencies", body: "Every week, audit active profiles for expired proxy leases, unassigned contractor seats, pending browser kernel updates and inconsistent WebRTC/timezone baselines. Clean operational discipline outperforms gimmicky stealth settings over the long term. Document every seat change and proxy swap inside a shared tracker so client handoffs never leave orphaned profiles pointing at stale credentials." }
				],
				faq: [
					{ question: "Can an antidetect browser prevent ad policy bans?", answer: "No. Policy violations, deceptive creatives and prohibited products will still be banned regardless of browser configuration." },
					{ question: "Why do agencies prefer static proxies for Business Manager accounts?", answer: "Stable regional IPs reduce unnecessary 2FA challenges and suspicious-location lockouts across team shifts." },
					{ question: "What should happen when a media buyer leaves the team?", answer: "Revoke their browser seat and audit profile access logs immediately rather than relying on shared passwords." }
				]
			},
			"zh-cn": {
				title: "TikTok 与 Facebook Ads 投放团队指纹浏览器选型指南",
				description: "针对多客户广告代投团队，拆解 TikTok 与 Meta Ads 多账号环境隔离、标签协作、席位撤权、代理防重叠与周检清单。",
				category: "选型指南",
				content: "管理数十个授权客户广告账户的投放团队，最容易因为会话混登、离职交接遗漏或代理 IP 混用引发异常验证与计费混乱。相比单兵脚本工具，投放团队选型更看重标签管理、席位撤权、稳定的代理绑定与跨地区一致性。",
				sections: [
					{ heading: "为什么广告投放团队更看重流程运维", body: "投放手每天高频登录商务管理平台、上传素材、切换客户账户。如果缺少清晰的环境分组与操作归属，一个人误点错账户就可能造成预算浪费甚至风控连带核查。" },
					{ heading: "TikTok 与 Meta 投放必看的 4 项能力", body: "- **清晰标签与分组**：按客户、地区、币种与负责人归类环境。\n- **稳定的 WebRTC 与时区策略**：远程操作海外账户时防止本地网络穿透泄漏。\n- **细粒度团队撤权**：外包或员工离职时可即时收回环境访问权。\n- **快速启动与崩溃恢复**：升级或意外退出后完整保留已登录会话与标签页。" },
					{ heading: "四款常见候选定位参考", body: "Dolphin Anty 以投放标签和直观团队 UI 受到买量团队青睐；AdsPower 适合有批量 RPA 与复杂层级需求的团队；GoLogin 偏向轻便云端同步；EasyBR（关联产品）强调本地优先数据掌控与 WebBridge AI 协作。建议用真实客户素材和必装插件并行验收。验收时应重点记录三个指标：单个环境冷启动耗时、重启后是否完整保留商务管理后台登录态，以及批量导入代理并绑定期限时的容错体验。切忌只看宣传页上的功能勾选，而是用你日常最容易出错的一个客户操作流程跑一遍端到端对比。" },
					{ heading: "严防代理与历史账户误复用", body: "绝对不要把曾经出过异常的旧代理节点直接分配给新客户环境。建议用统一命名规则绑定「代理租期 — 浏览器环境 — 广告账户 ID」，批量采购 IP 后先跑本站 /24 C 段重叠检测。特别是代投公司同时服务多个同品类客户时，若不小心把同一个 IP 段或同一批残留 Cookie 混用在多个广告主后台，往往会引发整批账户需要反复人脸或营业执照复核，直接拖垮投放节奏与客户信任度。" },
					{ heading: "WebRTC、字体与时区一致性要点", body: "若团队在国内远程管理海外市场账户，务必确认代理地区与浏览器时区、语言列表及 WebRTC 出口对齐，避免叠加随机噪点扩展导致渲染哈希异常抖动。同时要留意多屏或高分屏切换、浏览器大版本自动升级以及系统语言包变更带来的细微差异。建议在每次启动重要客户后台之前，先通过首页实时体检条快速扫一眼 Canvas 稳定性、WebGL GPU 字符串和当前时区是否与代理出口一致，把低级失误拦在登录之前。" },
					{ heading: "代投团队每周 15 分钟体检清单", body: "每周例行检查即将到期的代理租期、未收回的离职席位、待更新的浏览器内核，以及关键环境的 WebRTC / 时区快检结果，比折腾各种偏门参数更能保障业务连续性。同时建议在团队内部固定「一客户一分组、一环境一独立代理」的命名规范，每次交接或新增投放成员都留存权限变动记录，从流程上彻底杜绝账户混登与误投预算。若某批代理节点开始频繁出现验证弹窗或加载超时，应先单独用干净环境对比排查是 IP 信誉退化、/24 网段拥挤还是浏览器版本过旧，再按单一变量原则逐步替换，不要盲目把整个客户组的环境全部重置。" }
				],
				faq: [
					{ question: "用指纹浏览器能避免违规广告素材被封吗？", answer: "不能。违反广告政策、欺诈或禁投品类无论使用何种浏览器都会被处置。" },
					{ question: "为什么商务管理平台更推荐静态代理？", answer: "固定地区 IP 能大幅减少团队换班登录时的异地异常验证与二次锁定。" },
					{ question: "投放成员离职后最先做什么？", answer: "立即收回其浏览器团队席位并核查环境访问日志，切勿依赖共用账号密码。" }
				]
			}
		}
	},
	{
		slug: "antidetect-browser-for-crypto-web3-airdrops",
		date: "2026-12-21",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["browserleaks", "creepjs", "ublock-origin"],
		sources: [src.mdnStorage, src.owaspAuth, src.easybr, src.gologin, src.adspower],
		relatedGuides: ["local-vs-cloud-browser-storage", "cookie-json-netscape-converter-guide", "free-antidetect-browser-quotas-2026"],
		copy: {
			en: {
				title: "Antidetect Browsers for Web3 & Multi-Wallet Security",
				description: "Security-first guide for isolating Web3 browser wallets with antidetect profiles: local vs cloud storage, extension supply-chain checks and phishing hygiene.",
				category: "Technical guides",
				content: "Managing separate testing, governance or project wallets inside browser extensions raises much higher security stakes than ordinary social media logins. A compromised cloud sync service or rogue extension can drain every connected wallet simultaneously. This guide focuses on storage boundaries, extension verification and safe isolation practices.",
				sections: [
					{ heading: "Local-first vs cloud-synced profile risk", body: "Every Web3 wallet extension stores encrypted vault files inside browser IndexedDB or local extension storage. Before putting any meaningful asset inside an antidetect browser, ask one blunt question: does that folder leave my device to a vendor cloud server? Local-first storage keeps extension vaults strictly on hardware you control, reducing third-party blast radius." },
					{ heading: "Extension supply-chain and phishing hygiene", body: "Never install cracked antidetect installers or unofficial CRX wallet bundles from Telegram links. Verify every wallet extension ID directly from the official Chrome Web Store or project GitHub before installing it into an isolated profile. Use dedicated minimal profiles containing only the wallet and essential blockers." },
					{ heading: "Keeping high-value vaults completely separate", body: "Hardware wallets and long-term cold storage should never share a browser profile with experimental testnets, airdrop forms or frequent dApp approvals. Dedicate separate profiles for cold governance, active daily usage and untrusted testnet exploration." },
					{ heading: "Network isolation and privacy checks", body: "RPC endpoints, frontend apps and analytics scripts still observe your public IP and browser traits across tabs. Pair each isolated profile with an independent network path when privacy separation is required, and verify zero WebRTC or DNS leaks before opening sensitive dashboards." },
					{ heading: "Encrypted backup and recovery drills", body: "Always retain offline seed phrases outside any browser profile. Treat browser profile backups solely as convenience state (tabs, bookmarks, dApp connections)—never as your primary key backup. Periodically test restoring a throwaway profile to verify your local backup workflow works." },
					{ heading: "Evaluating candidates safely", body: "Prioritize transparent vendor identity, verifiable installer signatures, local-storage options and predictable update cadences. Evaluate EasyBR (affiliated product, local-first storage) alongside Multilogin, GoLogin and AdsPower, keeping real funds behind hardware signers whenever possible. Run a fresh checksum and extension-ID review whenever updating desktop builds or onboarding a new workstation." }
				],
				faq: [
					{ question: "Is it safe to store large crypto funds inside a cloud-synced antidetect profile?", answer: "High-value funds should use hardware wallets rather than relying purely on hot browser extensions, especially inside third-party cloud-synced profiles." },
					{ question: "Why should I never use cracked antidetect browsers for Web3?", answer: "Modified installers frequently inject malware or clipboard hijackers designed to steal seed phrases and wallet vaults." },
					{ question: "Does an antidetect browser hide on-chain wallet links?", answer: "No. Blockchain transactions are public; browser isolation separates off-chain browser/network context, not on-chain transfer graphs." }
				]
			},
			"zh-cn": {
				title: "Web3 多钱包隔离与指纹浏览器安全选型指南",
				description: "聚焦资产安全视角，拆解 Web3 多钱包环境下本地存储与云端同步风险、扩展供应链校验、防钓鱼与硬件钱包分层策略。",
				category: "技术指南",
				content: "在浏览器扩展里管理多个测试、治理或业务钱包，安全风险远高于普通社媒账号。一旦云端同步服务被入侵或误装篡改版浏览器，所有钱包可能被一锅端。本文从存储边界、扩展来源与操作分层给出安全选型原则。",
				sections: [
					{ heading: "本地优先存储 vs 云端同步的安全边界", body: "钱包扩展的加密金库文件保存在浏览器 IndexedDB 或扩展本地存储中。将资产相关环境放入指纹浏览器前，先确认核心问题：该目录是否会上传到第三方云端？本地优先模式能让敏感扩展数据留在自己掌控的设备里，显著缩小外部攻击面。如果某款产品强制开启全量云同步且不提供端到端自持密钥说明，那么一旦厂商服务端或你的管理后台账号被撞库，多个环境的本地存储可能同时面临暴露风险。因此对 Web3 团队而言，能否清晰看到本地目录位置、独立导出加密备份以及关闭非必要云端同步，比花哨的面板功能更重要。" },
					{ heading: "严防篡改版浏览器与扩展供应链投毒", body: "绝对不要下载 Telegram 群转发的破解版指纹浏览器或来源不明的 CRX 扩展包。钱包插件必须从官方商店或项目官方仓库核对扩展 ID 后安装，且每个环境尽量保持极简扩展集合。如果需要在多个隔离环境里批量预装扩展，也应由团队指定单一安全来源并留存哈希记录，禁止每位成员随意添加来历不明的翻译、截图或脚本插件，以防隐藏的读取权限窃取剪贴板与页面输入。" },
					{ heading: "冷热分层：高价值资产物理隔离", body: "硬件钱包和长期冷资产不要与高频测试网、陌生 dApp 授权混在同一个浏览器环境里。建议按「主治理 / 日常交互 / 陌生测试」拆成独立环境，降低误授权损失。" },
					{ heading: "网络与指纹隐私协同核查", body: "dApp 前端、统计脚本与 RPC 节点仍能通过公网 IP 和浏览器信号关联会话。需要网络隔离时为独立环境绑定独立代理，并用本站 WebRTC 工具确认无公网旁路泄漏。此外，如果某些钱包浏览器扩展或开发者工具会向页面注入额外对象，应在正式使用前用纯净对照环境验证扩展权限范围，及时撤销不再使用的站点连接与无限额度授权，减少供应链与钓鱼攻击带来的潜在损失。" },
					{ heading: "备份策略：助记词永远独立于浏览器", body: "浏览器环境备份只用于恢复书签、标签和连接状态，绝不能替代离线助记词/私钥备份。切勿把明文助记词存进浏览器笔记、云端同步文本或导出压缩包。更稳妥的工程习惯是将高价值治理资产放在独立硬件钱包与物理隔离设备中，普通指纹浏览器环境仅保留低额测试、日常交互或只读监控权限。同时定期检查客户端是否来自官方网站并启用系统级防火墙与杀毒策略，避免因下载误点造成全盘失守。" },
					{ heading: "候选产品安全核查重点", body: "优先考察供应商背景透明度、安装包签名、本地存储选项及安全更新频率。可将强调本地优先的 EasyBR（关联产品）与 Multilogin、GoLogin、AdsPower 同步对比，大额签名务必配合硬件钱包完成。任何时候升级客户端或迁移至新电脑，都建议重新核对安装包来源与钱包扩展 ID，确保没有混入第三方修改包或仿冒钓鱼插件。在日常交互中，还应养成「签名前核对合约域名与授权额度、测试完成后及时撤销多余 Allowance、定期用干净环境复核系统指纹」的习惯，才能真正把多钱包隔离变成可靠的安全防线。" }
				],
				faq: [
					{ question: "把大额资产放进云同步指纹浏览器安全吗？", answer: "不建议。高价值资产应优先使用硬件钱包，不要把全部安全押在第三方云端同步的热扩展环境里。" },
					{ question: "为什么 Web3 场景绝对不能用破解版指纹浏览器？", answer: "破解包常被植入木马或剪贴板劫持程序，专门窃取助记词与钱包扩展本地文件。" },
					{ question: "指纹浏览器能隐藏链上转账关联吗？", answer: "不能。链上交易记录完全公开，浏览器隔离只能分离链下浏览器与网络层特征。" }
				]
			}
		}
	},
	{
		slug: "antidetect-browsers-for-linux-and-android",
		date: "2026-12-21",
		relatedBrowsers: ["gologin", "adspower", "geelark", "camoufox", "easybr"],
		relatedTools: ["playwright", "browserleaks", "creepjs"],
		sources: [src.chromiumLinux, src.camoufox, src.geelark, src.gologin, src.adspower],
		relatedGuides: ["antidetect-browser-macos", "browser-font-fingerprint-os-leak-check", "patchright-vs-nodriver-vs-camoufox-antidetect"],
		copy: {
			en: {
				title: "Antidetect Browsers for Linux & Android (2026)",
				description: "Compare 2026 antidetect options for Linux servers, desktop Linux and Android mobile workflows: native apps, cloud phones, font gaps and containers.",
				category: "Platform guide",
				content: "Most antidetect comparisons assume Windows or macOS desktops, leaving Linux engineers and mobile-first marketers guessing. Running isolated environments on Linux introduces font-stack and SwiftShader gaps, while Android requires choosing between mobile web apps and true cloud-phone OS isolation. This guide maps the real 2026 landscape.",
				sections: [
					{ heading: "Two distinct mobile needs: web vs real Android", body: "Do not confuse a mobile User-Agent string inside a desktop browser with a real Android environment. Mobile web managers (such as GoLogin's companion app) let you view or launch cloud profiles on the go, whereas cloud-phone platforms like GeeLark run actual Android OS instances for native app workflows." },
					{ heading: "What works well on desktop & server Linux", body: "Several commercial desktop tools (including AdsPower and GoLogin) publish Linux builds alongside Windows and macOS. For headless or script-driven pipelines, open-source engines like Camoufox (patched Firefox) and Chromium-based Playwright/Patchright setups give full Linux flexibility without per-seat desktop GUIs." },
					{ heading: "Solving Linux container font and GPU giveaways", body: "Minimal Docker images strip consumer fonts and hardware GPU acceleration—leaving behind sparse font lists (Liberation/DejaVu only) and SwiftShader WebGL strings. Audit your container image with our Font Stack Lab and WebGL check so unexpected server signals do not surprise your test suite." },
					{ heading: "Chromium sandbox and /dev/shm stability on Linux", body: "Inside containers, Chromium frequently crashes with tab-OOM errors because Docker defaults `/dev/shm` to 64 MB. Raise `--shm-size=2g` (or pass `--disable-dev-shm-usage`) and review Chromium's Linux sandboxing guidance instead of running rootless production jobs carelessly." },
					{ heading: "Platform comparison checklist", body: "| Platform need | Recommended approach | Key verification |\n| --- | --- | --- |\n| Desktop Linux GUI | Commercial Linux `.deb`/AppImage | Confirm glibc version & auto-updates |\n| Headless CI / scraping | Camoufox or Patchright in container | Check fonts, WebGL, `/dev/shm` size |\n| Native Android apps | Dedicated cloud phone (e.g. GeeLark) | Confirm device model, IP & app stability |\n| Cross-platform team | Desktop Mac/Win + mobile viewer | Test session sync & role revocation |" },
					{ heading: "Testing before rolling out across OS mixes", body: "When a team mixes macOS Apple silicon laptops, Windows desktops and Linux workers, run the exact same pilot profile on every target OS. Record Canvas/WebGL outputs, font stacks and proxy connectivity in a shared CSV so OS-specific drift gets caught early. Also verify that container restart policies clean up leftover Chromium lock files cleanly to avoid profile corruption after power cuts or OOM kills." }
				],
				faq: [
					{ question: "Is changing the User-Agent to Android enough for mobile apps?", answer: "No. Touch events, screen metrics, GPU strings and native app APIs differ completely from desktop browsers pretending to be mobile." },
					{ question: "Why do Linux Docker browsers crash randomly on heavy pages?", answer: "Most commonly because Docker's default `/dev/shm` shared memory is only 64 MB. Increasing it to 1–2 GB usually resolves tab crashes." },
					{ question: "Which open-source browser works best natively on Linux servers?", answer: "Camoufox (C++ patched Firefox) is widely favored for Linux Python automation because it avoids heavy desktop GUI dependencies." }
				]
			},
			"zh-cn": {
				title: "2026 Linux 与 Android 跨平台指纹浏览器指南",
				description: "盘点 2026 支持 Linux 桌面、Linux 容器自动化及 Android 真机/云手机环境的指纹方案，拆解字体缺失与 /dev/shm 崩溃排查。",
				category: "平台指南",
				content: "大多数指纹浏览器榜单只聊 Windows 和 Mac，让 Linux 工程师和移动端运营很难选型。在 Linux 上跑环境容易暴露稀疏字体栈与 SwiftShader 软渲染，而 Android 则要分清「伪装移动 UA」与「真实云手机系统」。本文帮你一次性厘清 2026 跨平台方案。",
				sections: [
					{ heading: "先分清移动端两种完全不同的需求", body: "在桌面浏览器里改一个手机 User-Agent，和运行真实 Android 应用环境是两码事。移动管理 App（如 GoLogin 配套端）偏向随时查看或启动云环境；而 GeeLark 等云手机平台则提供独立 Android 操作系统，服务原生 App 场景。" },
					{ heading: "Linux 桌面端与服务器端的常见选择", body: "桌面端可选提供 Linux 安装包的商业产品（如 AdsPower、GoLogin 等）；服务器无头或代码自动化场景则以开源方案 Camoufox（Firefox C++ 修改）和 Playwright / Patchright 为主流，无需支付桌面席位费。" },
					{ heading: "Linux Docker 容器的字体与 GPU 暴露痛点", body: "精简版 Linux 镜像默认几乎没有消费者桌面字体（仅 Liberation / DejaVu），加上缺少物理显卡常回退到 SwiftShader 软渲染。建议上线前用本站「字体栈泄漏」与指纹体检工具核查容器基线。如果 CI 或自动化任务确实需要在无头 Linux 中运行，应显式记录该镜像包含的字体包清单、内核版本号与 GL 渲染模式，不要直接拿未调整的默认基础镜像去冒充 Windows 或 macOS 桌面浏览器。" },
					{ heading: "Linux 容器 /dev/shm 64MB 崩溃排查", body: "在 Docker 中运行 Chromium 打开复杂页面时，默认 64MB `/dev/shm` 共享内存极易触发标签页崩溃。启动容器时建议加上 `--shm-size=2g`（或在测试环境配置 `--disable-dev-shm-usage`），并留意官方 Linux 沙盒依赖。对于并发量较高的自动化集群，还要给每个独立环境分配独立的 `user-data-dir` 与日志输出路径，在任务退出或超时后严格回收残留进程，防止僵尸 Chrome 占满内存引发整机雪崩。" },
					{ heading: "跨平台选型速查表", body: "| 平台需求 | 优先方向 | 上线前必测项 |\n| --- | --- | --- |\n| Linux 桌面 GUI | 提供 `.deb` / AppImage 的商业工具 | glibc 兼容性与自动更新 |\n| 服务器自动化 | Camoufox 或容器化 Patchright | 字体栈、WebGL 与 `/dev/shm` |\n| 原生 Android App | 独立云手机（如 GeeLark） | 机型参数、IP 稳定与 App 兼容 |\n| 混合系统团队 | Win/Mac 桌面 + 移动管理端 | 会话同步与权限回收 |" },
					{ heading: "混用多系统团队的验收方法", body: "当团队同时存在 macOS Apple 芯片、Windows 与 Linux 节点时，用同一套验收流程在各系统分别跑一遍基线并导出 JSON 记录，及时发现因操作系统差异引发的渲染或代理异常。此外，如果使用 Linux 容器跑长期任务，还要确认重启后能正确清理残留的浏览器锁文件并检查共享内存上限，避免偶发内存溢出造成环境目录损坏或登录态丢失。" }
				],
				faq: [
					{ question: "把桌面浏览器 UA 改成 Android 就能模拟真机环境吗？", answer: "不能。触控事件、屏幕特征、GPU 与原生 App API 与桌面伪装完全不同。" },
					{ question: "为什么 Linux Docker 里的 Chrome 经常无故崩溃？", answer: "最常见原因是容器默认 `/dev/shm` 只有 64MB，调大至 1–2GB 通常即可解决。" },
					{ question: "Linux 服务器自动化优先选哪个开源方案？", answer: "Camoufox（Firefox C++ 源码级修改）因不依赖重型桌面 GUI，在 Python 自动化场景很受欢迎。" }
				]
			}
		}
	}
];

export const usecaseGuides202612: EditorialGuide[] = specs.map(item => ({
	slug: item.slug,
	date: item.date,
	sourcePath: "editorial",
	relatedBrowsers: item.relatedBrowsers,
	relatedTools: item.relatedTools,
	sources: item.sources,
	relatedGuides: item.relatedGuides,
	availableLocales: ["en", "zh-cn"],
	...item.copy["zh-cn"]
}));

export const usecaseTranslations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
