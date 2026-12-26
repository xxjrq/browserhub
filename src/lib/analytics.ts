"use client";

declare global {
	interface Window {
		_hmt?: { push: (event: [string, string, string, string]) => unknown };
		gtag?: (...args: unknown[]) => void;
	}
}

const safeSlug = (value: string) => (/^[a-z0-9_-]{1,80}$/.test(value) ? value : "unknown");

function detectLocale(explicit?: string): string {
	if (explicit && /^(zh-cn|en|ja|ko|es|pt|ru)$/.test(explicit)) return explicit;
	if (typeof window === "undefined") return "en";
	const seg = window.location.pathname.split("/").filter(Boolean)[0];
	return /^(zh-cn|en|ja|ko|es|pt|ru)$/.test(seg) ? seg : "zh-cn";
}

/**
 * Fires when a user executes or re-runs an interactive BrowserHub diagnostic tool.
 * Sends catalogue slugs and locale only — never user input, IPs, secrets or cookies.
 */
export function trackToolRun(toolSlug: string, locale?: string) {
	if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
	const slug = safeSlug(toolSlug);
	const language = detectLocale(locale);
	window._hmt?.push(["_trackEvent", "browserhub_tool", "tool_run", `${language}:${slug}`]);
	window.gtag?.("event", "tool_run", {
		event_category: "browserhub_tool",
		tool_slug: slug,
		language
	});
}

/**
 * Fires when a user copies structured output (report, JSON, CSV, TOTP code, CLI flags).
 */
export function trackCopyToolOutput(toolSlug: string, outputFormat = "text", locale?: string) {
	if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
	const slug = safeSlug(toolSlug);
	const fmt = safeSlug(outputFormat.toLowerCase());
	const language = detectLocale(locale);
	window._hmt?.push(["_trackEvent", "browserhub_tool", "copy_tool_output", `${language}:${slug}:${fmt}`]);
	window.gtag?.("event", "copy_tool_output", {
		event_category: "browserhub_tool",
		tool_slug: slug,
		output_format: fmt,
		language
	});
}

/**
 * Fires when a user clicks an outbound CTA targeting ebrower.com.
 */
export function trackOutboundEbrowerClick(toolSlug: string, locale?: string) {
	if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
	const slug = safeSlug(toolSlug);
	const language = detectLocale(locale);
	window._hmt?.push(["_trackEvent", "browserhub_tool_cta", "outbound_ebrower_click", `${language}:${slug}`]);
	window.gtag?.("event", "outbound_ebrower_click", {
		event_category: "browserhub_tool_cta",
		tool_slug: slug,
		language
	});
}
