/**
 * Wave 26 — Technical Troubleshooting Guide: Proxy Leak Debugging (2027).
 * Bilingual (en + zh-cn) matching repository editorial invariants and zero-React requirement.
 * All internal tool links verified against /<locale>/tools/<slug>/ routes.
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

const sources: EditorialSource[] = [
	{ title: "RFC 1928: SOCKS Protocol Version 5", url: "https://datatracker.ietf.org/doc/html/rfc1928" },
	{ title: "Chromium Network Proxy Settings docs", url: "https://chromium.googlesource.com/chromium/src/+/main/net/docs/proxy.md" },
	{ title: "MDN: WebRTC RTCPeerConnection API", url: "https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection" },
	{ title: "EasyBR SOCKS5 Proxy Setup Guide (2027)", url: "https://www.ebrower.com/en/guides/proxy-socks5-setup-2027/" }
];

const spec: BilingualSpec = {
	slug: "proxy-leak-debugging-2027",
	date: "2027-01-02",
	relatedBrowsers: ["easybr", "adspower", "gologin", "camoufox"],
	relatedTools: ["browserleaks", "dnsleaktest", "browserscan"],
	sources,
	relatedGuides: ["dns-leak-test-browser-proxy", "webrtc-leak-check", "configure-socks5-proxy"],
	copy: {
		en: {
			title: "Proxy Leak Debugging: SOCKS5 DNS & WebRTC",
			description: "A 5-stage network guide to debugging proxy leaks: validate tunnels, fix SOCKS5 DNS leaks at RFC 1928, and stop WebRTC exposure.",
			category: "Troubleshooting guide",
			content: "Seeing your expected proxy exit address on a single IP lookup page does not prove your traffic is isolated. Modern browsers emit packets across separate transport planes—TCP application connections, operating system DNS resolvers, DoH/DoT channels, QUIC/HTTP3 sockets, and WebRTC UDP media paths—and a misconfiguration in any one of them can quietly expose your real egress IP or ISP resolver.\n\nThis five-stage engineering runbook walks through a deterministic workflow to validate a proxy endpoint with a free proxy checker, diagnose and resolve a SOCKS5 DNS leak at the protocol layer, and apply a durable WebRTC leak fix without breaking legitimate network diagnostics or internal tooling.\n\n> Scope & Defensive Note: This guide focuses strictly on network verification, privacy hygiene, authorized QA testing, and egress troubleshooting. Verify that you have authorization for every network and endpoint you test.",
			sections: [
				{
					heading: "Quick Diagnostic Matrix",
					body: "| Observed Symptom | Most Likely Root Cause | Primary Verification Tool | Target Fix Stage |\n| --- | --- | --- | --- |\n| Proxy connects, but requests return the local IP | Proxy settings bypassed by environment variable, PAC rule, or direct CIDR exception | [IP Check](/en/tools/ipcheck/) & [Proxy Speed Test](/en/tools/proxy-speed-test/) | Stage 2 |\n| Exit IP matches proxy, but DNS resolvers belong to local ISP | Client uses local DNS (`socks5://` / `ATYP=0x01`) or OS smart multi-homed resolution | [DNS Leak Test](/en/tools/dns-leak-test/) | Stage 3 |\n| Exit IP and DNS match proxy, but STUN reveals local public IP | Unproxied UDP sockets spawned by WebRTC ICE gathering | [WebRTC Leak Test](/en/tools/webrtc-leak-test/) | Stage 4 |\n| All three match, yet privacy audit flags inconsistency | Split IPv4/IPv6 egress, stale browser state, or mismatched timezone/locale signals | [Whoer Alternative](/en/tools/whoer-alternative/) | Stage 5 |\n| Authenticated SOCKS5 fails inside stock Chromium | Native Chromium limitation with SOCKS5 username/password prompts | Local `curl` + tunnel log check | Stage 2 & Stage 5 |"
				},
				{
					heading: "Stage 1 — Establish the Threat Model and Egress Baseline",
					body: "Before changing browser flags or proxy strings, capture a clean baseline of your unproxied network state. Treat every browser session as four distinct network paths rather than a single pipe:\n\n1. **TCP Application Plane (HTTP/HTTPS):** Standard page loads and fetch traffic tunneled through HTTP `CONNECT` or SOCKS5 TCP relay.\n2. **Name Resolution Plane (DNS):** Classic UDP/TCP port 53 stub queries, DNS-over-HTTPS (DoH), DNS-over-TLS (DoT), and OS caches (`systemd-resolved`, Windows DNS Client, macOS `mDNSResponder`).\n3. **UDP Transport & Media Plane (WebRTC / QUIC):** ICE/STUN/TURN packets emitted directly over UDP sockets and HTTP/3 (`QUIC`) connections that TCP-only proxies cannot carry.\n4. **Control & Metadata Plane (IPv6, PAC, OS Hooks):** Dual-stack IPv6 egress when a proxy only handles IPv4, proxy auto-config (PAC) fallbacks, and local `NO_PROXY` bypass lists.\n\nOpen a clean session without a proxy enabled and record your direct IPv4/IPv6 exit and ASN using [IP Check](/en/tools/ipcheck/), default DNS resolver IPs and ASNs using [DNS Leak Test](/en/tools/dns-leak-test/), direct WebRTC candidates (`host`, `srflx`, `relay`) using [WebRTC Leak Test](/en/tools/webrtc-leak-test/), and baseline RTT using [Proxy Speed Test](/en/tools/proxy-speed-test/). Save those values as your DO NOT APPEAR list."
				},
				{
					heading: "Stage 2 — Validate the Proxy Tunnel With a Free Proxy Checker",
					body: "Troubleshooting DNS or WebRTC before verifying the underlying tunnel wastes hours. Confirm each layer independently: TCP reachability, HTTP `CONNECT` vs SOCKS5 handshake (RFC 1928 version byte `0x05`), RFC 1929 auth negotiation (stock Chromium does not support native SOCKS5 username/password prompts via `--proxy-server`), egress identity/IPv6 behavior, and repeated-request stability on [Proxy Speed Test](/en/tools/proxy-speed-test/).\n\n```bash\n# HTTP/HTTPS proxy baseline check (replace placeholder values)\ncurl -sS -x http://PROXY_HOST:PROXY_PORT \\\n  --connect-timeout 8 --max-time 15 \\\n  https://browserhub.co/en/tools/ipcheck/\n\n# SOCKS5 with REMOTE DNS resolution (note the 'h' in socks5h://)\ncurl -sS -x socks5h://USER:PASS@PROXY_HOST:PROXY_PORT \\\n  --connect-timeout 8 --max-time 15 \\\n  https://browserhub.co/en/tools/ipcheck/\n```\n\nWatch for common silent failure modes: PAC scripts containing `PROXY ...; DIRECT` that fall back silently on errors, overly broad `NO_PROXY` bypass rules, and dual-stack IPv6 traffic bypassing an IPv4-only proxy. Before bulk-assigning nodes to isolated profiles, check for shared `/24` or `/64` overlap with [Subnet & CIDR Calculator](/en/tools/cidr-subnet-calculator/) and verify request header parity via [HTTP Header Analyzer](/en/tools/http-header-analyzer/)."
				},
				{
					heading: "Stage 3 — Isolate and Fix a SOCKS5 DNS Leak",
					body: "Under RFC 1928, a SOCKS5 `CONNECT` request carries an address type byte (`ATYP`). With **`ATYP = 0x01` (IPv4) or `0x04` (IPv6)**, the client resolves hostnames locally first—causing a deterministic DNS leak. With **`ATYP = 0x03` (Domain Name)**, the client sends the raw hostname inside the proxy tunnel so the proxy resolves DNS remotely. That is why `socks5h://` keeps DNS aligned with proxy egress while plain `socks5://` frequently leaks.\n\nClear `chrome://net-internals/#dns`, open [DNS Leak Test](/en/tools/dns-leak-test/), and inspect every resolver IP, country, and ASN—zero resolvers should match your Stage 1 baseline ISP.\n\n```bash\n# Chromium isolated profile forcing remote SOCKS5 DNS resolution\nchrome \\\n  --user-data-dir=/tmp/proxy-debug-profile \\\n  --proxy-server=\"socks5://127.0.0.1:1080\" \\\n  --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\" \\\n  --disable-background-networking\n\n# Optional Linux/macOS packet verification for port 53 leaks\nsudo tcpdump -ni any 'port 53' -c 20\n```\n\nIn **Mozilla Firefox**, set `network.proxy.socks_remote_dns = true`, `network.dns.disableIPv6 = true` (for IPv4-only tunnels), and `network.trr.mode = 5` to prevent built-in DoH from bypassing the proxy. Also inspect Windows SMHNR, Linux `resolvectl status`, and macOS `scutil --dns`."
				},
				{
					heading: "Stage 4 — Audit ICE Candidates and Apply a Durable WebRTC Leak Fix",
					body: "WebRTC queries STUN servers over UDP (typically ports 3478 or 19302) to discover public reflexive (`srflx`) addresses. Because HTTP proxies only carry TCP `CONNECT` and many SOCKS5 setups omit `UDP ASSOCIATE`, STUN packets often escape directly through your physical NIC.\n\nOpen [WebRTC Leak Test](/en/tools/webrtc-leak-test/) and classify every row: `.local` mDNS host candidates mask private LAN IPs only (they do **not** stop public `srflx` leaks); raw host IPs expose local interfaces; `srflx` reveals the public IP seen by STUN; `relay` uses TURN.\n\n| Policy / Setting | What It Blocks | Calls Impact | Best Use Case |\n| --- | --- | --- | --- |\n| `disable_non_proxied_udp` (Chromium) | Direct UDP outside proxy; permits TCP/TURN-TCP | Calls work via TURN/TCP | Default balanced WebRTC leak fix |\n| `default_public_interface_only` | Secondary NICs; uses default OS interface | Calls work normally | Full-tunnel VPN workstations |\n| Firefox `media.peerconnection.ice.proxy_only_if_behind_proxy = true` | Forces ICE through configured proxy | Depends on proxy UDP/TURN | Proxied Firefox profiles |\n| Disable `RTCPeerConnection` entirely | All ICE gathering and media paths | Breaks browser calls | High-isolation profiles without media |\n\n```json\n{\n  \"WebRtcIPHandlingPolicy\": \"disable_non_proxied_udp\"\n}\n```\n\nReload policies at `chrome://policy` and re-run [WebRTC Leak Test](/en/tools/webrtc-leak-test/) to confirm zero baseline public IPv4/IPv6 addresses remain."
				},
				{
					heading: "Stage 5 — Regression Testing, Hardening, and Operational Governance",
					body: "Browser updates, OS upgrades, and Wi-Fi-to-Ethernet handoffs regularly reintroduce silent egress regressions. Run this 6-point pre-flight checklist whenever you rotate endpoints:\n\n1. Confirm exit IP, country, and ASN on [IP Check](/en/tools/ipcheck/).\n2. Confirm RTT, jitter, and stability on [Proxy Speed Test](/en/tools/proxy-speed-test/).\n3. Confirm zero baseline ISP resolvers appear on [DNS Leak Test](/en/tools/dns-leak-test/).\n4. Confirm zero baseline public IPv4/IPv6 candidates appear on [WebRTC Leak Test](/en/tools/webrtc-leak-test/).\n5. Review cross-signal alignment together on [Whoer Alternative](/en/tools/whoer-alternative/).\n6. Run a **fail-closed test**: stop your local proxy relay and verify requests fail with a proxy error instead of falling back directly.\n\n> **Transparency Disclosure:** BrowserHub and EasyBR (`www.ebrower.com`) are affiliated sister products operated by the same team.\n\nFor authenticated SOCKS5 relays, remote DNS forwarding, and isolated browser profile workflows, see EasyBR's companion reference: [SOCKS5 Proxy Setup Guide (2027)](https://www.ebrower.com/en/guides/proxy-socks5-setup-2027/)."
				}
			],
			faq: [
				{
					question: "What should a free proxy checker actually verify besides the IP address?",
					answer: "A reliable free proxy checker should validate more than an echoed IP string. At minimum, verify TCP reachability, protocol handshake type (HTTP CONNECT vs SOCKS5), authentication status, exit ASN and geolocation, IPv6 egress behavior, and repeated-request latency stability. Checking only a single exit IP misses silent DNS leaks, unproxied UDP traffic, and unstable packet loss."
				},
				{
					question: "Why do I have a SOCKS5 DNS leak even when my exit IP is correct?",
					answer: "A SOCKS5 DNS leak typically occurs when the client resolves domain names locally before sending the numeric IP address to the proxy (ATYP=0x01 or 0x04 under RFC 1928). Using socks5:// instead of socks5h:// in CLI tools, leaving network.proxy.socks_remote_dns disabled in Firefox, omitting --host-resolver-rules in Chromium, or allowing an OS DoH or split-DNS resolver to bypass the tunnel all force DNS lookups outside the proxy."
				},
				{
					question: "Does socks5h:// guarantee zero DNS leaks in every application?",
					answer: "No. socks5h:// instructs supporting libraries (such as curl and PySocks) to transmit the hostname inside the SOCKS5 handshake (ATYP=0x03) so the proxy resolves it remotely. However, applications that ignore proxy environment variables, perform custom UDP port 53 queries, run an internal DoH client, or trigger OS-level smart multi-homed resolution can still leak. Always verify with a live DNS leak test and, if needed, a port 53 packet capture."
				},
				{
					question: "What is the safest WebRTC leak fix without breaking video calls?",
					answer: "Setting Chromium's WebRtcIPHandlingPolicy to disable_non_proxied_udp (or enabling Firefox's media.peerconnection.ice.proxy_only_if_behind_proxy) is the cleanest balanced WebRTC leak fix. It blocks direct unproxied UDP packets that expose your real IP while still allowing proxied TCP and TURN-over-TLS relays when available. Disabling RTCPeerConnection completely offers stricter isolation but breaks browser-based voice and video calling."
				},
				{
					question: "Does mDNS .local obfuscation completely prevent WebRTC IP leaks?",
					answer: "No. mDNS .local obfuscation only masks private local-area network addresses (like 192.168.x.x) in host candidates. It does not prevent STUN queries from exposing your public IPv4 or IPv6 address inside srflx candidates when UDP traffic bypasses a TCP-only proxy. Always inspect srflx candidates in a WebRTC leak test after changing proxy settings."
				},
				{
					question: "Why does my authenticated SOCKS5 proxy fail in standard Chromium browsers?",
					answer: "Stock Chromium browsers do not natively support username/password authentication prompts for SOCKS5 proxies configured via --proxy-server. To use authenticated SOCKS5 reliably, either switch to IP-address whitelisting with your proxy provider, route traffic through a trusted local relay that terminates authentication on 127.0.0.1, or use a browser environment that natively bridges authenticated SOCKS5 tunnels."
				}
			]
		},
		"zh-cn": {
			title: "代理泄漏排查：SOCKS5 DNS 与 WebRTC",
			description: "分 5 阶段排查代理泄漏：用免费检测工具核验隧道，在 RFC 1928 层根除 SOCKS5 DNS 泄漏，并用浏览器策略修复 WebRTC 暴露。",
			category: "排查指南",
			content: "仅在单个 IP 查询页看到预期代理地址，并不能证明流量已完全隔离。现代浏览器会通过多个独立传输通道发包——TCP 应用连接、系统 DNS 解析器、DoH/DoT 加密查询、QUIC/HTTP3 套接字以及 WebRTC UDP 媒体通道。任何一环配置疏漏，都可能静默暴露真实出口 IP 或运营商 DNS。\n\n本文提供一套 5 阶段可复现排错手册：先建立直连基线，再分层核验代理隧道，从 RFC 1928 协议层根除 SOCKS5 DNS 泄漏，最后应用持久化的 WebRTC 策略修复并完成失败关闭回归验收。",
			sections: [
				{
					heading: "快速诊断对照表",
					body: "| 观察到的现象 | 最常见根因 | 首选核验工具 | 对应修复阶段 |\n| --- | --- | --- | --- |\n| 代理已连接但返回本机 IP | 环境变量、PAC 回退规则或直连 CIDR 绕过代理 | [IP 综合检测](/zh-cn/tools/ipcheck/) 与 [代理测速](/zh-cn/tools/proxy-speed-test/) | 阶段 2 |\n| 出口 IP 正确但 DNS 属于本地运营商 | 客户端本地解析（`socks5://` / `ATYP=0x01`）或系统多宿主解析 | [DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) | 阶段 3 |\n| IP 与 DNS 均正常，但 STUN 暴露公网 IP | WebRTC ICE 采集发起非代理 UDP 请求 | [WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/) | 阶段 4 |\n| 三者一致但一致性审计仍提示异常 | IPv4/IPv6 分流、旧缓存或时区语言信号冲突 | [Whoer 替代检测](/zh-cn/tools/whoer-alternative/) | 阶段 5 |\n| 原生 Chromium 无法通过 SOCKS5 账密认证 | Chromium 原生 `--proxy-server` 不支持 SOCKS5 弹窗鉴权 | 本地 `curl` 与隧道日志 | 阶段 2 与阶段 5 |"
				},
				{
					heading: "阶段 1：建立威胁模型与直连出口基线",
					body: "在修改任何浏览器参数前，请先记录未挂代理时的真实网络基线。应把浏览器会话拆解为 4 条独立出口路径：TCP 应用面（HTTP `CONNECT` / SOCKS5）、域名解析面（53 端口、DoH/DoT、系统缓存）、UDP 传输面（WebRTC ICE/STUN 与 QUIC）、控制与元数据面（IPv6 双栈、PAC 回退、`NO_PROXY`）。\n\n使用无代理洁净会话记录直连 IPv4/IPv6 与 ASN（[IP 综合检测](/zh-cn/tools/ipcheck/)）、默认 DNS 解析器（[DNS 泄漏检测](/zh-cn/tools/dns-leak-test/)）、直连 WebRTC 候选（[WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/)）与基线 RTT（[代理测速](/zh-cn/tools/proxy-speed-test/)），将其保存为“禁止再次出现”的对照清单。"
				},
				{
					heading: "阶段 2：先分层核验代理隧道健康度",
					body: "跳过隧道连通性检查直接查 DNS 或 WebRTC 往往事倍功半。建议按层核验：TCP 可达性、协议握手（HTTP `CONNECT` 或 SOCKS5 `0x05`）、鉴权协商（注意原生 Chromium 不支持带用户名密码的 SOCKS5 命令行参数）、IPv6 出口行为以及[代理测速](/zh-cn/tools/proxy-speed-test/)中的 RTT 与抖动稳定性。\n\n```bash\n# HTTP/HTTPS 代理基础验证\ncurl -sS -x http://PROXY_HOST:PROXY_PORT --connect-timeout 8 --max-time 15 https://browserhub.co/zh-cn/tools/ipcheck/\n\n# SOCKS5 远端 DNS 解析（注意 socks5h:// 中的 h）\ncurl -sS -x socks5h://USER:PASS@PROXY_HOST:PROXY_PORT --connect-timeout 8 --max-time 15 https://browserhub.co/zh-cn/tools/ipcheck/\n```\n\n排查静默失效时重点留意三点：PAC 文件末尾的 `; DIRECT` 回退、`NO_PROXY` 白名单过大、以及双栈系统中 IPv6 直连绕过 IPv4 代理。批量分配节点前，建议先用[子网掩码与 CIDR 计算器](/zh-cn/tools/cidr-subnet-calculator/)排查同 `/24`·`/64` 碰撞，并用 [HTTP 请求头分析器](/zh-cn/tools/http-header-analyzer/)核对请求头一致性。"
				},
				{
					heading: "阶段 3：定位并根除 SOCKS5 DNS 泄漏",
					body: "按 RFC 1928 规范，SOCKS5 `CONNECT` 请求包含地址类型字段 `ATYP`：若使用 `0x01`（IPv4）或 `0x04`（IPv6），客户端会先向本地运营商 DNS 查询并只发送 IP，必然导致 DNS 泄漏；若使用 `0x03`（域名），则由代理端执行远端解析。这正是 `curl` 与 PySocks 中 `socks5h://` 优于 `socks5://` 的根本原因。\n\n先清空 `chrome://net-internals/#dns`，再打开 [DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) 核查全部解析器 IP 与 ASN 是否与阶段 1 基线零重叠。\n\n```bash\n# Chromium 独立配置强制远端 SOCKS5 解析\nchrome \\\n  --user-data-dir=/tmp/proxy-debug-profile \\\n  --proxy-server=\"socks5://127.0.0.1:1080\" \\\n  --host-resolver-rules=\"MAP * ~NOTFOUND , EXCLUDE 127.0.0.1\" \\\n  --disable-background-networking\n\n# 可选抓包核查 53 端口是否仍有外泄\nsudo tcpdump -ni any 'port 53' -c 20\n```\n\nFirefox 可在 `about:config` 设置 `network.proxy.socks_remote_dns = true`、`network.dns.disableIPv6 = true`（仅 IPv4 隧道时）以及 `network.trr.mode = 5` 以防止内置 DoH 绕过代理。系统层面同步检查 Windows SMHNR、Linux `resolvectl status` 与 macOS `scutil --dns`。"
				},
				{
					heading: "阶段 4：审计 ICE 候选并应用持久化 WebRTC 修复",
					body: "WebRTC 会通过 UDP 向 STUN 服务器（常见 3478/19302 端口）探测公网反射地址 `srflx`。由于 HTTP 代理仅接管 TCP，许多 SOCKS5 环境也未开启 `UDP ASSOCIATE`，STUN 包很容易直接从物理网卡发出并把真实公网 IP 回传给页面。\n\n在 [WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/) 中逐行识别：`.local` mDNS 仅混淆内网局域网 IP，**无法阻止**公网 `srflx` 泄漏。推荐通过系统策略而非易被禁用的扩展持久化配置：\n\n```json\n{\n  \"WebRtcIPHandlingPolicy\": \"disable_non_proxied_udp\"\n}\n```\n\n在 `chrome://policy` 重载策略后重新检测，确认没有任何阶段 1 的真实公网 IPv4/IPv6 出现在 `srflx` 或 `host` 候选行中。Firefox 则可设置 `media.peerconnection.ice.proxy_only_if_behind_proxy = true` 与 `media.peerconnection.ice.default_address_only = true`。"
				},
				{
					heading: "阶段 5：失败关闭验收与多环境运维",
					body: "浏览器升级、系统更新或网络切换都可能重新引入静默回退。建议每次更换代理或升级版本后执行 6 项核验：\n\n1. 在 [IP 综合检测](/zh-cn/tools/ipcheck/) 确认出口 IP、国家与 ASN。\n2. 在 [代理测速](/zh-cn/tools/proxy-speed-test/) 确认 RTT、抖动与丢包率达标。\n3. 在 [DNS 泄漏检测](/zh-cn/tools/dns-leak-test/) 确认零基线运营商解析器。\n4. 在 [WebRTC 泄漏检测](/zh-cn/tools/webrtc-leak-test/) 确认零基线公网地址暴露。\n5. 在 [Whoer 替代检测](/zh-cn/tools/whoer-alternative/) 汇总核查跨层一致性。\n6. 执行**失败关闭测试**：暂停本地代理中继，确认请求直接报错而不是悄悄走直连。\n\n> 披露说明：BrowserHub 与 EasyBR（`www.ebrower.com`）由同一团队运营，为关联姐妹产品。\n\n如需了解带鉴权 SOCKS5 中继、远端 DNS 转发与隔离配置文件完整步骤，可参考 EasyBR 配套教程：[SOCKS5 代理配置指南（2027）](https://www.ebrower.com/en/guides/proxy-socks5-setup-2027/)。"
				}
			],
			faq: [
				{
					question: "除了看出口 IP，合格的代理检测工具还应核验什么？",
					answer: "至少还应核验 TCP 可达性、协议握手类型（HTTP CONNECT 或 SOCKS5）、鉴权结果、出口 ASN 与归属地、IPv6 出口行为以及多轮延迟稳定性。只看单次 IP 回显会漏掉静默 DNS 泄漏与非代理 UDP 旁路。"
				},
				{
					question: "为什么出口 IP 已经变了，却依然存在 SOCKS5 DNS 泄漏？",
					answer: "典型原因是客户端先在本地完成域名解析再把 IP 发给代理（RFC 1928 的 ATYP=0x01/0x04）。命令行误用 socks5:// 而非 socks5h://、Firefox 未开 remote_dns、Chromium 漏配 --host-resolver-rules 或系统 DoH 旁路都会触发泄漏。"
				},
				{
					question: "使用 socks5h:// 是否就绝对不会 DNS 泄漏？",
					answer: "不是。它只保证支持该协议前缀的库（如 curl、PySocks）把域名交给代理远端解析。忽略代理变量的应用、自定义 UDP 53 查询或系统级 DoH/分流解析仍可能绕过，仍需配合在线 DNS 泄漏测试或 53 端口抓包复核。"
				},
				{
					question: "不破坏音视频通话的前提下，最稳妥的 WebRTC 修复策略是什么？",
					answer: "Chromium 设置 WebRtcIPHandlingPolicy 为 disable_non_proxied_udp（Firefox 开启 media.peerconnection.ice.proxy_only_if_behind_proxy）是最均衡的选择：既拦截非代理 UDP 直连泄漏，又允许走代理的 TCP/TURN-TLS 中继。"
				},
				{
					question: ".local mDNS 混淆能完全防住 WebRTC 公网 IP 泄漏吗？",
					answer: "不能。mDNS 仅隐藏局域网私有地址（如 192.168.x.x），无法阻止 STUN 在 srflx 候选中暴露真实公网 IPv4 或 IPv6。"
				},
				{
					question: "为什么带账号密码的 SOCKS5 代理在原生 Chromium 中会失败？",
					answer: "原生 Chromium 通过 --proxy-server 配置时不支持 SOCKS5 用户名密码弹窗认证。建议改用 IP 白名单、本地鉴权中继（127.0.0.1），或使用原生支持鉴权 SOCKS5 桥接的隔离浏览器环境。"
				}
			]
		}
	}
};

export const proxyLeakDebugging2027Guides: EditorialGuide[] = [
	{
		slug: spec.slug,
		date: spec.date,
		sourcePath: `src/data/proxy-leak-debugging-2027.ts#${spec.slug}`,
		title: spec.copy["zh-cn"].title,
		description: spec.copy["zh-cn"].description,
		category: spec.copy["zh-cn"].category,
		content: spec.copy["zh-cn"].content,
		sections: spec.copy["zh-cn"].sections,
		faq: spec.copy["zh-cn"].faq,
		sources: spec.sources,
		relatedBrowsers: spec.relatedBrowsers,
		relatedTools: spec.relatedTools,
		relatedGuides: spec.relatedGuides,
		availableLocales: ["zh-cn", "en"]
	}
];

export const proxyLeakDebugging2027Translations: Record<string, Record<EditorialLocale, EditorialGuideCopy>> = {
	[spec.slug]: spec.copy
};
