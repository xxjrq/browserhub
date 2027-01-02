"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, FileCode2, Info, RotateCcw, Shield, ShieldCheck } from "lucide-react";
import { ToolResultCta } from "@/components/lab/tool-result-cta";
import { buttonVariants } from "@/components/ui/button";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";
import type { Locale } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

export type HeaderMode = "auto" | "request" | "response";
export type CheckStatus = "pass" | "warn" | "info" | "missing";
type HeaderCategory = "client-hints" | "identity" | "security" | "cors" | "cookie" | "cache" | "other";
type SampleKey = "req-mismatch" | "res-security" | "req-clean";
type ExportKind = "json" | "md" | "curl";
type ResultTab = "audit" | "table" | "export";

export interface ParsedHeader {
	name: string;
	lowerName: string;
	value: string;
	category: HeaderCategory;
	sensitive: boolean;
}

export interface ParsedMessage {
	kind: "request" | "response";
	startLine?: string;
	statusCode?: number;
	headers: ParsedHeader[];
	duplicateNames: string[];
	invalidLines: string[];
	truncated: boolean;
}

export interface ParityFinding {
	id:
		| "ua_vs_ch_major"
		| "ua_vs_ch_platform"
		| "ua_vs_ch_mobile"
		| "accept_language_parse"
		| "sec_fetch_coherence"
		| "set_cookie_flags";
	status: CheckStatus;
	title: string;
	evidence: string;
	detail: string;
}

export interface SecurityHeaderAuditRow {
	header: string;
	status: "present" | "weak" | "missing";
	observed: string;
	note: string;
}

const MAX_HEADERS = 200;
const MAX_DISPLAY_CHARS = 4096;

const SENSITIVE_NAMES = new Set([
	"authorization",
	"proxy-authorization",
	"cookie",
	"set-cookie",
	"x-api-key",
	"x-auth-token",
	"x-csrf-token"
]);

const SECURITY_HEADERS = new Set([
	"strict-transport-security",
	"content-security-policy",
	"x-content-type-options",
	"x-frame-options",
	"referrer-policy",
	"permissions-policy",
	"cross-origin-opener-policy",
	"cross-origin-resource-policy",
	"cross-origin-embedder-policy"
]);

const PRESERVED_COOKIE_ATTRS = new Set(["path", "domain", "samesite", "httponly", "secure", "max-age", "expires", "partitioned"]);

const SAMPLES: Record<SampleKey, string> = {
	"req-mismatch": [
		"GET /account/settings HTTP/2",
		":authority: example.com",
		":method: GET",
		":path: /account/settings",
		":scheme: https",
		"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
		'Sec-CH-UA: "Not(A:Brand";v="99", "Chromium";v="130", "Google Chrome";v="130"',
		'Sec-CH-UA-Platform: "macOS"',
		"Sec-CH-UA-Mobile: ?1",
		"Accept-Language: en-US,en;q=0.9,es;q=0.7",
		"Sec-Fetch-Site: same-origin",
		"Sec-Fetch-Mode: navigate",
		"Sec-Fetch-Dest: document",
		"Cookie: session_demo=DEMO_MASKED_A1; theme=dark",
		"Authorization: Bearer DEMO_TOKEN_B2"
	].join("\n"),
	"res-security": [
		"HTTP/2 200",
		"content-type: text/html; charset=utf-8",
		"cache-control: private, no-store",
		"strict-transport-security: max-age=31536000; includeSubDomains",
		"x-content-type-options: nosniff",
		"referrer-policy: strict-origin-when-cross-origin",
		"access-control-allow-origin: https://example.com",
		"set-cookie: sid=demo_abc123; Path=/; HttpOnly; SameSite=None",
		"set-cookie: prefs=compact; Path=/; Secure; SameSite=Lax"
	].join("\n"),
	"req-clean": [
		"GET /api/profile HTTP/2",
		"User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
		'Sec-CH-UA: "Not:A-Brand";v="24", "Chromium";v="134", "Google Chrome";v="134"',
		'Sec-CH-UA-Platform: "Windows"',
		"Sec-CH-UA-Mobile: ?0",
		"Accept-Language: en-US,en;q=0.9",
		"Sec-Fetch-Site: same-origin",
		"Sec-Fetch-Mode: cors",
		"Sec-Fetch-Dest: empty",
		"Accept: application/json"
	].join("\n")
};

function classifyHeader(lowerName: string): HeaderCategory {
	if (lowerName.startsWith("sec-ch-ua") || lowerName === "save-data" || lowerName === "dpr" || lowerName === "device-memory") return "client-hints";
	if (lowerName === "user-agent" || lowerName === "accept-language" || lowerName === "from" || lowerName.startsWith("sec-fetch-")) return "identity";
	if (lowerName === "cookie" || lowerName === "set-cookie") return "cookie";
	if (SECURITY_HEADERS.has(lowerName) || lowerName === "report-to" || lowerName === "nel") return "security";
	if (lowerName.startsWith("access-control-") || lowerName === "origin") return "cors";
	if (lowerName === "cache-control" || lowerName === "etag" || lowerName === "expires" || lowerName === "age" || lowerName === "pragma" || lowerName === "vary") return "cache";
	return "other";
}

function truncateDisplay(value: string): string {
	return value.length > MAX_DISPLAY_CHARS ? `${value.slice(0, MAX_DISPLAY_CHARS)}…` : value;
}

export function redactValue(h: ParsedHeader, enabled: boolean): string {
	if (!enabled || !h.sensitive) return h.value;
	if (h.lowerName === "cookie") {
		return h.value
			.split(";")
			.map(part => part.trim())
			.filter(Boolean)
			.map(pair => {
				const eq = pair.indexOf("=");
				return eq === -1 ? "[REDACTED]" : `${pair.slice(0, eq).trim()}=[REDACTED]`;
			})
			.join("; ");
	}
	if (h.lowerName === "set-cookie") {
		const parts = h.value.split(";").map(part => part.trim()).filter(Boolean);
		if (!parts.length) return "[REDACTED]";
		const [first, ...attrs] = parts;
		const eq = first.indexOf("=");
		const redactedFirst = eq === -1 ? "[REDACTED]" : `${first.slice(0, eq).trim()}=[REDACTED]`;
		const keptAttrs = attrs.filter(attr => {
			const attrName = attr.split("=")[0]?.trim().toLowerCase() ?? "";
			return PRESERVED_COOKIE_ATTRS.has(attrName);
		});
		return [redactedFirst, ...keptAttrs].join("; ");
	}
	if (h.lowerName === "authorization" || h.lowerName === "proxy-authorization") {
		const spaceIdx = h.value.trim().indexOf(" ");
		if (spaceIdx > 0) {
			const scheme = h.value.trim().slice(0, spaceIdx);
			return `${scheme} [REDACTED]`;
		}
		return "[REDACTED]";
	}
	return "[REDACTED]";
}

export function parseRawHeaders(raw: string, mode: HeaderMode): ParsedMessage {
	const trimmed = raw.trim();
	const headers: ParsedHeader[] = [];
	const invalidLines: string[] = [];
	const counts = new Map<string, number>();
	let startLine: string | undefined;
	let statusCode: number | undefined;
	let detectedKind: "request" | "response" | null = null;
	let truncated = false;

	const pushHeader = (nameRaw: string, valueRaw: string) => {
		if (headers.length >= MAX_HEADERS) {
			truncated = true;
			return;
		}
		const name = nameRaw.trim();
		const lowerName = name.toLowerCase();
		const value = valueRaw.trim();
		if (!name) return;
		headers.push({
			name,
			lowerName,
			value,
			category: classifyHeader(lowerName),
			sensitive: SENSITIVE_NAMES.has(lowerName)
		});
		counts.set(lowerName, (counts.get(lowerName) ?? 0) + 1);
	};

	if (trimmed.startsWith("{")) {
		try {
			const parsed = JSON.parse(trimmed) as unknown;
			if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
				for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
					if (Array.isArray(v)) {
						for (const item of v) pushHeader(k, String(item ?? ""));
					} else if (v !== undefined && v !== null) {
						pushHeader(k, String(v));
					}
				}
			}
		} catch {
			// Fall back to line-based parsing below.
		}
	}

	if (!headers.length && trimmed) {
		const lines = trimmed.replace(/\r\n/g, "\n").split("\n");
		let sawHeader = false;
		for (const rawLine of lines) {
			let line = rawLine.trim();
			if (!line) {
				if (sawHeader) break;
				continue;
			}
			if (line.startsWith("* ")) continue;
			if (line.startsWith("> ")) {
				line = line.slice(2).trim();
				if (!detectedKind) detectedKind = "request";
			} else if (line.startsWith("< ")) {
				line = line.slice(2).trim();
				if (!detectedKind) detectedKind = "response";
			}
			if (!line) {
				if (sawHeader) break;
				continue;
			}

			const httpRespMatch = line.match(/^HTTP\/[\d.]+\s+(\d{3})(?:\s.*)?$/i);
			if (httpRespMatch && !sawHeader) {
				startLine = line;
				statusCode = Number.parseInt(httpRespMatch[1], 10);
				detectedKind = "response";
				continue;
			}
			const httpReqMatch = line.match(/^(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|CONNECT|TRACE)\s+\S+\s+HTTP\/[\d.]+$/i);
			if (httpReqMatch && !sawHeader) {
				startLine = line;
				detectedKind = "request";
				continue;
			}

			const colonIndex = line.startsWith(":") ? line.indexOf(":", 1) : line.indexOf(":");
			if (colonIndex <= 0) {
				if (sawHeader) break;
				invalidLines.push(line.slice(0, 120));
				continue;
			}
			const name = line.slice(0, colonIndex);
			const value = line.slice(colonIndex + 1);
			if (!/^:?[A-Za-z0-9!#$%&'*+\-.^_`|~]+$/.test(name.trim())) {
				invalidLines.push(line.slice(0, 120));
				continue;
			}
			sawHeader = true;
			pushHeader(name, value);
		}
	}

	let kind: "request" | "response";
	if (mode === "request" || mode === "response") {
		kind = mode;
	} else if (detectedKind) {
		kind = detectedKind;
	} else {
		const hasRespSignal = headers.some(h => SECURITY_HEADERS.has(h.lowerName) || h.lowerName === "set-cookie" || h.lowerName === "content-security-policy");
		const hasReqSignal = headers.some(h => h.lowerName === "user-agent" || h.lowerName.startsWith("sec-ch-ua") || h.lowerName === "cookie" || h.lowerName === "accept-language" || h.lowerName.startsWith("sec-fetch-"));
		kind = hasRespSignal && !hasReqSignal ? "response" : "request";
	}

	const duplicateNames = [...counts.entries()].filter(([, n]) => n > 1).map(([name]) => name);
	return { kind, startLine, statusCode, headers, duplicateNames, invalidLines, truncated };
}

