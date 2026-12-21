export const OS_FONTS: Record<string, string[]> = {
	windows: [
		"Segoe UI", "Segoe UI Emoji", "Consolas", "Calibri", "Cambria", "Candara", "Corbel",
		"Constantia", "Microsoft YaHei", "Microsoft JhengHei", "SimSun", "SimHei",
		"Malgun Gothic", "Meiryo", "Yu Gothic", "Tahoma", "Verdana", "Arial", "Bahnschrift", "Gabriola"
	],
	macos: [
		"SF Pro Text", "SF Pro Display", "SF Mono", "Helvetica Neue", "PingFang SC", "PingFang TC",
		"Hiragino Sans GB", "Apple Color Emoji", "Menlo", "Monaco", "Geneva", "Optima", "Avenir",
		"Avenir Next", "Baskerville", "Futura", "Gill Sans", "Hoefler Text", "Lucida Grande", "Palatino"
	],
	linux: [
		"Liberation Sans", "Liberation Serif", "Liberation Mono", "DejaVu Sans", "DejaVu Serif",
		"DejaVu Sans Mono", "Ubuntu", "Ubuntu Mono", "Noto Sans", "Noto Serif", "Noto Sans CJK SC",
		"Noto Color Emoji", "Droid Sans", "FreeSans", "Cantarell", "Fira Sans", "Hack", "Inconsolata"
	],
	android: [
		"Roboto", "Roboto Condensed", "Roboto Mono", "Noto Sans", "Noto Serif", "Noto Sans CJK SC",
		"Noto Color Emoji", "Droid Sans Fallback", "SamsungOne", "MiSans", "HarmonyOS Sans"
	],
	ios: [
		"San Francisco", "SF UI Text", "SF Pro Text", "Helvetica Neue", "PingFang SC",
		"Apple Color Emoji", "Courier", "Arial Hebrew", "Geeza Pro", "Thonburi", "Kailasa"
	]
};

export const CHROME_FEATURE_MARKERS: Array<{ minVersion: number; check: () => boolean }> = [
	{ minVersion: 110, check: () => typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("selector(:has(*))") },
	{ minVersion: 112, check: () => typeof CSS !== "undefined" && CSS.supports("color", "oklch(0.5 0.1 180)") },
	{ minVersion: 115, check: () => typeof globalThis !== "undefined" && "ScrollTimeline" in globalThis },
	{ minVersion: 117, check: () => typeof URL !== "undefined" && typeof URL.canParse === "function" },
	{ minVersion: 120, check: () => typeof (Promise as unknown as { withResolvers?: unknown }).withResolvers === "function" },
	{ minVersion: 122, check: () => typeof (Set.prototype as unknown as { union?: unknown }).union === "function" },
	{ minVersion: 125, check: () => typeof CSS !== "undefined" && CSS.supports("anchor-name", "--a") },
	{ minVersion: 128, check: () => typeof Intl !== "undefined" && typeof (Intl as unknown as { DurationFormat?: unknown }).DurationFormat === "function" },
	{ minVersion: 131, check: () => typeof (RegExp as unknown as { escape?: unknown }).escape === "function" || (typeof CSS !== "undefined" && CSS.supports("interpolate-size", "allow-keywords")) }
];

export const COUNTRY_LANGS: Record<string, string[]> = {
	US: ["en"], GB: ["en"], CA: ["en", "fr"], AU: ["en"], NZ: ["en"], IE: ["en"],
	SG: ["en", "zh", "ms", "ta"], HK: ["zh", "en"], TW: ["zh"], CN: ["zh"],
	JP: ["ja"], KR: ["ko"], DE: ["de"], AT: ["de"], CH: ["de", "fr", "it"],
	FR: ["fr"], BE: ["nl", "fr"], NL: ["nl"], ES: ["es"], MX: ["es"], AR: ["es"],
	BR: ["pt"], PT: ["pt"], IT: ["it"], RU: ["ru"], UA: ["uk", "ru"], PL: ["pl"],
	TH: ["th"], VN: ["vi"], ID: ["id"], MY: ["ms", "en", "zh"], PH: ["en", "tl"],
	IN: ["en", "hi"], AE: ["ar", "en"], SA: ["ar"], TR: ["tr"], SE: ["sv"], NO: ["nb", "nn", "no"]
};

export const TZ_COORDS: Record<string, [number, number]> = {
	"Asia/Shanghai": [121.47, 31.23],
	"Asia/Hong_Kong": [114.17, 22.32],
	"Asia/Taipei": [121.56, 25.03],
	"Asia/Tokyo": [139.69, 35.69],
	"Asia/Seoul": [126.98, 37.57],
	"Asia/Singapore": [103.82, 1.35],
	"Asia/Bangkok": [100.5, 13.75],
	"Asia/Dubai": [55.27, 25.2],
	"Europe/London": [-0.12, 51.51],
	"Europe/Berlin": [13.4, 52.52],
	"Europe/Paris": [2.35, 48.86],
	"Europe/Amsterdam": [4.9, 52.37],
	"Europe/Moscow": [37.62, 55.75],
	"America/New_York": [-74.0, 40.71],
	"America/Chicago": [-87.63, 41.88],
	"America/Denver": [-104.99, 39.74],
	"America/Los_Angeles": [-118.24, 34.05],
	"America/Toronto": [-79.38, 43.65],
	"America/Sao_Paulo": [-46.63, -23.55],
	"Australia/Sydney": [151.21, -33.87]
};

export const COUNTRY_COORDS: Record<string, [number, number]> = {
	US: [-98.5, 39.8], CN: [104.1, 35.8], GB: [-2.5, 54.0], DE: [10.4, 51.1],
	FR: [2.2, 46.2], JP: [138.2, 36.2], KR: [127.8, 36.5], SG: [103.8, 1.35],
	HK: [114.2, 22.3], TW: [121.0, 23.7], AU: [133.7, -25.2], CA: [-106.3, 56.1],
	NL: [5.3, 52.1], RU: [95.0, 61.5], BR: [-51.9, -14.2], IN: [78.9, 20.6],
	AE: [54.4, 24.4], TH: [100.9, 15.8], VN: [108.2, 14.0]
};

export const LANG_COORDS: Record<string, [number, number]> = {
	zh: [116.4, 39.9], en: [-77.0, 38.9], ja: [139.7, 35.7], ko: [127.0, 37.5],
	de: [13.4, 52.5], fr: [2.35, 48.85], es: [-3.7, 40.4], pt: [-46.6, -23.5],
	ru: [37.6, 55.7], ar: [46.7, 24.7], th: [100.5, 13.7], vi: [105.8, 21.0]
};

export const SERVICE_AVAILABILITY: Array<{ name: string; blocked: string[] }> = [
	{ name: "ChatGPT", blocked: ["CN", "HK", "RU", "BY", "KP", "IR", "SY", "CU"] },
	{ name: "Claude", blocked: ["CN", "HK", "RU", "BY", "KP", "IR", "SY", "CU"] },
	{ name: "Gemini", blocked: ["CN", "HK", "RU", "BY", "KP", "IR"] },
	{ name: "Netflix", blocked: ["CN", "RU", "KP", "SY"] },
	{ name: "TikTok", blocked: ["CN", "IN", "AF", "KP"] },
	{ name: "Spotify", blocked: ["CN", "KP", "IR", "CU"] }
];
