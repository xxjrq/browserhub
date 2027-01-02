"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Download, Layers, Network, RotateCcw } from "lucide-react";
import { ToolResultCta } from "@/components/lab/tool-result-cta";
import { buttonVariants } from "@/components/ui/button";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";
import type { Locale } from "@/lib/locale-ui";
import { cn } from "@/lib/utils";

export type IpVersion = 4 | 6;
type LabTab = "dedup" | "calc" | "collapse";
type SampleKey = "ipv4-collision" | "ipv6-mix" | "clean";
type CopyKind = "txt" | "json" | "csv" | "collapsed";

export interface ParsedIpEntry {
	raw: string;
	ip: string;
	version: IpVersion;
	prefix: number;
	hasExplicitPrefix: boolean;
	value: bigint;
	network: bigint;
	broadcast: bigint;
	bucketKey: string;
	isPrivateOrReserved: boolean;
	keptAfterDedup?: boolean;
	originalLineIndex: number;
}

export interface SubnetGroup {
	cidr: string;
	version: IpVersion;
	count: number;
	uniqueIps: number;
	entries: ParsedIpEntry[];
	collision: boolean;
}

export interface CidrSummary {
	version: IpVersion;
	cidr: string;
	networkAddress: string;
	broadcastAddress: string;
	netmask: string;
	wildcardMask: string;
	firstUsable: string;
	lastUsable: string;
	totalAddresses: string;
	usableHosts: string;
	binaryPrefix: string;
	classification: "public" | "private" | "loopback" | "link-local" | "documentation" | "cgnat" | "multicast";
}

interface OverlapPair {
	a: string;
	b: string;
	relation: "contains" | "overlap";
}

const MAX_LINES = 10_000;
const B0 = BigInt(0);
const B1 = BigInt(1);
const B2 = BigInt(2);
const B8 = BigInt(8);
const B16 = BigInt(16);
const B24 = BigInt(24);
const B32 = BigInt(32);
const B128 = BigInt(128);
const BFF = BigInt(0xff);
const BFFFF = BigInt(0xffff);
const IPV4_MAX = (B1 << B32) - B1;
const IPV6_MAX = (B1 << B128) - B1;

const SAMPLES: Record<SampleKey, string> = {
	"ipv4-collision": [
		"# RFC 5737 documentation test ranges (zero real user IPs)",
		"socks5://user1:demo_pass1@198.51.100.12:1080",
		"198.51.100.44:1080:user2:demo_pass2",
		"198.51.100.88:3128",
		"203.0.113.19:8080:user3:demo_pass3",
		"192.0.2.7:1080",
		"192.0.2.7:1081",
		"proxy.example.com:1080"
	].join("\n"),
	"ipv6-mix": [
		"# IPv6 /64 prefix collision sample (RFC 3849)",
		"http://[2001:db8:abcd:12::1]:8080",
		"2001:db8:abcd:0012::9",
		"2001:db8:abcd:13::42",
		"2001:db8:ffff:1::100",
		"198.51.100.5"
	].join("\n"),
	clean: [
		"198.51.100.10",
		"198.51.101.10",
		"203.0.113.25",
		"192.0.2.88",
		"2001:db8:1:1::1",
		"2001:db8:1:2::1"
	].join("\n")
};

function maskFor(prefix: number, version: IpVersion): bigint {
	const bits = version === 4 ? 32 : 128;
	if (prefix <= 0) return B0;
	if (prefix >= bits) return version === 4 ? IPV4_MAX : IPV6_MAX;
	const max = version === 4 ? IPV4_MAX : IPV6_MAX;
	return (max << BigInt(bits - prefix)) & max;
}

export function parseIpv4(ip: string): bigint | null {
	const parts = ip.split(".");
	if (parts.length !== 4) return null;
	let out = B0;
	for (const part of parts) {
		if (!/^\d{1,3}$/.test(part)) return null;
		const n = Number.parseInt(part, 10);
		if (n < 0 || n > 255) return null;
		if (part.length > 1 && part.startsWith("0")) return null;
		out = (out << B8) + BigInt(n);
	}
	return out;
}

export function formatIpv4(val: bigint): string {
	return [
		Number((val >> B24) & BFF),
		Number((val >> B16) & BFF),
		Number((val >> B8) & BFF),
		Number(val & BFF)
	].join(".");
}

export function parseIpv6(ip: string): bigint | null {
	if (!ip || ip.includes(" ")) return null;
	const doubleColonCount = ip.split("::").length - 1;
	if (doubleColonCount > 1) return null;
	const [leftRaw, rightRaw] = ip.split("::");
	const expandSide = (side: string): number[] | null => {
		if (!side) return [];
		const parts = side.split(":");
		const groups: number[] = [];
		for (let i = 0; i < parts.length; i++) {
			const part = parts[i];
			if (part.includes(".")) {
				if (i !== parts.length - 1) return null;
				const v4 = parseIpv4(part);
				if (v4 === null) return null;
				groups.push(Number((v4 >> B16) & BFFFF), Number(v4 & BFFFF));
			} else {
				if (!/^[0-9a-fA-F]{1,4}$/.test(part)) return null;
				groups.push(Number.parseInt(part, 16));
			}
		}
		return groups;
	};
	const left = expandSide(leftRaw);
	const right = doubleColonCount === 1 ? expandSide(rightRaw ?? "") : [];
	if (!left || !right) return null;
	if (doubleColonCount === 0) {
		if (left.length !== 8) return null;
	} else if (left.length + right.length >= 8) {
		return null;
	}
	const zeros = doubleColonCount === 1 ? new Array<number>(8 - left.length - right.length).fill(0) : [];
	const all = [...left, ...zeros, ...right];
	if (all.length !== 8) return null;
	let out = B0;
	for (const g of all) out = (out << B16) + BigInt(g);
	return out;
}

export function formatIpv6(val: bigint): string {
	const groups: number[] = [];
	for (let i = 7; i >= 0; i--) {
		groups.push(Number((val >> BigInt(i * 16)) & BFFFF));
	}
	// RFC 5952: compress longest run of >= 2 zero groups (leftmost tie-break)
	let bestStart = -1;
	let bestLen = 0;
	let curStart = -1;
	let curLen = 0;
	for (let i = 0; i < 8; i++) {
		if (groups[i] === 0) {
			if (curStart === -1) curStart = i;
			curLen++;
			if (curLen > bestLen) {
				bestStart = curStart;
				bestLen = curLen;
			}
		} else {
			curStart = -1;
			curLen = 0;
		}
	}
	if (bestLen < 2) return groups.map(g => g.toString(16)).join(":");
	const left = groups.slice(0, bestStart).map(g => g.toString(16)).join(":");
	const right = groups.slice(bestStart + bestLen).map(g => g.toString(16)).join(":");
	return `${left}::${right}`;
}