function getHeader(msg: ParsedMessage, name: string): string | undefined {
	return msg.headers.find(h => h.lowerName === name)?.value;
}

function getAllHeaders(msg: ParsedMessage, name: string): string[] {
	return msg.headers.filter(h => h.lowerName === name).map(h => h.value);
}

function inferPlatformFromUa(ua: string): string | null {
	if (/Windows NT/i.test(ua)) return "Windows";
	if (/CrOS/i.test(ua)) return "Chrome OS";
	if (/Android/i.test(ua)) return "Android";
	if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
	if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
	if (/Linux/i.test(ua)) return "Linux";
	return null;
}

function extractChMajor(secChUa: string): { brand: string; major: string } | null {
	const items = [...secChUa.matchAll(/"([^"]+)"\s*;\s*v="([^"]+)"/g)];
	const candidates = items
		.map(m => ({ brand: m[1], major: m[2].split(".")[0] }))
		.filter(item => !/^not[\s_/:()\\-]*a[\s_/:()\\-]*brand$/i.test(item.brand) && !/not.*brand/i.test(item.brand));
	return (
		candidates.find(c => /Google Chrome/i.test(c.brand)) ??
		candidates.find(c => /Microsoft Edge/i.test(c.brand)) ??
		candidates.find(c => /Chromium/i.test(c.brand)) ??
		candidates[0] ??
		null
	);
}

function parseAcceptLanguage(header: string): Array<{ tag: string; q: number }> {
	return header
		.split(",")
		.map(part => {
			const [tagRaw, ...params] = part.trim().split(";");
			const qParam = params.find(p => p.trim().toLowerCase().startsWith("q="));
			const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
			return { tag: tagRaw.trim(), q: Number.isFinite(q) ? q : 1 };
		})
		.filter(item => item.tag)
		.sort((a, b) => b.q - a.q);
}

