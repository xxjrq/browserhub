/** Reader journeys, not one page for every keyword variation. */
export const guideSeries = [
	{
		id: "browser-selection",
		copy: {
			en: { title: "Choose a fingerprint browser", description: "Define the job, compare product types, and decide which browser is worth a trial." },
			"zh-cn": { title: "指纹浏览器选型系列", description: "从实际任务出发，了解产品类别、免费与开源边界，再决定试用哪款浏览器。" }
		},
		slugs: ["best-antidetect-browsers-2026", "free-antidetect-browser-quotas-2026", "antidetect-browser-for-amazon-ecommerce", "antidetect-browser-for-tiktok-facebook-ads", "antidetect-browser-for-crypto-web3-airdrops", "antidetect-browsers-for-linux-and-android", "how-to-choose-antidetect-browser", "free-antidetect-browser", "open-source-antidetect-browsers", "playwright-stealth-guide-2026", "selenium-browser-fingerprint-detection-fix", "patchright-vs-nodriver-vs-camoufox-antidetect", "antidetect-browser-macos", "chrome-profiles-vs-antidetect-browser"]
	},
	{
		id: "environment-detection",
		copy: {
			en: { title: "Browser environment detection series", description: "Understand the signals, choose a test, and interpret the report using repeatable observations." },
			"zh-cn": { title: "浏览器环境检测系列", description: "从指纹原理到逐项检测，学会选择工具、解释结果，并留下可复测记录。" }
		},
		slugs: ["browser-fingerprinting-explained", "browser-fingerprint-testing-checklist", "browser-font-fingerprint-os-leak-check", "ja3-ja4-tls-fingerprint-checker-guide", "cloudflare-turnstile-antidetect-browser-troubleshooting", "browser-fingerprint-changes-after-update", "browserleaks-vs-creepjs", "canvas-fingerprint-test", "webgl-fingerprint-test", "user-agent-client-hints-check", "browser-timezone-language-check", "dns-leak-test-browser-proxy", "webrtc-leak-check", "browser-profile-storage-isolation-test", "read-creepjs-results", "browser-fingerprint-signals"]
	},
	{
		id: "profiles-proxies-and-teams",
		copy: {
			en: { title: "Profiles, proxies and team workflows", description: "Configure the network route, preserve the right state, and make handovers and recovery testable." },
			"zh-cn": { title: "环境、代理与团队实践系列", description: "配置网络路径，明确资料边界，用交接、权限和恢复流程验证日常工作。" }
		},
		slugs: ["proxy-leak-debugging-2027", "proxy-format-converter-cidr-checker", "cookie-json-netscape-converter-guide", "err-proxy-connection-failed-chrome-fix", "proxy-vs-vpn-vs-antidetect-browser", "residential-vs-datacenter-proxies", "configure-http-proxy", "configure-socks5-proxy", "setting-up-proxies-easybr", "local-vs-cloud-browser-storage", "browser-automation-profile-persistence", "multi-account-best-practices", "browser-profile-permissions", "team-browser-evaluation-checklist"]
	},
	{
		id: "ai-browser-development",
		copy: {
			en: { title: "AI browsers and browser agents", description: "Choose AI browser features by task, connect the right account, preserve the right context, and verify results across product workflows." },
			"zh-cn": { title: "AI 浏览器与智能体开发系列", description: "按任务选择浏览器 AI 功能，连接正确账号，明确上下文边界，并核对各产品工作流的结果。" }
		},
		slugs: ["connect-playwright-mcp-antidetect-profile", "ai-browser-audit-rental-listings-before-a-viewing", "ai-browser-check-laptop-dock-compatibility", "ai-browser-audit-subscriptions-before-cancelling", "playwright-test-spa-history-back-forward", "playwright-api-request-context-econnreset-retries", "ai-browser-build-degree-plan-from-course-catalogs", "ai-browser-build-conference-agenda", "ai-browser-volunteer-opportunity-shortlist", "playwright-test-multiple-roles-permissions", "playwright-stabilize-dynamic-screenshot-assertions", "ai-browser-shortlist-job-postings", "ai-browser-scholarship-eligibility-shortlist", "playwright-dynamic-combobox-option-selection", "browser-agent-diagnose-blocked-clicks", "browser-agent-reveal-and-check-tooltip-help", "ai-browser-meeting-prep-brief", "ai-browser-calendar-timezone-proposal", "ai-browser-tab-access-permissions", "browser-agent-session-expiry-recovery", "browser-agent-network-interruption-recovery", "ai-browser-trip-planning", "ai-browser-expense-report-reconciliation", "ai-browser-job-application-status", "browser-agent-drag-and-drop", "browser-agent-request-mocking-har", "browser-agent-clipboard-read-write", "playwright-geolocation-permission-tests", "playwright-javascript-dialog-hangs", "browser-agent-cookie-consent-choice", "browser-agent-shopping-cart-verification", "chatgpt-atlas-retirement-data-transition", "chatgpt-desktop-browser-vs-comet", "ai-browser-webpage-translation", "browser-agent-wait-for-page-ready", "browser-agent-accessibility-snapshot-vs-screenshot", "gemini-in-chrome-vs-copilot-in-edge", "ai-browser-youtube-summary", "browser-agent-shadow-dom", "browser-agent-date-picker", "browser-agent-scroll-pagination", "comet-vs-dia", "ai-browser-pdf-summary", "browser-agent-human-takeover", "browser-agent-iframes", "browser-agent-tabs-popups", "ai-browser-research-source-verification", "playwright-cli-vs-mcp", "browser-agent-upload-files", "browser-agent-form-submission", "browser-agent-debugging-traces", "browser-use-vs-playwright", "comet-vs-gemini-in-chrome", "browser-agent-prompt-injection", "browser-agent-download-files", "browser-agent-structured-data-extraction", "ai-browser-vs-browser-agent", "playwright-mcp-vs-chrome-devtools-mcp", "playwright-mcp-existing-browser", "chrome-devtools-mcp-existing-browser", "browser-use-existing-browser-session", "ai-browser-compare-products-across-sites", "ai-browser-organize-tabs-by-task", "playwright-rich-text-editor-state-not-updated", "playwright-virtualized-grid-row-actions", "browser-agent-monitor-page-changes-meaningfully", "playwright-test-service-worker-route-visibility", "playwright-await-websocket-ui-update", "playwright-diagnose-strict-mode-matches", "playwright-classify-browser-console-errors", "playwright-handle-page-crash-event", "ai-browser-check-used-car-recalls-by-vin", "ai-browser-verify-contractor-license-before-hire", "playwright-api-request-context-cookie-sharing", "playwright-api-request-context-multipart-upload", "ai-browser-trace-github-issue-to-released-fix", "ai-browser-vs-ai-search-engine", "comet-query-shortcuts", "comet-extension-compatibility", "comet-import-export-vs-sync", "gemini-auto-browse-local-vs-remote", "firefox-ai-controls-chatbot-provider-boundary", "brave-leo-byom-local-vs-hosted", "edge-copilot-page-context-enterprise-dlp", "opera-ai-page-content-permission", "opera-browser-connector-chatgpt-permissions", "dia-skills-create-edit-reuse", "comet-assistant-history-data-controls", "perplexity-comet-google-drive-connector", "comet-linux-browser-vs-local-computer", "gemini-in-chrome-mobile-surfaces", "gemini-chrome-auto-browse-no-action", "gemini-chrome-skills-create-manage", "comet-control-browser-missing", "perplexity-comet-usage-limits", "opera-neon-choose-ai-agent", "edge-copilot-shopping-migration", "edge-copilot-sidebar-migration-message", "gemini-chrome-shared-tabs", "claude-chrome-shortcuts-schedule", "edge-copilot-journeys-controls", "chatgpt-chrome-extension-not-connecting", "claude-chrome-connection-permissions", "manus-preferred-browser-routing", "chrome-on-device-ai-storage-controls", "comet-voice-mode-context-navigation", "notion-agent-web-browsing-access", "dia-ai-content-data-controls", "firefox-ios-reader-ai-summary-controls", "genspark-chrome-extension-page-task-boundary", "safari-iphone-webpage-summary", "ai-browser-task-platform-chooser", "arc-sunset-migration-data-checklist", "tabbit-chat-agent-context-workflow", "opera-neon-mcp-server-setup", "chrome-ai-history-find-visited-page", "chatgpt-chrome-extension-site-permission-choices", "chatgpt-desktop-site-tools-webmcp", "dia-sync-between-devices-checklist", "dia-link-rules-open-links-in-correct-profile", "perplexity-comet-gmail-calendar-assistant-setup", "brave-leo-chat-history-sync-and-cleanup", "brave-leo-multi-tab-context-and-sidebar", "comet-ios-assistant-current-tab-and-tabs", "dia-site-search-shortcuts-troubleshooting", "brave-leo-web-search-vs-ask-brave", "firefox-smart-window-availability", "firefox-smart-window-watch-tasks", "firefox-smart-window-model-choice", "firefox-smart-window-memories-privacy", "claude-chrome-tab-group-cleanup", "gemini-chrome-select-screen-region", "samsung-browser-windows-galaxy-continue-browsing", "edge-copilot-selected-pdf-text", "gemini-chrome-pop-out-chat-history", "gemini-tasks-schedules-pause-resume"]
	},
	{
		id: "chromium-kernel-engineering",
		copy: {
			en: { title: "Chromium & Fingerprint Browser Engineering", description: "Source-level architecture guides covering Chromium builds, rendering fingerprints, Client Hints, CDP detection, TLS/JA4, WebRTC, and profile isolation." },
			"zh-cn": { title: "Chromium 与指纹浏览器内核开发专栏", description: "从源码编译到指纹防泄漏、CDP 自动化检测、TLS/JA4 网络栈与 Profile 隔离的原创工程架构专栏，配套免费实验室实测。" }
		},
		slugs: [
			"build-chromium-from-source-gn-args-guide",
			"chromium-canvas-webgl-fingerprint-source-architecture",
			"chromium-client-hints-navigator-timezone-parity",
			"chrome-devtools-protocol-runtime-enable-detection-architecture",
			"chromium-boringssl-ja3-ja4-webrtc-leak-architecture",
			"chromium-profile-isolation-cookie-encryption-architecture",
			"chromium-source-code-navigation-guide",
			"webgl-unmasked-renderer-angle-swiftshader-guide",
			"chromium-web-worker-service-worker-fingerprint-parity",
			"puppeteer-extra-plugin-stealth-2026-internals",
			"chromium-http2-http3-quic-fingerprint-analysis",
			"chromium-app-bound-encryption-cookie-migration",
			"build-chromium-windows-macos-cross-platform",
			"chromium-audio-context-fingerprint-architecture",
			"chromium-intl-icu-timezone-override-internals",
			"cdp-page-addscripttoevaluateonnewdocument-pitfalls",
			"chromium-webrtc-ice-sdp-proxy-leak-fix",
			"chromium-indexeddb-localstorage-opfs-isolation",
			"fingerprint-chromium-vs-ungoogled-chromium-architecture",
			"camoufox-firefox-antidetect-engine-architecture",
			"mullvad-browser-vs-librewolf-privacy-architecture",
			"patchright-vs-rebrowser-patches-cdp-internals",
			"cef-electron-vs-chromium-fingerprinting-differences",
			"open-source-antidetect-browsers-mcp-landscape-2026",
			"maintain-dual-chromium-kernels-patches",
			"chromium-font-enumeration-os-leak-architecture",
			"chromium-ua-ch-grease-brand-ordering-guide",
			"cdp-network-cookies-extra-headers-best-practices",
			"chromium-doh-dns-prefetch-proxy-leak-architecture",
			"chromium-extension-mv3-profile-loading-architecture",
			"chromium-custom-command-line-flags-guide",
			"chromium-screen-dpr-hardware-concurrency-consistency",
			"chromium-geolocation-media-devices-permission-isolation",
			"undetected-chromedriver-vs-patchright-vs-nodriver-internals",
			"chromium-socks5-http-proxy-auth-tunnel-design",
			"fingerprint-browser-qa-regression-pipeline"
		]
	}
];

export const guideSeriesFor = (slug: string) => guideSeries.find(series => series.slugs.includes(slug));
