"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, GitCompare } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/locale-ui";

export type ComparePairOption = {
	slug: string;
	title: string;
	left: string;
	right: string;
	href: string;
};

export function ComparePickerClient({ pairs, locale }: { pairs: ComparePairOption[]; locale: Locale }) {
	const zh = locale === "zh-cn";
	const router = useRouter();
	const names = [...new Set(pairs.flatMap(p => [p.left, p.right]))].sort();
	const [left, setLeft] = useState(names[0] ?? "");
	const [right, setRight] = useState(names[1] ?? "");

	const matched = pairs.find(p => (p.left === left && p.right === right) || (p.left === right && p.right === left));

	return (
		<div className="mb-8 rounded-2xl border border-primary/25 bg-card p-5" data-testid="compare-picker">
			<div className="mb-3 flex items-center gap-2">
				<GitCompare className="h-4 w-4 text-primary" />
				<h2 className="text-base font-semibold">{zh ? "快速选择两款浏览器对比" : "Quick browser-pair selector"}</h2>
			</div>
			<div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-center">
				<select value={left} onChange={e => setLeft(e.target.value)} data-testid="cmp-left" className="h-10 rounded-lg border bg-background px-3 text-sm">
					{names.map(name => <option key={name} value={name}>{name}</option>)}
				</select>
				<span className="text-center font-mono text-xs text-muted-foreground">VS</span>
				<select value={right} onChange={e => setRight(e.target.value)} data-testid="cmp-right" className="h-10 rounded-lg border bg-background px-3 text-sm">
					{names.map(name => <option key={name} value={name}>{name}</option>)}
				</select>
				<button
					type="button"
					disabled={!matched}
					onClick={() => { if (matched) router.push(matched.href); }}
					data-testid="cmp-go"
					className={cn(buttonVariants({ size: "sm" }), "h-10 px-4")}
				>
					{zh ? "查看对比" : "Compare"}
					<ArrowRight className="ml-1.5 h-3.5 w-3.5" />
				</button>
			</div>
			{!matched && left && right && left !== right && (
				<p className="mt-2.5 text-xs text-muted-foreground">
					{zh ? "该组合暂未收录，请从下方 39 组已核实对比中选择。" : "This exact pair is not yet published. Choose one of the 39 verified pairs below."}
				</p>
			)}
		</div>
	);
}