const UI_COPY: Record<Locale, {
	modeAuto: string;
	modeReq: string;
	modeRes: string;
	sampleMismatch: string;
	sampleSecurity: string;
	sampleClean: string;
	analyze: string;
	clear: string;
	redactLabel: string;
	placeholder: string;
	inputLabel: string;
	kindReq: string;
	kindRes: string;
	summaryKind: string;
	summaryCount: string;
	summaryDup: string;
	summaryWarn: string;
	summarySec: string;
	summaryRedacted: string;
	tabAudit: string;
	tabTable: string;
	tabExport: string;
	parityHeading: string;
	secHeading: string;
	tableHeading: string;
	exportHeading: string;
	filterAll: string;
	colHeader: string;
	colValue: string;
	colCategory: string;
	colStatus: string;
	colNote: string;
	copyJson: string;
	copyMd: string;
	copyCurl: string;
	copied: string;
	emptyPrompt: string;
	privacyNote: string;
	invalidNotice: string;
	truncatedNotice: string;
	dupNotice: string;
	yes: string;
	no: string;
	statusPresent: string;
	statusWeak: string;
	statusMissing: string;
	statusPass: string;
	statusWarn: string;
	statusInfo: string;
	checkUaMajorTitle: string;
	checkUaMajorOk: string;
	checkUaMajorWarn: string;
	checkUaMajorMissing: string;
	checkPlatformTitle: string;
	checkPlatformOk: string;
	checkPlatformWarn: string;
	checkPlatformMissing: string;
	checkMobileTitle: string;
	checkMobileOk: string;
	checkMobileWarn: string;
	checkMobileMissing: string;
	checkLangTitle: string;
	checkLangNote: string;
	checkSecFetchTitle: string;
	checkSecFetchOk: string;
	checkSecFetchWarn: string;
	checkSetCookieTitle: string;
	checkSetCookieOk: string;
	checkSetCookieWarn: string;
	secNotes: Record<string, { weak: string; missing: string; ok: string }>;
}> = {
	"zh-cn": {
		modeAuto: "自动识别",
		modeReq: "请求头",
		modeRes: "响应头",
		sampleMismatch: "示例：UA/CH 冲突",
		sampleSecurity: "示例：响应安全头",
		sampleClean: "示例：Chrome 请求头",
		analyze: "分析",
		clear: "清空",
		redactLabel: "脱敏敏感头（Cookie / Authorization / Set-Cookie / API Key）",
		placeholder: "粘贴标准 HTTP 报文、Chrome DevTools Headers（含 :authority:）、curl -i / -v 输出或扁平 JSON 对象……",
		inputLabel: "原始 HTTP 头部文本",
		kindReq: "请求头 (Request)",
		kindRes: "响应头 (Response)",
		summaryKind: "识别模式",
		summaryCount: "Header 总数",
		summaryDup: "重复头",
		summaryWarn: "一致性/属性警告",
		summarySec: "响应安全头",
		summaryRedacted: "脱敏状态",
		tabAudit: "一致性核查 / 安全清单",
		tabTable: "解析明细表",
		tabExport: "导出 / 复制",
		parityHeading: "跨头一致性与属性事实核查",
		secHeading: "响应安全头核查清单（9 项客观事实）",
		tableHeading: "解析明细表（保留大小写）",
		exportHeading: "一键导出脱敏排错数据",
		filterAll: "全部",
		colHeader: "Header",
		colValue: "值（受脱敏开关控制）",
		colCategory: "分类",
		colStatus: "状态",
		colNote: "客观说明",
		copyJson: "复制脱敏 JSON",
		copyMd: "复制 Markdown 表",
		copyCurl: "复制 curl -H",
		copied: "已复制",
		emptyPrompt: "粘贴原始头部或点击上方示例即可在浏览器本地完成解析。",
		privacyNote: "100% 浏览器本地内存计算，零网络上传，不输出虚构 0–100 风险分。",
		invalidNotice: "已跳过无法识别的非法行",
		truncatedNotice: "已达到单次 200 条解析上限，仅显示前 200 条。",
		dupNotice: "检测到重复 Header",
		yes: "已启用脱敏",
		no: "未脱敏（注意隐私）",
		statusPresent: "已配置",
		statusWeak: "偏弱",
		statusMissing: "缺失",
		statusPass: "一致",
		statusWarn: "注意",
		statusInfo: "提示",
		checkUaMajorTitle: "Chromium 主版本一致性（UA vs Sec-CH-UA）",
		checkUaMajorOk: "User-Agent 与 Sec-CH-UA 主版本一致。",
		checkUaMajorWarn: "UA 与 Sec-CH-UA 主版本不一致，可能源于只改写了单个请求头。",
		checkUaMajorMissing: "缺少 User-Agent 或 Sec-CH-UA，跳过主版本对比。",
		checkPlatformTitle: "操作系统平台一致性（UA vs Sec-CH-UA-Platform）",
		checkPlatformOk: "User-Agent 推断平台与 Sec-CH-UA-Platform 一致。",
		checkPlatformWarn: "UA 与 Sec-CH-UA-Platform 存在平台矛盾，建议核对代理或启动参数。",
		checkPlatformMissing: "缺少 Sec-CH-UA-Platform 或无法从 UA 推断平台。",
		checkMobileTitle: "移动端标识一致性（UA vs Sec-CH-UA-Mobile）",
		checkMobileOk: "移动端标记与 User-Agent 类型一致。",
		checkMobileWarn: "Sec-CH-UA-Mobile 与桌面/移动 User-Agent 明显矛盾。",
		checkMobileMissing: "缺少 Sec-CH-UA-Mobile，仅作为提示记录。",
		checkLangTitle: "Accept-Language 权重解析",
		checkLangNote: "按 q 值降序展示。仅供与本地 navigator.languages 参考对照，差异不代表必然异常。",
		checkSecFetchTitle: "Sec-Fetch-* 语义一致性",
		checkSecFetchOk: "Sec-Fetch-Site / Mode / Dest 组合语义自洽。",
		checkSecFetchWarn: "sec-fetch-mode: navigate 通常应配合 document/iframe 等目标类型。",
		checkSetCookieTitle: "Set-Cookie 安全属性检查",
		checkSetCookieOk: "所有 Set-Cookie 均未发现 SameSite=None 缺 Secure 等高危组合。",
		checkSetCookieWarn: "检测到 SameSite=None 缺少 Secure 或缺失 HttpOnly/Secure 标记。",
		secNotes: {
			"strict-transport-security": { ok: "已启用 HSTS（max-age ≥ 180 天）。", weak: "max-age 小于 180 天或缺少数值。", missing: "未强制 HTTPS HSTS。" },
			"content-security-policy": { ok: "已声明 CSP 策略。", weak: "包含 unsafe-eval 或通配符 default-src *。", missing: "缺少 XSS 防护 CSP。" },
			"x-content-type-options": { ok: "已禁用 MIME 嗅探（nosniff）。", weak: "取值非 nosniff。", missing: "未禁用 MIME 嗅探。" },
			"x-frame-options": { ok: "已限制页面嵌入（或由 CSP frame-ancestors 覆盖）。", weak: "使用了已废弃的 ALLOW-FROM。", missing: "未限制 iframe 嵌入。" },
			"referrer-policy": { ok: "已显式配置 Referrer-Policy。", weak: "策略为 unsafe-url，可能泄露完整路径。", missing: "未显式收敛 Referer。" },
			"permissions-policy": { ok: "已声明浏览器特性权限边界。", weak: "配置值为空。", missing: "未声明 Permissions-Policy。" },
			"cross-origin-opener-policy": { ok: "已启用 COOP 隔离。", weak: "当前为 unsafe-none。", missing: "未启用 COOP 隔离。" },
			"cross-origin-resource-policy": { ok: "已显式声明 CORP。", weak: "配置值为空。", missing: "未显式声明 CORP。" },
			"cross-origin-embedder-policy": { ok: "已启用 COEP 隔离。", weak: "当前为 unsafe-none。", missing: "未启用 COEP。" }
		}
	},
	en: {
		modeAuto: "Auto",
		modeReq: "Request",
		modeRes: "Response",
		sampleMismatch: "Sample: UA/CH mismatch",
		sampleSecurity: "Sample: Response security",
		sampleClean: "Sample: Chrome request",
		analyze: "Analyze",
		clear: "Clear",
		redactLabel: "Redact sensitive headers (Cookie / Authorization / Set-Cookie / API Key)",
		placeholder: "Paste raw HTTP headers, Chrome DevTools dumps (incl. :authority:), curl -i / -v logs, or a flat JSON map…",
		inputLabel: "Raw HTTP header input",
		kindReq: "Request",
		kindRes: "Response",
		summaryKind: "Detected mode",
		summaryCount: "Total headers",
		summaryDup: "Duplicates",
		summaryWarn: "Parity / flag warnings",
		summarySec: "Security headers",
		summaryRedacted: "Redaction",
		tabAudit: "Parity & Security Audit",
		tabTable: "Parsed Table",
		tabExport: "Export / Copy",
		parityHeading: "Cross-Header Parity & Flag Checks",
		secHeading: "Response Security Header Checklist (9 Facts)",
		tableHeading: "Parsed Headers Table (Case Preserved)",
		exportHeading: "Copy Sanitized Output",
		filterAll: "All",
		colHeader: "Header",
		colValue: "Value (respects redaction)",
		colCategory: "Category",
		colStatus: "Status",
		colNote: "Observation",
		copyJson: "Copy JSON",
		copyMd: "Copy Markdown",
		copyCurl: "Copy curl -H",
		copied: "Copied",
		emptyPrompt: "Paste raw headers above or click a sample to parse locally in your browser.",
		privacyNote: "100% browser memory parsing, zero uploads, zero fabricated 0–100 risk scores.",
		invalidNotice: "Skipped unrecognized lines",
		truncatedNotice: "Header cap reached (200). Showing the first 200 parsed headers.",
		dupNotice: "Duplicate headers detected",
		yes: "Enabled",
		no: "Off (careful)",
		statusPresent: "Present",
		statusWeak: "Weak",
		statusMissing: "Missing",
		statusPass: "Pass",
		statusWarn: "Warn",
		statusInfo: "Info",
		checkUaMajorTitle: "Chromium major version parity (UA vs Sec-CH-UA)",
		checkUaMajorOk: "User-Agent and Sec-CH-UA report the same major version.",
		checkUaMajorWarn: "User-Agent and Sec-CH-UA major versions disagree (often caused by overriding only one header).",
		checkUaMajorMissing: "User-Agent or Sec-CH-UA missing; major version check skipped.",
		checkPlatformTitle: "Platform parity (UA vs Sec-CH-UA-Platform)",
		checkPlatformOk: "User-Agent platform matches Sec-CH-UA-Platform.",
		checkPlatformWarn: "User-Agent platform contradicts Sec-CH-UA-Platform.",
		checkPlatformMissing: "Sec-CH-UA-Platform missing or platform not inferred from UA.",
		checkMobileTitle: "Mobile hint parity (UA vs Sec-CH-UA-Mobile)",
		checkMobileOk: "Sec-CH-UA-Mobile aligns with the User-Agent string.",
		checkMobileWarn: "Sec-CH-UA-Mobile contradicts a desktop/mobile User-Agent string.",
		checkMobileMissing: "Sec-CH-UA-Mobile not present; informational only.",
		checkLangTitle: "Accept-Language q-value weights",
		checkLangNote: "Sorted by descending q-value. Local navigator.languages is shown only as a reference.",
		checkSecFetchTitle: "Sec-Fetch-* coherence",
		checkSecFetchOk: "Sec-Fetch-Site / Mode / Dest values are mutually consistent.",
		checkSecFetchWarn: "sec-fetch-mode: navigate typically pairs with document, iframe, frame, embed, or object.",
		checkSetCookieTitle: "Set-Cookie security flags",
		checkSetCookieOk: "No SameSite=None without Secure or missing key flags detected.",
		checkSetCookieWarn: "Found SameSite=None missing Secure or cookies missing Secure/HttpOnly flags.",
		secNotes: {
			"strict-transport-security": { ok: "HSTS present (max-age >= 180 days).", weak: "max-age is below 180 days or missing.", missing: "HSTS header not sent." },
			"content-security-policy": { ok: "Content-Security-Policy declared.", weak: "Contains unsafe-eval or wildcard default-src *.", missing: "Missing XSS protection CSP." },
			"x-content-type-options": { ok: "MIME sniffing disabled (nosniff).", weak: "Value is not nosniff.", missing: "MIME sniffing not disabled." },
			"x-frame-options": { ok: "Framing restricted (or covered by CSP frame-ancestors).", weak: "Uses deprecated ALLOW-FROM.", missing: "No clickjacking framing limit." },
			"referrer-policy": { ok: "Explicit Referrer-Policy set.", weak: "unsafe-url may leak full path strings.", missing: "Referrer-Policy omitted." },
			"permissions-policy": { ok: "Permissions-Policy declared.", weak: "Header value is empty.", missing: "Permissions-Policy omitted." },
			"cross-origin-opener-policy": { ok: "COOP isolation enabled.", weak: "Set to unsafe-none.", missing: "COOP header omitted." },
			"cross-origin-resource-policy": { ok: "CORP policy declared.", weak: "Header value is empty.", missing: "CORP header omitted." },
			"cross-origin-embedder-policy": { ok: "COEP isolation enabled.", weak: "Set to unsafe-none.", missing: "COEP header omitted." }
		}
	},
	ja: {
		modeAuto: "自動判定",
		modeReq: "リクエスト",
		modeRes: "レスポンス",
		sampleMismatch: "例：UA/CH 不一致",
		sampleSecurity: "例：セキュリティヘッダー",
		sampleClean: "例：Chrome リクエスト",
		analyze: "解析",
		clear: "クリア",
		redactLabel: "機密ヘッダーを自動マスク（Cookie / Authorization / Set-Cookie / API Key）",
		placeholder: "HTTP生電文、Chrome DevTools、curl -i / -v、または JSON を貼り付け…",
		inputLabel: "HTTPヘッダー入力",
		kindReq: "リクエスト",
		kindRes: "レスポンス",
		summaryKind: "判定モード",
		summaryCount: "ヘッダー数",
		summaryDup: "重複",
		summaryWarn: "警告件数",
		summarySec: "セキュリティ",
		summaryRedacted: "マスク",
		tabAudit: "整合性・セキュリティ",
		tabTable: "解析テーブル",
		tabExport: "エクスポート",
		parityHeading: "ヘッダー間整合性と属性チェック",
		secHeading: "レスポンス セキュリティヘッダー（9項目）",
		tableHeading: "解析済みヘッダー一覧",
		exportHeading: "マスク済み出力をコピー",
		filterAll: "すべて",
		colHeader: "Header",
		colValue: "値（マスク反映）",
		colCategory: "分類",
		colStatus: "状態",
		colNote: "説明",
		copyJson: "JSON コピー",
		copyMd: "Markdown コピー",
		copyCurl: "curl -H コピー",
		copied: "コピー済",
		emptyPrompt: "ヘッダーを貼り付けるか上のサンプルをクリックしてください。",
		privacyNote: "100% ブラウザ内メモリ処理・外部送信ゼロ・虚偽スコアなし。",
		invalidNotice: "スキップした不正行",
		truncatedNotice: "200件の上限に達したため先頭200件を表示します。",
		dupNotice: "重複ヘッダーを検出",
		yes: "有効",
		no: "無効",
		statusPresent: "設定済",
		statusWeak: "弱",
		statusMissing: "不足",
		statusPass: "一致",
		statusWarn: "注意",
		statusInfo: "情報",
		checkUaMajorTitle: "Chromium メジャーバージョン整合性",
		checkUaMajorOk: "User-Agent と Sec-CH-UA のバージョンが一致しています。",
		checkUaMajorWarn: "UA と Sec-CH-UA のバージョンが矛盾しています。",
		checkUaMajorMissing: "いずれかが未送信のため比較をスキップしました。",
		checkPlatformTitle: "OS プラットフォーム整合性",
		checkPlatformOk: "UA と Sec-CH-UA-Platform が一致しています。",
		checkPlatformWarn: "UA と Sec-CH-UA-Platform が矛盾しています。",
		checkPlatformMissing: "Sec-CH-UA-Platform がありません。",
		checkMobileTitle: "モバイルフラグ整合性",
		checkMobileOk: "Sec-CH-UA-Mobile と UA が整合しています。",
		checkMobileWarn: "Sec-CH-UA-Mobile と UA が矛盾しています。",
		checkMobileMissing: "Sec-CH-UA-Mobile がありません。",
		checkLangTitle: "Accept-Language の q値解析",
		checkLangNote: "q値降順で表示。ローカル navigator.languages は参考値です。",
		checkSecFetchTitle: "Sec-Fetch-* 整合性",
		checkSecFetchOk: "Sec-Fetch-* の組み合わせは妥当です。",
		checkSecFetchWarn: "navigate モードには document/iframe 等の宛先が一般的です。",
		checkSetCookieTitle: "Set-Cookie セキュリティ属性",
		checkSetCookieOk: "SameSite=None の Secure 欠落などは見つかりませんでした。",
		checkSetCookieWarn: "SameSite=None に Secure がないか主要属性が不足しています。",
		secNotes: {
			"strict-transport-security": { ok: "HSTS 有効（180日以上）。", weak: "max-age が180日未満です。", missing: "HSTS が未設定です。" },
			"content-security-policy": { ok: "CSP 設定済。", weak: "unsafe-eval または default-src * を含みます。", missing: "CSP が未設定です。" },
			"x-content-type-options": { ok: "nosniff 設定済。", weak: "nosniff 以外の値です。", missing: "未設定です。" },
			"x-frame-options": { ok: "埋め込み制限済。", weak: "非推奨の ALLOW-FROM です。", missing: "未設定です。" },
			"referrer-policy": { ok: "設定済。", weak: "unsafe-url は要注意です。", missing: "未設定です。" },
			"permissions-policy": { ok: "設定済。", weak: "値が空です。", missing: "未設定です。" },
			"cross-origin-opener-policy": { ok: "COOP 有効。", weak: "unsafe-none です。", missing: "未設定です。" },
			"cross-origin-resource-policy": { ok: "CORP 有効。", weak: "値が空です。", missing: "未設定です。" },
			"cross-origin-embedder-policy": { ok: "COEP 有効。", weak: "unsafe-none です。", missing: "未設定です。" }
		}
	},
	ko: {
		modeAuto: "자동",
		modeReq: "요청",
		modeRes: "응답",
		sampleMismatch: "예시: UA/CH 불일치",
		sampleSecurity: "예시: 보안 헤더",
		sampleClean: "예시: Chrome 요청",
		analyze: "분석",
		clear: "지우기",
		redactLabel: "민감 헤더 자동 마스킹 (Cookie / Authorization / Set-Cookie / API Key)",
		placeholder: "HTTP 원본, Chrome DevTools, curl -i / -v 또는 JSON을 붙여넣으세요…",
		inputLabel: "원본 HTTP 헤더",
		kindReq: "요청",
		kindRes: "응답",
		summaryKind: "감지 모드",
		summaryCount: "총 헤더",
		summaryDup: "중복",
		summaryWarn: "경고",
		summarySec: "보안 헤더",
		summaryRedacted: "마스킹",
		tabAudit: "일관성 및 보안 점검",
		tabTable: "파싱 표",
		tabExport: "내보내기",
		parityHeading: "헤더 간 일관성 및 속성 점검",
		secHeading: "응답 보안 헤더 점검표 (9개 항목)",
		tableHeading: "파싱된 헤더 목록",
		exportHeading: "마스킹 결과 복사",
		filterAll: "전체",
		colHeader: "Header",
		colValue: "값 (마스킹 반영)",
		colCategory: "분류",
		colStatus: "상태",
		colNote: "설명",
		copyJson: "JSON 복사",
		copyMd: "Markdown 복사",
		copyCurl: "curl -H 복사",
		copied: "복사됨",
		emptyPrompt: "헤더를 붙여넣거나 위 예시를 클릭해 바로 분석하세요.",
		privacyNote: "100% 브라우저 메모리 처리 · 서버 업로드 없음 · 임의 점수 없음.",
		invalidNotice: "건너뛴 줄",
		truncatedNotice: "최대 200개까지만 표시합니다.",
		dupNotice: "중복 헤더 감지",
		yes: "켜짐",
		no: "꺼짐",
		statusPresent: "설정됨",
		statusWeak: "약함",
		statusMissing: "누락",
		statusPass: "일치",
		statusWarn: "주의",
		statusInfo: "정보",
		checkUaMajorTitle: "Chromium 메이저 버전 일치",
		checkUaMajorOk: "User-Agent와 Sec-CH-UA 버전이 일치합니다.",
		checkUaMajorWarn: "UA와 Sec-CH-UA 버전이 불일치합니다.",
		checkUaMajorMissing: "헤더 누락으로 비교를 건너뛰었습니다.",
		checkPlatformTitle: "운영체제 플랫폼 일치",
		checkPlatformOk: "UA와 Sec-CH-UA-Platform이 일치합니다.",
		checkPlatformWarn: "UA와 Sec-CH-UA-Platform이 모순됩니다.",
		checkPlatformMissing: "Sec-CH-UA-Platform 헤더가 없습니다.",
		checkMobileTitle: "모바일 플래그 일치",
		checkMobileOk: "Sec-CH-UA-Mobile과 UA가 일치합니다.",
		checkMobileWarn: "Sec-CH-UA-Mobile과 UA가 모순됩니다.",
		checkMobileMissing: "Sec-CH-UA-Mobile 헤더가 없습니다.",
		checkLangTitle: "Accept-Language 가중치 파싱",
		checkLangNote: "q 값 내림차순 정렬. 로컬 navigator.languages는 참고용입니다.",
		checkSecFetchTitle: "Sec-Fetch-* 일관성",
		checkSecFetchOk: "Sec-Fetch-* 조합이 일관적입니다.",
		checkSecFetchWarn: "navigate 모드는 일반적으로 document/iframe 대상과 함께 사용됩니다.",
		checkSetCookieTitle: "Set-Cookie 보안 속성",
		checkSetCookieOk: "SameSite=None 누락 문제가 발견되지 않았습니다.",
		checkSetCookieWarn: "SameSite=None에 Secure가 빠졌거나 주요 속성이 부족합니다.",
		secNotes: {
			"strict-transport-security": { ok: "HSTS 활성화 (180일 이상).", weak: "max-age가 180일 미만입니다.", missing: "HSTS 누락." },
			"content-security-policy": { ok: "CSP 선언됨.", weak: "unsafe-eval 또는 default-src * 포함.", missing: "CSP 누락." },
			"x-content-type-options": { ok: "nosniff 설정됨.", weak: "nosniff가 아닙니다.", missing: "누락됨." },
			"x-frame-options": { ok: "임베드 제한됨.", weak: "사용 중단된 ALLOW-FROM.", missing: "누락됨." },
			"referrer-policy": { ok: "명시적 설정됨.", weak: "unsafe-url 주의.", missing: "누락됨." },
			"permissions-policy": { ok: "선언됨.", weak: "값이 비어 있음.", missing: "누락됨." },
			"cross-origin-opener-policy": { ok: "COOP 활성화.", weak: "unsafe-none.", missing: "누락됨." },
			"cross-origin-resource-policy": { ok: "CORP 선언됨.", weak: "값이 비어 있음.", missing: "누락됨." },
			"cross-origin-embedder-policy": { ok: "COEP 활성화.", weak: "unsafe-none.", missing: "누락됨." }
		}
	},
	es: {
		modeAuto: "Auto",
		modeReq: "Petición",
		modeRes: "Respuesta",
		sampleMismatch: "Ejemplo: fallo UA/CH",
		sampleSecurity: "Ejemplo: seguridad HTTP",
		sampleClean: "Ejemplo: Chrome limpio",
		analyze: "Analizar",
		clear: "Limpiar",
		redactLabel: "Ocultar cabeceras sensibles (Cookie / Authorization / Set-Cookie / API Key)",
		placeholder: "Pega cabeceras HTTP, copias de DevTools, logs curl -i / -v o un objeto JSON…",
		inputLabel: "Entrada de cabeceras HTTP",
		kindReq: "Petición",
		kindRes: "Respuesta",
		summaryKind: "Modo",
		summaryCount: "Cabeceras",
		summaryDup: "Duplicadas",
		summaryWarn: "Alertas",
		summarySec: "Seguridad",
		summaryRedacted: "Redacción",
		tabAudit: "Paridad y seguridad",
		tabTable: "Tabla",
		tabExport: "Exportar",
		parityHeading: "Comprobaciones de paridad y banderas",
		secHeading: "Lista de 9 cabeceras de seguridad",
		tableHeading: "Tabla de cabeceras analizadas",
		exportHeading: "Copiar salida redactada",
		filterAll: "Todas",
		colHeader: "Header",
		colValue: "Valor (redactado si aplica)",
		colCategory: "Categoría",
		colStatus: "Estado",
		colNote: "Observación",
		copyJson: "Copiar JSON",
		copyMd: "Copiar Markdown",
		copyCurl: "Copiar curl -H",
		copied: "Copiado",
		emptyPrompt: "Pega cabeceras arriba o elige un ejemplo para analizar localmente.",
		privacyNote: "100% memoria local del navegador, cero envíos, sin puntuaciones inventadas.",
		invalidNotice: "Líneas no reconocidas omitidas",
		truncatedNotice: "Límite de 200 cabeceras alcanzado.",
		dupNotice: "Cabeceras duplicadas detectadas",
		yes: "Activa",
		no: "Desactivada",
		statusPresent: "Presente",
		statusWeak: "Débil",
		statusMissing: "Ausente",
		statusPass: "OK",
		statusWarn: "Alerta",
		statusInfo: "Info",
		checkUaMajorTitle: "Paridad de versión principal Chromium",
		checkUaMajorOk: "User-Agent y Sec-CH-UA coinciden en versión principal.",
		checkUaMajorWarn: "User-Agent y Sec-CH-UA no coinciden en versión principal.",
		checkUaMajorMissing: "Falta User-Agent o Sec-CH-UA.",
		checkPlatformTitle: "Paridad de plataforma",
		checkPlatformOk: "UA y Sec-CH-UA-Platform coinciden.",
		checkPlatformWarn: "UA y Sec-CH-UA-Platform se contradicen.",
		checkPlatformMissing: "Falta Sec-CH-UA-Platform.",
		checkMobileTitle: "Paridad móvil",
		checkMobileOk: "Sec-CH-UA-Mobile concuerda con UA.",
		checkMobileWarn: "Sec-CH-UA-Mobile contradice el tipo de UA.",
		checkMobileMissing: "Sec-CH-UA-Mobile no está presente.",
		checkLangTitle: "Pesos de Accept-Language",
		checkLangNote: "Ordenado por q descendente. navigator.languages es solo referencia local.",
		checkSecFetchTitle: "Coherencia Sec-Fetch-*",
		checkSecFetchOk: "Valores Sec-Fetch-* coherentes.",
		checkSecFetchWarn: "navigate suele combinarse con document o iframe.",
		checkSetCookieTitle: "Banderas de Set-Cookie",
		checkSetCookieOk: "No se encontró SameSite=None sin Secure.",
		checkSetCookieWarn: "Hay SameSite=None sin Secure o faltan atributos clave.",
		secNotes: {
			"strict-transport-security": { ok: "HSTS presente (>= 180 días).", weak: "max-age < 180 días.", missing: "HSTS ausente." },
			"content-security-policy": { ok: "CSP declarado.", weak: "Contiene unsafe-eval o default-src *.", missing: "CSP ausente." },
			"x-content-type-options": { ok: "nosniff activo.", weak: "Valor distinto a nosniff.", missing: "Ausente." },
			"x-frame-options": { ok: "Incrustación limitada.", weak: "ALLOW-FROM obsoleto.", missing: "Ausente." },
			"referrer-policy": { ok: "Política explícita.", weak: "unsafe-url riesgoso.", missing: "Ausente." },
			"permissions-policy": { ok: "Declarado.", weak: "Vacío.", missing: "Ausente." },
			"cross-origin-opener-policy": { ok: "COOP activo.", weak: "unsafe-none.", missing: "Ausente." },
			"cross-origin-resource-policy": { ok: "CORP activo.", weak: "Vacío.", missing: "Ausente." },
			"cross-origin-embedder-policy": { ok: "COEP activo.", weak: "unsafe-none.", missing: "Ausente." }
		}
	},
	pt: {
		modeAuto: "Auto",
		modeReq: "Requisição",
		modeRes: "Resposta",
		sampleMismatch: "Exemplo: conflito UA/CH",
		sampleSecurity: "Exemplo: segurança HTTP",
		sampleClean: "Exemplo: Chrome limpo",
		analyze: "Analisar",
		clear: "Limpar",
		redactLabel: "Ocultar cabeçalhos sensíveis (Cookie / Authorization / Set-Cookie / API Key)",
		placeholder: "Cole cabeçalhos HTTP, DevTools, logs curl -i / -v ou JSON simples…",
		inputLabel: "Entrada de cabeçalhos HTTP",
		kindReq: "Requisição",
		kindRes: "Resposta",
		summaryKind: "Modo",
		summaryCount: "Cabeçalhos",
		summaryDup: "Duplicados",
		summaryWarn: "Alertas",
		summarySec: "Segurança",
		summaryRedacted: "Mascaramento",
		tabAudit: "Paridade e segurança",
		tabTable: "Tabela",
		tabExport: "Exportar",
		parityHeading: "Verificações de paridade e flags",
		secHeading: "Checklist de 9 cabeçalhos de segurança",
		tableHeading: "Tabela de cabeçalhos analisados",
		exportHeading: "Copiar saída sanitizada",
		filterAll: "Todos",
		colHeader: "Header",
		colValue: "Valor (mascarado)",
		colCategory: "Categoria",
		colStatus: "Status",
		colNote: "Observação",
		copyJson: "Copiar JSON",
		copyMd: "Copiar Markdown",
		copyCurl: "Copiar curl -H",
		copied: "Copiado",
		emptyPrompt: "Cole cabeçalhos acima ou escolha um exemplo para analisar localmente.",
		privacyNote: "100% local no navegador, sem upload e sem score falso.",
		invalidNotice: "Linhas ignoradas",
		truncatedNotice: "Limite de 200 cabeçalhos atingido.",
		dupNotice: "Cabeçalhos duplicados",
		yes: "Ativo",
		no: "Desativado",
		statusPresent: "Presente",
		statusWeak: "Fraco",
		statusMissing: "Ausente",
		statusPass: "OK",
		statusWarn: "Alerta",
		statusInfo: "Info",
		checkUaMajorTitle: "Paridade de versão Chromium",
		checkUaMajorOk: "User-Agent e Sec-CH-UA coincidem.",
		checkUaMajorWarn: "User-Agent e Sec-CH-UA divergem na versão principal.",
		checkUaMajorMissing: "User-Agent ou Sec-CH-UA ausente.",
		checkPlatformTitle: "Paridade de plataforma",
		checkPlatformOk: "UA e Sec-CH-UA-Platform coincidem.",
		checkPlatformWarn: "UA e Sec-CH-UA-Platform se contradizem.",
		checkPlatformMissing: "Sec-CH-UA-Platform ausente.",
		checkMobileTitle: "Paridade mobile",
		checkMobileOk: "Sec-CH-UA-Mobile alinhado ao UA.",
		checkMobileWarn: "Sec-CH-UA-Mobile contradiz o UA.",
		checkMobileMissing: "Sec-CH-UA-Mobile ausente.",
		checkLangTitle: "Pesos de Accept-Language",
		checkLangNote: "Ordenado por q decrescente. navigator.languages é apenas referência.",
		checkSecFetchTitle: "Coerência Sec-Fetch-*",
		checkSecFetchOk: "Valores Sec-Fetch-* coerentes.",
		checkSecFetchWarn: "navigate costuma usar document ou iframe.",
		checkSetCookieTitle: "Flags de Set-Cookie",
		checkSetCookieOk: "Nenhum SameSite=None sem Secure encontrado.",
		checkSetCookieWarn: "Há SameSite=None sem Secure ou faltam flags.",
		secNotes: {
			"strict-transport-security": { ok: "HSTS ativo (>= 180 dias).", weak: "max-age < 180 dias.", missing: "HSTS ausente." },
			"content-security-policy": { ok: "CSP presente.", weak: "Contém unsafe-eval ou default-src *.", missing: "CSP ausente." },
			"x-content-type-options": { ok: "nosniff ativo.", weak: "Diferente de nosniff.", missing: "Ausente." },
			"x-frame-options": { ok: "Embed limitado.", weak: "ALLOW-FROM obsoleto.", missing: "Ausente." },
			"referrer-policy": { ok: "Definido.", weak: "unsafe-url.", missing: "Ausente." },
			"permissions-policy": { ok: "Definido.", weak: "Vazio.", missing: "Ausente." },
			"cross-origin-opener-policy": { ok: "COOP ativo.", weak: "unsafe-none.", missing: "Ausente." },
			"cross-origin-resource-policy": { ok: "CORP ativo.", weak: "Vazio.", missing: "Ausente." },
			"cross-origin-embedder-policy": { ok: "COEP ativo.", weak: "unsafe-none.", missing: "Ausente." }
		}
	},
	ru: {
		modeAuto: "Авто",
		modeReq: "Запрос",
		modeRes: "Ответ",
		sampleMismatch: "Пример: конфликт UA/CH",
		sampleSecurity: "Пример: безопасность",
		sampleClean: "Пример: Chrome запрос",
		analyze: "Анализ",
		clear: "Очистить",
		redactLabel: "Маскировать секреты (Cookie / Authorization / Set-Cookie / API Key)",
		placeholder: "Вставьте сырые HTTP-заголовки, DevTools, curl -i / -v или плоский JSON…",
		inputLabel: "Ввод HTTP-заголовков",
		kindReq: "Запрос",
		kindRes: "Ответ",
		summaryKind: "Режим",
		summaryCount: "Всего",
		summaryDup: "Дубли",
		summaryWarn: "Предупреждения",
		summarySec: "Защита",
		summaryRedacted: "Маскировка",
		tabAudit: "Согласованность и защита",
		tabTable: "Таблица",
		tabExport: "Экспорт",
		parityHeading: "Проверка согласованности и флагов",
		secHeading: "Список из 9 заголовков безопасности",
		tableHeading: "Разобранные заголовки",
		exportHeading: "Копировать очищенный вывод",
		filterAll: "Все",
		colHeader: "Header",
		colValue: "Значение (с маскировкой)",
		colCategory: "Категория",
		colStatus: "Статус",
		colNote: "Пояснение",
		copyJson: "Копировать JSON",
		copyMd: "Копировать Markdown",
		copyCurl: "Копировать curl -H",
		copied: "Скопировано",
		emptyPrompt: "Вставьте заголовки выше или выберите пример для локального анализа.",
		privacyNote: "100% локально в браузере, без отправки и выдуманных оценок.",
		invalidNotice: "Пропущенные строки",
		truncatedNotice: "Достигнут лимит 200 заголовков.",
		dupNotice: "Найдены дублирующиеся заголовки",
		yes: "Вкл",
		no: "Выкл",
		statusPresent: "Есть",
		statusWeak: "Слабо",
		statusMissing: "Нет",
		statusPass: "Ок",
		statusWarn: "Внимание",
		statusInfo: "Инфо",
		checkUaMajorTitle: "Совпадение версии Chromium",
		checkUaMajorOk: "User-Agent и Sec-CH-UA совпадают.",
		checkUaMajorWarn: "Версии User-Agent и Sec-CH-UA расходятся.",
		checkUaMajorMissing: "Отсутствует User-Agent или Sec-CH-UA.",
		checkPlatformTitle: "Совпадение платформы",
		checkPlatformOk: "UA и Sec-CH-UA-Platform совпадают.",
		checkPlatformWarn: "UA и Sec-CH-UA-Platform противоречат друг другу.",
		checkPlatformMissing: "Нет Sec-CH-UA-Platform.",
		checkMobileTitle: "Совпадение флага mobile",
		checkMobileOk: "Sec-CH-UA-Mobile соответствует UA.",
		checkMobileWarn: "Sec-CH-UA-Mobile противоречит UA.",
		checkMobileMissing: "Нет Sec-CH-UA-Mobile.",
		checkLangTitle: "Веса Accept-Language",
		checkLangNote: "Сортировка по убыванию q. navigator.languages приведён только для справки.",
		checkSecFetchTitle: "Согласованность Sec-Fetch-*",
		checkSecFetchOk: "Значения Sec-Fetch-* согласованы.",
		checkSecFetchWarn: "navigate обычно сочетается с document или iframe.",
		checkSetCookieTitle: "Флаги Set-Cookie",
		checkSetCookieOk: "Не найдено SameSite=None без Secure.",
		checkSetCookieWarn: "Обнаружен SameSite=None без Secure или не хватает флагов.",
		secNotes: {
			"strict-transport-security": { ok: "HSTS включён (>= 180 дн).", weak: "max-age < 180 дн.", missing: "HSTS отсутствует." },
			"content-security-policy": { ok: "CSP задан.", weak: "Есть unsafe-eval или default-src *.", missing: "CSP отсутствует." },
			"x-content-type-options": { ok: "nosniff активен.", weak: "Не nosniff.", missing: "Отсутствует." },
			"x-frame-options": { ok: "Встраивание ограничено.", weak: "Устаревший ALLOW-FROM.", missing: "Отсутствует." },
			"referrer-policy": { ok: "Задан.", weak: "unsafe-url.", missing: "Отсутствует." },
			"permissions-policy": { ok: "Задан.", weak: "Пустое значение.", missing: "Отсутствует." },
			"cross-origin-opener-policy": { ok: "COOP включён.", weak: "unsafe-none.", missing: "Отсутствует." },
			"cross-origin-resource-policy": { ok: "CORP задан.", weak: "Пустое значение.", missing: "Отсутствует." },
			"cross-origin-embedder-policy": { ok: "COEP включён.", weak: "unsafe-none.", missing: "Отсутствует." }
		}
	}
};

