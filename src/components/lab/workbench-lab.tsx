"use client";

import { useState } from "react";
import Link from "next/link";
import { IpPurityLab } from "./ip-purity-lab";
import { BrowserFingerprintLab } from "./browser-fingerprint-lab";
import { WebrtcLeakLab } from "./webrtc-leak-lab";
import { FontStackLab } from "./font-stack-lab";
import { ProxyCidrLab } from "./proxy-cidr-lab";
import { CookieConverterLab } from "./cookie-converter-lab";
import { Ja4TlsLab } from "./ja4-tls-lab";
import { cn } from "@/lib/utils";
import { contentPath, localePath, type Locale } from "@/lib/locale-ui";

type TabId = "ip-purity" | "fingerprint" | "webrtc" | "fonts" | "proxy" | "cookie" | "ja4";

const TABS: Array<{ id: TabId; zh: string; en: string }> = [
	{ id: "ip-purity", zh: "IP 纯净度 & 一致性", en: "IP Purity & Echo" },
	{ id: "fingerprint", zh: "指纹与防伪体检", en: "Fingerprint" },
	{ id: "webrtc", zh: "WebRTC 泄漏", en: "WebRTC Leak" },
	{ id: "fonts", zh: "字体栈泄漏", en: "Font Stack" },
	{ id: "proxy", zh: "代理 & /24 C段", en: "Proxy & /24" },
	{ id: "cookie", zh: "Cookie 转换", en: "Cookie Convert" },
	{ id: "ja4", zh: "TLS & JA4", en: "TLS & JA4" }
];

export function WorkbenchLab({ locale = "en" }: { locale?: Locale }) {
	const zh = locale === "zh-cn";
	const [tab, setTab] = useState<TabId>("ip-purity");
	return (
		<section id="interactive-lab" className="mb-12 scroll-mt-20 rounded-2xl border border-primary/25 bg-muted/20 p-4 sm:p-6">
			<div className="mb-4 flex flex-wrap items-end justify-between gap-3">
				<div>
					<p className="eyebrow text-primary">Interactive Lab · Live API + Local Checks</p>
					<h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
						{zh ? "免费在线 IP 纯净度与浏览器指纹诊断实验室（7 合 1）" : "Free IP Purity & Browser Fingerprint Lab (7-in-1)"}
					</h2>
				</div>
				<div className="flex flex-wrap gap-3 text-xs">
					<Link href={localePath(locale, "compare")} className="font-medium text-primary underline underline-offset-4">
						{zh ? "对比指纹浏览器" : "Compare browsers"}
					</Link>
					<Link href={contentPath(locale, "guides/free-antidetect-browser-quotas-2026")} className="font-medium text-primary underline underline-offset-4">
						{zh ? "免费额度盘点" : "Free plan quotas"}
					</Link>
				</div>
			</div>

			<div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label={zh ? "交互诊断工具" : "Diagnostic tools"}>
				{TABS.map(item => (
					<button
						key={item.id}
						type="button"
						role="tab"
						aria-selected={tab === item.id}
						data-testid={`lab-tab-${item.id}`}
						onClick={() => setTab(item.id)}
						className={cn(
							"rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
							tab === item.id
								? "border-primary bg-primary text-primary-foreground"
								: "bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
						)}
					>
						{zh ? item.zh : item.en}
					</button>
				))}
			</div>

			{tab === "ip-purity" && <IpPurityLab locale={locale} />}
			{tab === "fingerprint" && <BrowserFingerprintLab locale={locale} />}
			{tab === "webrtc" && <WebrtcLeakLab locale={locale} />}
			{tab === "fonts" && <FontStackLab locale={locale} />}
			{tab === "proxy" && <ProxyCidrLab locale={locale} />}
			{tab === "cookie" && <CookieConverterLab locale={locale} />}
			{tab === "ja4" && <Ja4TlsLab locale={locale} />}
		</section>
	);
}
