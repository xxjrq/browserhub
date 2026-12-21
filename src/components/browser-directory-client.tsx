"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, LayoutGrid, List, Minus, Search } from "lucide-react";
import { ResourceIcon } from "@/components/resource-icon";
import { StatusBadge } from "@/components/status-badge";
import { cn } from "@/lib/utils";
import type { ResourceStatus } from "@/data/resources";
import type { Locale } from "@/lib/locale-ui";

export type DirectoryBrowserItem = {
	slug: string;
	name: string;
	website: string;
	icon?: string;
	status: ResourceStatus;
	type: string;
	description: string;
	free: string;
	price: string;
	platforms: string[];
	engine: string;
	api: boolean;
	automation: boolean;
	href: string;
	badgeLabel: string;
	detailsLabel: string;
};

type FilterKey = "all" | "free" | "open-source" | "windows" | "macos" | "linux" | "api";

const uiCopy: Record<Locale, {
	placeholder: string;
	showing: (shown: number, total: number) => string;
	cards: string;
	table: string;
	filters: Record<FilterKey, string>;
	cols: { browser: string; free: string; price: string; platforms: string; api: string; engine: string };
}> = {
	"zh-cn": {
		placeholder: "按名称、内核、平台筛选指纹浏览器…",
		showing: (s, t) => `显示 ${s} / ${t} 款`,
		cards: "卡片",
		table: "对比表",
		filters: { all: "全部", free: "有免费额度", "open-source": "开源", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/自动化" },
		cols: { browser: "浏览器", free: "免费额度", price: "价格快照", platforms: "平台", api: "API", engine: "内核" }
	},
	en: {
		placeholder: "Filter by name, engine, or platform…",
		showing: (s, t) => `Showing ${s} of ${t}`,
		cards: "Cards",
		table: "Matrix",
		filters: { all: "All", free: "Free tier", "open-source": "Open source", windows: "Windows", macos: "macOS", linux: "Linux", api: "API / Auto" },
		cols: { browser: "Browser", free: "Free plan", price: "Price snapshot", platforms: "Platforms", api: "API", engine: "Engine" }
	},
	ja: {
		placeholder: "名前・エンジン・OS で絞り込み…",
		showing: (s, t) => `${t} 件中 ${s} 件`,
		cards: "カード",
		table: "比較表",
		filters: { all: "すべて", free: "無料枠あり", "open-source": "OSS", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/自動化" },
		cols: { browser: "ブラウザ", free: "無料枠", price: "料金目安", platforms: "OS", api: "API", engine: "エンジン" }
	},
	ko: {
		placeholder: "이름, 엔진, 플랫폼 검색…",
		showing: (s, t) => `${t}개 중 ${s}개`,
		cards: "카드",
		table: "비교표",
		filters: { all: "전체", free: "무료 플랜", "open-source": "오픈소스", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/자동화" },
		cols: { browser: "브라우저", free: "무료 한도", price: "가격", platforms: "플랫폼", api: "API", engine: "엔진" }
	},
	es: {
		placeholder: "Filtrar por nombre, motor o plataforma…",
		showing: (s, t) => `${s} de ${t}`,
		cards: "Tarjetas",
		table: "Tabla",
		filters: { all: "Todos", free: "Plan gratis", "open-source": "Open source", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/Auto" },
		cols: { browser: "Navegador", free: "Gratis", price: "Precio", platforms: "Plataformas", api: "API", engine: "Motor" }
	},
	pt: {
		placeholder: "Filtrar por nome, motor ou plataforma…",
		showing: (s, t) => `${s} de ${t}`,
		cards: "Cards",
		table: "Tabela",
		filters: { all: "Todos", free: "Plano grátis", "open-source": "Open source", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/Auto" },
		cols: { browser: "Navegador", free: "Grátis", price: "Preço", platforms: "Plataformas", api: "API", engine: "Motor" }
	},
	ru: {
		placeholder: "Фильтр по названию, движку или ОС…",
		showing: (s, t) => `${s} из ${t}`,
		cards: "Карточки",
		table: "Таблица",
		filters: { all: "Все", free: "Бесплатный", "open-source": "Open source", windows: "Windows", macos: "macOS", linux: "Linux", api: "API/Авто" },
		cols: { browser: "Браузер", free: "Бесплатно", price: "Цена", platforms: "ОС", api: "API", engine: "Движок" }
	}
};

export function BrowserDirectoryClient({ items, locale }: { items: DirectoryBrowserItem[]; locale: Locale }) {
	const c = uiCopy[locale] ?? uiCopy.en;
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<FilterKey>("all");
	const [view, setView] = useState<"cards" | "table">("cards");

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return items.filter(item => {
			if (q && !`${item.name} ${item.description} ${item.engine} ${item.platforms.join(" ")}`.toLowerCase().includes(q)) return false;
			if (filter === "free") {
				const freeLower = item.free.toLowerCase();
				return !/no free|none|未核实|unverified|无/.test(freeLower);
			}
			if (filter === "open-source") return item.type === "open-source" || item.status === "open-source";
			if (filter === "windows") return item.platforms.some(p => p.toLowerCase().includes("windows"));
			if (filter === "macos") return item.platforms.some(p => p.toLowerCase().includes("mac"));
			if (filter === "linux") return item.platforms.some(p => p.toLowerCase().includes("linux"));
			if (filter === "api") return item.api || item.automation;
			return true;
		});
	}, [items, query, filter]);

	const filterKeys: FilterKey[] = ["all", "free", "open-source", "windows", "macos", "linux", "api"];

	return (
		<div data-testid="browser-directory">
			<div className="mb-5 space-y-3 rounded-xl border bg-card p-3.5 sm:p-4">
				<div className="flex flex-wrap items-center gap-2.5">
					<label className="relative min-w-[220px] flex-1">
						<Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<input
							value={query}
							onChange={e => setQuery(e.target.value)}
							placeholder={c.placeholder}
							data-testid="dir-search"
							className="h-9 w-full rounded-lg border bg-background pr-3 pl-9 text-sm outline-none focus-visible:border-primary/50"
						/>
					</label>
					<div className="inline-flex rounded-lg border bg-background p-0.5">
						<button type="button" onClick={() => setView("cards")} data-testid="dir-view-cards" className={cn("inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium", view === "cards" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
							<LayoutGrid className="h-3.5 w-3.5" />
							{c.cards}
						</button>
						<button type="button" onClick={() => setView("table")} data-testid="dir-view-table" className={cn("inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium", view === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
							<List className="h-3.5 w-3.5" />
							{c.table}
						</button>
					</div>
				</div>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<div className="flex flex-wrap gap-1.5">
						{filterKeys.map(key => (
							<button
								key={key}
								type="button"
								data-testid={`dir-filter-${key}`}
								onClick={() => setFilter(key)}
								className={cn(
									"rounded-full border px-3 py-1 text-xs font-medium transition-colors",
									filter === key ? "border-primary bg-primary/10 text-primary" : "bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
								)}
							>
								{c.filters[key]}
							</button>
						))}
					</div>
					<span className="font-mono text-[11px] text-muted-foreground">{c.showing(filtered.length, items.length)}</span>
				</div>
			</div>

			{view === "cards" ? (
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{filtered.map(item => (
						<Link key={item.slug} href={item.href} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_28px_-14px_rgb(37_99_235/0.22)]">
							<div className="flex items-start gap-3">
								<ResourceIcon name={item.name} src={item.icon} website={item.website} size={40} />
								<div className="min-w-0 flex-1">
									<h2 className="truncate font-semibold tracking-tight">{item.name}</h2>
									<p className="mt-0.5 truncate font-mono text-[11px] uppercase text-muted-foreground">{item.badgeLabel}</p>
								</div>
								<StatusBadge status={item.status} locale={locale} />
							</div>
							<p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
							<div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
								<span className="truncate font-mono">{item.price}</span>
								<span className="inline-flex shrink-0 items-center gap-1 font-medium text-muted-foreground group-hover:text-primary">{item.detailsLabel}<ArrowRight className="h-3.5 w-3.5" /></span>
							</div>
						</Link>
					))}
				</div>
			) : (
				<div className="overflow-x-auto rounded-xl border bg-card" data-testid="dir-matrix-table">
					<table className="w-full min-w-[760px] text-left text-sm">
						<thead className="border-b bg-muted/50 text-xs text-muted-foreground">
							<tr>
								<th className="p-3.5 font-medium">{c.cols.browser}</th>
								<th className="p-3.5 font-medium">{c.cols.engine}</th>
								<th className="p-3.5 font-medium">{c.cols.free}</th>
								<th className="p-3.5 font-medium">{c.cols.price}</th>
								<th className="p-3.5 font-medium">{c.cols.platforms}</th>
								<th className="p-3.5 font-medium">{c.cols.api}</th>
							</tr>
						</thead>
						<tbody className="divide-y">
							{filtered.map(item => (
								<tr key={item.slug} className="hover:bg-muted/30">
									<td className="p-3.5">
										<Link href={item.href} className="inline-flex items-center gap-2.5 font-medium hover:text-primary">
											<ResourceIcon name={item.name} src={item.icon} website={item.website} size={28} />
											<span>{item.name}</span>
										</Link>
									</td>
									<td className="p-3.5 text-xs text-muted-foreground">{item.engine}</td>
									<td className="p-3.5 text-xs text-muted-foreground">{item.free}</td>
									<td className="p-3.5 font-mono text-xs">{item.price}</td>
									<td className="p-3.5 text-xs text-muted-foreground">{item.platforms.join(", ")}</td>
									<td className="p-3.5">{item.api || item.automation ? <Check className="h-4 w-4 text-success" /> : <Minus className="h-4 w-4 text-muted-foreground/40" />}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