function formatIp(val: bigint, version: IpVersion): string {
	return version === 4 ? formatIpv4(val) : formatIpv6(val);
}

function classifyIp(val: bigint, version: IpVersion): CidrSummary["classification"] {
	const inRange = (cidrBase: string, prefix: number) => {
		const base = version === 4 ? parseIpv4(cidrBase) : parseIpv6(cidrBase);
		if (base === null) return false;
		const m = maskFor(prefix, version);
		return (val & m) === (base & m);
	};
	if (version === 4) {
		if (inRange("127.0.0.0", 8)) return "loopback";
		if (inRange("10.0.0.0", 8) || inRange("172.16.0.0", 12) || inRange("192.168.0.0", 16)) return "private";
		if (inRange("100.64.0.0", 10)) return "cgnat";
		if (inRange("169.254.0.0", 16)) return "link-local";
		if (inRange("192.0.2.0", 24) || inRange("198.51.100.0", 24) || inRange("203.0.113.0", 24)) return "documentation";
		if (inRange("224.0.0.0", 4)) return "multicast";
		return "public";
	}
	if (val === B1) return "loopback";
	if (inRange("fc00::", 7)) return "private";
	if (inRange("fe80::", 10)) return "link-local";
	if (inRange("2001:db8::", 32)) return "documentation";
	if (inRange("ff00::", 8)) return "multicast";
	return "public";
}

function parseSingleIpOrCidr(token: string): { ip: string; version: IpVersion; prefix: number; hasExplicitPrefix: boolean; value: bigint } | null {
	let cleaned = token.trim();
	if (!cleaned) return null;
	if (cleaned.startsWith("[") && cleaned.endsWith("]")) cleaned = cleaned.slice(1, -1);
	let prefixStr: string | undefined;
	const slashIdx = cleaned.indexOf("/");
	if (slashIdx !== -1) {
		prefixStr = cleaned.slice(slashIdx + 1).trim();
		cleaned = cleaned.slice(0, slashIdx).trim();
		if (cleaned.startsWith("[") && cleaned.endsWith("]")) cleaned = cleaned.slice(1, -1);
	}
	const v4 = parseIpv4(cleaned);
	if (v4 !== null) {
		const prefix = prefixStr !== undefined ? Number.parseInt(prefixStr, 10) : 32;
		if (!Number.isFinite(prefix) || String(prefix) !== (prefixStr ?? "32") || prefix < 0 || prefix > 32) return null;
		return { ip: formatIpv4(v4), version: 4, prefix, hasExplicitPrefix: prefixStr !== undefined, value: v4 };
	}
	const v6 = parseIpv6(cleaned);
	if (v6 !== null) {
		const prefix = prefixStr !== undefined ? Number.parseInt(prefixStr, 10) : 128;
		if (!Number.isFinite(prefix) || String(prefix) !== (prefixStr ?? "128") || prefix < 0 || prefix > 128) return null;
		return { ip: formatIpv6(v6), version: 6, prefix, hasExplicitPrefix: prefixStr !== undefined, value: v6 };
	}
	return null;
}

export function extractIpOrCidr(line: string): { parsed?: ReturnType<typeof parseSingleIpOrCidr>; skippedHostname?: boolean } {
	let s = line.trim();
	if (!s || s.startsWith("#") || s.startsWith("//")) return {};

	// Direct IP or CIDR check first
	const direct = parseSingleIpOrCidr(s);
	if (direct) return { parsed: direct };

	// Strip URL scheme (socks5://, http://, https://, socks5h://)
	s = s.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "");
	// Drop path/query/fragment if present
	const slashPath = s.indexOf("/");
	if (slashPath !== -1 && !/^\d{1,3}$/.test(s.slice(slashPath + 1).trim())) {
		s = s.slice(0, slashPath);
	}
	// Strip user:pass@ prefix
	const atIdx = s.lastIndexOf("@");
	if (atIdx !== -1) s = s.slice(atIdx + 1);

	// Bracketed IPv6 [2001:db8::1]:8080(:user:pass)?
	if (s.startsWith("[")) {
		const end = s.indexOf("]");
		if (end > 1) {
			const candidate = s.slice(1, end);
			const parsed = parseSingleIpOrCidr(candidate);
			if (parsed) return { parsed };
		}
	}

	// Colon-separated host:port(:user:pass)?
	const firstToken = s.split(":")[0]?.trim() ?? "";
	const v4Host = parseSingleIpOrCidr(firstToken);
	if (v4Host && v4Host.version === 4) return { parsed: v4Host };

	// Check hostname pattern (e.g., proxy.example.com:1080)
	if (/^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(firstToken)) {
		return { skippedHostname: true };
	}

	return {};
}

export function computeCidrSummary(input: string): CidrSummary | null {
	const item = parseSingleIpOrCidr(input.trim());
	if (!item) return null;
	const bits = item.version === 4 ? 32 : 128;
	const max = item.version === 4 ? IPV4_MAX : IPV6_MAX;
	const mask = maskFor(item.prefix, item.version);
	const network = item.value & mask;
	const wildcard = (~mask) & max;
	const broadcast = network | wildcard;
	const total = B1 << BigInt(bits - item.prefix);

	let usable: bigint;
	let firstUsable: bigint;
	let lastUsable: bigint;
	if (item.version === 4) {
		if (item.prefix === 32) {
			usable = B1;
			firstUsable = network;
			lastUsable = network;
		} else if (item.prefix === 31) {
			// RFC 3021 point-to-point
			usable = B2;
			firstUsable = network;
			lastUsable = broadcast;
		} else {
			usable = total > B2 ? total - B2 : total;
			firstUsable = network + B1;
			lastUsable = broadcast - B1;
		}
	} else {
		usable = total;
		firstUsable = network;
		lastUsable = broadcast;
	}

	const binaryPrefix = item.version === 4
		? [0, 8, 16, 24].map(shift => ((mask >> BigInt(24 - shift)) & BFF).toString(2).padStart(8, "0")).join(".")
		: "";

	return {
		version: item.version,
		cidr: `${formatIp(network, item.version)}/${item.prefix}`,
		networkAddress: formatIp(network, item.version),
		broadcastAddress: item.version === 4 ? formatIpv4(broadcast) : `${formatIpv6(broadcast)} (last address)`,
		netmask: item.version === 4 ? formatIpv4(mask) : formatIpv6(mask),
		wildcardMask: item.version === 4 ? formatIpv4(wildcard) : "",
		firstUsable: formatIp(firstUsable, item.version),
		lastUsable: formatIp(lastUsable, item.version),
		totalAddresses: total.toString(),
		usableHosts: usable.toString(),
		binaryPrefix,
		classification: classifyIp(network, item.version)
	};
}