function computeParity(msg: ParsedMessage, ui: (typeof UI_COPY)[Locale]): ParityFinding[] {
	const findings: ParityFinding[] = [];
	const ua = getHeader(msg, "user-agent");
	const secChUa = getHeader(msg, "sec-ch-ua");
	const secChPlatform = getHeader(msg, "sec-ch-ua-platform")?.replace(/^"|"$/g, "").trim();
	const secChMobile = getHeader(msg, "sec-ch-ua-mobile")?.trim();
	const acceptLang = getHeader(msg, "accept-language");
	const sfSite = getHeader(msg, "sec-fetch-site")?.trim().toLowerCase();
	const sfMode = getHeader(msg, "sec-fetch-mode")?.trim().toLowerCase();
	const sfDest = getHeader(msg, "sec-fetch-dest")?.trim().toLowerCase();
	const setCookies = getAllHeaders(msg, "set-cookie");

	if (msg.kind === "request" || ua || secChUa) {
		const uaMajor = ua?.match(/(?:Chrome|Chromium|Edg)\/(\d+)/i)?.[1];
		const ch = secChUa ? extractChMajor(secChUa) : null;
		if (uaMajor && ch) {
			const ok = uaMajor === ch.major;
			findings.push({
				id: "ua_vs_ch_major",
				status: ok ? "pass" : "warn",
				title: ui.checkUaMajorTitle,
				evidence: `UA ${uaMajor} vs ${ch.brand} ${ch.major}`,
				detail: ok ? ui.checkUaMajorOk : ui.checkUaMajorWarn
			});
		} else {
			findings.push({
				id: "ua_vs_ch_major",
				status: "info",
				title: ui.checkUaMajorTitle,
				evidence: `UA=${uaMajor ?? "—"} / Sec-CH-UA=${ch?.major ?? "—"}`,
				detail: ui.checkUaMajorMissing
			});
		}

		const uaPlatform = ua ? inferPlatformFromUa(ua) : null;
		if (uaPlatform && secChPlatform) {
			const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");
			const ok = norm(uaPlatform) === norm(secChPlatform);
			findings.push({
				id: "ua_vs_ch_platform",
				status: ok ? "pass" : "warn",
				title: ui.checkPlatformTitle,
				evidence: `UA=${uaPlatform} vs Sec-CH-UA-Platform=${secChPlatform}`,
				detail: ok ? ui.checkPlatformOk : ui.checkPlatformWarn
			});
		} else {
			findings.push({
				id: "ua_vs_ch_platform",
				status: "info",
				title: ui.checkPlatformTitle,
				evidence: `UA=${uaPlatform ?? "—"} / Platform=${secChPlatform ?? "—"}`,
				detail: ui.checkPlatformMissing
			});
		}

		if (ua && secChMobile) {
			const uaMobile = /\bMobile\b/i.test(ua);
			const uaDesktopOs = /Windows NT|Macintosh|CrOS/i.test(ua) && !/Android|iPhone|iPod/i.test(ua);
			const chMobile = secChMobile === "?1";
			const contradiction = (chMobile && uaDesktopOs) || (!chMobile && uaMobile && /iPhone|Android/i.test(ua));
			findings.push({
				id: "ua_vs_ch_mobile",
				status: contradiction ? "warn" : "pass",
				title: ui.checkMobileTitle,
				evidence: `Sec-CH-UA-Mobile=${secChMobile} / UA Mobile=${uaMobile ? "yes" : "no"}`,
				detail: contradiction ? ui.checkMobileWarn : ui.checkMobileOk
			});
		} else {
			findings.push({
				id: "ua_vs_ch_mobile",
				status: "info",
				title: ui.checkMobileTitle,
				evidence: `Sec-CH-UA-Mobile=${secChMobile ?? "—"}`,
				detail: ui.checkMobileMissing
			});
		}

		if (acceptLang) {
			const parsed = parseAcceptLanguage(acceptLang);
			findings.push({
				id: "accept_language_parse",
				status: "info",
				title: ui.checkLangTitle,
				evidence: parsed.map(p => `${p.tag} (q=${p.q})`).join(", "),
				detail: ui.checkLangNote
			});
		}

		if (sfSite || sfMode || sfDest) {
			const badNav = sfMode === "navigate" && Boolean(sfDest) && !["document", "iframe", "frame", "embed", "object"].includes(sfDest ?? "");
			findings.push({
				id: "sec_fetch_coherence",
				status: badNav ? "warn" : "pass",
				title: ui.checkSecFetchTitle,
				evidence: `site=${sfSite ?? "—"}, mode=${sfMode ?? "—"}, dest=${sfDest ?? "—"}`,
				detail: badNav ? ui.checkSecFetchWarn : ui.checkSecFetchOk
			});
		}
	}

	if (setCookies.length > 0) {
		const issues: string[] = [];
		for (const rawCookie of setCookies) {
			const parts = rawCookie.split(";").map(p => p.trim()).filter(Boolean);
			const cookieName = parts[0]?.split("=")[0]?.trim() || "cookie";
			const lowerAttrs = parts.slice(1).map(p => p.toLowerCase());
			const hasSecure = lowerAttrs.some(a => a === "secure");
			const hasHttpOnly = lowerAttrs.some(a => a === "httponly");
			const sameSite = lowerAttrs.find(a => a.startsWith("samesite="))?.split("=")[1] ?? "";
			if (sameSite === "none" && !hasSecure) {
				issues.push(`${cookieName}: SameSite=None without Secure`);
			} else if (!hasSecure || !hasHttpOnly || !sameSite) {
				const missing = [
					!hasSecure ? "Secure" : "",
					!hasHttpOnly ? "HttpOnly" : "",
					!sameSite ? "SameSite" : ""
				].filter(Boolean);
				issues.push(`${cookieName}: missing ${missing.join("/")}`);
			}
		}
		findings.push({
			id: "set_cookie_flags",
			status: issues.length ? "warn" : "pass",
			title: ui.checkSetCookieTitle,
			evidence: issues.length ? issues.join(" | ") : `${setCookies.length} Set-Cookie OK`,
			detail: issues.length ? ui.checkSetCookieWarn : ui.checkSetCookieOk
		});
	}

	return findings;
}

