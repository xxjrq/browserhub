/**
 * High-intent bilingual antidetect browser, diagnostic tool & troubleshooting
 * pillar guides added on 2026-12-20. Zero React imports so standalone Node
 * scripts (check-llms-txt.mjs) can transpile the module graph directly.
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
	mdnWebrtc: { title: "MDN: RTCIceCandidate interface", url: "https://developer.mozilla.org/en-US/docs/Web/API/RTCIceCandidate" },
	mdnCanvas: { title: "MDN: Canvas API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API" },
	mdnFonts: { title: "MDN: CanvasRenderingContext2D.measureText()", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText" },
	mdnCookies: { title: "MDN: HTTP Cookies", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies" },
	chromiumProxy: { title: "Chromium docs: Network proxy settings and switches", url: "https://chromium.googlesource.com/chromium/src/+/main/net/docs/proxy.md" },
	rfc1928: { title: "RFC 1928: SOCKS Protocol Version 5", url: "https://www.rfc-editor.org/info/rfc1928/" },
	ja4Spec: { title: "FoxIO JA4+ Network Fingerprinting specification", url: "https://github.com/FoxIO-LLC/ja4" },
	cfTurnstile: { title: "Cloudflare Docs: Turnstile overview", url: "https://developers.cloudflare.com/turnstile/" },
	cfBot: { title: "Cloudflare Docs: Bot Management and challenges", url: "https://developers.cloudflare.com/bots/" },
	pwProxy: { title: "Playwright Docs: Network proxies", url: "https://playwright.dev/docs/network#http-proxy" },
	pwAuth: { title: "Playwright Docs: Authentication and storageState", url: "https://playwright.dev/docs/auth" },
	camoufox: { title: "Camoufox official GitHub repository", url: "https://github.com/daijro/camoufox" },
	nodriver: { title: "nodriver official GitHub repository", url: "https://github.com/ultrafunkamsterdam/nodriver" },
	patchright: { title: "Patchright official GitHub repository", url: "https://github.com/Kaliiiiiiiiii-Vinyzu/patchright" },
	adspower: { title: "AdsPower official pricing & plans", url: "https://www.adspower.com/pricing" },
	gologin: { title: "GoLogin official pricing", url: "https://gologin.com/pricing/" },
	multilogin: { title: "Multilogin official pricing", url: "https://multilogin.com/pricing/" },
	easybr: { title: "EasyBR official product site", url: "https://www.ebrower.com/" },
	dolphin: { title: "Dolphin Anty official website", url: "https://dolphin-anty.com/" },
	ixbrowser: { title: "ixBrowser official website", url: "https://www.ixbrowser.com/" },
	curlCookies: { title: "curl documentation: Netscape cookie file format", url: "https://curl.se/docs/http-cookies.html" },
	w3cFp: { title: "W3C: Mitigating Browser Fingerprinting", url: "https://w3c.github.io/fingerprinting-guidance/" }
} satisfies Record<string, EditorialSource>;

const specs: BilingualSpec[] = [
	{
		slug: "free-antidetect-browser-quotas-2026",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin", "dolphin-anty", "ixbrowser"],
		relatedTools: ["browserleaks", "creepjs", "pixelscan"],
		sources: [src.easybr, src.adspower, src.gologin, src.multilogin, src.dolphin, src.ixbrowser],
		relatedGuides: ["free-antidetect-browser", "best-antidetect-browsers-2026", "open-source-antidetect-browsers", "team-browser-evaluation-checklist"],
		copy: {
			en: {
				title: "Free Antidetect Browser Quotas 2027: Limits",
				description: "Compare real 2027 free antidetect browser profile quotas, daily creation caps, API restrictions and team limits before choosing a plan.",
				category: "Buying guides",
				content: "Headline promises of a free antidetect browser rarely tell the whole operational story. Some products cap permanent profile counts, others enforce daily profile-open quotas, and several lock API access or team sharing behind paid plans. This 2026 guide lays out a structured way to audit free quotas across common browsers before migrating live accounts.",
				sections: [
					{ heading: "Why profile count alone misleads buyers", body: "A free tier advertising ten or twenty profiles may still block real workflows if it limits daily launches, forces cloud-only cookies, disables local REST APIs or expires inactive profiles. Always separate total stored profiles, concurrent active sessions, daily create/open caps and automation access before deciding.\n\nRecord four numbers on the vendor pricing page with the date checked: maximum saved profiles, maximum simultaneous launches, daily open/create limits and whether API or proxy authentication works on the free tier. Also note whether browser extensions, bookmarks and proxy lists persist cleanly across restarts or get wiped when a trial ends." },
					{ heading: "Common free-tier quota patterns in 2026", body: "Across commercial desktop browsers reviewed on official sites, free plans generally fall into four models:\n\n| Model | Typical restriction | Operational impact |\n| --- | --- | --- |\n| Small permanent free tier | Fixed low profile count (often 2–5) | Best for solo testing and a few long-lived accounts |\n| High stored quota with daily caps | Generous stored profiles, strict daily open/create limit | Blocks burst QA or frequent profile rotation |\n| Time-limited trial | Full features for 7–14 days then lock | Requires exit/export plan before day 7 |\n| Open-source self-managed | No vendor profile cap | Requires your own proxy, kernel update and ops setup |\n\nBecause vendors adjust free quotas without wide notice, treat any third-party table as a dated snapshot and re-verify on the linked official pricing pages before committing." },
					{ heading: "API, automation and team collaboration locks", body: "The single biggest surprise for developers is discovering that a free plan creates profiles manually but blocks CDP, Playwright or Local API endpoints. If you plan to automate checks, verify whether remote debugging ports and API tokens are included in the free tier or require an upgrade.\n\nSimilarly, team permissions, audit logs and encrypted profile transfers are almost always paid features. Do not share one vendor login across multiple operators to work around seat limits; that breaks revocation and session recovery." },
					{ heading: "Storage location and migration freedom", body: "Free tiers differ sharply on whether cookies, IndexedDB and localStorage stay on your local disk or sync through vendor cloud storage. Local-first storage improves privacy control and offline backups, while cloud sync helps distributed teams switch machines.\n\nBefore moving important sessions into any free tier, run a small migration drill: create one throwaway profile, export its cookies in JSON or Netscape format, delete the local copy and verify you can restore the session cleanly." },
					{ heading: "How to shortlist safely without wasting a week", body: "Pick two or three candidates whose documented platforms and free quotas cover your immediate workload. Install them on a clean test account, attach a verified proxy, and run the BrowserHub local fingerprint lab alongside BrowserLeaks or CreepJS to confirm basic consistency.\n\nEvaluate EasyBR alongside AdsPower, GoLogin, Multilogin, Dolphin Anty and ixBrowser using the exact same checklist. Disclosure: EasyBR is affiliated with BrowserHub and receives featured placement; always confirm terms on every vendor site." },
					{ heading: "Six-point exit checklist before scaling past free", body: "When your team outgrows a free plan, compare the cost of the next tier on real workload dimensions: price per active profile, API rate limits, extra seat fees, proxy compatibility, macOS Apple silicon support and kernel update cadence.\n\nKeep a plain CSV log of profile owners, proxy assignments and backup dates so switching browsers never traps your workflow inside a proprietary database." }
				],
				faq: [
					{ question: "Are free antidetect browser plans safe for important business accounts?", answer: "Only after you verify vendor origin, installer signatures, storage location and backup export options. Never use cracked or modified installers." },
					{ question: "Which limit hurts free-tier users most often?", answer: "Hidden daily open/create caps and blocked API/automation endpoints usually interrupt real workflows earlier than the headline profile count." },
					{ question: "Should I pick an open-source tool to avoid free-tier limits?", answer: "Open-source engines such as Camoufox remove vendor profile caps, but you take on kernel updates, proxy routing, GUI orchestration and error recovery yourself." }
				]
			},
			"zh-cn": {
				title: "2027 免费指纹浏览器额度与限制横向盘点",
				description: "对比 2027 主流免费指纹浏览器的环境数量、每日打开上限、API 权限、存储位置与团队限制，避开隐藏收费陷阱。",
				category: "选型指南",
				content: "不少指纹浏览器都标榜「免费使用」，但真正影响落地的往往不是首页写的环境数量，而是每日创建/打开次数上限、是否屏蔽 Local API、Cookie 是否强制上云以及到期后能否无损导出。本文帮你用统一清单拆解 2026 常见免费额度模型，避免迁移账号后才发现受限。",
				sections: [
					{ heading: "为什么只看「免费环境数」容易踩坑", body: "有些产品提供看似宽松的免费环境数，但把每日打开次数、并发窗口、远程调试 API 或批量导入锁在付费档。做选型时，必须同时记录四个数字：可保存的环境总数、同时可打开的并发数、每日新建/打开配额，以及免费版是否放行 API 与代理鉴权。" },
					{ heading: "2026 常见四种免费额度模型", body: "结合各家官网公开资料，免费档通常分为四类：\n\n| 模式 | 典型限制 | 适合人群 |\n| --- | --- | --- |\n| 小额永久免费版 | 固定 2–5 个环境 | 个人测试、少量长期账号 |\n| 大库容 + 日次数限流 | 可存较多环境但限制每天打开/新建 | 低频轮换场景，不适合高频自动化 |\n| 限时全功能试用 | 7–14 天后锁定 | 仅适合短期验收，需提前规划导出 |\n| 开源自托管 | 无厂商配额限制 | 有开发与运维能力、能自管代理与内核更新 |\n\n由于厂商经常动态调整免费额度，任何第三方表格都只能作为核查快照，迁移前务必点击下方官方来源复核。" },
					{ heading: "API、自动化与团队权限的隐藏门槛", body: "开发者最常遇到的断层是「界面能免费开窗，但 Playwright / CDP / Local API 提示需升级」。如果你有批量检测或自动填表需求，第一步就该验证免费档是否允许调用本地接口。\n\n团队席位、操作日志与角色撤权几乎都属于付费能力。不要用多人共享同一账号的方式绕过席位限制，否则人员交接与安全撤权会彻底失控。" },
					{ heading: "本地存储 vs 云端同步：先测可迁移性", body: "不同免费版在 Cookie、LocalStorage 和 IndexedDB 的存放位置上差异很大。本地优先方案更方便离线备份与掌控数据边界；云端同步适合多设备切换但依赖厂商稳定性。\n\n导入正式账号前，先建一个测试环境走完「导出 Cookie → 删本地 → 恢复登录」闭环，确认没有被锁在私有格式里。" },
					{ heading: "低成本试用与对比清单", body: "建议选 2–3 款覆盖你操作系统（Windows / macOS Apple 芯片）的候选，挂同一类测试代理，配合 BrowserHub 本地指纹诊断工具箱与 BrowserLeaks / CreepJS 记录基线。\n\n你可以将 EasyBR 与 AdsPower、GoLogin、Multilogin、Dolphin Anty、ixBrowser 放在同一套表中横向对照。披露：EasyBR 为本站关联产品，特色展示不代表第三方实验室排名。" },
					{ heading: "免费转付费前的 6 项成本核算", body: "一旦环境数或自动化需求超出免费档，应按真实工作负载比较付费档：单个活跃环境成本、额外团队席位费、API 频率限制、代理协议支持、macOS M 系列兼容性以及内核更新节奏。建议先保留一份纯 CSV 记录表，写清每个环境对应的负责人、代理出口、备份日期与导出路径，避免未来更换工具时被单一厂商的私有数据格式锁定。若同时管理多平台店铺或社媒账号，还应核对新套餐是否包含异常登录回溯、操作日志导出以及员工离职时的一键撤权能力。" }
				],
				faq: [
					{ question: "免费版指纹浏览器能用来放重要业务账号吗？", answer: "前提是先确认官方来源、安装包签名、数据存储位置与 Cookie 导出能力，严禁使用来源不明的破解版。" },
					{ question: "免费版最容易卡脖子的限制是什么？", answer: "往往是每日打开/新建次数限制，以及 API / CDP 自动化接口被锁在付费套餐。" },
					{ question: "为了绕过免费额度应该直接上开源方案吗？", answer: "Camoufox 等开源方案没有环境数上限，但你需要自行承担内核升级、代理中转、异常恢复与界面管理成本。" }
				]
			}
		}
	},
	{
		slug: "proxy-format-converter-cidr-checker",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "adspower", "gologin", "multilogin"],
		relatedTools: ["proxydetect", "ipqualityscore", "dnsleaktest"],
		sources: [src.chromiumProxy, src.rfc1928, src.pwProxy],
		relatedGuides: ["configure-socks5-proxy", "configure-http-proxy", "residential-vs-datacenter-proxies", "err-proxy-connection-failed-chrome-fix"],
		copy: {
			en: {
				title: "Proxy Format Converter & /24 CIDR Checker",
				description: "Convert host:port:user:pass to SOCKS5/HTTP URLs, spot shared /24 IPv4 subnet overlaps across accounts, and generate Chrome CLI flags locally.",
				category: "Network guides",
				content: "Proxy providers export credentials in incompatible formats such as host:port:user:pass, user:pass@host:port and full URLs. Worse, assigning two supposedly different accounts to IPs inside the same /24 subnet is a common operational mistake. This guide walks through safe local conversion, subnet checks and Chromium proxy flag limits.",
				sections: [
					{ heading: "Why proxy formatting breaks Chromium and Playwright", body: "Chromium, curl, Python requests and Playwright each expect slightly different proxy string layouts. Special characters inside passwords such as @, :, / or # must be percent-encoded when placed inside a URL, otherwise the parser splits the host and port incorrectly.\n\nUse the interactive Proxy & /24 CIDR converter embedded above to normalize credentials entirely in browser memory without pasting production passwords into random web utilities. Always test one sample line before bulk-importing dozens of endpoints into a team workspace." },
					{ heading: "What a /24 subnet overlap check reveals", body: "Two IPv4 addresses like 198.51.100.12 and 198.51.100.44 look distinct at a glance, yet both sit inside 198.51.100.0/24. When dozens of accounts originate from one small subnet or ASN block, correlation checks notice the cluster immediately.\n\nAlways group assigned proxy exits by their /24 prefix (and ASN where available) before provisioning new profiles. Spread critical accounts across unrelated subnets and matching geographic regions. Keep a dated assignment sheet so expired leases are never accidentally recycled onto a different brand or storefront." },
					{ heading: "Stock Chromium SOCKS5 authentication limit", body: "As documented in Chromium's proxy specification, the --proxy-server command-line flag accepts host and port but does not natively accept inline SOCKS5 username/password credentials. Passing socks5://user:pass@ip:port directly causes connection errors or silent fallbacks.\n\nTo use authenticated SOCKS5 reliably, either route through a local unauthenticated relay (for example on 127.0.0.1) or use a browser environment manager that handles authentication natively. Double-check whether your relay forwards DNS over the remote tunnel rather than querying your local ISP resolver." },
					{ heading: "Preventing local DNS leaks with host-resolver-rules", body: "When using SOCKS5 in desktop Chrome, DNS lookups can accidentally leave through your local ISP unless DNS resolution is forced through the tunnel. Chromium supports --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE <proxy-host>\" to block unproxied local resolution while allowing connection to the proxy endpoint itself.\n\nCombine this with --force-webrtc-ip-handling-policy=disable_non_proxied_udp and verify the result on our WebRTC leak lab and DNS leak test guides." },
					{ heading: "Playwright and automation proxy setup patterns", body: "Playwright handles authenticated HTTP proxies through the proxy object ({ server, username, password }) at browser or context launch. For authenticated SOCKS5, Playwright inherits Chromium's limitation, so a local forwarder or HTTP-upstream proxy avoids brittle popup handlers.\n\nKeep per-account proxy configs in isolated environment variables or encrypted vaults rather than hardcoding them into source repositories. When running multiple concurrent workers, assign distinct ports or upstream pools to avoid accidental connection throttling." },
					{ heading: "Pre-flight verification checklist before logging in", body: "Before opening an important account over a newly formatted proxy: confirm the exit IP matches the expected country and city, verify no /24 overlap with sibling profiles, check WebRTC candidates for non-proxied public IPs, and align browser timezone and Accept-Language with the exit region. Saving the baseline output makes future regression debugging straightforward." }
				],
				faq: [
					{ question: "Is it safe to paste proxy passwords into online format converters?", answer: "Avoid third-party servers that log POST bodies. This BrowserHub converter runs 100% locally in your browser with zero network transmission." },
					{ question: "Why should I care about /24 CIDR overlaps?", answer: "Multiple accounts sharing the same /24 IPv4 block look closely clustered at the network layer even when their last octet differs." },
					{ question: "Why does socks5://user:pass@host:port fail in Chrome CLI?", answer: "Stock Chromium does not support inline SOCKS5 credentials inside --proxy-server. Use a local relay or a browser manager that injects proxy auth." }
				]
			},
			"zh-cn": {
				title: "代理格式转换、/24 C 段检测与 Chrome 启动参数指南",
				description: "100% 本地批量互转代理格式，自动标记多账号同 /24 C 段聚集风险，并生成 Chrome --proxy-server 与防 DNS 泄漏启动命令。",
				category: "网络指南",
				content: "不同代理服务商导出的格式五花八门（host:port:user:pass、user:pass@host:port、socks5://...），密码含特殊字符时更容易解析报错。同时，许多运营人员只看两个 IP 末尾数字不同，却忽略它们落在同一个 /24 C 段里。本文说明如何安全地本地转换格式、排查 C 段聚集并避开 Chrome 原生 SOCKS5 认证陷阱。",
				sections: [
					{ heading: "为什么代理格式总在 Chrome 和脚本里报错", body: "Chromium、curl 和 Playwright 对代理字符串要求不同。密码里若包含 @、:、/ 或 #，拼进 URL 前必须做百分号编码，否则解析器会错切主机和端口。使用上方纯本地工具可直接在浏览器内存里完成批量标准化，不上传任何账密。" },
					{ heading: "/24 C 段重叠检测的意义", body: "例如 198.51.100.12 和 198.51.100.44 看似不同 IP，其实同属 198.51.100.0/24。批量多账号若集中落在同一 C 段或同一 ASN，风控侧极易识别网络聚集。分配新环境前应按 /24 前缀做去重检查。" },
					{ heading: "原生 Chrome 不支持内联 SOCKS5 账密", body: "根据 Chromium 官方网络文档，命令行 --proxy-server 只能接收协议与主机端口，无法直接内联 SOCKS5 用户名与密码。常见做法是起一个本机无认证中转端口（如 127.0.0.1），或使用原生支持代理鉴权的多账号浏览器环境。" },
					{ heading: "防 DNS 泄漏参数 host-resolver-rules", body: "桌面 Chrome 走代理时若未约束 DNS 解析，域名查询可能仍从本地运营商出去。配合 --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE <proxy-host>\" 与 WebRTC 加固参数可大幅减少旁路泄漏。" },
					{ heading: "Playwright 与自动化脚本的代理写法", body: "Playwright 支持通过 proxy: { server, username, password } 传递 HTTP 代理认证；遇到带认证的 SOCKS5 同样受限于 Chromium 内核机制，使用本地中转或上游 HTTP 代理最稳定。切勿把生产代理账密硬编码进代码仓库。" },
					{ heading: "上线前四步核验", body: "绑定新代理后按顺序核对：出口 IP 归属与目标地区一致、同批次无 /24 C 段聚集、WebRTC 无异常公网 srflx 候选、浏览器时区与语言和代理出口匹配。" }
				],
				faq: [
					{ question: "把代理账密贴到在线格式转换网站安全吗？", answer: "陌生后端可能记录请求体。BrowserHub 的转换器 100% 在本地浏览器内存执行，零数据上传。" },
					{ question: "为什么同 /24 C 段会被视为风险信号？", answer: "末位不同但前三段相同的 IP 属于同一网段，多账号集中出现时容易在网络层被关联。" },
					{ question: "Chrome 命令行直接写 socks5://user:pass@ip:port 为何失败？", answer: "原生 Chromium 不支持在 --proxy-server 中内联 SOCKS5 认证信息，需要通过本地中转或指纹浏览器内核注入认证。" }
				]
			}
		}
	},
	{
		slug: "cookie-json-netscape-converter-guide",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "adspower", "gologin", "dolphin-anty"],
		relatedTools: ["playwright", "puppeteer", "selenium"],
		sources: [src.mdnCookies, src.curlCookies, src.pwAuth],
		relatedGuides: ["local-vs-cloud-browser-storage", "browser-profile-storage-isolation-test", "multi-account-best-practices"],
		copy: {
			en: {
				title: "Cookie JSON to Netscape Converter & Import Guide",
				description: "Convert Chrome/Playwright JSON cookies to Netscape cookies.txt locally without uploading session tokens, and fix common import errors.",
				category: "Technical guides",
				content: "Moving authenticated sessions between browsers, curl, yt-dlp or Playwright often hits a format mismatch: browser extensions export JSON arrays while CLI tools expect tab-separated Netscape cookies.txt files. Uploading live session tokens to an unknown server converter is a serious security mistake. This guide explains safe local conversion and troubleshooting.",
				sections: [
					{ heading: "Why never upload live cookies to third-party servers", body: "A valid session cookie frequently grants full account access without triggering a password prompt. Treat exported cookie files with the same care as passwords or API tokens. BrowserHub's embedded converter parses and serializes files completely in browser memory with no backend endpoint, no analytics payload and no temporary server storage.\n\nIf you ever paste cookies into an external site by mistake, sign out of every active session immediately, rotate your password and revoke active tokens from the account security dashboard." },
					{ heading: "Structure of Netscape cookies.txt vs JSON", body: "The Netscape format uses seven tab-separated columns: domain, includeSubdomains (TRUE/FALSE), path, secure (TRUE/FALSE), Unix expiration timestamp, name and value. JSON exports from Chrome extensions or Playwright add optional fields such as httpOnly and sameSite.\n\nWhen converting from Netscape back to JSON, remember that httpOnly and sameSite metadata are absent in standard cookies.txt and must be verified if a strict target site requires them. Keep an explicit backup of the original JSON export whenever moving between automated test runners." },
					{ heading: "Fixing the three most common import failures", body: "1. Spaces instead of tabs: Netscape files strictly require literal tab characters (\\t). Pasting through chat apps often collapses tabs into spaces.\n2. Millisecond timestamps: Some scripts export 13-digit JS timestamps instead of 10-digit Unix seconds, causing browsers to reject or misread expiry.\n3. Domain dot mismatch: Leading dots (.example.com) must match the includeSubdomains column (TRUE).\n\nIf an import succeeds yet the account still appears signed out, check whether the target domain uses separate cookies for subdomains such as www, accounts or auth." },
					{ heading: "Handling SameSite and Secure flags cleanly", body: "Modern Chromium rejects SameSite=None cookies unless Secure is also true. If you convert cookies for automated Playwright injection via context.addCookies(), normalize invalid sameSite values to Lax, Strict or None and ensure HTTPS origins are used when Secure is enabled.\n\nFor session cookies without an expiration timestamp, set expirationDate to 0 or omit the field so Chromium treats them consistently during the current browser run." },
					{ heading: "Migrating sessions safely across profiles", body: "Always pair imported cookies with a consistent environment: matching proxy exit region, compatible user agent and clean localStorage state. Dropping a cookie jar into a drastically different browser environment often forces immediate re-authentication or security reviews.\n\nTest the migration workflow on a disposable staging profile first before touching critical storefront, advertising or developer accounts." },
					{ heading: "Cleanup and rotation discipline", body: "Delete temporary exported cookie files from Downloads and desktop folders immediately after verifying the import. Never commit cookies.json or cookies.txt into Git repositories, and revoke old sessions if a file was ever shared over insecure channels. Adding *.cookies.txt and cookies*.json to your global .gitignore prevents accidental leaks during routine engineering work." }
				],
				faq: [
					{ question: "Does this converter send my cookies anywhere?", answer: "No. Conversion happens purely in client-side JavaScript inside your browser tab." },
					{ question: "Why did Playwright reject my converted JSON cookies?", answer: "Most commonly because of missing domain/url fields, millisecond expiration timestamps, or SameSite=None without Secure=true." },
					{ question: "Are httpOnly flags preserved in Netscape cookies.txt?", answer: "Standard Netscape cookies.txt does not store httpOnly or sameSite attributes; only JSON keeps those fields." }
				]
			},
			"zh-cn": {
				title: "Cookie JSON 与 Netscape 格式互转及导入排错指南",
				description: "100% 本地互转 Chrome/Playwright JSON 与 Netscape cookies.txt，绝不上传会话凭据，并排查常见导入报错。",
				category: "技术指南",
				content: "在浏览器插件、Playwright、curl 与多账号环境之间迁移会话时，最常见的阻碍是格式不一致：插件导出 JSON 数组，而命令行工具常要求制表符分隔的 Netscape cookies.txt。把真实 Cookie 上传给陌生在线转换站等同泄露账号登录态。本文介绍如何纯本地转换并修复导入失败。",
				sections: [
					{ heading: "为什么绝不能把 Cookie 上传到陌生网站", body: "有效的会话 Cookie 往往能绕过密码直接接管账号，风险等级与明文密码相同。BrowserHub 内置转换器完全在本地浏览器内存运行，零网络上传，适合日常安全转换。" },
					{ heading: "Netscape cookies.txt 与 JSON 字段差异", body: "Netscape 格式固定为 7 列制表符分隔：domain、是否含子域（TRUE/FALSE）、path、secure（TRUE/FALSE）、Unix 秒级过期时间、name 与 value。JSON 格式则额外包含 httpOnly、sameSite 等字段，因此 Netscape 转回 JSON 时会缺少这两项属性。" },
					{ heading: "最常见的三种导入失败原因", body: "1. 制表符被替换成空格：经聊天工具粘贴常把 \\t 变成空格，导致整行解析失败。\n2. 时间戳单位错误：13 位毫秒级时间戳会被浏览器判为异常或失效，需转为 10 位秒级整数。\n3. 域名前导点与标志位冲突：.example.com 对应的第二列通常应为 TRUE。" },
					{ heading: "Playwright 注入时的 SameSite 与 Secure 校验", body: "现代 Chromium 要求 SameSite=None 的 Cookie 必须同时设置 Secure=true。通过 context.addCookies() 批量注入前，应先规范化 sameSite 字段取值（Strict / Lax / None）。" },
					{ heading: "跨环境迁移会话的注意事项", body: "单纯搬运 Cookie 并不代表完整会话迁移。目标环境若代理地区、UA 或存储状态差异过大，仍可能触发重新登录或安全验证，建议先在测试账号验证。" },
					{ heading: "导出文件的安全清理习惯", body: "导入确认无误后，立即删除下载目录与桌面的临时 cookies.json / cookies.txt，严禁将其提交至 Git 仓库或长期留在云盘中。" }
				],
				faq: [
					{ question: "使用本页转换器会上传 Cookie 数据吗？", answer: "不会。全部解析与生成均在当前浏览器标签页的本地 JavaScript 中完成。" },
					{ question: "为什么 Playwright 导入转换后的 JSON 报错？", answer: "常见原因包括缺少 domain、使用毫秒级时间戳，或 SameSite=None 但未开启 Secure。" },
					{ question: "Netscape 格式能保留 httpOnly 属性吗？", answer: "标准 Netscape cookies.txt 不包含 httpOnly 与 sameSite 列，只有 JSON 格式能完整保存。" }
				]
			}
		}
	},
	{
		slug: "browser-font-fingerprint-os-leak-check",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "multilogin", "kameleo", "camoufox"],
		relatedTools: ["browserleaks", "creepjs", "amiunique"],
		sources: [src.mdnFonts, src.mdnCanvas, src.w3cFp],
		relatedGuides: ["canvas-fingerprint-test", "webgl-fingerprint-test", "browser-fingerprint-testing-checklist", "user-agent-client-hints-check"],
		copy: {
			en: {
				title: "Browser Font Fingerprint & OS Leak Check Guide",
				description: "Detect cross-OS font stack leaks locally with Canvas measureText, spot spoofed User-Agent mismatches, and understand font-based fingerprinting.",
				category: "Detection guides",
				content: "Changing User-Agent and navigator.platform from Linux to Windows or macOS fails immediately if the page measures installed system fonts. Seeing Segoe UI and Calibri on a claimed macOS profile—or Liberation Sans on a claimed Windows machine—exposes the spoof in milliseconds. This guide explains how font probing works and how to audit it locally.",
				sections: [
					{ heading: "How Canvas measureText probes installed fonts", body: "Sites no longer need legacy Flash plugins to enumerate fonts. By rendering a fixed test string onto a hidden canvas using a generic fallback (monospace, sans-serif or serif) and comparing its pixel width against \"Segoe UI\", monospace, scripts infer whether the font exists locally.\n\nUse the Font Stack Lab embedded above to run this exact technique locally against 25 marker fonts across Windows, macOS and Linux. Export the JSON result to compare profiles before and after operating system or browser updates." },
					{ heading: "High-signal OS marker fonts", body: "Different operating systems ship distinct default font families:\n\n- **Windows markers**: Segoe UI, Calibri, Consolas, Cambria, Microsoft YaHei, Bahnschrift.\n- **macOS markers**: PingFang SC, Helvetica Neue, Menlo, Monaco, SF Pro Text, Apple Color Emoji.\n- **Linux markers**: Liberation Sans, DejaVu Sans, Ubuntu, Cantarell, FreeSans, WenQuanYi Micro Hei.\n\nA profile reporting Win32 while exposing Menlo and PingFang SC creates an obvious contradiction. Regional CJK packs can also reveal the physical language edition of a machine even when Accept-Language is changed to English." },
					{ heading: "Why Linux Docker containers stand out quickly", body: "Headless Chromium inside minimal Linux containers ships with few fonts—often only DejaVu or Liberation—resulting in an unusually small font list compared to consumer Windows or macOS laptops. That sparse stack combines with SwiftShader WebGL strings to reveal server environments immediately.\n\nIf you run legitimate QA testing inside CI containers, document the expected minimal font set so visual regression diffs are not confused with rendering bugs." },
					{ heading: "Balancing font restriction against natural profiles", body: "Blocking every non-standard font prevents enumeration, yet an empty or overly uniform font set can itself look unusual compared to everyday desktops. When testing privacy tools, record both how many marker fonts are visible and whether they align cleanly with the declared OS.\n\nCompare your results against a clean consumer browser on the same platform so you can spot extreme outliers before deploying." },
					{ heading: "Checking font alignment alongside WebGL and Client Hints", body: "Never debug font leaks in isolation. Verify all four OS-correlated signals together: navigator.platform, high-entropy sec-ch-ua-platform, WebGL UNMASKED_RENDERER_WEBGL and the visible marker font set. Every layer should tell the same operating-system story, otherwise downstream consistency checks will raise flags immediately." },
					{ heading: "Recording repeatable baselines after browser updates", body: "OS upgrades and desktop app installs quietly add new fonts (such as Adobe or Office font packs). Re-run the local font stack check whenever you update your base image or switch browser profiles so unexpected leaks surface early. Store one baseline snapshot per profile template in your QA folder for quick side-by-side comparison." }
				],
				faq: [
					{ question: "Does font fingerprinting require special browser permissions?", answer: "No. Standard Canvas measureText probing runs silently without prompting the user." },
					{ question: "Can I fake Windows on a Linux container just by changing the User-Agent?", answer: "No. System font lists, WebGL renderers and TLS characteristics still expose Linux unless aligned properly at the environment level." },
					{ question: "Is an empty font list always better for privacy?", answer: "Not necessarily. Blocking all fonts can reduce entropy while still standing out as a hardened or automated profile." }
				]
			},
			"zh-cn": {
				title: "浏览器字体指纹与跨系统字体栈穿帮排查指南",
				description: "使用纯本地 Canvas measureText 探测 25 种 Windows/macOS/Linux 标志字体，快速揪出仅改 UA 导致的跨系统穿帮。",
				category: "检测指南",
				content: "只修改 User-Agent 和 navigator.platform 假装成 Windows 或 macOS，在字体指纹检测面前很容易露馅：声称 macOS 却测出 Segoe UI 与 Calibri，或声称 Windows 却只有 Linux 的 Liberation Sans 与 DejaVu Sans。本文拆解字体探测原理并提供本地排查步骤。",
				sections: [
					{ heading: "Canvas measureText 如何免权限探测字体", body: "现代网页无需插件即可通过测量渲染宽度推断字体是否存在：先用通用族名（monospace / sans-serif / serif）测基准宽度，再把目标字体放在回退列表首位重新测量，宽度发生变化即说明系统安装了该字体。上方工具箱可在本地复现该检测。" },
					{ heading: "三类操作系统的典型标志字体", body: "- **Windows 标志字体**：Segoe UI、Calibri、Consolas、Cambria、Microsoft YaHei、Bahnschrift。\n- **macOS 标志字体**：PingFang SC、Helvetica Neue、Menlo、Monaco、SF Pro Text、Apple Color Emoji。\n- **Linux 标志字体**：Liberation Sans、DejaVu Sans、Ubuntu、Cantarell、FreeSans、WenQuanYi Micro Hei。" },
					{ heading: "为什么 Linux 容器无头浏览器极易识别", body: "精简版 Docker 镜像默认只安装很少的开源字体，配合 SwiftShader 软渲染 WebGL 字符串，与真实消费者电脑的字体生态差距极大，容易一眼被识别为服务器自动化环境。" },
					{ heading: "全屏蔽字体还是保持自然一致性？", body: "粗暴拦截所有字体确实能消除字体熵，但也可能形成「过于空白」的异常特征。更稳妥的做法是让可见字体集合与所声明的操作系统保持合理一致，而非出现跨系统混杂。如果你面向多个地区开展兼容性测试，应为 Windows 与 macOS 分别维护独立的字体基线清单，切忌在 Linux 容器里强行伪装桌面 UA 却不检查实际可用字体族。对于普通个人用户而言，保留系统默认字体栈通常比安装来历不明的随机字体屏蔽扩展更稳定，也更不容易造成网页排版错乱或中文方块乱码。" },
					{ heading: "与 WebGL 和 Client Hints 联合核对", body: "排查时不要只看字体一项，应同步比对 navigator.platform、sec-ch-ua-platform 高熵头、WebGL 渲染器字符串以及字体栈四者是否指向同一操作系统。" },
					{ heading: "镜像与系统升级后的回归基线", body: "安装办公软件、设计字体包或升级操作系统都会改变本机字体列表。每次环境更新后建议重跑一次本地扫描并导出 JSON 基线存档。若团队使用 Docker 或虚拟机分发统一测试镜像，应在镜像构建脚本里固定系统字体包版本，并在 CI 阶段自动比对标志字体命中数量。这样一旦出现意外缺失或新增的跨系统字体，就能在上线前及时发现并回滚，避免长期在不知情状态下产生环境不一致问题。" }
				],
				faq: [
					{ question: "网页探测系统字体需要用户授权吗？", answer: "不需要，Canvas measureText 测量宽度可在后台静默完成。" },
					{ question: "在 Linux 容器里只改 UA 假装 Windows 行得通吗？", answer: "通常不行。字体栈、WebGL 渲染器与 TLS 特征仍会暴露底层 Linux 环境。" },
					{ question: "完全屏蔽系统字体一定更好吗？", answer: "不一定，极端空白的字体集合反而可能显得不像普通桌面浏览器。" }
				]
			}
		}
	},
	{
		slug: "ja3-ja4-tls-fingerprint-checker-guide",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "multilogin", "camoufox", "kameleo"],
		relatedTools: ["tls-peet", "curl-impersonate", "curl-cffi"],
		sources: [src.ja4Spec, src.cfBot, src.w3cFp],
		relatedGuides: ["browser-fingerprint-signals", "browser-fingerprint-testing-checklist", "cloudflare-turnstile-antidetect-browser-troubleshooting"],
		copy: {
			en: {
				title: "JA3 & JA4 TLS Fingerprint Checker & Format Guide",
				description: "Decode 36-character JA4 TLS fingerprints offline, understand JA4_a/b/c fields, and catch TLS 1.2 downgrades or missing h2 ALPN.",
				category: "Technical guides",
				content: "Even before JavaScript executes, servers inspect the TLS ClientHello packet to build JA3 and JA4 fingerprints. Because modern browsers randomize TLS extension order, legacy JA3 hashes drift frequently—which is why JA4 introduced readable, sorted sections. This guide explains the JA4 format and how to diagnose proxy-induced TLS mismatches.",
				sections: [
					{ heading: "Why JA4 replaced raw JA3 for network checks", body: "Classic JA3 computes a single MD5 hash over TLS version, ciphers, extensions and curves in wire order. Chrome's TLS extension permutation broke static JA3 matching, prompting FoxIO's JA4 specification. JA4 keeps human-readable metadata in its first segment and sorts cipher and extension lists before hashing.\n\nThat design lets engineers diagnose a mismatch immediately from the prefix alone without looking up an opaque MD5 string in an external database." },
					{ heading: "Decoding the 36-character JA4 string", body: "A JA4 fingerprint looks like `t13d1516h2_8daaf6152771_e5627efa2ab1`:\n\n- **JA4_a (10 chars)**: transport (`t` TCP / `q` QUIC), TLS version (`13` = TLS 1.3), SNI (`d` domain / `i` IP), cipher count (`15`), extension count (`16`) and ALPN (`h2` HTTP/2).\n- **JA4_b (12 chars)**: truncated SHA-256 of sorted cipher suites.\n- **JA4_c (12 chars)**: truncated SHA-256 of sorted extensions and signature algorithms.\n\nPaste any string from tls.peet.ws or server logs into the offline JA4 decoder above to inspect each field instantly." },
					{ heading: "Red flags: TLS 1.2 downgrades and missing h2", body: "Modern desktop Chrome, Edge and Firefox negotiate TLS 1.3 and advertise HTTP/2 (`h2`) ALPN on standard HTTPS requests. If your captured JA4 shows `t12` (TLS 1.2) or `h1`/`00` ALPN while presenting a recent Chrome User-Agent, inspect your proxy or TLS-intercepting middleware.\n\nEven legitimate corporate SSL inspection gateways and debugging proxies rewrite the outbound ClientHello, which frequently triggers additional verification steps on strict external sites." },
					{ heading: "Why Python requests and stock curl stand out", body: "Standard HTTP libraries use OpenSSL or platform TLS stacks with far fewer ciphers and extensions than Chromium's BoringSSL. Changing only the `User-Agent` header leaves the mismatch wide open at the transport layer. Real browsers or TLS-aware clients such as `curl-impersonate` or `curl-cffi` align ClientHello traits.\n\n| Client | TLS / JA4 layer | HTTP/2 SETTINGS | JS / Brotector |\n| --- | --- | --- | --- |\n| stock curl / requests | OpenSSL (easily flagged) | HTTP/1.1 or default h2 | None |\n| curl-impersonate | Browser-matched BoringSSL | Matched Chrome/Firefox | None |\n| curl-cffi (Python) | libcurl-impersonate binding | Matched | None |\n| Real antidetect browser | Native Chromium / Firefox | Native | Full JS & WebGL |\n\n```bash\n# Verify your client's live HTTP version, TLS version, and headers\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http, .headers'\n```\n\nDecode captured strings in our [JA4 / TLS Fingerprint Lookup](/en/tools/ja4-fingerprint-lookup/) and test full browser consistency with [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) or [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/)." },
					{ heading: "Correlating JA4 with HTTP/2 settings and headers", body: "Network risk engines rarely evaluate JA4 alone. They compare JA4 against HTTP/2 SETTINGS frames, header ordering, `sec-ch-ua` Client Hints and client IP reputation. An authentic desktop browser behind a clean proxy naturally keeps these layers aligned and reduces maintenance compared with patching raw HTTP libraries." },
					{ heading: "Troubleshooting checklist for unexpected challenges", body: "Capture your live JA4 on an inspection endpoint, compare it with a clean desktop baseline on the same OS, confirm no corporate antivirus or debugging proxy rewrites TLS certificates, and verify QUIC/UDP behavior matches your proxy protocol. Keeping both baseline and proxied JA4 strings in your test log makes protocol regressions easy to prove." }
				],
				faq: [
					{ question: "Can JavaScript modify a browser's JA4 TLS fingerprint?", answer: "No. JA4 is computed from the TLS ClientHello handshake before any HTTP response or JavaScript runs." },
					{ question: "What does t13d1516h2 mean in a JA4 string?", answer: "TCP transport, TLS 1.3, domain SNI, 15 ciphers, 16 extensions and HTTP/2 (h2) ALPN." },
					{ question: "Why would a real browser suddenly show TLS 1.2 in JA4?", answer: "Usually because an intermediary proxy, firewall or older TLS termination layer downgraded the handshake." }
				]
			},
			"zh-cn": {
				title: "JA3 / JA4 TLS 指纹解码与格式排查指南",
				description: "离线解析 36 位 JA4 指纹格式（JA4_a/b/c），快速排查 TLS 1.2 降级、缺少 h2 ALPN 与代理中间人握手异常。",
				category: "技术指南",
				content: "在网页 JavaScript 执行之前，服务端就能从 TLS ClientHello 握手中提取 JA3/JA4 指纹。由于现代 Chrome 会打乱 TLS 扩展顺序，旧版 JA3 MD5 哈希容易频繁漂移，而 JA4 通过可读前缀与排序哈希解决了这个问题。本文详解 JA4 格式与常见握手异常。",
				sections: [
					{ heading: "为什么 JA4 正在替代传统 JA3", body: "JA3 直接对 TLS 版本、密码套件与扩展按报文原始顺序做 MD5，Chrome 启用扩展随机化后极易失效。JA4 规范将关键元信息明文放在第一段，并对加密套件与扩展排序后取截断 SHA-256，兼顾可读性与稳定性。" },
					{ heading: "36 位 JA4 字符串字段拆解", body: "以 `t13d1516h2_8daaf6152771_e5627efa2ab1` 为例：\n\n- **JA4_a（前 10 位）**：传输层（`t` TCP / `q` QUIC）、TLS 版本（`13` 代表 1.3）、SNI（`d` 域名 / `i` 裸 IP）、Cipher 数量、扩展数量及 ALPN（`h2`）。\n- **JA4_b（中 12 位）**：排序后的 Cipher 套件哈希。\n- **JA4_c（后 12 位）**：排序后的扩展与签名算法哈希。" },
					{ heading: "高危信号：TLS 1.2 降级与缺少 h2", body: "现代桌面浏览器访问 HTTPS 站点通常协商 TLS 1.3 与 `h2`。如果你宣称最新 Chrome UA，但实测 JA4 出现 `t12` 或 `h1`/`00`，往往意味着中间代理、抓包工具或老旧安全网关修改了握手。" },
					{ heading: "为什么脚本只改 User-Agent 依然露馅", body: "Python requests 或系统自带 curl 使用的 OpenSSL 握手特征与浏览器 BoringSSL 差异显著。仅改 HTTP 请求头无法掩盖传输层 JA4 不一致。\n\n| 客户端 | TLS / JA4 层 | HTTP/2 SETTINGS | JS / Brotector |\n| --- | --- | --- | --- |\n| 原生 curl / requests | OpenSSL（易被识别） | 默认 h1/h2 | 无 |\n| curl-impersonate | 对齐 BoringSSL | 匹配主流浏览器 | 无 |\n| curl-cffi（Python） | 绑定 libcurl-impersonate | 匹配 | 无 |\n| 真实指纹浏览器 | 原生 Chromium / Firefox | 原生 | 完整 JS / WebGL |\n\n```bash\n# 实测当前客户端 HTTP/2、TLS 版本与请求头\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http, .headers'\n```\n\n拿到指纹后可直接粘贴至[JA4 / TLS 解码器](/zh-cn/tools/ja4-fingerprint-lookup/)，或进入[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/)核查完整一致性。" },
					{ heading: "与 HTTP/2 帧和 Client Hints 协同核对", body: "风控通常把 JA4 与 HTTP/2 SETTINGS 帧、请求头顺序、`sec-ch-ua` 以及 IP 信誉交叉比对。使用真实浏览器内核配合干净代理是保持多层一致的可靠方式。" },
					{ heading: "遇到 TLS 挑战时的排查顺序", body: "先用 tls.peet.ws 等检测站记录当前 JA4，再和同系统原生桌面浏览器对比；排查是否开启了本地抓包/杀毒 SSL 扫描，并确认 QUIC/UDP 策略未与代理协议冲突。此外，建议把直连基线与挂代理后的 JA4_a / JA4_b / JA4_c 三段哈希一并写入排障记录，特别留意 `t13` 是否被降级成 `t12`、`h2` 是否退化成 `h1` 或 `00`。如果更换代理节点后立刻恢复为正常的 TLS 1.3 + `h2`，基本可以锁定问题来自上游代理网关的 TLS 终止配置，而非浏览器本身。" }
				],
				faq: [
					{ question: "网页里的 JS 脚本能修改 JA4 指纹吗？", answer: "不能。JA4 在 TLS ClientHello 握手阶段即已确定，早于 HTTP 响应与 JS 执行。" },
					{ question: "JA4 里的 t13d1516h2 是什么意思？", answer: "分别表示 TCP、TLS 1.3、域名 SNI、15 个密码套件、16 个扩展以及 HTTP/2（h2）ALPN。" },
					{ question: "为什么真实浏览器抓出的 JA4 会变成 TLS 1.2？", answer: "常见原因是上游代理、防火墙或中间人 SSL 检测组件降级了握手协议。" }
				]
			}
		}
	},
	{
		slug: "err-proxy-connection-failed-chrome-fix",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "adspower", "gologin", "bitbrowser"],
		relatedTools: ["proxydetect", "dnsleaktest", "playwright"],
		sources: [src.chromiumProxy, src.rfc1928, src.pwProxy],
		relatedGuides: ["configure-socks5-proxy", "configure-http-proxy", "proxy-format-converter-cidr-checker"],
		copy: {
			en: {
				title: "Fix ERR_PROXY_CONNECTION_FAILED in Chrome",
				description: "Step-by-step fix for ERR_PROXY_CONNECTION_FAILED, ERR_SOCKS_CONNECTION_FAILED and ERR_TUNNEL_CONNECTION_FAILED in Chrome and Playwright.",
				category: "Troubleshooting guides",
				content: "Chrome proxy errors look similar on screen, yet each error code points to a different layer of the connection path. Fixing ERR_PROXY_CONNECTION_FAILED randomly by toggling VPNs wastes hours. This guide separates proxy-reachability, SOCKS handshake, authentication and HTTPS tunnel failures so you can isolate the fault in minutes.",
				sections: [
					{ heading: "Map the exact Chrome error code to the layer", body: "- **ERR_PROXY_CONNECTION_FAILED (-130)**: Chrome could not open a TCP connection to the proxy host/port (wrong port, dead proxy, firewall or leftover system proxy).\n- **ERR_SOCKS_CONNECTION_FAILED (-120)**: TCP connected, or failed during SOCKS greeting/auth (wrong protocol, bad credentials or IP whitelist mismatch).\n- **ERR_TUNNEL_CONNECTION_FAILED (-111)**: HTTP proxy rejected or dropped the CONNECT tunnel for HTTPS traffic.\n\nCopying the exact negative error code from chrome://net-export or DevTools saves significant time compared with guessing based on the generic offline screen." },
					{ heading: "Check stale OS and browser proxy settings first", body: "Leftover proxy addresses from closed Clash, Charles, Fiddler or VPN sessions are the single most common cause of ERR_PROXY_CONNECTION_FAILED. Test by checking system network proxy settings and running curl directly without a proxy to verify baseline internet access.\n\nOn macOS and Windows, corporate MDM profiles or third-party browser extensions can also override manual proxy preferences silently." },
					{ heading: "Verify raw reachability with curl -v", body: "Before blaming the browser, test the exact proxy endpoint from a terminal:\n\n```bash\ncurl -v --max-time 10 -x http://user:pass@HOST:PORT https://api.ipify.org\ncurl -v --max-time 10 --socks5-hostname HOST:PORT https://api.ipify.org\n```\n\nIf curl times out or receives HTTP 407, the problem is upstream (credentials, IP allowlist, expired bandwidth or blocked port), not Chrome. Record the exact verbose TLS and CONNECT response line when opening a ticket with your proxy provider." },
					{ heading: "Avoid inline SOCKS5 credentials in --proxy-server", body: "Stock Chromium rejects inline username/password inside `--proxy-server=socks5://user:pass@ip:port`. Use a local relay on 127.0.0.1 or a browser manager that injects SOCKS5 authentication properly, and check for unencoded special characters (`@`, `:`, `#`) in passwords.\n\nAlso confirm that you are not mixing an HTTP endpoint on a SOCKS5 port, which produces instant connection resets or greeting timeouts." },
					{ heading: "Fix Playwright & headless proxy launch issues", body: "In Playwright, confirm you pass `server`, `username` and `password` separately inside the `proxy` object rather than stuffing them into one URL. On Linux containers, confirm outbound firewall rules allow the proxy port and DNS resolves inside the container.\n\nWhen launching inside Docker, test connectivity with `curl` from inside the same container namespace so you rule out bridge networking and egress rules immediately." },
					{ heading: "Quick verification flow after every fix", body: "Once pages load again, run a quick leak check: confirm the reported IP matches your proxy exit, test WebRTC candidates for unexpected public IPs, and check DNS resolution matches the proxy country. Keeping a minimal smoke-test script prevents broken proxy configs from reaching production jobs." }
				],
				faq: [
					{ question: "What does HTTP 407 mean when testing a proxy with curl?", answer: "Proxy Authentication Required: your username/password is wrong, special characters were not URL-encoded, or your current public IP is not on the provider's allowlist." },
					{ question: "Why does ERR_PROXY_CONNECTION_FAILED happen after closing a proxy app?", answer: "The proxy app exited without clearing the OS system proxy pointing to 127.0.0.1, leaving Chrome trying to connect to a closed port." },
					{ question: "Does ERR_TUNNEL_CONNECTION_FAILED mean my proxy is completely dead?", answer: "Not always. The proxy may answer TCP yet block CONNECT on port 443, reject the target domain or throttle concurrent tunnels." }
				]
			},
			"zh-cn": {
				title: "ERR_PROXY_CONNECTION_FAILED 排查",
				description: "按错误码快速定位并修复 Chrome / Playwright 中常见的 ERR_PROXY_CONNECTION_FAILED、ERR_SOCKS_CONNECTION_FAILED 与 ERR_TUNNEL_CONNECTION_FAILED。",
				category: "排查指南",
				content: "Chrome 报代理错误时，盲目重启网络或换节点往往效率很低。不同错误码精确对应 TCP 不可达、SOCKS 握手认证失败或 HTTPS CONNECT 隧道被拒三个不同层级。本文用 curl -v 与分层排查表帮你几分钟定位根因。",
				sections: [
					{ heading: "按错误码快速定位故障层级", body: "- **ERR_PROXY_CONNECTION_FAILED (-130)**：Chrome 连不上代理 IP:端口（端口填错、节点宕机、防火墙拦截或系统残留失效本地代理）。\n- **ERR_SOCKS_CONNECTION_FAILED (-120)**：SOCKS5 协议版本、账号密码或白名单不匹配。\n- **ERR_TUNNEL_CONNECTION_FAILED (-111)**：HTTP 代理拒绝或中断了 HTTPS CONNECT 隧道。" },
					{ heading: "优先排查系统代理残留", body: "异常退出 Clash、Charles、Fiddler 或某些 VPN 后，操作系统可能仍保留 127.0.0.1 代理设置，导致所有浏览器报 -130。先检查系统网络设置并确认直连测试是否正常。" },
					{ heading: "用 curl -v 绕过浏览器快速定界", body: "在终端直接验证代理端点：\n\n```bash\ncurl -v --max-time 10 -x http://user:pass@HOST:PORT https://api.ipify.org\ncurl -v --max-time 10 --socks5-hostname HOST:PORT https://api.ipify.org\n```\n\n如果 curl 返回超时或 HTTP 407，说明问题在上游代理（账密错误、流量耗尽或白名单未加），并非浏览器问题。" },
					{ heading: "排查 SOCKS5 账密特殊字符与 Chrome 限制", body: "密码含 `@`、`:`、`#` 时必须 URL 编码。此外原生 Chrome `--proxy-server` 不支持内联 SOCKS5 账密，需改用本地无认证中转或指纹浏览器原生代理模块。" },
					{ heading: "Playwright 与容器环境常见坑", body: "Playwright 建议把 `server`、`username`、`password` 分字段传入 `proxy` 对象；在 Docker 中运行还需检查出站端口防火墙与容器 DNS。若容器通过宿主机代理网关转发流量，务必确认监听地址绑定在正确的桥接网卡而不是仅限 `127.0.0.1`，并核查环境变量 `HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY` 是否把目标域名意外绕过。对于带密码的 SOCKS5 节点，优先使用支持本地中转或原生鉴权的客户端，避免在自动化启动日志中明文打印代理凭据。" },
					{ heading: "修复后三步回测", body: "页面恢复访问后，顺手复核出口 IP、WebRTC 是否泄漏真实公网地址以及 DNS 解析位置是否一致。若你是为 Playwright 或团队批量环境排错，还建议将 `curl -v --max-time 10` 的验证命令写成上线前冒烟脚本，自动捕获超时、HTTP 407 鉴权失败与 TLS 握手中断。记录每次故障的错误码（-130、-120 或 -111）和上游响应头，可以在联系代理服务商或排查公司防火墙策略时节省大量来回沟通时间。" }
				],
				faq: [
					{ question: "curl 测试代理报 HTTP 407 是什么原因？", answer: "表示代理鉴权失败：账号密码错误、特殊字符未编码，或本机公网 IP 未加入服务商白名单。" },
					{ question: "为什么关掉代理软件后反而报 ERR_PROXY_CONNECTION_FAILED？", answer: "常见原因是软件退出时未自动关闭系统代理，Chrome 仍在往已关闭的本地端口发请求。" },
					{ question: "ERR_TUNNEL_CONNECTION_FAILED 一定是代理挂了吗？", answer: "不一定，也可能是代理限制了 443 端口 CONNECT、屏蔽目标域名或并发隧道超限。" }
				]
			}
		}
	},
	{
		slug: "cloudflare-turnstile-antidetect-browser-troubleshooting",
		date: "2027-01-02",
		relatedBrowsers: ["easybr", "multilogin", "adspower", "camoufox"],
		relatedTools: ["creepjs", "browserleaks", "tls-peet", "pixelscan"],
		sources: [src.cfTurnstile, src.cfBot, src.w3cFp],
		relatedGuides: ["browser-fingerprint-testing-checklist", "webrtc-leak-check", "browser-timezone-language-check", "ja3-ja4-tls-fingerprint-checker-guide"],
		copy: {
			en: {
				title: "Cloudflare Turnstile Loop Fix in Antidetect Browsers",
				description: "Six-layer engineering checklist for antidetect browser profiles stuck in Cloudflare Turnstile verification loops, from IP reputation to WebGL and timezone.",
				category: "Troubleshooting guides",
				content: "Getting stuck on an endless Cloudflare Turnstile spinner inside an antidetect browser almost never comes from a single setting. Challenges combine network reputation, TLS/HTTP2 signals, OS consistency, automation markers and browser storage integrity. Use this six-layer checklist to isolate the mismatch cleanly.",
				sections: [
					{ heading: "Layer 1: IP reputation and subnet density", body: "Datacenter IPs, heavily abused residential pools and crowded /24 subnets trigger repeated verification challenges regardless of browser quality. Before tweaking fingerprint settings, test the exact same profile on a clean baseline IP or run a quick subnet check.\n\nIf the challenge disappears immediately on a fresh ISP connection while keeping the browser unchanged, the root cause is network reputation rather than your profile configuration." },
					{ heading: "Layer 2: Timezone, language and geolocation drift", body: "A proxy located in New York paired with `Asia/Shanghai` timezone or `zh-CN` as the primary `Accept-Language` creates an immediate cross-layer contradiction. Align system timezone (`Intl.DateTimeFormat().resolvedOptions().timeZone`), `navigator.languages` and optional geolocation coordinates to the exit region.\n\nRemember to check both the primary locale and secondary fallback entries inside `navigator.languages`, because leftover regional entries often persist after changing browser display language." },
					{ heading: "Layer 3: WebRTC and DNS bypass leaks", body: "Even when HTTP traffic traverses a proxy, a WebRTC STUN `srflx` candidate or unproxied DNS lookup can expose your real ISP region. Run our WebRTC leak lab and compare every public candidate against your proxy exit IP.\n\nOn dual-stack home or office connections, also verify whether native IPv6 traffic bypasses an IPv4-only proxy configuration." },
					{ heading: "Layer 4: Noise plugins and unstable Canvas/Audio hashes", body: "Aggressive browser extensions that inject fresh random noise into every Canvas, WebGL or AudioContext read often backfire: rendering the same test twice returns two different hashes, which looks artificial compared to real hardware. Prefer consistent, deterministic profile isolation.\n\nUse the BrowserHub dual-render Canvas and AudioContext check to confirm your hashes stay identical across consecutive reads within the same session." },
					{ heading: "Layer 5: OS/GPU and font stack contradictions", body: "Claiming Windows in `User-Agent` while reporting `Apple M2` or `SwiftShader` in WebGL—or exposing Linux marker fonts—breaks cross-signal coherence. Verify platform, high-entropy Client Hints, WebGL renderer and marker fonts together in the BrowserHub local lab." },
					{ heading: "Layer 6: Automation flags and TLS downgrades", body: "Check `navigator.webdriver`, lingering CDP `Runtime.enable` leaks and JA4 TLS versions. A proxy downgrading TLS 1.3 to 1.2 or stripping `h2` ALPN adds friction before JavaScript challenges even begin. Change one variable at a time when debugging so you can tell which adjustment actually resolved the mismatch. Note that legitimate CAPTCHAs and security gates should always be completed by a human user." }
				],
				faq: [
					{ question: "Why does randomizing Canvas noise sometimes make Turnstile worse?", answer: "Real GPUs produce stable Canvas output within the same session; returning different hashes on consecutive reads can signal aggressive spoofing extensions." },
					{ question: "Is IP quality more important than fingerprint tweaks?", answer: "Often yes. A clean, uncrowded IP with mismatched timezone can still be flagged, and a heavily abused IP triggers challenges even on stock Chrome." },
					{ question: "Should automation tools try to bypass CAPTCHAs?", answer: "No. Fix legitimate environment misconfigurations and let a human complete required security verifications when prompted." }
				]
			},
			"zh-cn": {
				title: "Cloudflare Turnstile 循环验证排查",
				description: "从 IP 信誉、时区语言、WebRTC/DNS 泄漏、随机噪点副作用、OS/GPU 矛盾到 TLS 降级，逐层排查 Turnstile 转圈不通过。",
				category: "排查指南",
				content: "在指纹浏览器中遇到 Cloudflare Turnstile 无限转圈或反复弹验证，极少是由单一开关导致的。验证机制会综合评估网络信誉、TLS/HTTP2、系统特征一致性与自动化残留。按下面 6 层逐一核对，能避免盲目改参数。",
				sections: [
					{ heading: "第 1 层：IP 信誉与 /24 C 段密度", body: "机房 IP、被高频滥用的共享住宅池以及拥挤的 /24 网段，即使在原生 Chrome 里也会频繁触发验证。排查前先用干净基线网络做对照测试。" },
					{ heading: "第 2 层：时区、语言与地理位置打架", body: "代理出口在美东，而 `Intl` 时区还是 `Asia/Shanghai` 或 `navigator.languages` 首位仍是 `zh-CN`，会形成明显跨层矛盾。应让时区、语言与可选经纬度和出口地区保持合理一致。" },
					{ heading: "第 3 层：WebRTC 与 DNS 旁路泄漏", body: "HTTP 走了代理但 WebRTC STUN 或 DNS 查询绕过代理暴露真实宽带地区，是反复触发校验的常见盲区。用本站 WebRTC 工具与 DNS 泄漏检测页即可快速排查：在双栈家庭或办公网络下，尤其要检查原生 IPv6 流量是否绕过仅配置了 IPv4 的代理通道，以及 Chrome 是否启用了 `socks5h://` 或 `--host-resolver-rules` 将域名解析放到远端代理执行。" },
					{ heading: "第 4 层：随机噪点插件的副作用", body: "部分扩展在每次读取 Canvas 或 AudioContext 时随机加噪，导致连画两次哈希完全不同。真实硬件在同一会话里应保持稳定输出，异常抖动反而更容易被标记。建议用本站指纹诊断工具箱中的「双次渲染哈希」实测当前环境：如果连续点击两次重新检测出现不同的 8 位十六进制值，说明浏览器存在动态随机加噪干扰。对于长期运营的重要账号，相比盲目追求「每次刷新都变」，保持单环境内硬件特征稳定且与其他环境合理隔离往往更符合真实设备行为。" },
					{ heading: "第 5 层：OS、GPU 与字体栈矛盾", body: "UA 写 Windows，WebGL 却暴露 `Apple M2` 或 `SwiftShader`，或者字体列表暴露 Linux 标志字体，都属于典型的跨信号穿帮。可用本地工具箱联合核验。此外，在无头 Docker 或云主机上运行 Playwright 时，要特别检查 `navigator.platform`、`sec-ch-ua-platform` 高熵头、`UNMASKED_RENDERER_WEBGL` 以及标志字体命中结果是否指向同一个操作系统；只要其中一项露馅，就可能引发反复的 Cloudflare 挑战循环。" },
					{ heading: "第 6 层：自动化标志与 TLS 降级", body: "检查 `navigator.webdriver` 与 JA4 是否从 TLS 1.3 + `h2` 被代理降级为 TLS 1.2 / `h1`。遇到需要人工完成的验证码或安全校验时，应交由人工确认通过。整个排查过程建议坚持「每次只改一个变量」的原则：先验证干净网络基线，再核对时区语言、WebRTC 与 DNS 旁路，最后再检查 Canvas/Audio 双次渲染稳定性和 OS/GPU/字体一致性。把每轮修改前后的检测快照留存下来，才能准确判断到底是哪一项矛盾引发了循环挑战，而不是盲目叠加各种来源不明的随机插件。" }
				],
				faq: [
					{ question: "开启 Canvas 随机噪点为什么有时更难通过验证？", answer: "真实显卡在同一会话内渲染结果稳定，连续两次读取哈希不同反而暴露了异常干扰插件。" },
					{ question: "IP 质量和指纹参数哪个影响更大？", answer: "通常 IP 信誉是首要前提。脏 IP 即使用原生 Chrome 也会反复弹验证。" },
					{ question: "需要用脚本强行绕过验证码吗？", answer: "不应该。正确做法是修复环境配置矛盾，并在出现人工验证提示时由用户完成。" }
				]
			}
		}
	},
	{
		slug: "patchright-vs-nodriver-vs-camoufox-antidetect",
		date: "2027-01-02",
		relatedBrowsers: ["camoufox", "easybr", "multilogin", "kameleo"],
		relatedTools: ["playwright", "nodriver", "cdp", "creepjs"],
		sources: [src.patchright, src.nodriver, src.camoufox, src.pwAuth],
		relatedGuides: ["open-source-antidetect-browsers", "browser-use-vs-playwright", "browser-automation-profile-persistence"],
		copy: {
			en: {
				title: "Camoufox vs Patchright vs nodriver (2027)",
				description: "2027 comparison of Camoufox vs Patchright vs nodriver, curl-impersonate, and Brotector checks across CDP leaks, TLS handshakes, and anti-bot scores.",
				category: "Automation guides",
				content: "Developers researching browser automation in 2026 frequently weigh Camoufox vs Patchright vs nodriver (plus curl-impersonate at the HTTP/TLS layer and Brotector for CDP leak verification). Verify any live build in our [CreepJS Lie & CDP Detector](/en/tools/creepjs-alternative/), [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/), and [JA4 / TLS Fingerprint Lookup](/en/tools/ja4-fingerprint-lookup/).",
				sections: [
					{ heading: "2026 matrix: Camoufox vs Patchright vs nodriver vs curl-impersonate", body: "| Tool | Layer / Engine | Main leak surface | Verify with |\n| --- | --- | --- | --- |\n| Camoufox | Firefox (C++ patched) | Firefox extensions & engine cadence | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Patchright | Chromium (Playwright fork) | Upstream Chrome lag & proxy DNS | [BrowserScan Alternative](/en/tools/browserscan-alternative/) |\n| nodriver | Chromium (direct async CDP) | Prototype/Worker drift if unpatched | [CreepJS Alternative](/en/tools/creepjs-alternative/) |\n| Brotector | Detection benchmark | `Runtime.enable`, webdriver, mouse entropy | [Iphey Alternative](/en/tools/iphey-alternative/) |\n| curl-impersonate | HTTP/TLS client (no JS) | TLS/JA3/JA4 & HTTP/2 SETTINGS mismatch | [JA4 / TLS Lookup](/en/tools/ja4-fingerprint-lookup/) |\n| Commercial antidetect browsers | GUI + Local API / CDP | Vendor pricing & storage policy | [Multi Account Compare](/en/compare/) |\n\nChoose based on whether your bottleneck is HTTP requests, headless scripting, or team profile isolation." },
					{ heading: "Copy-ready verification commands (2026)", body: "Use these read-only checks to inspect TLS/HTTP headers (`curl-impersonate` or `socks5h://`) and confirm live browser consistency before scaling:\n\n```bash\n# 1) Compare HTTP/2, TLS version, and headers via BrowserHub echo\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http, .headers'\n\n# 2) Test SOCKS5 remote DNS resolution (avoid local leaks)\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip | jq '.ip, .type, .purity.score'\n\n# 3) Inspect live Brotector/CDP & prototype lies in Chromium\n# Open https://browserhub.co/en/tools/creepjs-alternative/ inside your target profile\n```\n\nPair these commands with the [BrowserScan 8-in-1 Alternative](/en/tools/browserscan-alternative/) for Canvas/WebGL/Audio and WebRTC verification." },
					{ heading: "When Patchright makes the most sense", body: "If your codebase already uses Playwright (Python or Node.js) and you need minimal migration friction, Patchright keeps familiar locators, trace tools and context APIs while avoiding known automation leaks such as premature `Runtime.enable` calls. You still manage your own proxies, OS fonts, storage backups and crash recovery.\n\nKeep an eye on upstream Chromium release lag so security fixes and modern client hints do not fall months behind mainstream desktop browsers." },
					{ heading: "When nodriver fits lightweight Python workflows", body: "nodriver targets developers who prefer direct async Python orchestration against stock Chrome without heavy Playwright binaries or WebDriver servers. It shines for focused scraping or monitoring scripts, though large teams will quickly miss visual profile management, permissions and audit trails.\n\nBecause nodriver talks directly to the browser instance, adding structured retries, persistent user-data directories and proxy rotation becomes your team's responsibility." },
					{ heading: "Where Camoufox stands apart", body: "Unlike JS-level patches, Camoufox modifies Firefox at the C++ level so fingerprint parameters remain consistent across main threads, iframes and workers. It is popular among Python researchers who want open-source control without vendor seat pricing—with the trade-off of keeping Firefox-based updates and Chrome-extension incompatibility in mind." },
					{ heading: "When a commercial antidetect browser wins on total cost", body: "As soon as non-technical operators need to open isolated accounts, rotate proxies, share profiles safely or hand work to AI agents through WebBridge/CDP, DIY scripts become an expensive maintenance burden. Commercial tools bundle GUI isolation, proxy auth, cookie storage and updates into one predictable workflow." },
					{ heading: "Decision rule: pilot with the same test task", body: "Define one concrete task—launch two isolated profiles, verify WebRTC/timezone alignment, persist login after restart and recover cleanly from a crash—and measure total setup plus maintenance hours on your top two choices before standardizing." }
				],
				faq: [
					{ question: "Can Patchright replace a full team antidetect browser?", answer: "Only for code-driven automation. It does not provide a desktop profile dashboard, proxy catalog, team permissions or non-technical operator handoff." },
					{ question: "Does Camoufox support Chrome Web Store extensions?", answer: "No. Camoufox is built on Firefox, so it does not run Chromium CRX extensions natively." },
					{ question: "Why do developers move from Selenium to nodriver or Playwright?", answer: "Modern async tooling reduces WebDriver protocol overhead, improves reliability on dynamic apps and simplifies session persistence." },
					{ question: "What exposes a Selenium browser fingerprint?", answer: "Default Selenium sessions often leak automation markers (navigator.webdriver, CDC variables, HeadlessChrome tokens, or inconsistent browser fingerprint API outputs such as navigator.userAgentData). Check your live build in our [UA & Selenium Browser Fingerprint Inspector](/en/tools/user-agent-parser/)." }
				]
			},
			"zh-cn": {
				title: "Camoufox vs Patchright (2027)",
				description: "2027 横向对比 Camoufox vs Patchright vs nodriver、curl-impersonate 与 Brotector 检出点，附可复制检测命令与在线测谎入口。",
				category: "自动化指南",
				content: "2026 年做反检测自动化选型时，开发者高频比较 Camoufox vs Patchright vs nodriver（以及请求层的 curl-impersonate 与检测基准 Brotector）。可直接在待测环境打开[CreepJS 测谎与 CDP 检测](/zh-cn/tools/creepjs-alternative/)、[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)与[JA4 / TLS 指纹解码](/zh-cn/tools/ja4-fingerprint-lookup/)实时验收。",
				sections: [
					{ heading: "2026 全栈架构与风险对照表", body: "| 工具 | 层级 / 内核 | 主要检出风险面 | 推荐核验工具 |\n| --- | --- | --- | --- |\n| Camoufox | Firefox（C++ 源码级修改） | 无法原生装 Chrome 插件、更新节奏 | [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) |\n| Patchright | Chromium（Playwright 分支） | 上游内核滞后与代理 DNS 泄漏 | [BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/) |\n| nodriver | Chromium（直连异步 CDP） | 未补丁时的原型与 Worker 漂移 | [CreepJS 测谎替代](/zh-cn/tools/creepjs-alternative/) |\n| Brotector | 反自动化检测基准 | `Runtime.enable`、webdriver、轨迹熵 | [Iphey 替代工具](/zh-cn/tools/iphey-alternative/) |\n| curl-impersonate | HTTP/TLS 客户端（无 JS） | TLS/JA3/JA4 与 HTTP/2 指纹错配 | [JA4 / TLS 解码](/zh-cn/tools/ja4-fingerprint-lookup/) |\n| 商业指纹浏览器 | 桌面 GUI + Local API / CDP | 套餐价格与存储策略 | [多账号浏览器对比](/zh-cn/compare/) |" },
					{ heading: "可复制的 2026 实时检测命令", body: "在上线前用以下只读命令快速核查 TLS/HTTP/2 请求头（配合 `curl-impersonate` 与 `socks5h://`）：\n\n```bash\n# 1) 检查 HTTP/2、TLS 版本与完整请求头\ncurl -sS https://browserhub.co/fpapi/echo | jq '.http, .headers'\n\n# 2) 验证 SOCKS5 远程 DNS 解析与出口纯净度\ncurl -sS --socks5-hostname 127.0.0.1:1080 https://browserhub.co/fpapi/ip | jq '.ip, .type, .purity.score'\n\n# 3) 在目标浏览器直接运行原型测谎与 CDP 压力测试\n# 打开 https://browserhub.co/zh-cn/tools/creepjs-alternative/\n```\n\n建议再结合[BrowserScan 8 合 1 替代](/zh-cn/tools/browserscan-alternative/)复核 Canvas/WebGL/Audio 与 WebRTC。" },
					{ heading: "什么时候优先选 Patchright", body: "如果团队现有代码基于 Playwright（Node.js / Python），Patchright 迁移成本最低，可沿用熟悉的定位器与 Trace 工具，同时修复 `Runtime.enable` 等常见自动化泄漏。前提是你能自己管理代理、字体与崩溃恢复。" },
					{ heading: "什么时候适合用 nodriver", body: "nodriver 适合不想维护笨重 WebDriver 服务的轻量 Python 任务。缺点是没有可视化环境控制台，一旦涉及多人协作或大量长期登录态会很快变重。" },
					{ heading: "Camoufox 的核心优势与限制", body: "Camoufox 直接在 Firefox C++ 层面改写指纹信号，比纯 JS 注入更难被 iframe 或 Worker 交叉比对穿帮，且无厂商环境数收费。但要注意它基于 Firefox，无法直接安装 Chrome 生态扩展。" },
					{ heading: "什么时候商业指纹浏览器总成本更低", body: "当运营同事需要可视化多开、绑定带认证 SOCKS5 代理、安全交接环境或让 AI Agent 通过 WebBridge 接管已登录标签页时，自研脚本的运维成本往往高于商用软件订阅。尤其是涉及跨境电商、社媒矩阵或多人协作的团队，商业产品把环境目录隔离、Cookie 备份、代理鉴权中转、版本更新和权限撤权都打包成了现成流程，能够显著减少因个人脚本失误导致的会话丢失和环境串号。选型前建议将 EasyBR 与 AdsPower、GoLogin、Multilogin、Camoufox 放在同一张验收表里做小规模实测对比。" },
					{ heading: "建议的落地测试法", body: "用同一个验收任务（启动两个隔离环境、核对 WebRTC/时区、重启保留登录态、崩溃后恢复）同时试跑两套方案，按「首次跑通时间 + 每月维护成本」决定长期架构。切记把隐藏运维工时也算进总账：例如 Chromium 大版本升级适配、Linux 容器字体与显卡兼容、代理认证中转进程守护、Cookie 备份恢复以及多人协作时的权限交接。小团队或纯研发采集脚本可以优先验证 Patchright / nodriver / Camoufox；有稳定运营团队与多账号交接需求时，商业指纹浏览器往往更省心。" }
				],
				faq: [
					{ question: "Patchright 能完全替代商业指纹浏览器吗？", answer: "仅适合纯代码自动化。它不提供桌面可视化环境管理、团队权限与非技术人员协作能力。" },
					{ question: "Camoufox 支持安装 Chrome 插件吗？", answer: "不支持，Camoufox 基于 Firefox 内核，无法直接运行 Chrome CRX 扩展。" },
					{ question: "为什么大家从 Selenium 转向 nodriver 或 Playwright？", answer: "现代异步架构减少了 WebDriver 协议开销，在动态 SPA 页面和登录态持久化上更可靠。" },
					{ question: "什么特征会暴露 Selenium 浏览器指纹？", answer: "默认 Selenium 容易残留 navigator.webdriver、CDC 变量、HeadlessChrome 标识或 navigator.userAgentData 等浏览器指纹 API 不一致问题，可用[UA 与 Selenium 指纹检测](/zh-cn/tools/user-agent-parser/)实时对比排查。" }
				]
			}
		}
	}
];

export const antidetectGrowthGuides202612: EditorialGuide[] = specs.map(item => ({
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

export const antidetectGrowthTranslations202612: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = Object.fromEntries(
	specs.map(item => [item.slug, item.copy])
);
