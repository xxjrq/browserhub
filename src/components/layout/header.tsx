"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, Moon, Search, Sun, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { a11y, contentLocales, contentPath, localeFromPath, localeMeta, localePath, locales, t } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

export function Header() {
	const [open, setOpen] = useState(false);
	const [dark, setDark] = useState(true);
	const pathname = usePathname();
	const isLocalized = locales.some(locale => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
	const locale = localeFromPath(pathname);
	const labels = t(locale);
	const a11yText = a11y(locale);
	const rawResourcePath = isLocalized ? pathname.replace(/^\/(zh-cn|en|ja|ko|es|pt|ru)\/?/, "").replace(/^\/+|\/+$/g, "") : pathname.replace(/^\/+|\/+$/g, "");
	const resourcePath = /^(browsers|tools|resources|fingerprint|guides|compare|about|contact|privacy)(\/|$)/.test(rawResourcePath) ? rawResourcePath : "";
	const homeHref = isLocalized ? localePath(locale) : "/";
	const navShortByLocale: Record<string, { browsers: string; tools: string; resources: string; fingerprint: string; guides: string; compare: string }> = {
		"zh-cn": { browsers: "指纹浏览器", tools: "检测工具", resources: "资源库", fingerprint: "指纹技术", guides: "指南教程", compare: "浏览器对比" },
		en: { browsers: "Browsers", tools: "Tools", resources: "Resources", fingerprint: "Fingerprint", guides: "Guides", compare: "Compare" },
		ja: { browsers: "ブラウザ", tools: "ツール", resources: "リソース", fingerprint: "指紋技術", guides: "ガイド", compare: "比較" },
		ko: { browsers: "브라우저", tools: "도구", resources: "리소스", fingerprint: "핑거프린트", guides: "가이드", compare: "비교" },
		es: { browsers: "Navegadores", tools: "Herramientas", resources: "Recursos", fingerprint: "Huella", guides: "Guías", compare: "Comparar" },
		pt: { browsers: "Navegadores", tools: "Ferramentas", resources: "Recursos", fingerprint: "Fingerprint", guides: "Guias", compare: "Comparar" },
		ru: { browsers: "Браузеры", tools: "Инструменты", resources: "Ресурсы", fingerprint: "Отпечатки", guides: "Гиды", compare: "Сравнение" }
	};
	const navShort = navShortByLocale[locale] ?? navShortByLocale.en;
	const navigation = [
		{ name: navShort.browsers, path: "browsers" },
		{ name: navShort.tools, path: "tools" },
		{ name: navShort.resources, path: "resources" },
		{ name: navShort.fingerprint, path: "fingerprint" },
		{ name: navShort.guides, path: "guides" },
		{ name: navShort.compare, path: "compare" }
	];
	const featuredTools = [
		{ label: locale === "zh-cn" ? "BrowserScan 8 合 1 替代" : "BrowserScan 8-in-1 Alt", path: "tools/browserscan-alternative" },
		{ label: locale === "zh-cn" ? "CreepJS 测谎与 CDP 检测" : "CreepJS Lie & CDP Lab", path: "tools/creepjs-alternative" },
		{ label: locale === "zh-cn" ? "Fingerprint Playground 演示" : "Fingerprint Playground Demo", path: "tools/fingerprint-playground" },
		{ label: locale === "zh-cn" ? "IP 纯净度 & IPQS 替代" : "IP Purity & Proxy Checker", path: "tools/ip-purity-check" },
		{ label: locale === "zh-cn" ? "DNSLeakTest 替代 (IPv6)" : "DNS Leak Test (IPv6)", path: "tools/dns-leak-test" },
		{ label: locale === "zh-cn" ? "WebRTC 泄漏检测" : "WebRTC Leak Test", path: "tools/webrtc-leak-test" },
		{ label: locale === "zh-cn" ? "Canvas 与 WebGL 指纹检测" : "Canvas & WebGL FP Test", path: "tools/canvas-fingerprint-test" },
		{ label: locale === "zh-cn" ? "时区与语言一致性检测" : "Timezone & Language Check", path: "tools/timezone-language-checker" }
	];
	const hrefFor = (path: string) => isLocalized ? localePath(locale, path) : `/${path}/`;

	useEffect(() => {
		const saved = window.localStorage.getItem("browsertools-theme");
		const enabled = saved ? saved === "dark" : true;
		window.requestAnimationFrame(() => setDark(enabled));
	}, []);
	useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

	const toggleTheme = () => {
		const next = !dark;
		setDark(next);
		document.documentElement.classList.toggle("dark", next);
		window.localStorage.setItem("browsertools-theme", next ? "dark" : "light");
	};

	const isActive = (path: string) => pathname === hrefFor(path) || pathname.startsWith(`${hrefFor(path).replace(/\/$/, "")}/`);

	return <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
		<div className="container flex h-14 items-center justify-between gap-4">
			<Link href={homeHref} className="group flex min-w-0 shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
				<Image src="/brand/browserhub-mark.svg" alt="" width={28} height={28} priority className="rounded-lg ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105" />
				<span className="truncate text-[16px] font-bold tracking-tight">Browser<span className="text-primary">Hub</span></span>
				<span className="hidden rounded-full border border-primary/25 bg-primary/8 px-2 py-0.5 font-mono text-[10px] tracking-wider text-primary uppercase lg:inline">Lab & DB</span>
			</Link>
			<nav className="hidden items-center gap-0.5 md:flex" aria-label={a11yText.mainNav}>
				{navigation.map(item => (
					item.path === "tools" ? (
						<details key={item.path} className="group relative">
							<summary
								aria-current={isActive(item.path) ? "page" : undefined}
								className={cn(
									"relative list-none whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors duration-150",
									isActive(item.path) ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
								)}
							>
								{item.name}
								{isActive(item.path) && <span className="absolute inset-x-3 -bottom-[13px] h-px bg-primary" aria-hidden="true" />}
							</summary>
							<div className="absolute top-10 left-0 z-50 grid min-w-60 gap-1 rounded-xl border bg-background p-2 shadow-xl">
								{featuredTools.map(tool => (
									<Link key={tool.path} href={hrefFor(tool.path)} className="rounded-lg px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted hover:text-primary">
										{tool.label}
									</Link>
								))}
								<Link href={hrefFor("tools")} className="mt-1 border-t px-3 pt-2 pb-1 text-xs font-semibold text-primary hover:underline">
									{locale === "zh-cn" ? "查看全部检测工具 →" : "All detection tools →"}
								</Link>
							</div>
						</details>
					) : (
						<Link
							key={item.path}
							href={hrefFor(item.path)}
							aria-current={isActive(item.path) ? "page" : undefined}
							className={cn(
								"relative whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors duration-150",
								isActive(item.path) ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
							)}
						>
							{item.name}
							{isActive(item.path) && <span className="absolute inset-x-3 -bottom-[13px] h-px bg-primary" aria-hidden="true" />}
						</Link>
					)
				))}
			</nav>
			<div className="flex items-center gap-1.5">
				<Link href={`${hrefFor("tools")}#interactive-lab`} className={cn(buttonVariants({ size: "sm" }), "hidden h-8 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold shadow-[0_0_20px_-6px_var(--primary)] md:inline-flex")}>
					<span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
					{locale === "zh-cn" ? "在线检测" : "Free Lab"}
				</Link>
				<Link href={hrefFor("browsers")} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hidden text-muted-foreground hover:text-foreground md:inline-flex")} aria-label={labels.browsers}><Search className="h-[18px] w-[18px]" /></Link>
				<details className="relative hidden md:block">
					<summary className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "list-none cursor-pointer text-muted-foreground hover:text-foreground")} aria-label={a11yText.language}><Languages className="h-[18px] w-[18px]" /></summary>
					<div className="absolute top-11 right-0 z-50 grid min-w-32 gap-1 rounded-lg border bg-background p-1.5 shadow-xl">
						{contentLocales(resourcePath).map(target => <Link key={target} href={contentPath(target, resourcePath)} className={cn("rounded-md px-3 py-2 text-sm hover:bg-muted", target === locale && "bg-muted font-medium")} hrefLang={localeMeta[target].hreflang}>{localeMeta[target].label}</Link>)}
					</div>
				</details>
				<button type="button" onClick={toggleTheme} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")} aria-label={dark ? a11yText.lightTheme : a11yText.darkTheme}>{dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
				<button type="button" onClick={() => setOpen(value => !value)} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground md:hidden")} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? a11yText.closeMenu : a11yText.openMenu}>{open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}</button>
			</div>
		</div>
		{open && (
			<nav id="mobile-navigation" className="border-t bg-background md:hidden" aria-label={a11yText.mobileNav}>
				<div className="container grid gap-0.5 py-3">
					{navigation.map(item => (
						<Link key={item.path} href={hrefFor(item.path)} onClick={() => setOpen(false)} className={cn("rounded-md px-3 py-2.5 text-sm", isActive(item.path) ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>{item.name}</Link>
					))}
					<div className="mt-1 grid grid-cols-1 gap-0.5 border-t pt-2">
						{featuredTools.slice(0, 3).map(tool => (
							<Link key={tool.path} href={hrefFor(tool.path)} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-xs font-medium text-primary hover:bg-muted">
								{tool.label}
							</Link>
						))}
					</div>
					<div className="mt-2 grid grid-cols-2 gap-1 border-t pt-2">
						{contentLocales(resourcePath).map(target => <Link key={target} href={contentPath(target, resourcePath)} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{localeMeta[target].label}</Link>)}
					</div>
				</div>
			</nav>
		)}
	</header>;
}
