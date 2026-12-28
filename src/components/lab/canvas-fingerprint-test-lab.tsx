"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Copy, Download, ExternalLink, Fingerprint, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/locale-ui";
import { ToolResultCta } from "./tool-result-cta";
import { trackCopyToolOutput, trackToolRun } from "@/lib/analytics";

type PrototypeCheck = {
	target: string;
	nativeCode: boolean;
	ownDescriptor: boolean;
	illegalInvocation: boolean;
	status: "native" | "tampered";
};

type CanvasResult = {
	dataUrlHash1: string;
	dataUrlHash2: string;
	pixelHash1: string;
	pixelHash2: string;
	deterministic: boolean;
	diffPixels: number;
	totalPixels: number;
	uniqueColors: number;
	entropyBits: number;
	dataUrlLength: number;
	previewDataUrl: string;
};

type WebglResult = {
	available: boolean;
	vendor: string;
	renderer: string;
	unmaskedVendor: string;
	unmaskedRenderer: string;
	version: string;
	shadingVersion: string;
	maxTextureSize: number;
	extensionsCount: number;
	softwareRenderer: boolean;
	hash: string;
};

type AuditReport = {
	timestamp: string;
	canvas: CanvasResult;
	webgl: WebglResult;
	prototypeChecks: PrototypeCheck[];
	riskFlags: string[];
};

type CopyBundle = {
	title: string;
	rerun: string;
	copyJson: string;
	downloadJson: string;
	copied: string;
	running: string;
	canvasHashLabel: string;
	webglHashLabel: string;
	noiseLabel: string;
	entropyLabel: string;
	deterministic: string;
	randomized: string;
	diffPixelsFmt: string;
	entropyNote: string;
	previewLabel: string;
	webglHeading: string;
	webglUnavailable: string;
	unmaskedLabel: string;
	extensionsLabel: string;
	softwareFlag: string;
	protoHeading: string;
	protoNative: string;
	protoTampered: string;
	statusClean: string;
	statusRisk: string;
	localNote: string;
	nextHeading: string;
	nextCreep: string;
	nextScan: string;
};