function computeSecurityAudit(msg: ParsedMessage, ui: (typeof UI_COPY)[Locale]): SecurityHeaderAuditRow[] {
	const csp = getHeader(msg, "content-security-policy") ?? "";
	const hasFrameAncestors = /frame-ancestors\b/i.test(csp);

	const rows: Array<[string, () => "present" | "weak" | "missing"]> = [
		[
			"strict-transport-security",
			() => {
				const v = getHeader(msg, "strict-transport-security");
				if (!v) return "missing";
				const m = v.match(/max-age\s*=\s*(\d+)/i);
				return m && Number.parseInt(m[1], 10) >= 15552000 ? "present" : "weak";
			}
		],
		[
			"content-security-policy",
			() => {
				if (!csp) return "missing";
				return /'unsafe-eval'|default-src\s+\*/i.test(csp) ? "weak" : "present";
			}
		],
		[
			"x-content-type-options",
			() => {
				const v = getHeader(msg, "x-content-type-options")?.toLowerCase();
				if (!v) return "missing";
				return v === "nosniff" ? "present" : "weak";
			}
		],
		[
			"x-frame-options",
			() => {
				const v = getHeader(msg, "x-frame-options")?.toUpperCase();
				if (!v) return hasFrameAncestors ? "present" : "missing";
				if (v === "DENY" || v === "SAMEORIGIN") return "present";
				return v.startsWith("ALLOW-FROM") ? "weak" : "weak";
			}
		],
		[
			"referrer-policy",
			() => {
				const v = getHeader(msg, "referrer-policy")?.toLowerCase();
				if (!v) return "missing";
				return v.includes("unsafe-url") ? "weak" : "present";
			}
		],
		[
			"permissions-policy",
			() => {
				const v = getHeader(msg, "permissions-policy");
				return v ? (v.trim() ? "present" : "weak") : "missing";
			}
		],
		[
			"cross-origin-opener-policy",
			() => {
				const v = getHeader(msg, "cross-origin-opener-policy")?.toLowerCase();
				if (!v) return "missing";
				return v === "same-origin" || v === "same-origin-allow-popups" ? "present" : "weak";
			}
		],
		[
			"cross-origin-resource-policy",
			() => {
				const v = getHeader(msg, "cross-origin-resource-policy")?.toLowerCase();
				return v ? (["same-origin", "same-site", "cross-origin"].includes(v) ? "present" : "weak") : "missing";
			}
		],
		[
			"cross-origin-embedder-policy",
			() => {
				const v = getHeader(msg, "cross-origin-embedder-policy")?.toLowerCase();
				if (!v) return "missing";
				return v === "require-corp" || v === "credentialless" ? "present" : "weak";
			}
		]
	];

	return rows.map(([header, evaluate]) => {
		const status = evaluate();
		const noteSet = ui.secNotes[header];
		const rawObserved = getHeader(msg, header);
		const observed = rawObserved ? truncateDisplay(rawObserved) : header === "x-frame-options" && hasFrameAncestors ? "(CSP frame-ancestors)" : "—";
		return {
			header,
			status,
			observed,
			note: status === "present" ? noteSet.ok : status === "weak" ? noteSet.weak : noteSet.missing
		};
	});
}

