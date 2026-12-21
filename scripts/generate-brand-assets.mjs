import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const markPath = path.join(root, "public/brand/browserhub-mark.svg");
const mark = await fs.readFile(markPath, "utf8");
const outputDir = path.join(root, "public/brand");
const iconDir = path.join(root, "public/icons");
await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(iconDir, { recursive: true });

await sharp(Buffer.from(mark)).resize(512, 512).png().toFile(path.join(outputDir, "browserhub-mark.png"));
const faviconPng = await sharp(Buffer.from(mark)).resize(256, 256).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(0, 6);
icoHeader.writeUInt8(0, 7);
icoHeader.writeUInt8(0, 8);
icoHeader.writeUInt8(0, 9);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(faviconPng.length, 14);
icoHeader.writeUInt32LE(22, 18);
await fs.writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([icoHeader, faviconPng]));
await sharp(Buffer.from(mark)).resize(192, 192).png().toFile(path.join(iconDir, "icon-192.png"));
await sharp(Buffer.from(mark)).resize(512, 512).png().toFile(path.join(iconDir, "icon-512.png"));

const gridLines = [];
for (let x = 60; x < 1200; x += 60) {
	gridLines.push(`<line x1="${x}" y1="0" x2="${x}" y2="630" stroke="#38BDF8" stroke-opacity="0.06" stroke-width="1"/>`);
}
for (let y = 60; y < 630; y += 60) {
	gridLines.push(`<line x1="0" y1="${y}" x2="1200" y2="${y}" stroke="#38BDF8" stroke-opacity="0.06" stroke-width="1"/>`);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#050A18"/>
      <stop offset="55%" stop-color="#0B152C"/>
      <stop offset="100%" stop-color="#0F1F47"/>
    </linearGradient>
    <radialGradient id="glowR" cx="85%" cy="18%" r="48%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowL" cx="12%" cy="88%" r="42%">
      <stop offset="0%" stop-color="#6366F1" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hubTxt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  ${gridLines.join("\n  ")}
  <rect width="1200" height="630" fill="url(#glowR)"/>
  <rect width="1200" height="630" fill="url(#glowL)"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="none" stroke="#38BDF8" stroke-opacity="0.16" stroke-width="1.5"/>

  <image href="data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}" x="92" y="132" width="132" height="132"/>

  <text x="92" y="346" fill="#F8FAFC" font-family="Inter, Arial, sans-serif" font-size="78" font-weight="800" letter-spacing="-2">Browser<tspan fill="url(#hubTxt)">Hub</tspan></text>
  <text x="92" y="408" fill="#CBD5E1" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="400">Antidetect Browser Database · 39 Comparisons · 6 Free Local Labs</text>

  <g transform="translate(92, 468)">
    <rect x="0" y="0" width="268" height="48" rx="24" fill="#0F172A" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1.5"/>
    <circle cx="24" cy="24" r="6" fill="#34D399"/>
    <text x="42" y="31" fill="#E2E8F0" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="600">100% Client-Side Lab</text>

    <rect x="288" y="0" width="222" height="48" rx="24" fill="#0F172A" stroke="#60A5FA" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="316" y="31" fill="#E2E8F0" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="600">Verified Sources</text>

    <rect x="530" y="0" width="190" height="48" rx="24" fill="#0F172A" stroke="#818CF8" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="562" y="31" fill="#E2E8F0" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="600">7 Languages</text>
  </g>

  <text x="1108" y="501" text-anchor="end" fill="#64748B" font-family="monospace" font-size="20" font-weight="600">browserhub.co</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(path.join(outputDir, "browserhub-og.png"));

console.log("Generated BrowserHub brand assets");