const COPY: Record<Locale, CopyBundle> = {
	"zh-cn": {
		title: "Canvas 2D + WebGL 指纹与噪声篡改实时检测",
		rerun: "重新检测",
		copyJson: "复制 JSON 报告",
		downloadJson: "下载报告",
		copied: "已复制",
		running: "正在本地渲染计算...",
		canvasHashLabel: "Canvas 2D 指纹哈希 (SHA-256)",
		webglHashLabel: "WebGL 综合哈希 (SHA-256)",
		noiseLabel: "双次渲染一致性 / 噪声",
		entropyLabel: "本地图像熵值评估",
		deterministic: "稳定确定（无随机噪声）",
		randomized: "检测到随机噪声 / 扰动",
		diffPixelsFmt: "两次渲染差异像素",
		entropyNote: "基于实测 RGB 分布与唯一色数计算，非虚构全网唯一率",
		previewLabel: "本地 Canvas 测试画布预览",
		webglHeading: "WebGL 渲染器与参数",
		webglUnavailable: "当前浏览器环境未启用或不支持 WebGL。",
		unmaskedLabel: "Unmasked Renderer",
		extensionsLabel: "扩展数量",
		softwareFlag: "检测到软件渲染器（常见于无头浏览器或虚拟机）",
		protoHeading: "原型篡改与 Native Code 校验",
		protoNative: "原生",
		protoTampered: "疑似篡改",
		statusClean: "未发现明显随机噪声或原型篡改痕迹。",
		statusRisk: "检测到噪声注入、软件渲染或原型篡改信号，易被反作弊识别。",
		localNote: "100% 在浏览器本地内存执行：不上传图片、哈希或设备参数到任何后端。",
		nextHeading: "继续交叉验证：",
		nextCreep: "CreepJS 测谎与 CDP 检测",
		nextScan: "BrowserScan 8 合 1 替代"
	},
	en: {
		title: "Live Canvas 2D + WebGL Fingerprint & Noise Audit",
		rerun: "Re-run Test",
		copyJson: "Copy JSON Report",
		downloadJson: "Download JSON",
		copied: "Copied",
		running: "Rendering locally...",
		canvasHashLabel: "Canvas 2D Hash (SHA-256)",
		webglHashLabel: "WebGL Composite Hash (SHA-256)",
		noiseLabel: "Dual-Render Noise Check",
		entropyLabel: "Measured Image Entropy",
		deterministic: "Deterministic (No noise)",
		randomized: "Noise / Randomization Detected",
		diffPixelsFmt: "Differing pixels across 2 renders",
		entropyNote: "Measured from local RGB distribution & unique colors (not fabricated global uniqueness)",
		previewLabel: "Local Canvas Test Preview",
		webglHeading: "WebGL Renderer & Capabilities",
		webglUnavailable: "WebGL is unavailable or disabled in this browser context.",
		unmaskedLabel: "Unmasked Renderer",
		extensionsLabel: "Extensions",
		softwareFlag: "Software renderer detected (common in headless / VM setups)",
		protoHeading: "Prototype Tamper & Native Code Audit",
		protoNative: "Native",
		protoTampered: "Tampered",
		statusClean: "No random canvas noise or prototype tampering detected.",
		statusRisk: "Noise injection, software GPU, or prototype tampering signals detected.",
		localNote: "Runs 100% in local browser memory — zero images, hashes, or device specs are uploaded.",
		nextHeading: "Cross-check next:",
		nextCreep: "CreepJS Lie & CDP Detector",
		nextScan: "BrowserScan 8-in-1 Alternative"
	},
	ja: {
		title: "Canvas 2D + WebGL フィンガープリント & ノイズ検出",
		rerun: "再検査",
		copyJson: "JSON レポートコピー",
		downloadJson: "JSON 保存",
		copied: "コピー済",
		running: "ローカル描画中...",
		canvasHashLabel: "Canvas 2D ハッシュ (SHA-256)",
		webglHashLabel: "WebGL 総合ハッシュ (SHA-256)",
		noiseLabel: "2 回描画ノイズ検証",
		entropyLabel: "実測エントロピー",
		deterministic: "一貫（ノイズなし）",
		randomized: "ランダムノイズを検出",
		diffPixelsFmt: "2 回の差分ピクセル数",
		entropyNote: "ローカル RGB 分布と固有色数から算出",
		previewLabel: "ローカル Canvas 描画プレビュー",
		webglHeading: "WebGL レンダラー情報",
		webglUnavailable: "このブラウザ環境では WebGL を利用できません。",
		unmaskedLabel: "Unmasked Renderer",
		extensionsLabel: "拡張数",
		softwareFlag: "ソフトウェアレンダラー検出（Headless / VM 環境の特徴）",
		protoHeading: "プロトタイプ改ざん検証",
		protoNative: "ネイティブ",
		protoTampered: "改ざん疑い",
		statusClean: "ノイズ注入やプロトタイプ改ざんは検出されませんでした。",
		statusRisk: "ノイズ注入・ソフトウェア GPU・改ざんシグナルを検出しました。",
		localNote: "100% ローカル実行。画像・ハッシュは外部送信されません。",
		nextHeading: "続けて検証:",
		nextCreep: "CreepJS 改ざん検出",
		nextScan: "BrowserScan 8-in-1 代替"
	},
	ko: {
		title: "실시간 Canvas 2D + WebGL 핑거프린트 및 노이즈 검사",
		rerun: "다시 검사",
		copyJson: "JSON 보고서 복사",
		downloadJson: "JSON 다운로드",
		copied: "복사됨",
		running: "로컬 렌더링 중...",
		canvasHashLabel: "Canvas 2D 해시 (SHA-256)",
		webglHashLabel: "WebGL 종합 해시 (SHA-256)",
		noiseLabel: "이중 렌더링 노이즈 확인",
		entropyLabel: "실측 엔트로피 평가",
		deterministic: "일관됨 (노이즈 없음)",
		randomized: "무작위 노이즈 감지됨",
		diffPixelsFmt: "2회 렌더링 차이 픽셀",
		entropyNote: "로컬 RGB 분포와 고유 색상 수로 계산",
		previewLabel: "로컬 Canvas 테스트 미리보기",
		webglHeading: "WebGL 렌더러 및 기능",
		webglUnavailable: "현재 환경에서 WebGL을 사용할 수 없습니다.",
		unmaskedLabel: "Unmasked Renderer",
		extensionsLabel: "확장 기능 수",
		softwareFlag: "소프트웨어 렌더러 감지 (헤드리스/VM 특징)",
		protoHeading: "프로토타입 변조 검사",
		protoNative: "네이티브",
		protoTampered: "변조 의심",
		statusClean: "노이즈 주입이나 프로토타입 변조가 감지되지 않았습니다.",
		statusRisk: "노이즈 주입, 소프트웨어 GPU 또는 변조 신호가 감지되었습니다.",
		localNote: "100% 로컬 메모리에서 실행되며 어떤 데이터도 업로드되지 않습니다.",
		nextHeading: "추가 교차 검증:",
		nextCreep: "CreepJS 변조 탐지",
		nextScan: "BrowserScan 8-in-1 대안"
	},
	es: {
		title: "Auditoría Canvas 2D + WebGL y ruido en vivo",
		rerun: "Re-ejecutar",
		copyJson: "Copiar JSON",
		downloadJson: "Descargar JSON",
		copied: "Copiado",
		running: "Renderizando localmente...",
		canvasHashLabel: "Hash Canvas 2D (SHA-256)",
		webglHashLabel: "Hash WebGL (SHA-256)",
		noiseLabel: "Prueba doble de ruido",
		entropyLabel: "Entropía de imagen medida",
		deterministic: "Determinista (sin ruido)",
		randomized: "Ruido / aleatorización detectada",
		diffPixelsFmt: "Píxeles diferentes entre 2 renders",
		entropyNote: "Calculado desde la distribución RGB local y colores únicos",
		previewLabel: "Vista previa del lienzo local",
		webglHeading: "Renderizador WebGL y límites",
		webglUnavailable: "WebGL no está disponible en este contexto.",
		unmaskedLabel: "Renderizador real",
		extensionsLabel: "Extensiones",
		softwareFlag: "Renderizador por software detectado (típico de VM/headless)",
		protoHeading: "Auditoría de prototipos nativos",
		protoNative: "Nativo",
		protoTampered: "Alterado",
		statusClean: "No se detectó ruido aleatorio ni alteración de prototipos.",
		statusRisk: "Se detectaron señales de ruido, GPU por software o alteración.",
		localNote: "Ejecución 100% local en memoria; no se sube ningún dato.",
		nextHeading: "Verifica también:",
		nextCreep: "Detector CreepJS / CDP",
		nextScan: "Alternativa BrowserScan 8-en-1"
	},
	pt: {
		title: "Auditoria Canvas 2D + WebGL e ruído em tempo real",
		rerun: "Executar novamente",
		copyJson: "Copiar JSON",
		downloadJson: "Baixar JSON",
		copied: "Copiado",
		running: "Renderizando localmente...",
		canvasHashLabel: "Hash Canvas 2D (SHA-256)",
		webglHashLabel: "Hash WebGL (SHA-256)",
		noiseLabel: "Checagem dupla de ruído",
		entropyLabel: "Entropia de imagem medida",
		deterministic: "Determinístico (sem ruído)",
		randomized: "Ruído / aleatorização detectada",
		diffPixelsFmt: "Pixels diferentes em 2 renders",
		entropyNote: "Calculado pela distribuição RGB local e cores únicas",
		previewLabel: "Prévia do Canvas local",
		webglHeading: "Renderizador WebGL e recursos",
		webglUnavailable: "WebGL indisponível neste navegador.",
		unmaskedLabel: "Renderizador real",
		extensionsLabel: "Extensões",
		softwareFlag: "Renderizador por software detectado (comum em VM/headless)",
		protoHeading: "Auditoria de protótipos nativos",
		protoNative: "Nativo",
		protoTampered: "Alterado",
		statusClean: "Nenhum ruído aleatório ou adulteração de protótipo detectado.",
		statusRisk: "Sinais de ruído, GPU por software ou adulteração detectados.",
		localNote: "Execução 100% local; nenhuma imagem ou hash é enviado.",
		nextHeading: "Cruze dados em:",
		nextCreep: "Detector CreepJS / CDP",
		nextScan: "Alternativa BrowserScan 8-em-1"
	},
	ru: {
		title: "Аудит Canvas 2D + WebGL и проверка шума",
		rerun: "Повторить тест",
		copyJson: "Копировать JSON",
		downloadJson: "Скачать JSON",
		copied: "Скопировано",
		running: "Локальный рендер...",
		canvasHashLabel: "Хэш Canvas 2D (SHA-256)",
		webglHashLabel: "Хэш WebGL (SHA-256)",
		noiseLabel: "Двойная проверка шума",
		entropyLabel: "Измеренная энтропия",
		deterministic: "Стабильно (без шума)",
		randomized: "Обнаружен случайный шум",
		diffPixelsFmt: "Различных пикселей (2 рендера)",
		entropyNote: "Рассчитано по локальному распределению RGB и уникальным цветам",
		previewLabel: "Локальный тест Canvas",
		webglHeading: "WebGL рендерер и параметры",
		webglUnavailable: "WebGL недоступен в текущем браузере.",
		unmaskedLabel: "Unmasked Renderer",
		extensionsLabel: "Расширения",
		softwareFlag: "Обнаружен программный рендерер (характерно для VM/headless)",
		protoHeading: "Проверка прототипов и Native Code",
		protoNative: "Нативный",
		protoTampered: "Подмена",
		statusClean: "Случайного шума и подмены прототипов не обнаружено.",
		statusRisk: "Найдены признаки шума, программного GPU или подмены.",
		localNote: "100% локальное вычисление — данные и изображения не загружаются.",
		nextHeading: "Перепроверить далее:",
		nextCreep: "Детектор CreepJS / CDP",
		nextScan: "Альтернатива BrowserScan 8-в-1"
	}
};