function StatusBadge({ status, label }: { status: CheckStatus | "present" | "weak"; label: string }) {
	const cls =
		status === "pass" || status === "present"
			? "border-emerald-500/35 bg-emerald-500/10 text-emerald-500"
			: status === "warn" || status === "weak"
				? "border-amber-500/40 bg-amber-500/10 text-amber-500"
				: status === "missing"
					? "border-rose-500/35 bg-rose-500/10 text-rose-500"
					: "border-primary/30 bg-primary/10 text-primary";
	return (
		<span className={cn("inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold", cls)}>
			{label}
		</span>
	);
}

export function HttpHeaderAnalyzerLab({ locale = "en" }: { locale?: Locale }) {
	const ui = UI_COPY[locale] ?? UI_COPY.en;
	const [mode, setMode] = useState<HeaderMode>("auto");
	const [rawInput, setRawInput] = useState<string>(SAMPLES["req-mismatch"]);
	const [submittedInput, setSubmittedInput] = useState<string>(SAMPLES["req-mismatch"]);
	const [submittedMode, setSubmittedMode] = useState<HeaderMode>("auto");
	const [redact, setRedact] = useState<boolean>(true);
	const [activeTab, setActiveTab] = useState<ResultTab>("audit");
	const [categoryFilter, setCategoryFilter] = useState<"all" | HeaderCategory>("all");
	const [copied, setCopied] = useState<ExportKind | null>(null);

	const parsed = useMemo(() => parseRawHeaders(submittedInput, submittedMode), [submittedInput, submittedMode]);
	const parity = useMemo(() => computeParity(parsed, ui), [parsed, ui]);
	const securityRows = useMemo(() => (parsed.kind === "response" ? computeSecurityAudit(parsed, ui) : []), [parsed, ui]);

	const warnCount = useMemo(() => {
		const parityWarns = parity.filter(f => f.status === "warn").length;
		const secWarns = securityRows.filter(r => r.status === "weak" || r.status === "missing").length;
		return parityWarns + (parsed.kind === "response" ? secWarns : 0);
	}, [parity, securityRows, parsed.kind]);

	const presentSecCount = useMemo(() => securityRows.filter(r => r.status === "present").length, [securityRows]);

	const sanitizedRows = useMemo(
		() => parsed.headers.map(h => ({ ...h, displayValue: truncateDisplay(redactValue(h, redact)), exportValue: redactValue(h, redact) })),
		[parsed.headers, redact]
	);

	const filteredRows = useMemo(
		() => (categoryFilter === "all" ? sanitizedRows : sanitizedRows.filter(r => r.category === categoryFilter)),
		[sanitizedRows, categoryFilter]
	);

	const exportPayload = useMemo(() => {
		const jsonObj = {
			kind: parsed.kind,
			startLine: parsed.startLine ?? null,
			statusCode: parsed.statusCode ?? null,
			redacted: redact,
			headers: sanitizedRows.map(h => ({ name: h.name, value: h.exportValue, category: h.category, sensitive: h.sensitive })),
			parity: parity.map(p => ({ id: p.id, status: p.status, evidence: p.evidence })),
			securityHeaders: securityRows.map(s => ({ header: s.header, status: s.status, observed: s.observed }))
		};
		const json = JSON.stringify(jsonObj, null, 2);
		const mdLines = [
			"| Header | Value | Category |",
			"| --- | --- | --- |",
			...sanitizedRows.map(h => `| ${h.name} | ${h.exportValue.replace(/\|/g, "\\|")} | ${h.category} |`)
		];
		const md = mdLines.join("\n");
		const curl = sanitizedRows
			.filter(h => !h.name.startsWith(":"))
			.map(h => `-H '${h.name}: ${h.exportValue.replace(/'/g, "'\\''")}'`)
			.join(" \\\n");
		return { json, md, curl };
	}, [parsed, redact, sanitizedRows, parity, securityRows]);

	function runAnalysis(nextRaw = rawInput, nextMode = mode) {
		setSubmittedInput(nextRaw);
		setSubmittedMode(nextMode);
		trackToolRun("http-header-analyzer", locale);
	}

	function loadSample(sample: SampleKey) {
		const value = SAMPLES[sample];
		setRawInput(value);
		const nextMode: HeaderMode = sample === "res-security" ? "response" : "request";
		setMode(nextMode);
		setSubmittedInput(value);
		setSubmittedMode(nextMode);
		setCategoryFilter("all");
		trackToolRun("http-header-analyzer", locale);
	}

	async function handleCopy(kind: ExportKind) {
		const value = exportPayload[kind];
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
		setCopied(kind);
		trackCopyToolOutput("http-header-analyzer", kind, locale);
		window.setTimeout(() => setCopied(prev => (prev === kind ? null : prev)), 2000);
	}

	const categories: Array<{ key: "all" | HeaderCategory; label: string }> = [
		{ key: "all", label: ui.filterAll },
		{ key: "client-hints", label: "Client Hints" },
		{ key: "identity", label: "Identity" },
		{ key: "security", label: "Security" },
		{ key: "cors", label: "CORS" },
		{ key: "cookie", label: "Cookie" },
		{ key: "other", label: "Other" }
	];

	return (
		<section data-lab="http-header-analyzer" className="space-y-5">
			<div className="bento-card rounded-2xl p-4 sm:p-5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={ui.summaryKind}>
						{(["auto", "request", "response"] as HeaderMode[]).map(m => (
							<button
								key={m}
								type="button"
								onClick={() => {
									setMode(m);
									setSubmittedMode(m);
								}}
								className={cn(
									"rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
									mode === m ? "border-primary bg-primary/12 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"
								)}
							>
								{m === "auto" ? ui.modeAuto : m === "request" ? ui.modeReq : ui.modeRes}
							</button>
						))}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<button type="button" data-header-sample="req-mismatch" onClick={() => loadSample("req-mismatch")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{ui.sampleMismatch}
						</button>
						<button type="button" data-header-sample="res-security" onClick={() => loadSample("res-security")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{ui.sampleSecurity}
						</button>
						<button type="button" data-header-sample="req-clean" onClick={() => loadSample("req-clean")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{ui.sampleClean}
						</button>
					</div>
				</div>

				<div className="mt-4 grid gap-4 lg:grid-cols-12">
					<div className="min-w-0 lg:col-span-7">
						<label htmlFor="http-header-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">
							{ui.inputLabel}
						</label>
						<textarea
							id="http-header-input"
							data-header-input
							value={rawInput}
							onChange={e => setRawInput(e.target.value)}
							rows={9}
							spellCheck={false}
							placeholder={ui.placeholder}
							className="w-full rounded-xl border bg-background p-3 font-mono text-xs leading-5 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>
						<div className="mt-3 flex flex-wrap items-center justify-between gap-3">
							<label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
								<input
									type="checkbox"
									data-header-redact
									checked={redact}
									onChange={e => setRedact(e.target.checked)}
									className="h-4 w-4 rounded border-border accent-primary"
								/>
								<span>{ui.redactLabel}</span>
							</label>
							<div className="flex items-center gap-2">
								<button
									type="button"
									onClick={() => {
										setRawInput("");
										setSubmittedInput("");
									}}
									className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-9 text-xs")}
								>
									<RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
									{ui.clear}
								</button>
								<button
									type="button"
									data-header-analyze
									onClick={() => runAnalysis()}
									className={cn(buttonVariants({ size: "sm" }), "h-9 text-xs font-semibold")}
								>
									<FileCode2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
									{ui.analyze}
								</button>
							</div>
						</div>
					</div>

					<div className="min-w-0 space-y-3 lg:col-span-5">
						<div className="grid grid-cols-2 gap-2.5">
							<div className="rounded-xl border bg-background/70 p-3">
								<p className="text-[11px] text-muted-foreground">{ui.summaryKind}</p>
								<p className="mt-1 text-sm font-semibold">{parsed.kind === "response" ? ui.kindRes : ui.kindReq}</p>
							</div>
							<div className="rounded-xl border bg-background/70 p-3">
								<p className="text-[11px] text-muted-foreground">{ui.summaryCount}</p>
								<p className="mt-1 font-mono text-lg font-semibold">{parsed.headers.length}</p>
							</div>
							<div className="rounded-xl border bg-background/70 p-3">
								<p className="text-[11px] text-muted-foreground">{ui.summaryWarn}</p>
								<p data-header-warn-count className={cn("mt-1 font-mono text-lg font-semibold", warnCount > 0 ? "text-amber-500" : "text-emerald-500")}>
									{warnCount}
								</p>
							</div>
							<div className="rounded-xl border bg-background/70 p-3">
								<p className="text-[11px] text-muted-foreground">{parsed.kind === "response" ? ui.summarySec : ui.summaryDup}</p>
								<p className="mt-1 font-mono text-lg font-semibold">
									{parsed.kind === "response" ? `${presentSecCount}/9` : parsed.duplicateNames.length}
								</p>
							</div>
						</div>

						<div className="rounded-xl border bg-background/70 p-3 text-xs leading-5">
							<div className="flex items-center justify-between gap-2">
								<span className="text-muted-foreground">{ui.summaryRedacted}</span>
								<span className={cn("font-semibold", redact ? "text-emerald-500" : "text-amber-500")}>{redact ? ui.yes : ui.no}</span>
							</div>
							<p className="mt-1.5 text-[11px] text-muted-foreground">{ui.privacyNote}</p>
						</div>

						{parsed.duplicateNames.length > 0 && (
							<div className="rounded-xl border border-primary/25 bg-primary/[0.04] px-3 py-2 text-xs text-foreground/90 [overflow-wrap:anywhere]">
								<span className="font-semibold">{ui.dupNotice}:</span> {parsed.duplicateNames.join(", ")}
							</div>
						)}
						{parsed.invalidLines.length > 0 && (
							<div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-foreground/90">
								{ui.invalidNotice}: {parsed.invalidLines.length}
							</div>
						)}
						{parsed.truncated && (
							<div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-foreground/90">
								{ui.truncatedNotice}
							</div>
						)}
					</div>
				</div>
			</div>

			{!parsed.headers.length ? (
				<div className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">{ui.emptyPrompt}</div>
			) : (
				<>
					<div className="flex flex-wrap gap-2 border-b pb-3">
						{(
							[
								["audit", ui.tabAudit],
								["table", ui.tabTable],
								["export", ui.tabExport]
							] as Array<[ResultTab, string]>
						).map(([key, label]) => (
							<button
								key={key}
								type="button"
								onClick={() => setActiveTab(key)}
								className={cn(
									"rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
									activeTab === key ? "border-primary bg-primary/12 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"
								)}
							>
								{label}
							</button>
						))}
					</div>

					{(activeTab === "audit") && (
						<div className="space-y-5">
							{parity.length > 0 && (
								<div className="bento-card rounded-2xl p-4 sm:p-5">
									<h3 className="flex items-center gap-2 text-sm font-semibold">
										<ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
										{ui.parityHeading}
									</h3>
									<div className="mt-3 divide-y">
										{parity.map(item => (
											<div key={item.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between">
												<div className="min-w-0 flex-1 space-y-1">
													<div className="flex flex-wrap items-center gap-2">
														{item.status === "pass" ? (
															<CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
														) : item.status === "warn" ? (
															<AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
														) : (
															<Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
														)}
														<span className="text-sm font-medium">{item.title}</span>
													</div>
													<p className="font-mono text-[11px] text-foreground/85 [overflow-wrap:anywhere]">{item.evidence}</p>
													<p className="text-xs leading-5 text-muted-foreground">{item.detail}</p>
												</div>
												<StatusBadge status={item.status} label={item.status === "pass" ? ui.statusPass : item.status === "warn" ? ui.statusWarn : ui.statusInfo} />
											</div>
										))}
									</div>
								</div>
							)}

							{parsed.kind === "response" && (
								<div className="bento-card rounded-2xl p-4 sm:p-5">
									<h3 className="flex items-center gap-2 text-sm font-semibold">
										<Shield className="h-4 w-4 text-primary" aria-hidden="true" />
										{ui.secHeading}
									</h3>
									<div className="mt-3 overflow-x-auto rounded-xl border">
										<table className="w-full min-w-[540px] text-xs" data-header-security-table>
											<thead>
												<tr className="border-b bg-muted/40 text-left text-muted-foreground">
													<th className="p-3">{ui.colHeader}</th>
													<th className="p-3">{ui.colStatus}</th>
													<th className="p-3">{ui.colValue}</th>
													<th className="p-3">{ui.colNote}</th>
												</tr>
											</thead>
											<tbody className="divide-y">
												{securityRows.map(row => (
													<tr key={row.header} data-security-header={row.header}>
														<td className="p-3 font-mono font-medium whitespace-nowrap">{row.header}</td>
														<td className="p-3">
															<StatusBadge
																status={row.status}
																label={row.status === "present" ? ui.statusPresent : row.status === "weak" ? ui.statusWeak : ui.statusMissing}
															/>
														</td>
														<td className="max-w-[240px] p-3 font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">{row.observed}</td>
														<td className="p-3 text-muted-foreground">{row.note}</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
							)}
						</div>
					)}

					{(activeTab === "audit" || activeTab === "table") && (
						<div className="bento-card rounded-2xl p-4 sm:p-5">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<h3 className="text-sm font-semibold">{ui.tableHeading}</h3>
								<div className="flex flex-wrap gap-1.5">
									{categories.map(cat => (
										<button
											key={cat.key}
											type="button"
											onClick={() => setCategoryFilter(cat.key)}
											className={cn(
												"rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
												categoryFilter === cat.key ? "border-primary bg-primary/12 text-primary" : "border-border bg-background text-muted-foreground hover:text-foreground"
											)}
										>
											{cat.label}
										</button>
									))}
								</div>
							</div>
							<div className="mt-3 overflow-x-auto rounded-xl border">
								<table className="w-full min-w-[520px] text-xs" data-header-table>
									<thead>
										<tr className="border-b bg-muted/40 text-left text-muted-foreground">
											<th className="p-3">{ui.colHeader}</th>
											<th className="p-3">{ui.colValue}</th>
											<th className="p-3">{ui.colCategory}</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{filteredRows.map((h, i) => (
											<tr key={`${h.lowerName}-${i}`}>
												<td className="p-3 font-mono font-medium whitespace-nowrap">{h.name}</td>
												<td className="p-3 font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">{h.displayValue}</td>
												<td className="p-3 font-mono text-[11px] whitespace-nowrap">{h.category}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					)}

					<div className={cn("bento-card rounded-2xl p-4 sm:p-5", activeTab === "table" && "hidden")}>
						<div className="flex flex-wrap items-center justify-between gap-3">
							<h3 className="text-sm font-semibold">{ui.exportHeading}</h3>
							<div className="flex flex-wrap gap-2">
								<button type="button" data-header-copy="json" onClick={() => handleCopy("json")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "json" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "json" ? ui.copied : ui.copyJson}
								</button>
								<button type="button" data-header-copy="md" onClick={() => handleCopy("md")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "md" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "md" ? ui.copied : ui.copyMd}
								</button>
								<button type="button" data-header-copy="curl" onClick={() => handleCopy("curl")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "curl" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "curl" ? ui.copied : ui.copyCurl}
								</button>
							</div>
						</div>
						{activeTab === "export" && (
							<pre className="mt-3 max-h-80 overflow-auto rounded-xl border bg-background p-3 font-mono text-[11px] leading-5 text-muted-foreground">
								{exportPayload.json}
							</pre>
						)}
					</div>
				</>
			)}

			<ToolResultCta slug="http-header-analyzer" locale={locale} riskDetected={warnCount > 0} />
		</section>
	);
}