export function dedupByPrefix(
	entries: ParsedIpEntry[],
	ipv4Prefix: number,
	ipv6Prefix: number
): {
	keptEntries: ParsedIpEntry[];
	removedCount: number;
	collisionGroups: SubnetGroup[];
	duplicateExactIps: number;
	uniqueIpCount: number;
} {
	const groupsMap = new Map<string, { version: IpVersion; entries: ParsedIpEntry[]; ipSet: Set<string> }>();
	const seenBucket = new Set<string>();
	const seenExactIp = new Set<string>();
	let duplicateExactIps = 0;
	const keptEntries: ParsedIpEntry[] = [];

	for (const entry of entries) {
		const bucketPrefix = entry.version === 4 ? ipv4Prefix : ipv6Prefix;
		const bMask = maskFor(bucketPrefix, entry.version);
		const bNet = entry.value & bMask;
		const bucketKey = `${formatIp(bNet, entry.version)}/${bucketPrefix}`;

		const exactKey = `${entry.version}:${entry.ip}`;
		if (seenExactIp.has(exactKey)) duplicateExactIps++;
		else seenExactIp.add(exactKey);

		const enriched: ParsedIpEntry = { ...entry, bucketKey, keptAfterDedup: !seenBucket.has(bucketKey) };
		if (!seenBucket.has(bucketKey)) {
			seenBucket.add(bucketKey);
			keptEntries.push(enriched);
		}

		const g = groupsMap.get(bucketKey);
		if (g) {
			g.entries.push(enriched);
			g.ipSet.add(entry.ip);
		} else {
			groupsMap.set(bucketKey, { version: entry.version, entries: [enriched], ipSet: new Set([entry.ip]) });
		}
	}

	const collisionGroups: SubnetGroup[] = [...groupsMap.entries()]
		.filter(([, g]) => g.entries.length > 1)
		.map(([cidr, g]) => ({
			cidr,
			version: g.version,
			count: g.entries.length,
			uniqueIps: g.ipSet.size,
			entries: g.entries,
			collision: true
		}))
		.sort((a, b) => b.count - a.count || a.cidr.localeCompare(b.cidr));

	return {
		keptEntries,
		removedCount: entries.length - keptEntries.length,
		collisionGroups,
		duplicateExactIps,
		uniqueIpCount: seenExactIp.size
	};
}

export function collapseCidrs(ranges: Array<[bigint, bigint]>, version: IpVersion): string[] {
	if (!ranges.length) return [];
	const bits = version === 4 ? 32 : 128;
	const sorted = [...ranges].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
	const merged: Array<[bigint, bigint]> = [];
	for (const [start, end] of sorted) {
		const last = merged[merged.length - 1];
		if (!last || start > last[1] + B1) merged.push([start, end]);
		else if (end > last[1]) last[1] = end;
	}
	const out: string[] = [];
	for (const [mStart, mEnd] of merged) {
		let cur = mStart;
		while (cur <= mEnd) {
			// Find largest power-of-2 block aligned to cur that fits <= mEnd
			let step = 0;
			while (step < bits) {
				const nextSize = B1 << BigInt(step + 1);
				if ((cur & (nextSize - B1)) !== B0) break;
				if (cur + nextSize - B1 > mEnd) break;
				step++;
			}
			const prefix = bits - step;
			out.push(`${formatIp(cur, version)}/${prefix}`);
			cur += B1 << BigInt(step);
		}
	}
	return out;
}

function detectRangeOverlaps(entries: ParsedIpEntry[]): OverlapPair[] {
	const pairs: OverlapPair[] = [];
	for (const version of [4, 6] as IpVersion[]) {
		const subset = entries
			.filter(e => e.version === version)
			.sort((a, b) => (a.network < b.network ? -1 : a.network > b.network ? 1 : b.broadcast < a.broadcast ? -1 : b.broadcast > a.broadcast ? 1 : 0));
		for (let i = 0; i < subset.length; i++) {
			for (let j = i + 1; j < subset.length; j++) {
				if (subset[j].network > subset[i].broadcast) break;
				const a = subset[i];
				const b = subset[j];
				const aLabel = `${formatIp(a.network, version)}/${a.prefix}`;
				const bLabel = `${formatIp(b.network, version)}/${b.prefix}`;
				if (aLabel === bLabel && pairs.some(p => p.a === aLabel && p.b === bLabel)) continue;
				const relation = a.broadcast >= b.broadcast ? "contains" : "overlap";
				pairs.push({ a: aLabel, b: bLabel, relation });
				if (pairs.length >= 100) return pairs;
			}
		}
	}
	return pairs;
}

