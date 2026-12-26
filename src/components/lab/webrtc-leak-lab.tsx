"use client";

import { useState } from "react";
import { ShieldCheck, AlertTriangle, Radio, Copy, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";
import type { StandaloneToolSlug } from "@/data/standalone-tools";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type CandidateInfo = {
	raw: string;
	type: string;
	address: string;
	kind: "mdns" | "private" | "public-v4" | "public-v6" | "masked";
};

function classifyAddress(addr: string): CandidateInfo["kind"] {
	if (!addr || addr === "0.0.0.0" || addr === "::") return "masked";
	if (addr.endsWith(".local")) return "mdns";
	if (addr.includes(":")) {
		if (/^(fc|fd|fe80)/i.test(addr)) return "private";
		return "public-v6";
	}
	if (/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(addr)) return "private";
	return "public-v4";
}

function parseSdpCandidates(sdp: string): CandidateInfo[] {
	const out: CandidateInfo[] = [];
	const seen = new Set<string>();
	for (const line of sdp.split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed.startsWith("a=candidate:") && !trimmed.startsWith("candidate:")) continue;
		const parts = trimmed.replace(/^a=/, "").split(/\s+/);
		const address = parts[4] ?? "";
		const typeIdx = parts.indexOf("typ");
		const type = typeIdx !== -1 ? (parts[typeIdx + 1] ?? "unknown") : "unknown";
		const key = `${type}|${address}`;
		if (seen.has(key)) continue;
		seen.add(key);
		out.push({ raw: trimmed, type, address, kind: classifyAddress(address) });
	}
	return out;
}

const SAMPLE_SDP = [
	"a=candidate:1 1 udp 2122260223 3f2a1b4c-8d9e-4f1a-9b2c-1234567890ab.local 54321 typ host generation 0",
	"a=candidate:2 1 udp 1686052607 203.0.113.45 54321 typ srflx raddr 0.0.0.0 rport 0 generation 0"
].join("\n");

