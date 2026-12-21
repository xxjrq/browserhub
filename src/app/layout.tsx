import { EngagementTracking } from "@/components/engagement-tracking";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { DocumentLanguage } from "@/components/layout/document-language";

// Fonts are self-hosted (subset woff2 files under src/app/fonts) instead of pulled from
// Google Fonts at build time. This keeps the exact same typography while removing the
// network dependency from `next build` and one render-blocking third-party request in production.
const inter = localFont({
	variable: "--font-inter",
	display: "swap",
	weight: "100 900",
	style: "normal",
	src: [
		{ path: "./fonts/inter-latin.woff2", weight: "100 900" },
		{ path: "./fonts/inter-latin-ext.woff2", weight: "100 900" }
	],
	fallback: ["system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif"]
});

const geistMono = localFont({
	variable: "--font-geist-mono",
	display: "swap",
	weight: "100 900",
	style: "normal",
	src: [{ path: "./fonts/geist-mono-latin.woff2", weight: "100 900" }],
	fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"]
});

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co"),
	title: { default: "指纹浏览器资源大全 | BrowserHub", template: "%s | BrowserHub" },
	description: "指纹浏览器、浏览器指纹检测、自动化、代理与隐私资源导航。",
	keywords: ["anti-detect browser", "fingerprint browser", "browser automation", "multi-account", "privacy"],
	authors: [{ name: "xxjrq" }],
	creator: "xxjrq",
	 alternates: { canonical: "/zh-cn/" },
	openGraph: {
		type: "website",
		locale: "zh_CN",
		title: "指纹浏览器资源大全 | BrowserHub",
		description: "指纹浏览器、检测工具、自动化与隐私资源导航。",
		siteName: "BrowserHub",
		images: [{ url: "/brand/browserhub-og.png", width: 1200, height: 630, alt: "BrowserHub 指纹浏览器资源大全" }]
	},
	twitter: {
		card: "summary_large_image",
		title: "指纹浏览器资源大全 | BrowserHub",
		description: "指纹浏览器、检测工具、自动化与隐私资源导航。",
		images: ["/brand/browserhub-og.png"]
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1
		}
	}
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="zh-CN" className="dark" suppressHydrationWarning>
			<body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
				<script dangerouslySetInnerHTML={{ __html: `(function(){try{if(localStorage.getItem("browsertools-theme")==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){}})();` }} />
				{process.env.NODE_ENV === "production" && <Script id="baidu-analytics" strategy="afterInteractive">{`var _hmt = _hmt || [];
(function() {
  var h = window.location.hostname;
  if (h !== "browserhub.co" && h !== "www.browserhub.co") return;
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?05e35203a9afa3bf3f9100645c520d27";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();`}</Script>}
				{process.env.NODE_ENV === "production" && <Script id="ga4-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
(function() {
  var h = window.location.hostname;
  if (h !== "browserhub.co" && h !== "www.browserhub.co") return;
  var gs = document.createElement("script");
  gs.async = true;
  gs.src = "https://www.googletagmanager.com/gtag/js?id=G-SD1VPFHTEX";
  document.head.appendChild(gs);
  gtag("js", new Date());
  gtag("config", "G-SD1VPFHTEX");
})();`}</Script>}
				<DocumentLanguage />
				<EngagementTracking />
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
					{
						"@context": "https://schema.org",
						"@type": "Organization",
						"@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co"}/#organization`,
						name: "BrowserHub",
						url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co",
						sameAs: ["https://github.com/xxjrq/antidetect-browser-hub", "https://gitee.com/xxjrq/antidetect-browser-hub"]
					},
					{
						"@context": "https://schema.org",
						"@type": "WebSite",
						"@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co"}/#website`,
						name: "BrowserHub",
						url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co",
						publisher: { "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://browserhub.co"}/#organization` }
					}
				]) }} />
				<div className="relative flex min-h-screen flex-col">
					<Header />
					<main className="flex-1">{children}</main>
					<Footer />
				</div>
			</body>
		</html>
	);
}
