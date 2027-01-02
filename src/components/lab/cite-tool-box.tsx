"use client";

import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { trackCopyToolOutput } from "@/lib/analytics";
import type { Locale } from "@/lib/locale-ui";

const copyByLocale: Record<Locale, { heading: string; desc: string; mdLabel: string; htmlLabel: string; copy: string; copied: string }> = {
	"zh-cn": {
		heading: "引用 / 嵌入此诊断工具",
		desc: "欢迎在 GitHub README、技术博客或代理商排错文档中引用此免费免登录检测工具：",
		mdLabel: "Markdown 引用代码",
		htmlLabel: "HTML 嵌入链接",
		copy: "复制代码",
		copied: "已复制"
	},
	en: {
		heading: "Cite / Link This Diagnostic Tool",
		desc: "Reference this free, no-login browser diagnostic in your GitHub README, technical blog, or proxy QA docs:",
		mdLabel: "Markdown snippet",
		htmlLabel: "HTML link snippet",
		copy: "Copy",
		copied: "Copied"
	},
	ja: {
		heading: "この診断ツールを引用・リンクする",
		desc: "GitHub README、技術ブログ、プロキシ検証ドキュメントから無料で参照できます：",
		mdLabel: "Markdown コード",
		htmlLabel: "HTML リンク",
		copy: "コピー",
		copied: "コピー済み"
	},
	ko: {
		heading: "이 진단 도구 인용 / 링크하기",
		desc: "GitHub README, 기술 블로그, 프록시 점검 문서에서 자유롭게 인용할 수 있습니다:",
		mdLabel: "Markdown 코드",
		htmlLabel: "HTML 링크",
		copy: "복사",
		copied: "복사됨"
	},
	es: {
		heading: "Citar / enlazar esta herramienta",
		desc: "Referencia esta herramienta gratuita sin registro en tu README de GitHub, blog técnico o guía de proxies:",
		mdLabel: "Código Markdown",
		htmlLabel: "Enlace HTML",
		copy: "Copiar",
		copied: "Copiado"
	},
	pt: {
		heading: "Citar / linkar esta ferramenta",
		desc: "Referencie esta ferramenta gratuita sem cadastro no seu README do GitHub, blog técnico ou guia de proxies:",
		mdLabel: "Código Markdown",
		htmlLabel: "Link HTML",
		copy: "Copiar",
		copied: "Copiado"
	},
	ru: {
		heading: "Цитировать / вставить ссылку на инструмент",
		desc: "Используйте эту бесплатную диагностику без регистрации в GitHub README, технических статьях и гайдах по прокси:",
		mdLabel: "Markdown-код",
		htmlLabel: "HTML-ссылка",
		copy: "Копировать",
		copied: "Скопировано"
	}
};

export function CiteToolBox({ slug, toolName, locale }: { slug: string; toolName: string; locale: Locale }) {
	const [copied, setCopied] = useState<"md" | "html" | null>(null);
	const labels = copyByLocale[locale] ?? copyByLocale.en;
	const url = `https://browserhub.co/${locale}/tools/${slug}/`;
	const safeName = toolName.replace(/[[\]<>"]/g, "").trim();
	const mdSnippet = `[${safeName} — BrowserHub](${url})`;
	const htmlSnippet = `<a href="${url}" rel="noopener noreferrer">${safeName} — BrowserHub</a>`;

	async function handleCopy(kind: "md" | "html", value: string) {
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			const textarea = document.createElement("textarea");
			textarea.value = value;
			textarea.style.position = "fixed";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand("copy");
			document.body.removeChild(textarea);
		}
		trackCopyToolOutput(slug, kind === "md" ? "cite_md" : "cite_html", locale);
		setCopied(kind);
		window.setTimeout(() => setCopied(prev => (prev === kind ? null : prev)), 2000);
	}

	return (
		<section className="mt-10 rounded-xl border border-border/80 bg-card p-5 [overflow-wrap:anywhere]" data-cite-tool-box={slug}>
			<div className="flex items-center gap-2">
				<Code2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
				<h2 className="text-base font-semibold">{labels.heading}</h2>
			</div>
			<p className="mt-1.5 text-sm leading-6 text-muted-foreground">{labels.desc}</p>
			<div className="mt-4 grid gap-3 md:grid-cols-2">
				<div className="min-w-0 rounded-lg border bg-background p-3">
					<div className="flex items-center justify-between gap-2">
						<span className="font-mono text-[11px] font-medium text-muted-foreground">{labels.mdLabel}</span>
						<button
							type="button"
							data-cite-copy="md"
							onClick={() => handleCopy("md", mdSnippet)}
							className="inline-flex shrink-0 items-center gap-1 rounded-md border bg-card px-2.5 py-1 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
						>
							{copied === "md" ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
							<span>{copied === "md" ? labels.copied : labels.copy}</span>
						</button>
					</div>
					<pre className="mt-2 overflow-x-auto font-mono text-xs leading-5 text-foreground/90"><code>{mdSnippet}</code></pre>
				</div>
				<div className="min-w-0 rounded-lg border bg-background p-3">
					<div className="flex items-center justify-between gap-2">
						<span className="font-mono text-[11px] font-medium text-muted-foreground">{labels.htmlLabel}</span>
						<button
							type="button"
							data-cite-copy="html"
							onClick={() => handleCopy("html", htmlSnippet)}
							className="inline-flex shrink-0 items-center gap-1 rounded-md border bg-card px-2.5 py-1 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
						>
							{copied === "html" ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
							<span>{copied === "html" ? labels.copied : labels.copy}</span>
						</button>
					</div>
					<pre className="mt-2 overflow-x-auto font-mono text-xs leading-5 text-foreground/90"><code>{htmlSnippet}</code></pre>
				</div>
			</div>
		</section>
	);
}