function fnv1aFallback(input: string): string {
	let h = 0x811c9dc5;
	for (let i = 0; i < input.length; i++) {
		h ^= input.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return `fnv1a_${(h >>> 0).toString(16).padStart(8, "0")}`;
}

async function sha256Hex(input: string | Uint8ClampedArray): Promise<string> {
	if (typeof window !== "undefined" && window.crypto?.subtle) {
		try {
			const bytes: Uint8Array<ArrayBuffer> = typeof input === "string"
				? new TextEncoder().encode(input)
				: new Uint8Array(input);
			const buf = await window.crypto.subtle.digest("SHA-256", bytes);
			return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
		} catch {
			// fallback below
		}
	}
	return typeof input === "string" ? fnv1aFallback(input) : fnv1aFallback(String(input.length) + ":" + Array.from(input.slice(0, 128)).join(","));
}

function drawTestScene(canvas: HTMLCanvasElement): { dataUrl: string; pixels: Uint8ClampedArray } {
	canvas.width = 300;
	canvas.height = 96;
	const ctx = canvas.getContext("2d");
	if (!ctx) return { dataUrl: "", pixels: new Uint8ClampedArray(0) };

	ctx.clearRect(0, 0, canvas.width, canvas.height);
	const grad = ctx.createLinearGradient(0, 0, 300, 96);
	grad.addColorStop(0, "#0f172a");
	grad.addColorStop(0.5, "#0d9488");
	grad.addColorStop(1, "#38bdf8");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, 300, 96);

	ctx.globalCompositeOperation = "screen";
	ctx.fillStyle = "rgba(249, 115, 22, 0.72)";
	ctx.beginPath();
	ctx.arc(62, 48, 30, 0, Math.PI * 2);
	ctx.fill();

	ctx.globalCompositeOperation = "source-over";
	ctx.strokeStyle = "rgba(255,255,255,0.55)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(10, 82);
	ctx.bezierCurveTo(95, 10, 200, 90, 290, 20);
	ctx.stroke();

	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = "#f8fafc";
	ctx.font = "16px 'Arial', sans-serif";
	ctx.fillText("BrowserHub FP Test 012345", 16, 42);
	ctx.fillStyle = "rgba(253, 224, 71, 0.88)";
	ctx.font = "italic 14px 'Times New Roman', serif";
	ctx.fillText("Cwm fjordbank glyphs ◈ ⚡", 16, 70);

	const dataUrl = canvas.toDataURL("image/png");
	const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
	return { dataUrl, pixels };
}