const UI_COPY: Record<Locale, {
	tabDedup: string;
	tabCalc: string;
	tabCollapse: string;
	ipv4Bucket: string;
	ipv6Bucket: string;
	stripCreds: string;
	sampleCollision: string;
	sampleIpv6: string;
	sampleClean: string;
	run: string;
	clear: string;
	inputLabel: string;
	placeholder: string;
	statTotal: string;
	statUnique: string;
	statKept: string;
	statRemoved: string;
	statCollisions: string;
	statSkipped: string;
	collisionHeading: string;
	noCollisions: string;
	colSubnet: string;
	colCount: string;
	colUnique: string;
	colIps: string;
	outputHeading: string;
	copyTxt: string;
	copyJson: string;
	copyCsv: string;
	copyCollapsed: string;
	downloadTxt: string;
	copied: string;
	truncated: string;
	privacyNote: string;
	calcLabel: string;
	calcPlaceholder: string;
	calcInvalid: string;
	fCidr: string;
	fNetwork: string;
	fBroadcast: string;
	fMask: string;
	fWildcard: string;
	fFirst: string;
	fLast: string;
	fTotal: string;
	fUsable: string;
	fClass: string;
	fBinary: string;
	collapseLabel: string;
	collapseOut: string;
	overlapHeading: string;
	noOverlaps: string;
}> = {
	"zh-cn": {
		tabDedup: "批量 /24·/64 去重",
		tabCalc: "单段 CIDR 计算器",
		tabCollapse: "CIDR 路由聚合",
		ipv4Bucket: "IPv4 去重粒度",
		ipv6Bucket: "IPv6 去重粒度",
		stripCreds: "默认剥离账号密码（仅导出 IP/CIDR）",
		sampleCollision: "示例：/24 碰撞代理池",
		sampleIpv6: "示例：IPv6 /64 混排",
		sampleClean: "示例：跨段无冲突",
		run: "开始去重与检测",
		clear: "清空",
		inputLabel: "粘贴代理清单或 IP/CIDR（每行一条，支持 socks5://、四段式或纯 IP）",
		placeholder: "198.51.100.12:1080:user:pass\nsocks5://user:pass@198.51.100.44:1080\n2001:db8:abcd:12::1",
		statTotal: "识别总数",
		statUnique: "唯一 IP",
		statKept: "保留（去重后）",
		statRemoved: "碰撞移除",
		statCollisions: "碰撞子网数",
		statSkipped: "跳过域名",
		collisionHeading: "同子网碰撞明细（count > 1）",
		noCollisions: "未检测到同段碰撞，所有识别节点均位于独立子网桶中。",
		colSubnet: "子网桶 (CIDR)",
		colCount: "总条数",
		colUnique: "唯一 IP",
		colIps: "碰撞节点 IP",
		outputHeading: "去重后纯净清单",
		copyTxt: "复制 TXT",
		copyJson: "复制 JSON",
		copyCsv: "复制 CSV",
		copyCollapsed: "复制聚合 CIDR",
		downloadTxt: "下载 .txt",
		copied: "已复制",
		truncated: "超过 10,000 行上限，仅处理前 10,000 行。",
		privacyNote: "100% 浏览器本地 BigInt 计算，零外部 API 上传，默认剥离账密凭证。",
		calcLabel: "输入单个 IPv4 或 IPv6 CIDR（如 198.51.100.42/24 或 198.51.100.10/31）",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "请输入合法的 IPv4 或 IPv6 地址/CIDR。",
		fCidr: "标准 CIDR",
		fNetwork: "网络地址",
		fBroadcast: "广播/末地址",
		fMask: "子网掩码",
		fWildcard: "通配符掩码",
		fFirst: "首个可用 IP",
		fLast: "末个可用 IP",
		fTotal: "总地址数",
		fUsable: "可用主机数",
		fClass: "地址分类",
		fBinary: "IPv4 二进制掩码",
		collapseLabel: "输入多行 IP 或 CIDR（自动合并相邻/重叠前缀）",
		collapseOut: "最小化聚合 CIDR 结果",
		overlapHeading: "重叠 / 包含关系检测",
		noOverlaps: "未检测到重叠或包含的网段对。"
	},
	en: {
		tabDedup: "Batch /24 & /64 Dedup",
		tabCalc: "Single CIDR Calculator",
		tabCollapse: "CIDR Route Collapse",
		ipv4Bucket: "IPv4 bucket",
		ipv6Bucket: "IPv6 bucket",
		stripCreds: "Strip proxy credentials by default (export IP/CIDR only)",
		sampleCollision: "Sample: /24 collision",
		sampleIpv6: "Sample: IPv6 /64 mix",
		sampleClean: "Sample: clean pool",
		run: "Run Dedup & Audit",
		clear: "Clear",
		inputLabel: "Paste proxy list or IP/CIDR blocks (one per line)",
		placeholder: "198.51.100.12:1080:user:pass\nsocks5://user:pass@198.51.100.44:1080\n2001:db8:abcd:12::1",
		statTotal: "Parsed total",
		statUnique: "Unique IPs",
		statKept: "Kept",
		statRemoved: "Removed",
		statCollisions: "Colliding subnets",
		statSkipped: "Skipped hostnames",
		collisionHeading: "Subnet Collision Groups (count > 1)",
		noCollisions: "No subnet collisions detected. Every parsed entry sits in a unique prefix bucket.",
		colSubnet: "Subnet bucket",
		colCount: "Count",
		colUnique: "Unique IPs",
		colIps: "Colliding IPs",
		outputHeading: "Cleaned Output",
		copyTxt: "Copy TXT",
		copyJson: "Copy JSON",
		copyCsv: "Copy CSV",
		copyCollapsed: "Copy Collapsed",
		downloadTxt: "Download .txt",
		copied: "Copied",
		truncated: "Input capped at 10,000 lines; showing the first 10,000 lines.",
		privacyNote: "100% local BigInt math in your browser. Zero external APIs, credentials stripped by default.",
		calcLabel: "Enter an IPv4 or IPv6 CIDR (e.g., 198.51.100.42/24 or 198.51.100.10/31)",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "Enter a valid IPv4 or IPv6 address/CIDR.",
		fCidr: "Canonical CIDR",
		fNetwork: "Network address",
		fBroadcast: "Broadcast / last",
		fMask: "Subnet mask",
		fWildcard: "Wildcard mask",
		fFirst: "First usable",
		fLast: "Last usable",
		fTotal: "Total addresses",
		fUsable: "Usable hosts",
		fClass: "Classification",
		fBinary: "IPv4 binary mask",
		collapseLabel: "Enter multiple IPs or CIDRs to merge adjacent/overlapping prefixes",
		collapseOut: "Minimized Collapsed CIDRs",
		overlapHeading: "Overlap & Containment Pairs",
		noOverlaps: "No overlapping or contained CIDR pairs detected."
	},
	ja: {
		tabDedup: "/24・/64 重複除去",
		tabCalc: "単一 CIDR 計算",
		tabCollapse: "CIDR ルート集約",
		ipv4Bucket: "IPv4 粒度",
		ipv6Bucket: "IPv6 粒度",
		stripCreds: "認証情報を自動除去（IP/CIDR のみ出力）",
		sampleCollision: "例：/24 衝突",
		sampleIpv6: "例：IPv6 /64",
		sampleClean: "例：重複なし",
		run: "重複除去を実行",
		clear: "クリア",
		inputLabel: "プロキシ一覧または IP/CIDR（1行1件）",
		placeholder: "198.51.100.12:1080:user:pass\n2001:db8:abcd:12::1",
		statTotal: "解析総数",
		statUnique: "一意 IP",
		statKept: "保持",
		statRemoved: "削除",
		statCollisions: "衝突サブネット",
		statSkipped: "スキップ(ドメイン)",
		collisionHeading: "サブネット衝突グループ",
		noCollisions: "衝突サブネットは検出されませんでした。",
		colSubnet: "サブネット",
		colCount: "件数",
		colUnique: "一意 IP",
		colIps: "対象 IP",
		outputHeading: "重複除去済み出力",
		copyTxt: "TXT コピー",
		copyJson: "JSON コピー",
		copyCsv: "CSV コピー",
		copyCollapsed: "集約 CIDR コピー",
		downloadTxt: ".txt 保存",
		copied: "コピー済",
		truncated: "上限10,000行のため先頭10,000行を処理しました。",
		privacyNote: "100% ブラウザ内 BigInt 演算・外部送信ゼロ。",
		calcLabel: "IPv4 または IPv6 CIDR を入力",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "有効な IPv4/IPv6 CIDR を入力してください。",
		fCidr: "CIDR",
		fNetwork: "ネットワーク",
		fBroadcast: "ブロードキャスト",
		fMask: "サブネットマスク",
		fWildcard: "ワイルドカード",
		fFirst: "開始ホスト",
		fLast: "終了ホスト",
		fTotal: "総アドレス数",
		fUsable: "利用可能ホスト",
		fClass: "種別",
		fBinary: "2進マスク",
		collapseLabel: "複数の IP/CIDR を入力して最小プレフィックスへ集約",
		collapseOut: "集約結果",
		overlapHeading: "重複・包含ペア",
		noOverlaps: "重複・包含ペアはありません。"
	},
	ko: {
		tabDedup: "/24·/64 중복 제거",
		tabCalc: "단일 CIDR 계산",
		tabCollapse: "CIDR 경로 병합",
		ipv4Bucket: "IPv4 단위",
		ipv6Bucket: "IPv6 단위",
		stripCreds: "계정 정보 자동 제거 (IP/CIDR만 내보내기)",
		sampleCollision: "예시: /24 충돌",
		sampleIpv6: "예시: IPv6 /64",
		sampleClean: "예시: 충돌 없음",
		run: "중복 제거 실행",
		clear: "지우기",
		inputLabel: "프록시 목록 또는 IP/CIDR (줄당 1개)",
		placeholder: "198.51.100.12:1080:user:pass\n2001:db8:abcd:12::1",
		statTotal: "파싱 합계",
		statUnique: "고유 IP",
		statKept: "유지",
		statRemoved: "제거",
		statCollisions: "충돌 서브넷",
		statSkipped: "건너뛴 도메인",
		collisionHeading: "서브넷 충돌 그룹",
		noCollisions: "충돌하는 서브넷이 없습니다.",
		colSubnet: "서브넷",
		colCount: "개수",
		colUnique: "고유 IP",
		colIps: "충돌 IP",
		outputHeading: "정리된 목록",
		copyTxt: "TXT 복사",
		copyJson: "JSON 복사",
		copyCsv: "CSV 복사",
		copyCollapsed: "병합 CIDR 복사",
		downloadTxt: ".txt 저장",
		copied: "복사됨",
		truncated: "최대 10,000줄까지만 처리합니다.",
		privacyNote: "100% 브라우저 BigInt 연산 · 외부 API 없음.",
		calcLabel: "IPv4 또는 IPv6 CIDR 입력",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "유효한 IPv4/IPv6 CIDR을 입력하세요.",
		fCidr: "CIDR",
		fNetwork: "네트워크",
		fBroadcast: "브로드캐스트",
		fMask: "서브넷 마스크",
		fWildcard: "와일드카드",
		fFirst: "첫 호스트",
		fLast: "끝 호스트",
		fTotal: "전체 주소",
		fUsable: "사용 가능 호스트",
		fClass: "분류",
		fBinary: "이진 마스크",
		collapseLabel: "여러 IP/CIDR을 입력해 최소 프리픽스로 병합",
		collapseOut: "병합 결과",
		overlapHeading: "중복/포함 쌍",
		noOverlaps: "중복되거나 포함되는 쌍이 없습니다."
	},
	es: {
		tabDedup: "Dedup /24 y /64",
		tabCalc: "Calculadora CIDR",
		tabCollapse: "Agregación CIDR",
		ipv4Bucket: "Nivel IPv4",
		ipv6Bucket: "Nivel IPv6",
		stripCreds: "Ocultar credenciales por defecto (solo IP/CIDR)",
		sampleCollision: "Ejemplo: colisión /24",
		sampleIpv6: "Ejemplo: IPv6 /64",
		sampleClean: "Ejemplo: limpio",
		run: "Ejecutar dedup",
		clear: "Limpiar",
		inputLabel: "Pega proxies o bloques IP/CIDR (uno por línea)",
		placeholder: "198.51.100.12:1080:user:pass\n2001:db8:abcd:12::1",
		statTotal: "Total",
		statUnique: "IP únicas",
		statKept: "Mantenidas",
		statRemoved: "Eliminadas",
		statCollisions: "Subredes en colisión",
		statSkipped: "Dominios omitidos",
		collisionHeading: "Grupos de colisión de subred",
		noCollisions: "Sin colisiones detectadas.",
		colSubnet: "Subred",
		colCount: "Cantidad",
		colUnique: "IP únicas",
		colIps: "IP en colisión",
		outputHeading: "Lista limpia",
		copyTxt: "Copiar TXT",
		copyJson: "Copiar JSON",
		copyCsv: "Copiar CSV",
		copyCollapsed: "Copiar agregado",
		downloadTxt: "Descargar .txt",
		copied: "Copiado",
		truncated: "Límite de 10.000 líneas alcanzado.",
		privacyNote: "Cálculo BigInt 100% local sin API externa.",
		calcLabel: "Introduce un CIDR IPv4 o IPv6",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "Introduce un CIDR IPv4 o IPv6 válido.",
		fCidr: "CIDR",
		fNetwork: "Red",
		fBroadcast: "Broadcast",
		fMask: "Máscara",
		fWildcard: "Wildcard",
		fFirst: "Primer host",
		fLast: "Último host",
		fTotal: "Direcciones",
		fUsable: "Hosts útiles",
		fClass: "Tipo",
		fBinary: "Máscara binaria",
		collapseLabel: "Introduce múltiples IP/CIDR para resumir rutas",
		collapseOut: "CIDR resumidos",
		overlapHeading: "Pares solapados",
		noOverlaps: "Sin solapamientos detectados."
	},
	pt: {
		tabDedup: "Dedup /24 e /64",
		tabCalc: "Calculadora CIDR",
		tabCollapse: "Agregação CIDR",
		ipv4Bucket: "Nível IPv4",
		ipv6Bucket: "Nível IPv6",
		stripCreds: "Remover credenciais por padrão (só IP/CIDR)",
		sampleCollision: "Exemplo: colisão /24",
		sampleIpv6: "Exemplo: IPv6 /64",
		sampleClean: "Exemplo: limpo",
		run: "Executar dedup",
		clear: "Limpar",
		inputLabel: "Cole proxies ou blocos IP/CIDR (um por linha)",
		placeholder: "198.51.100.12:1080:user:pass\n2001:db8:abcd:12::1",
		statTotal: "Total",
		statUnique: "IPs únicos",
		statKept: "Mantidos",
		statRemoved: "Removidos",
		statCollisions: "Sub-redes em colisão",
		statSkipped: "Domínios ignorados",
		collisionHeading: "Grupos em colisão",
		noCollisions: "Nenhuma colisão encontrada.",
		colSubnet: "Sub-rede",
		colCount: "Qtd",
		colUnique: "IPs únicos",
		colIps: "IPs em colisão",
		outputHeading: "Lista limpa",
		copyTxt: "Copiar TXT",
		copyJson: "Copiar JSON",
		copyCsv: "Copiar CSV",
		copyCollapsed: "Copiar agregado",
		downloadTxt: "Baixar .txt",
		copied: "Copiado",
		truncated: "Limite de 10.000 linhas atingido.",
		privacyNote: "Cálculo BigInt 100% local sem API externa.",
		calcLabel: "Digite um CIDR IPv4 ou IPv6",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "Informe um CIDR IPv4 ou IPv6 válido.",
		fCidr: "CIDR",
		fNetwork: "Rede",
		fBroadcast: "Broadcast",
		fMask: "Máscara",
		fWildcard: "Wildcard",
		fFirst: "Primeiro host",
		fLast: "Último host",
		fTotal: "Endereços",
		fUsable: "Hosts úteis",
		fClass: "Classe",
		fBinary: "Máscara binária",
		collapseLabel: "Informe vários IPs/CIDRs para agregar rotas",
		collapseOut: "CIDRs agregados",
		overlapHeading: "Pares sobrepostos",
		noOverlaps: "Nenhuma sobreposição detectada."
	},
	ru: {
		tabDedup: "Дедуп /24 и /64",
		tabCalc: "Калькулятор CIDR",
		tabCollapse: "Агрегация CIDR",
		ipv4Bucket: "Шаг IPv4",
		ipv6Bucket: "Шаг IPv6",
		stripCreds: "Удалять пароли по умолчанию (только IP/CIDR)",
		sampleCollision: "Пример: коллизия /24",
		sampleIpv6: "Пример: IPv6 /64",
		sampleClean: "Пример: чисто",
		run: "Запустить дедуп",
		clear: "Очистить",
		inputLabel: "Вставьте список прокси или IP/CIDR (по одному в строке)",
		placeholder: "198.51.100.12:1080:user:pass\n2001:db8:abcd:12::1",
		statTotal: "Всего",
		statUnique: "Уник. IP",
		statKept: "Оставлено",
		statRemoved: "Удалено",
		statCollisions: "Коллизий",
		statSkipped: "Домены",
		collisionHeading: "Группы коллизий подсетей",
		noCollisions: "Коллизии подсетей не обнаружены.",
		colSubnet: "Подсеть",
		colCount: "Кол-во",
		colUnique: "Уник. IP",
		colIps: "Адреса",
		outputHeading: "Очищенный список",
		copyTxt: "Копировать TXT",
		copyJson: "Копировать JSON",
		copyCsv: "Копировать CSV",
		copyCollapsed: "Копировать сводку",
		downloadTxt: "Скачать .txt",
		copied: "Скопировано",
		truncated: "Лимит 10 000 строк.",
		privacyNote: "100% локально BigInt в браузере, без внешних API.",
		calcLabel: "Введите CIDR IPv4 или IPv6",
		calcPlaceholder: "198.51.100.10/31",
		calcInvalid: "Введите корректный IPv4 или IPv6 CIDR.",
		fCidr: "CIDR",
		fNetwork: "Сеть",
		fBroadcast: "Broadcast",
		fMask: "Маска",
		fWildcard: "Wildcard",
		fFirst: "Первый хост",
		fLast: "Последний хост",
		fTotal: "Всего адресов",
		fUsable: "Полезных хостов",
		fClass: "Класс",
		fBinary: "Двоичная маска",
		collapseLabel: "Введите несколько IP/CIDR для объединения маршрутов",
		collapseOut: "Агрегированные CIDR",
		overlapHeading: "Пересечения и вложения",
		noOverlaps: "Пересечений не обнаружено."
	}
};