export function WebrtcLeakLab({ locale = "en", standaloneSlug }: { locale?: Locale; standaloneSlug?: StandaloneToolSlug }) {
	const zh = locale === "zh-cn";
	const [sdpInput, setSdpInput] = useState(SAMPLE_SDP);
	const [proxyIp, setProxyIp] = useState("");
	const [candidates, setCandidates] = useState<CandidateInfo[]>([]);
	const [probing, setProbing] = useState(false);
	const [statusMsg, setStatusMsg] = useState("");
	const [copied, setCopied] = useState(false);

	const cliFlag = "--force-webrtc-ip-handling-policy=disable_non_proxied_udp --enforce-webrtc-ip-permission-check";

	const runLiveProbe = async () => {
		setProbing(true);
		setStatusMsg("");
		trackToolRun(standaloneSlug ?? "webrtc-leak-test", locale);
		const found: string[] = [];
		try {
			const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
			pc.createDataChannel("bh-probe");
			await new Promise<void>(resolve => {
				const timer = setTimeout(resolve, 2500);
				pc.onicecandidate = event => {
					if (event.candidate?.candidate) found.push(`a=${event.candidate.candidate}`);
					if (!event.candidate) {
						clearTimeout(timer);
						resolve();
					}
				};
				pc.createOffer().then(offer => pc.setLocalDescription(offer)).catch(() => {
					clearTimeout(timer);
					resolve();
				});
			});
			pc.close();
			if (found.length) {
				setSdpInput(found.join("\n"));
				setCandidates(parseSdpCandidates(found.join("\n")));
				setStatusMsg(zh ? `实时探测完成，捕获 ${found.length} 条 ICE 候选。` : `Live probe captured ${found.length} ICE candidate(s).`);
			} else {
				setCandidates([]);
				setStatusMsg(zh ? "未捕获到 ICE 候选（可能已禁用 WebRTC 或被网络策略拦截）。" : "No ICE candidates returned (WebRTC may be disabled or blocked).");
			}
		} catch (err) {
			setStatusMsg(zh ? `探测失败：${String(err)}` : `Probe failed: ${String(err)}`);
		}
		setProbing(false);
	};

	const analyzeSdp = () => {
		trackToolRun(standaloneSlug ?? "webrtc-leak-test", locale);
		const parsed = parseSdpCandidates(sdpInput);
		setCandidates(parsed);
		setStatusMsg(zh ? `已离线解析 ${parsed.length} 条唯一候选。` : `Parsed ${parsed.length} unique candidate(s) offline.`);
	};

	const publicIps = candidates.filter(c => c.kind === "public-v4" || c.kind === "public-v6");
	const leakIps = proxyIp.trim()
		? publicIps.filter(c => c.address !== proxyIp.trim())
		: publicIps;

	const copyFlags = async () => {
		await navigator.clipboard.writeText(cliFlag);
		trackCopyToolOutput(standaloneSlug ?? "webrtc-leak-test", "chrome_flags", locale);
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	};

	return (
		<div className="bento-card rounded-2xl p-5 sm:p-6" data-lab="webrtc">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h3 className="text-lg font-semibold tracking-tight">{zh ? "WebRTC ICE / STUN 泄漏与 SDP 解析器" : "WebRTC ICE / STUN Leak & SDP Analyzer"}</h3>
					<p className="mt-1 text-xs leading-5 text-muted-foreground">
						{zh ? "支持浏览器本机 STUN 探测与 Raw SDP 离线解析，区分 .local mDNS 与真实公网 srflx 候选。" : "Run a local STUN probe or parse raw SDP candidates offline to separate .local mDNS placeholders from public srflx IPs."}
					</p>
				</div>
				<div className="flex flex-wrap gap-2">
					<button type="button" onClick={runLiveProbe} disabled={probing} className={cn(buttonVariants({ size: "sm" }))}>
						<Radio className="mr-1.5 h-3.5 w-3.5" />
						{probing ? (zh ? "探测中…" : "Probing…") : (zh ? "本机 STUN 探测" : "Run Live Probe")}
					</button>
					<button type="button" onClick={analyzeSdp} className={cn(buttonVariants({ variant: "outline", size: "sm" }))} data-testid="webrtc-parse">
						{zh ? "解析 SDP 候选" : "Parse SDP Candidates"}
					</button>
				</div>
			</div>

			<div className="mt-4 grid gap-3 sm:grid-cols-[1fr_240px]">
				<label className="block">
					<span className="text-xs font-medium text-muted-foreground">{zh ? "Raw SDP 候选行（a=candidate:...）" : "Raw SDP candidate lines (a=candidate:...)"}</span>
					<textarea value={sdpInput} onChange={e => setSdpInput(e.target.value)} rows={4} className="mt-1.5 w-full rounded-xl border border-border/70 bg-background/60 p-3 font-mono text-xs outline-none focus-visible:border-primary/60" />
				</label>
				<label className="block">
					<span className="text-xs font-medium text-muted-foreground">{zh ? "预期代理出口 IP（可选对比）" : "Expected proxy exit IP (optional)"}</span>
					<input value={proxyIp} onChange={e => setProxyIp(e.target.value)} placeholder="e.g. 198.51.100.10" className="mt-1.5 h-10 w-full rounded-xl border border-border/70 bg-background/60 px-3 font-mono text-xs outline-none focus-visible:border-primary/60" />
					<button type="button" onClick={copyFlags} className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mt-3 w-full")}>
						{copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
						{zh ? "复制 Chrome 加固参数" : "Copy Hardening Flags"}
					</button>
				</label>
			</div>

			{statusMsg && <p className="mt-3 text-xs text-muted-foreground">{statusMsg}</p>}

			{candidates.length > 0 && (
				<div className="mt-4 space-y-2" data-testid="webrtc-results">
					<div className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium", leakIps.length ? "border-amber-500/40 bg-amber-500/12 text-amber-400" : "border-emerald-500/40 bg-emerald-500/12 text-emerald-400")}>
						{leakIps.length ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <ShieldCheck className="h-4 w-4 shrink-0" />}
						<span>
							{leakIps.length
								? (zh ? `发现 ${leakIps.length} 个公网候选地址（请确认是否与代理出口一致）` : `Found ${leakIps.length} public candidate IP(s) — verify they match your proxy exit`)
								: (zh ? "未发现异常公网 IP 候选（仅含 mDNS/内网或匹配代理出口）" : "No unexpected public IP candidate detected (mDNS/masked or matches proxy)")}
						</span>
					</div>
					<div className="grid gap-2 sm:grid-cols-2">
						{candidates.map(item => (
							<div key={`${item.type}-${item.address}`} className="rounded-xl border border-border/70 bg-background/60 px-3 py-2 font-mono text-xs">
								<span className="font-semibold text-foreground">{item.address}</span>
								<span className="ml-2 text-muted-foreground">({item.type} · {item.kind})</span>
							</div>
						))}
					</div>
				</div>
			)}

			{standaloneSlug && <ToolResultCta slug={standaloneSlug} locale={locale} riskDetected={leakIps.length > 0} />}
		</div>
	);
}