function measureEntropy(pixels: Uint8ClampedArray): { uniqueColors: number; entropyBits: number } {
	if (!pixels.length) return { uniqueColors: 0, entropyBits: 0 };
	const colors = new Set<number>();
	const buckets = new Uint32Array(256);
	const total = pixels.length / 4;
	for (let i = 0; i < pixels.length; i += 4) {
		const r = pixels[i];
		const g = pixels[i + 1];
		const b = pixels[i + 2];
		colors.add((r << 16) | (g << 8) | b);
		const lum = (r * 77 + g * 150 + b * 29) >> 8;
		buckets[lum]++;
	}
	let h = 0;
	for (let i = 0; i < 256; i++) {
		if (buckets[i] === 0) continue;
		const p = buckets[i] / total;
		h -= p * Math.log2(p);
	}
	return { uniqueColors: colors.size, entropyBits: Math.round(h * 100) / 100 };
}

function inspectPrototypeMethod(target: string, proto: object | undefined, name: string): PrototypeCheck {
	if (!proto) return { target, nativeCode: false, ownDescriptor: false, illegalInvocation: false, status: "tampered" };
	const desc = Object.getOwnPropertyDescriptor(proto, name);
	const fn = desc?.value;
	if (typeof fn !== "function") {
		return { target, nativeCode: false, ownDescriptor: Boolean(desc), illegalInvocation: false, status: "tampered" };
	}
	let nativeCode = false;
	try {
		const src = Function.prototype.toString.call(fn);
		nativeCode = /\{\s*\[native code\]\s*\}/.test(src);
	} catch {
		nativeCode = false;
	}
	let illegalInvocation = false;
	try {
		(fn as () => unknown)();
	} catch (err) {
		illegalInvocation = err instanceof TypeError;
	}
	const ownDescriptor = Boolean(desc && !desc.get && !desc.set);
	const ok = nativeCode && ownDescriptor && illegalInvocation;
	return { target, nativeCode, ownDescriptor, illegalInvocation, status: ok ? "native" : "tampered" };
}