function parseBulkLines(raw: string): { entries: ParsedIpEntry[]; skippedHostnames: number; truncated: boolean } {
	const lines = raw.replace(/\r\n/g, "\n").split("\n");
	const truncated = lines.length > MAX_LINES;
	const sliced = truncated ? lines.slice(0, MAX_LINES) : lines;
	const entries: ParsedIpEntry[] = [];
	let skippedHostnames = 0;

	for (let idx = 0; idx < sliced.length; idx++) {
		const line = sliced[idx];
		const res = extractIpOrCidr(line);
		if (res.skippedHostname) {
			skippedHostnames++;
			continue;
		}
		if (!res.parsed) continue;
		const p = res.parsed;
		const bits = p.version === 4 ? 32 : 128;
		const max = p.version === 4 ? IPV4_MAX : IPV6_MAX;
		const m = maskFor(p.prefix, p.version);
		const network = p.value & m;
		const broadcast = network | ((~m) & max);
		entries.push({
			raw: line.trim(),
			ip: p.ip,
			version: p.version,
			prefix: p.prefix,
			hasExplicitPrefix: p.hasExplicitPrefix,
			value: p.value,
			network,
			broadcast,
			bucketKey: `${formatIp(network, p.version)}/${bits}`,
			isPrivateOrReserved: classifyIp(network, p.version) !== "public",
			originalLineIndex: idx
		});
	}
	return { entries, skippedHostnames, truncated };
}

