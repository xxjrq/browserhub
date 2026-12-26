"use client";

import { useEffect } from "react";

declare global {
	interface Window {
		_hmt?: { push: (event: [string, string, string, string]) => unknown };
		gtag?: (...args: unknown[]) => void;
	}
}

// Reuses the existing Baidu installation and reports to GA4 when loaded.
// Only catalogue slugs are sent, never arbitrary URLs, query strings, form values or profile data.
export function EngagementTracking() {
	useEffect(() => {
		if (process.env.NODE_ENV !== "production") return;
		const onClick = (event: MouseEvent) => {
			const anchor = event.target instanceof Element ? event.target.closest("a") : null;
			if (!anchor || (!window._hmt && !window.gtag)) return;
			const from = window.location.pathname.split("/").filter(Boolean);
			const knownLanguages = ["zh-cn", "en", "ja", "ko", "es", "pt", "ru"];
			const language = knownLanguages.includes(from[0]) ? from.shift()! : "zh-cn";
			const target = new URL(anchor.href, window.location.href);
			const segments = target.pathname.split("/").filter(Boolean);
			if (knownLanguages.includes(segments[0])) segments.shift();
			const safe = (value: string) => /^[a-z0-9-]{1,90}$/.test(value) ? value : "index";
			let action: string | undefined;
			const isToolResultCta = target.hostname.endsWith("ebrower.com") && (
				anchor.dataset.toolCta === "true" || target.searchParams.get("utm_medium") === "tool_result"
			);
			if (target.origin === window.location.origin && from[0] === "guides" && segments[0] === "compare") action = "guide_to_comparison";
			else if (target.origin === window.location.origin && from[0] === "compare" && segments[0] === "browsers") action = "comparison_to_product";
			else if (target.hostname.endsWith("ebrower.com")) action = "outbound_easybr";
			else if (target.origin !== window.location.origin && from[0] === "browsers" && anchor.dataset.officialLink === "true") action = "outbound_official";
			if (!action) return;
			const fromSlug = safe(from[1] ?? "index");
			const toSlug = isToolResultCta
				? safe(anchor.dataset.toolSlug || target.searchParams.get("utm_campaign") || "tool")
				: safe(segments[1] ?? "official");
			window._hmt?.push(["_trackEvent", "browserhub_funnel", action, `${language}:${fromSlug}:${toSlug}`]);
			window.gtag?.("event", action, {
				event_category: "browserhub_funnel",
				language,
				from_slug: fromSlug,
				to_slug: toSlug
			});
			if (isToolResultCta) {
				window._hmt?.push(["_trackEvent", "browserhub_tool_cta", "tool_result_to_easybr", `${language}:${toSlug}`]);
				window.gtag?.("event", "tool_result_cta", {
					event_category: "browserhub_tool_cta",
					language,
					tool_slug: toSlug,
					utm_medium: "tool_result",
					utm_campaign: toSlug
				});
			}
			if (target.hostname.endsWith("ebrower.com")) {
				window._hmt?.push(["_trackEvent", "browserhub_tool_cta", "outbound_ebrower_click", `${language}:${isToolResultCta ? toSlug : fromSlug}`]);
				window.gtag?.("event", "outbound_ebrower_click", {
					event_category: "browserhub_tool_cta",
					language,
					tool_slug: isToolResultCta ? toSlug : fromSlug,
					utm_medium: target.searchParams.get("utm_medium") || "referral",
					utm_campaign: target.searchParams.get("utm_campaign") || fromSlug
				});
			}
		};
		document.addEventListener("click", onClick, { capture: true });
		return () => document.removeEventListener("click", onClick, { capture: true });
	}, []);
	return null;
}