async function runAudit(): Promise<AuditReport> {
	const c1 = document.createElement("canvas");
	const c2 = document.createElement("canvas");
	const r1 = drawTestScene(c1);
	const r2 = drawTestScene(c2);

	let diffPixels = 0;
	const totalPixels = Math.floor(Math.min(r1.pixels.length, r2.pixels.length) / 4);
	for (let i = 0; i < totalPixels * 4; i += 4) {
		if (
			r1.pixels[i] !== r2.pixels[i] ||
			r1.pixels[i + 1] !== r2.pixels[i + 1] ||
			r1.pixels[i + 2] !== r2.pixels[i + 2] ||
			r1.pixels[i + 3] !== r2.pixels[i + 3]
		) {
			diffPixels++;
		}
	}

	const [dataUrlHash1, dataUrlHash2, pixelHash1, pixelHash2] = await Promise.all([
		sha256Hex(r1.dataUrl),
		sha256Hex(r2.dataUrl),
		sha256Hex(r1.pixels),
		sha256Hex(r2.pixels)
	]);
	const { uniqueColors, entropyBits } = measureEntropy(r1.pixels);
	const deterministic = dataUrlHash1 === dataUrlHash2 && diffPixels === 0;

	const canvas: CanvasResult = {
		dataUrlHash1,
		dataUrlHash2,
		pixelHash1,
		pixelHash2,
		deterministic,
		diffPixels,
		totalPixels,
		uniqueColors,
		entropyBits,
		dataUrlLength: r1.dataUrl.length,
		previewDataUrl: r1.dataUrl
	};

	const glCanvas = document.createElement("canvas");
	const gl = (glCanvas.getContext("webgl") || glCanvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
	let webgl: WebglResult;
	if (!gl) {
		webgl = {
			available: false,
			vendor: "Unavailable",
			renderer: "Unavailable",
			unmaskedVendor: "Unavailable",
			unmaskedRenderer: "Unavailable",
			version: "—",
			shadingVersion: "—",
			maxTextureSize: 0,
			extensionsCount: 0,
			softwareRenderer: false,
			hash: "unavailable"
		};
	} else {
		const vendor = String(gl.getParameter(gl.VENDOR) ?? "");
		const renderer = String(gl.getParameter(gl.RENDERER) ?? "");
		const version = String(gl.getParameter(gl.VERSION) ?? "");
		const shadingVersion = String(gl.getParameter(gl.SHADING_LANGUAGE_VERSION) ?? "");
		const maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 0);
		const extensions = gl.getSupportedExtensions() ?? [];
		const dbg = gl.getExtension("WEBGL_debug_renderer_info");
		const unmaskedVendor = dbg ? String(gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) ?? "") : vendor;
		const unmaskedRenderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : renderer;
		const softwareRenderer = /SwiftShader|llvmpipe|Software|Microsoft Basic Render|Subzero/i.test(`${renderer} ${unmaskedRenderer}`);
		const glBlob = [vendor, renderer, unmaskedVendor, unmaskedRenderer, version, shadingVersion, maxTextureSize, extensions.join(",")].join("|");
		webgl = {
			available: true,
			vendor,
			renderer,
			unmaskedVendor,
			unmaskedRenderer,
			version,
			shadingVersion,
			maxTextureSize,
			extensionsCount: extensions.length,
			softwareRenderer,
			hash: await sha256Hex(glBlob)
		};
	}

	const prototypeChecks: PrototypeCheck[] = [
		inspectPrototypeMethod("HTMLCanvasElement.prototype.toDataURL", typeof HTMLCanvasElement !== "undefined" ? HTMLCanvasElement.prototype : undefined, "toDataURL"),
		inspectPrototypeMethod("CanvasRenderingContext2D.prototype.getImageData", typeof CanvasRenderingContext2D !== "undefined" ? CanvasRenderingContext2D.prototype : undefined, "getImageData"),
		inspectPrototypeMethod("WebGLRenderingContext.prototype.getParameter", typeof WebGLRenderingContext !== "undefined" ? WebGLRenderingContext.prototype : undefined, "getParameter")
	];

	const riskFlags: string[] = [];
	if (!deterministic) riskFlags.push(`canvas_noise:${diffPixels}_pixels`);
	if (webgl.softwareRenderer) riskFlags.push(`software_renderer:${webgl.unmaskedRenderer}`);
	for (const check of prototypeChecks) {
		if (check.status === "tampered") riskFlags.push(`tampered:${check.target}`);
	}

	return {
		timestamp: new Date().toISOString(),
		canvas,
		webgl,
		prototypeChecks,
		riskFlags
	};
}