export function CidrSubnetCalculatorLab({ locale = "en" }: { locale?: Locale }) {
	const ui = UI_COPY[locale] ?? UI_COPY.en;
	const [activeTab, setActiveTab] = useState<LabTab>("dedup");
	const [rawInput, setRawInput] = useState<string>(SAMPLES["ipv4-collision"]);
	const [submittedInput, setSubmittedInput] = useState<string>(SAMPLES["ipv4-collision"]);
	const [ipv4Prefix, setIpv4Prefix] = useState<number>(24);
	const [ipv6Prefix, setIpv6Prefix] = useState<number>(64);
	const [stripCreds, setStripCreds] = useState<boolean>(true);
	const [calcInput, setCalcInput] = useState<string>("198.51.100.42/24");
	const [collapseInput, setCollapseInput] = useState<string>("198.51.100.0/24\n198.51.101.0/24\n203.0.113.0/25\n203.0.113.128/25");
	const [copied, setCopied] = useState<CopyKind | null>(null);

	const bulk = useMemo(() => parseBulkLines(submittedInput), [submittedInput]);
	const dedup = useMemo(() => dedupByPrefix(bulk.entries, ipv4Prefix, ipv6Prefix), [bulk.entries, ipv4Prefix, ipv6Prefix]);
	const calcSummary = useMemo(() => computeCidrSummary(calcInput), [calcInput]);

	const collapseBulk = useMemo(() => parseBulkLines(collapseInput), [collapseInput]);
	const collapsedCidrs = useMemo(() => {
		const v4 = collapseCidrs(collapseBulk.entries.filter(e => e.version === 4).map(e => [e.network, e.broadcast]), 4);
		const v6 = collapseCidrs(collapseBulk.entries.filter(e => e.version === 6).map(e => [e.network, e.broadcast]), 6);
		return [...v4, ...v6];
	}, [collapseBulk.entries]);
	const overlapPairs = useMemo(() => detectRangeOverlaps(collapseBulk.entries), [collapseBulk.entries]);

	const outputTxt = useMemo(
		() =>
			dedup.keptEntries
				.map(e => {
					if (!stripCreds) return e.raw;
					return e.hasExplicitPrefix ? `${e.ip}/${e.prefix}` : e.ip;
				})
				.join("\n"),
		[dedup.keptEntries, stripCreds]
	);

	const outputCsv = useMemo(() => {
		const header = "ip,version,prefix,bucket";
		const rows = dedup.keptEntries.map(e => `${e.ip},IPv${e.version},${e.prefix},${e.bucketKey}`);
		return [header, ...rows].join("\n");
	}, [dedup.keptEntries]);

	const outputJson = useMemo(
		() =>
			JSON.stringify(
				{
					ipv4Prefix,
					ipv6Prefix,
					credentialsStripped: true,
					totalParsed: bulk.entries.length,
					uniqueIps: dedup.uniqueIpCount,
					keptCount: dedup.keptEntries.length,
					removedCount: dedup.removedCount,
					collisionSubnetCount: dedup.collisionGroups.length,
					skippedHostnames: bulk.skippedHostnames,
					kept: dedup.keptEntries.map(e => ({ ip: e.ip, version: e.version, bucket: e.bucketKey })),
					collisions: dedup.collisionGroups.map(g => ({ cidr: g.cidr, count: g.count, ips: g.entries.map(x => x.ip) }))
				},
				null,
				2
			),
		[bulk, dedup, ipv4Prefix, ipv6Prefix]
	);

	function runDedup() {
		setSubmittedInput(rawInput);
		trackToolRun("cidr-subnet-calculator", locale);
	}

	function loadSample(sample: SampleKey) {
		setRawInput(SAMPLES[sample]);
		setSubmittedInput(SAMPLES[sample]);
		trackToolRun("cidr-subnet-calculator", locale);
	}

	async function copyText(kind: CopyKind, value: string) {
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
		trackCopyToolOutput("cidr-subnet-calculator", kind, locale);
		window.setTimeout(() => setCopied(prev => (prev === kind ? null : prev)), 2000);
	}

	function downloadFile(filename: string, content: string) {
		const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
		trackCopyToolOutput("cidr-subnet-calculator", "txt", locale);
	}

	return (
		<section data-lab="cidr-subnet-calculator" className="space-y-5">
			<div className="flex flex-wrap gap-2 border-b pb-3">
				{(
					[
						["dedup", ui.tabDedup],
						["calc", ui.tabCalc],
						["collapse", ui.tabCollapse]
					] as Array<[LabTab, string]>
				).map(([key, label]) => (
					<button
						key={key}
						type="button"
						data-cidr-tab={key}
						onClick={() => setActiveTab(key)}
						className={cn(
							"inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors",
							activeTab === key ? "border-primary bg-primary/12 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground"
						)}
					>
						{key === "dedup" ? <Layers className="h-3.5 w-3.5" aria-hidden="true" /> : <Network className="h-3.5 w-3.5" aria-hidden="true" />}
						<span>{label}</span>
					</button>
				))}
			</div>

			{activeTab === "dedup" && (
				<div className="space-y-5">
					<div className="bento-card rounded-2xl p-4 sm:p-5">
						<div className="flex flex-wrap items-center justify-between gap-3">
							<div className="flex flex-wrap items-center gap-3 text-xs">
								<label className="inline-flex items-center gap-1.5">
									<span className="text-muted-foreground">{ui.ipv4Bucket}</span>
									<select value={ipv4Prefix} onChange={e => setIpv4Prefix(Number(e.target.value))} className="h-8 rounded-lg border bg-background px-2 font-mono text-xs">
										{[32, 24, 22, 16].map(p => (
											<option key={p} value={p}>/{p}</option>
										))}
									</select>
								</label>
								<label className="inline-flex items-center gap-1.5">
									<span className="text-muted-foreground">{ui.ipv6Bucket}</span>
									<select value={ipv6Prefix} onChange={e => setIpv6Prefix(Number(e.target.value))} className="h-8 rounded-lg border bg-background px-2 font-mono text-xs">
										{[128, 64, 56, 48].map(p => (
											<option key={p} value={p}>/{p}</option>
										))}
									</select>
								</label>
							</div>
							<div className="flex flex-wrap gap-2">
								<button type="button" data-cidr-sample="ipv4-collision" onClick={() => loadSample("ipv4-collision")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{ui.sampleCollision}</button>
								<button type="button" data-cidr-sample="ipv6-mix" onClick={() => loadSample("ipv6-mix")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{ui.sampleIpv6}</button>
								<button type="button" data-cidr-sample="clean" onClick={() => loadSample("clean")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>{ui.sampleClean}</button>
							</div>
						</div>

						<label htmlFor="cidr-dedup-input" className="mt-4 mb-1.5 block text-xs font-medium text-muted-foreground">{ui.inputLabel}</label>
						<textarea
							id="cidr-dedup-input"
							data-cidr-input
							value={rawInput}
							onChange={e => setRawInput(e.target.value)}
							rows={7}
							spellCheck={false}
							placeholder={ui.placeholder}
							className="w-full rounded-xl border bg-background p-3 font-mono text-xs leading-5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>

						<div className="mt-3 flex flex-wrap items-center justify-between gap-3">
							<label className="inline-flex cursor-pointer items-center gap-2 text-xs">
								<input type="checkbox" data-cidr-strip-creds checked={stripCreds} onChange={e => setStripCreds(e.target.checked)} className="h-4 w-4 rounded border-border accent-primary" />
								<span>{ui.stripCreds}</span>
							</label>
							<div className="flex items-center gap-2">
								<button type="button" onClick={() => { setRawInput(""); setSubmittedInput(""); }} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-9 text-xs")}>
									<RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
									{ui.clear}
								</button>
								<button type="button" data-cidr-run onClick={runDedup} className={cn(buttonVariants({ size: "sm" }), "h-9 text-xs font-semibold")}>
									<Network className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
									{ui.run}
								</button>
							</div>
						</div>

						<p className="mt-2.5 text-[11px] text-muted-foreground">{ui.privacyNote}</p>
						{bulk.truncated && <p className="mt-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-xs">{ui.truncated}</p>}
					</div>

					<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statTotal}</p><p className="mt-1 font-mono text-lg font-semibold">{bulk.entries.length}</p></div>
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statUnique}</p><p className="mt-1 font-mono text-lg font-semibold">{dedup.uniqueIpCount}</p></div>
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statKept}</p><p data-cidr-kept-count className="mt-1 font-mono text-lg font-semibold text-emerald-500">{dedup.keptEntries.length}</p></div>
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statRemoved}</p><p data-cidr-removed-count className="mt-1 font-mono text-lg font-semibold text-amber-500">{dedup.removedCount}</p></div>
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statCollisions}</p><p data-cidr-collision-count className={cn("mt-1 font-mono text-lg font-semibold", dedup.collisionGroups.length > 0 ? "text-amber-500" : "text-emerald-500")}>{dedup.collisionGroups.length}</p></div>
						<div className="rounded-xl border bg-card p-3"><p className="text-[11px] text-muted-foreground">{ui.statSkipped}</p><p className="mt-1 font-mono text-lg font-semibold">{bulk.skippedHostnames}</p></div>
					</div>

					<div className="bento-card rounded-2xl p-4 sm:p-5">
						<h3 className="flex items-center gap-2 text-sm font-semibold">
							{dedup.collisionGroups.length > 0 ? <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" /> : <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />}
							{ui.collisionHeading}
						</h3>
						{!dedup.collisionGroups.length ? (
							<p className="mt-2 text-xs text-muted-foreground">{ui.noCollisions}</p>
						) : (
							<div className="mt-3 overflow-x-auto rounded-xl border">
								<table className="w-full min-w-[480px] text-xs">
									<thead>
										<tr className="border-b bg-muted/40 text-left text-muted-foreground">
											<th className="p-3">{ui.colSubnet}</th>
											<th className="p-3">{ui.colCount}</th>
											<th className="p-3">{ui.colUnique}</th>
											<th className="p-3">{ui.colIps}</th>
										</tr>
									</thead>
									<tbody className="divide-y">
										{dedup.collisionGroups.map(g => (
											<tr key={g.cidr}>
												<td className="p-3 font-mono font-medium whitespace-nowrap">{g.cidr}</td>
												<td className="p-3 font-mono text-amber-500">{g.count}</td>
												<td className="p-3 font-mono">{g.uniqueIps}</td>
												<td className="p-3 font-mono text-[11px] text-muted-foreground [overflow-wrap:anywhere]">{g.entries.map(e => e.ip).join(", ")}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</div>

					<div className="bento-card rounded-2xl p-4 sm:p-5">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h3 className="text-sm font-semibold">{ui.outputHeading}</h3>
							<div className="flex flex-wrap gap-2">
								<button type="button" data-cidr-copy="txt" onClick={() => copyText("txt", outputTxt)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "txt" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "txt" ? ui.copied : ui.copyTxt}
								</button>
								<button type="button" data-cidr-copy="csv" onClick={() => copyText("csv", outputCsv)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "csv" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "csv" ? ui.copied : ui.copyCsv}
								</button>
								<button type="button" data-cidr-copy="json" onClick={() => copyText("json", outputJson)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									{copied === "json" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
									{copied === "json" ? ui.copied : ui.copyJson}
								</button>
								<button type="button" onClick={() => downloadFile("deduped-subnets.txt", outputTxt)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
									<Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
									{ui.downloadTxt}
								</button>
							</div>
						</div>
						<pre className="mt-3 max-h-56 overflow-auto rounded-xl border bg-background p-3 font-mono text-xs leading-5 text-muted-foreground">{outputTxt || "—"}</pre>
					</div>
				</div>
			)}

			{activeTab === "calc" && (
				<div className="bento-card rounded-2xl p-4 sm:p-5 space-y-4">
					<div>
						<label htmlFor="cidr-calc-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">{ui.calcLabel}</label>
						<input
							id="cidr-calc-input"
							data-cidr-calc-input
							type="text"
							value={calcInput}
							onChange={e => setCalcInput(e.target.value)}
							placeholder={ui.calcPlaceholder}
							className="h-10 w-full rounded-xl border bg-background px-3 font-mono text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>
					</div>
					{!calcSummary ? (
						<p className="text-xs text-amber-500">{ui.calcInvalid}</p>
					) : (
						<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fCidr}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.cidr}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fNetwork}</p><p data-cidr-calc-network className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.networkAddress}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fBroadcast}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.broadcastAddress}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fMask}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.netmask}</p></div>
							{calcSummary.wildcardMask && <div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fWildcard}</p><p className="mt-1 font-mono text-sm font-semibold">{calcSummary.wildcardMask}</p></div>}
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fFirst}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.firstUsable}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fLast}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.lastUsable}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fTotal}</p><p className="mt-1 font-mono text-sm font-semibold [overflow-wrap:anywhere]">{calcSummary.totalAddresses}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fUsable}</p><p data-cidr-calc-usable className="mt-1 font-mono text-sm font-semibold text-primary [overflow-wrap:anywhere]">{calcSummary.usableHosts}</p></div>
							<div className="rounded-xl border bg-background/70 p-3"><p className="text-[11px] text-muted-foreground">{ui.fClass}</p><p className="mt-1 font-mono text-sm font-semibold">{calcSummary.classification}</p></div>
							{calcSummary.binaryPrefix && (
								<div className="rounded-xl border bg-background/70 p-3 sm:col-span-2 lg:col-span-3">
									<p className="text-[11px] text-muted-foreground">{ui.fBinary}</p>
									<p className="mt-1 font-mono text-xs text-primary [overflow-wrap:anywhere]">{calcSummary.binaryPrefix}</p>
								</div>
							)}
						</div>
					)}
				</div>
			)}

			{activeTab === "collapse" && (
				<div className="bento-card rounded-2xl p-4 sm:p-5 space-y-4">
					<div>
						<label htmlFor="cidr-collapse-input" className="mb-1.5 block text-xs font-medium text-muted-foreground">{ui.collapseLabel}</label>
						<textarea
							id="cidr-collapse-input"
							data-cidr-collapse-input
							value={collapseInput}
							onChange={e => setCollapseInput(e.target.value)}
							rows={6}
							spellCheck={false}
							className="w-full rounded-xl border bg-background p-3 font-mono text-xs leading-5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>
					</div>
					<div>
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h3 className="text-sm font-semibold">{ui.collapseOut} ({collapsedCidrs.length})</h3>
							<button type="button" data-cidr-copy="collapsed" onClick={() => copyText("collapsed", collapsedCidrs.join("\n"))} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
								{copied === "collapsed" ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
								{copied === "collapsed" ? ui.copied : ui.copyCollapsed}
							</button>
						</div>
						<pre data-cidr-collapse-output className="mt-2 max-h-56 overflow-auto rounded-xl border bg-background p-3 font-mono text-xs leading-5 text-primary">{collapsedCidrs.join("\n") || "—"}</pre>
					</div>
					<div className="border-t pt-4">
						<h3 className="text-sm font-semibold">{ui.overlapHeading} ({overlapPairs.length})</h3>
						{!overlapPairs.length ? (
							<p className="mt-1.5 text-xs text-muted-foreground">{ui.noOverlaps}</p>
						) : (
							<ul className="mt-2 space-y-1.5 font-mono text-xs text-muted-foreground">
								{overlapPairs.map((pair, i) => (
									<li key={`${pair.a}-${pair.b}-${i}`} className="[overflow-wrap:anywhere]">
										<span className="text-foreground">{pair.a}</span> {pair.relation} <span className="text-foreground">{pair.b}</span>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			)}

			<ToolResultCta slug="cidr-subnet-calculator" locale={locale} riskDetected={dedup.collisionGroups.length > 0} />
		</section>
	);
}
