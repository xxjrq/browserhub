import { ResourceHubPage } from "@/components/resource-hub-page";
import { resourceHubCopy } from "@/data/resource-hub";

const copy = resourceHubCopy["zh-cn"];

export const metadata = {
	title: copy.title,
	description: copy.description,
	alternates: { canonical: "/zh-cn/resources/" }
};

export default function ResourcesRootPage() {
	const url = "https://browserhub.co/zh-cn/resources/";
	const graph = [
		{ "@context": "https://schema.org", "@type": "CollectionPage", name: copy.h1, description: copy.description, url, inLanguage: "zh-cn" },
		{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "首页", item: "https://browserhub.co/zh-cn/" }, { "@type": "ListItem", position: 2, name: copy.title, item: url }] },
		{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: copy.faq.map(row => ({ "@type": "Question", name: row.question, acceptedAnswer: { "@type": "Answer", text: row.answer } })) }
	];
	return (
		<div className="container py-12 md:py-16">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
			<ResourceHubPage locale="zh-cn" />
		</div>
	);
}