export function CanvasFingerprintTestLab({ locale = "en" }: { locale?: Locale }) {
	const t = COPY[locale] ?? COPY.en;
	const [report, setReport] = useState<AuditReport | null>(null);
	const [running, setRunning] = useState(true);
	const [copied, setCopied] = useState(false);

	const execute = useCallback(async (isManual: boolean) => {
		setRunning(true);
		if (isManual) trackToolRun("canvas-fingerprint-test", locale);
		try {
			const res = await runAudit();
			setReport(res);
		} finally {
			setRunning(false);
		}
	}, [locale]);

	useEffect(() => {
		const id = window.setTimeout(() => { void execute(false); }, 0);
		return () => window.clearTimeout(id);
	}, [execute]);

	const copyJson = async () => {
		if (!report) return;
		const payload = {
			...report,
			canvas: { ...report.canvas, previewDataUrl: undefined }
		};
		try {
			await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
			trackCopyToolOutput("canvas-fingerprint-test", "json", locale);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			// clipboard restricted
		}
	};

	const downloadJson = () => {
		if (!report) return;
		const payload = {
			...report,
			canvas: { ...report.canvas, previewDataUrl: undefined }
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "canvas-webgl-fingerprint-report.json";
		a.click();
		URL.revokeObjectURL(url);
		trackCopyToolOutput("canvas-fingerprint-test", "download_json", locale);
	};

	const riskDetected = (report?.riskFlags.length ?? 0) > 0;

	return (
		<div className="space-y-4" data-lab="canvas-fingerprint-test">
			<section className="bento-card rounded-2xl p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
					<div className="flex items-center gap-2 text-sm font-semibold">
						<Fingerprint className="h-4 w-4 text-primary" aria-hidden="true" />
						{t.title}
					</div>
					<div className="flex flex-wrap items-center gap-2">
						<button type="button" onClick={() => void execute(true)} disabled={running} className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-8 text-xs")}>
							<RefreshCw className={cn("mr-1.5 h-3.5 w-3.5", running && "animate-spin")} aria-hidden="true" />
							{running ? t.running : t.rerun}
						</button>
						<button type="button" onClick={() => void copyJson()} disabled={!report} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							{copied ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />}
							{copied ? t.copied : t.copyJson}
						</button>
						<button type="button" onClick={downloadJson} disabled={!report} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 text-xs")}>
							<Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
							{t.downloadJson}
						</button>
					</div>
				</div>

				{/* KPI Grid */}
				<div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.canvasHashLabel}</p>
						<p className="mt-1 truncate font-mono text-xs font-semibold text-foreground" title={report?.canvas.dataUrlHash1 ?? ""}>
							{report ? report.canvas.dataUrlHash1.slice(0, 18) + "…" : "—"}
						</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.webglHashLabel}</p>
						<p className="mt-1 truncate font-mono text-xs font-semibold text-foreground" title={report?.webgl.hash ?? ""}>
							{report ? report.webgl.hash.slice(0, 18) + (report.webgl.hash.length > 18 ? "…" : "") : "—"}
						</p>
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.noiseLabel}</p>
						<p className={cn("mt-1 text-xs font-semibold", report?.canvas.deterministic ? "text-emerald-400" : "text-amber-400")}>
							{report ? (report.canvas.deterministic ? t.deterministic : t.randomized) : "—"}
						</p>
						{report && <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">{t.diffPixelsFmt}: {report.canvas.diffPixels} / {report.canvas.totalPixels}</p>}
					</div>
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/60 p-3.5">
						<p className="text-[11px] text-muted-foreground">{t.entropyLabel}</p>
						<p className="mt-1 font-mono text-xs font-semibold text-foreground">
							{report ? `${report.canvas.entropyBits.toFixed(2)} bits · ${report.canvas.uniqueColors} colors` : "—"}
						</p>
						<p className="mt-0.5 text-[10px] text-muted-foreground">{t.entropyNote}</p>
					</div>
				</div>

				{/* Preview + WebGL */}
				<div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
					<div className="min-w-0 rounded-xl border border-border/80 bg-background/50 p-4">
						<p className="text-xs font-semibold">{t.previewLabel}</p>
						{report?.canvas.previewDataUrl ? (
							<div className="mt-3 overflow-hidden rounded-lg border border-border/60 bg-background p-2">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={report.canvas.previewDataUrl} alt={t.previewLabel} width={300} height={96} className="h-auto max-w-full rounded" />
							</div>
						) : (
							<div className="mt-3 h-24 rounded-lg border border-dashed border-border/60 bg-muted/20" />
						)}
						{report && (
							<div className="mt-2.5 space-y-1 break-all font-mono text-[10px] text-muted-foreground">
								<p>toDataURL #1: <span className="text-foreground">{report.canvas.dataUrlHash1}</span></p>
								<p>toDataURL #2: <span className="text-foreground">{report.canvas.dataUrlHash2}</span></p>
							</div>
						)}
					</div>

					<div className="min-w-0 rounded-xl border border-border/80 bg-background/50 p-4">
						<h3 className="text-xs font-semibold">{t.webglHeading}</h3>
						{report?.webgl.available ? (
							<div className="mt-3 space-y-1.5 break-all font-mono text-[11px]">
								<p><span className="text-muted-foreground">{t.unmaskedLabel}:</span> <span className="text-foreground">{report.webgl.unmaskedRenderer}</span></p>
								<p><span className="text-muted-foreground">Vendor:</span> <span className="text-foreground">{report.webgl.unmaskedVendor}</span></p>
								<p><span className="text-muted-foreground">Version:</span> <span className="text-foreground">{report.webgl.version}</span></p>
								<p><span className="text-muted-foreground">MAX_TEXTURE_SIZE:</span> <span className="text-foreground">{report.webgl.maxTextureSize}</span></p>
								<p><span className="text-muted-foreground">{t.extensionsLabel}:</span> <span className="text-foreground">{report.webgl.extensionsCount}</span></p>
								{report.webgl.softwareRenderer && (
									<p className="mt-2 inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-2 py-1 text-[11px] font-sans text-amber-400">
										<AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
										{t.softwareFlag}
									</p>
								)}
							</div>
						) : (
							<p className="mt-2 text-xs text-muted-foreground">{t.webglUnavailable}</p>
						)}
					</div>
				</div>

				{/* Prototype Tamper Matrix */}
				<div className="mt-4 rounded-xl border border-border/80 bg-background/50 p-4">
					<h3 className="text-xs font-semibold">{t.protoHeading}</h3>
					<div className="mt-3 overflow-x-auto">
						<table className="w-full min-w-[480px] text-left text-xs">
							<thead>
								<tr className="border-b border-border/60 text-[11px] text-muted-foreground">
									<th className="py-1.5 pr-3">API</th>
									<th className="py-1.5 pr-3">native code</th>
									<th className="py-1.5 pr-3">own descriptor</th>
									<th className="py-1.5 pr-3">Illegal invocation</th>
									<th className="py-1.5">Status</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-border/40 font-mono text-[11px]">
								{(report?.prototypeChecks ?? []).map(row => (
									<tr key={row.target}>
										<td className="py-2 pr-3 break-all">{row.target}</td>
										<td className="py-2 pr-3">{row.nativeCode ? "PASS" : "FAIL"}</td>
										<td className="py-2 pr-3">{row.ownDescriptor ? "PASS" : "FAIL"}</td>
										<td className="py-2 pr-3">{row.illegalInvocation ? "PASS" : "FAIL"}</td>
										<td className="py-2 font-sans font-semibold">
											<span className={row.status === "native" ? "text-emerald-400" : "text-amber-400"}>
												{row.status === "native" ? t.protoNative : t.protoTampered}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				{/* Summary banner */}
				<div className={cn("mt-4 rounded-xl border p-3.5 text-xs", riskDetected ? "border-amber-500/35 bg-amber-500/8 text-amber-400" : "border-emerald-500/30 bg-emerald-500/8 text-emerald-400")}>
					<p className="flex items-center gap-1.5 font-semibold">
						{riskDetected ? <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />}
						{riskDetected ? t.statusRisk : t.statusClean}
					</p>
				</div>

				<div className="mt-4 rounded-xl border border-border/70 bg-background/40 p-3.5 text-xs leading-5 text-muted-foreground">
					{locale === "zh-cn"
						? "实测提示：开启 VPN 前后重复点击「重新检测」，你会看到 Canvas 哈希通常保持不变（VPN 不拦截本地 Canvas 采集）；若启用了 Canvas Fingerprint Defender 等加噪插件，双次渲染差异像素（diffPixels）和上方原型表会标记异常。"
						: "Quick tip: Toggle your VPN and click Re-run — your Canvas 2D hash usually stays identical because VPNs only change IP routing. Extensions like Canvas Fingerprint Defender trigger noise diffs or native-code flags above."}
				</div>

				<div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
					<span className="text-muted-foreground">{t.nextHeading}</span>
					<Link href={localePath(locale, "tools/creepjs-alternative")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{t.nextCreep}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
					<Link href={localePath(locale, "tools/browserscan-alternative")} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 gap-1 px-2.5 text-[11px]")}>
						{t.nextScan}
						<ExternalLink className="h-3 w-3" aria-hidden="true" />
					</Link>
				</div>

				<p className="mt-3 text-[11px] leading-5 text-muted-foreground/85">{t.localNote}</p>
			</section>

			<ToolResultCta slug="canvas-fingerprint-test" locale={locale} riskDetected={riskDetected} />
		</div>
	);
}
