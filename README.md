# BrowserHub — Anti-Detect Browser Database & Live Fingerprint Diagnostics (2027)

BrowserHub is a multilingual static resource hub and free live browser-diagnostic lab covering 36+ anti-detect browsers, 17+ interactive zero-login diagnostic tools, 15+ browser fingerprint technologies, and 36 source-level Chromium & anti-detect engineering guides.

- **Global / English**: [https://browserhub.co/en/](https://browserhub.co/en/)
- **Português (Brasil)**: [https://browserhub.co/pt/](https://browserhub.co/pt/)
- **Русский**: [https://browserhub.co/ru/](https://browserhub.co/ru/)
- **中文 (简体)**: [https://browserhub.co/zh-cn/](https://browserhub.co/zh-cn/)
- **Home**: [https://browserhub.co/](https://browserhub.co/)
- **Related Product (Disclosure)**: [EasyBR — Free Anti-Detect Browser (5 isolated profiles)](https://www.ebrower.com/en/free-antidetect-browser/)

> Prices, quotas, and features change over time — always verify current plans on each vendor's official pricing page. EasyBR is disclosed as a related product of BrowserHub.

## 2027 Live Diagnostic Lab Tools (Free, No Login)

| Tool | Description | URL |
| --- | --- | --- |
| BrowserScan Alternative (8-in-1) | Instant fingerprint score, 11 offline IP DBs, WebRTC/DNS, Canvas/WebGL & TLS/JA4 | [Open](https://browserhub.co/en/tools/browserscan-alternative/) |
| CreepJS Alternative | Prototype lie/tamper probes, 12 Brotector/CDP checks & Worker/Iframe matrix | [Open](https://browserhub.co/en/tools/creepjs-alternative/) |
| WebRTC Leak Test | Detect STUN/TURN local, IPv4 & IPv6 ICE candidate leaks over proxies | [Open](https://browserhub.co/en/tools/webrtc-leak-test/) |
| DNS Leak Test | DNSLeakTest & BrowserLeaks DNS alternative with IPv6 + Chrome SOCKS5h flags | [Open](https://browserhub.co/en/tools/dns-leak-test/) |
| Canvas Fingerprint Test | Canvas 2D + WebGL hash, entropy, dual-render noise & `toDataURL` lie audit | [Open](https://browserhub.co/en/tools/canvas-fingerprint-test/) |
| Timezone & Language Checker | `Intl` timezone, UTC offset, `navigator.languages` & Linux/Meta checklist | [Open](https://browserhub.co/en/tools/timezone-language-checker/) |
| IP Purity Check | 11 public offline IP DBs (residential, datacenter, Tor, VPN, blocklists) | [Open](https://browserhub.co/en/tools/ip-purity-check/) |
| Scamalytics / IPQS Alternative | Transparent 0–100 purity score with multi-source cross-check links | [Open](https://browserhub.co/en/tools/scamalytics-alternative/) |
| My IP Lookup | Instant IPv4/IPv6, ASN, city, RIR native vs broadcast & WebRTC parity | [Open](https://browserhub.co/en/tools/my-ip-lookup/) |
| Proxy Speed Test | Live RTT, P95, jitter, packet loss & throughput over your real egress | [Open](https://browserhub.co/en/tools/proxy-speed-test/) |
| Proxy Format Converter | Local zero-upload batch conversion (`host:port:user:pass`, SOCKS5, HTTP, CSV/JSON) | [Open](https://browserhub.co/en/tools/proxy-format-converter/) |
| User-Agent Parser | Local UA + Client Hints (`Sec-CH-UA`) parser with JS/Python snippets | [Open](https://browserhub.co/en/tools/user-agent-parser/) |
| JA4 Fingerprint Lookup | Live HTTP/2 & TLS echo plus offline 36-char JA4 decoder | [Open](https://browserhub.co/en/tools/ja4-fingerprint-lookup/) |
| Cookie Converter | Local JSON ↔ Netscape cookie format converter with validation | [Open](https://browserhub.co/en/tools/cookie-converter/) |
| 2FA Authenticator | Pure-client RFC 6238 TOTP generator (zero upload) | [Open](https://browserhub.co/en/tools/2fa-authenticator/) |
| Whoer Alternative | Anonymity & proxy consistency audit across IP, DNS, WebRTC & OS hints | [Open](https://browserhub.co/en/tools/whoer-alternative/) |
| Iphey Alternative | Cross-context consistency audit across Window, Worker & Iframe | [Open](https://browserhub.co/en/tools/iphey-alternative/) |
| Currency & FX Fee Converter | Local 10-currency converter with editable reference rates & FX fee % | [Open](https://browserhub.co/en/tools/currency-converter/) |
| Browser Speed Test (RTT/Jitter) | Same-origin HTTP RTT, P95, jitter, failure rate & `navigator.connection` | [Open](https://browserhub.co/en/tools/speed-test/) |
| IPCheck Parity Workbench | Real exit IP, ASN, location, timezone, language, UA & WebRTC parity | [Open](https://browserhub.co/en/tools/ipcheck/) |

## Chromium & Fingerprint Browser Engineering Column (36 Bilingual Guides / 72 Pages)

Original, source-referenced engineering guides covering Chromium builds, rendering pipelines, Client Hints, CDP detection, TLS/JA4/HTTP2/HTTP3, WebRTC, storage isolation, and open-source antidetect engines:

### Builds, Source Navigation & Patch Queues
1. [Build Chromium From Source & `gn args` Guide](https://browserhub.co/en/guides/build-chromium-from-source-gn-args-guide/)
2. [Chromium Source Code Navigation Guide](https://browserhub.co/en/guides/chromium-source-code-navigation-guide/)
3. [Build Chromium on Windows & macOS Cross-Platform](https://browserhub.co/en/guides/build-chromium-windows-macos-cross-platform/)
4. [Maintain Dual Chromium Kernels & Patch Queues](https://browserhub.co/en/guides/maintain-dual-chromium-kernels-patches/)
5. [Chromium Custom Command-Line Flags Guide](https://browserhub.co/en/guides/chromium-custom-command-line-flags-guide/)
6. [Fingerprint Browser QA & CI Regression Pipeline](https://browserhub.co/en/guides/fingerprint-browser-qa-regression-pipeline/)

### Rendering, Audio, Fonts, Hardware & Client Hints
7. [Chromium Canvas & WebGL Fingerprint Source Architecture](https://browserhub.co/en/guides/chromium-canvas-webgl-fingerprint-source-architecture/)
8. [WebGL `UNMASKED_RENDERER`, ANGLE & SwiftShader Guide](https://browserhub.co/en/guides/webgl-unmasked-renderer-angle-swiftshader-guide/)
9. [Chromium AudioContext Fingerprint Architecture](https://browserhub.co/en/guides/chromium-audio-context-fingerprint-architecture/)
10. [Chromium Font Enumeration & OS Leak Architecture](https://browserhub.co/en/guides/chromium-font-enumeration-os-leak-architecture/)
11. [Chromium Screen, DPR & Hardware Concurrency Consistency](https://browserhub.co/en/guides/chromium-screen-dpr-hardware-concurrency-consistency/)
12. [Chromium Client Hints, Navigator & Timezone Parity](https://browserhub.co/en/guides/chromium-client-hints-navigator-timezone-parity/)
13. [Chromium `Intl`/ICU Timezone Override Internals](https://browserhub.co/en/guides/chromium-intl-icu-timezone-override-internals/)
14. [Chromium UA-CH GREASE Brand Ordering Guide](https://browserhub.co/en/guides/chromium-ua-ch-grease-brand-ordering-guide/)
15. [Chromium Web Worker & Service Worker Fingerprint Parity](https://browserhub.co/en/guides/chromium-web-worker-service-worker-fingerprint-parity/)
16. [Chromium Geolocation & Media Devices Permission Isolation](https://browserhub.co/en/guides/chromium-geolocation-media-devices-permission-isolation/)

### CDP, Automation & Stealth Internals
17. [Chrome DevTools Protocol `Runtime.enable` Detection](https://browserhub.co/en/guides/chrome-devtools-protocol-runtime-enable-detection-architecture/)
18. [CDP `Page.addScriptToEvaluateOnNewDocument` Pitfalls](https://browserhub.co/en/guides/cdp-page-addscripttoevaluateonnewdocument-pitfalls/)
19. [CDP `Network.getAllCookies` & Extra Headers Best Practices](https://browserhub.co/en/guides/cdp-network-cookies-extra-headers-best-practices/)
20. [`puppeteer-extra-plugin-stealth` 2027 Guide & Internals](https://browserhub.co/en/guides/puppeteer-extra-plugin-stealth-2026-internals/)
21. [`Patchright` vs `rebrowser-patches` CDP Internals](https://browserhub.co/en/guides/patchright-vs-rebrowser-patches-cdp-internals/)
22. [`undetected-chromedriver` vs `Patchright` vs `nodriver`](https://browserhub.co/en/guides/undetected-chromedriver-vs-patchright-vs-nodriver-internals/)

### TLS, HTTP/2/3, DNS, Proxy & WebRTC
23. [Chromium BoringSSL JA3/JA4 & WebRTC Leak Architecture](https://browserhub.co/en/guides/chromium-boringssl-ja3-ja4-webrtc-leak-architecture/)
24. [Chromium HTTP/2 & HTTP/3 QUIC Fingerprint Analysis](https://browserhub.co/en/guides/chromium-http2-http3-quic-fingerprint-analysis/)
25. [Chromium WebRTC ICE/SDP Proxy Leak Fix](https://browserhub.co/en/guides/chromium-webrtc-ice-sdp-proxy-leak-fix/)
26. [Chromium DoH, DNS Prefetch & Proxy Leak Architecture](https://browserhub.co/en/guides/chromium-doh-dns-prefetch-proxy-leak-architecture/)
27. [Chromium SOCKS5 & HTTP Proxy Auth Tunnel Design](https://browserhub.co/en/guides/chromium-socks5-http-proxy-auth-tunnel-design/)

### Profile Storage, Encryption & Extensions
28. [Chromium Profile Isolation & Cookie Encryption](https://browserhub.co/en/guides/chromium-profile-isolation-cookie-encryption-architecture/)
29. [Chromium App-Bound Encryption & Cookie Migration](https://browserhub.co/en/guides/chromium-app-bound-encryption-cookie-migration/)
30. [Chromium IndexedDB, localStorage & OPFS Isolation](https://browserhub.co/en/guides/chromium-indexeddb-localstorage-opfs-isolation/)
31. [Chromium Extension MV3 Profile Loading Architecture](https://browserhub.co/en/guides/chromium-extension-mv3-profile-loading-architecture/)

### Open-Source Antidetect & Privacy Browser Ecosystem
32. [`fingerprint-chromium` vs `ungoogled-chromium` Architecture](https://browserhub.co/en/guides/fingerprint-chromium-vs-ungoogled-chromium-architecture/)
33. [Camoufox Firefox Antidetect Engine Architecture](https://browserhub.co/en/guides/camoufox-firefox-antidetect-engine-architecture/)
34. [Mullvad Browser vs LibreWolf Privacy Architecture](https://browserhub.co/en/guides/mullvad-browser-vs-librewolf-privacy-architecture/)
35. [CEF / Electron vs Chromium Fingerprinting Differences](https://browserhub.co/en/guides/cef-electron-vs-chromium-fingerprinting-differences/)
36. [Open-Source Antidetect Browsers & MCP Landscape (2027)](https://browserhub.co/en/guides/open-source-antidetect-browsers-mcp-landscape-2026/)

## Regional Commercial Comparisons (2027)

- **Português (Brasil)**: [Multilogin vs AdsPower](https://browserhub.co/pt/compare/adspower-vs-multilogin/) · [GoLogin vs Dolphin Anty](https://browserhub.co/pt/compare/gologin-vs-dolphin-anty/) · [Incogniton vs GoLogin](https://browserhub.co/pt/compare/incogniton-vs-gologin/)
- **Русский**: [AdsPower vs Multilogin](https://browserhub.co/ru/compare/adspower-vs-multilogin/) · [GoLogin vs Dolphin Anty](https://browserhub.co/ru/compare/gologin-vs-dolphin-anty/) · [Incogniton vs GoLogin](https://browserhub.co/ru/compare/incogniton-vs-gologin/)
- **English**: [All 39 Browser Comparisons](https://browserhub.co/en/compare/)

## Local Development

```bash
npm install
npm run dev
```

## Full CI Build & SEO Audit

```bash
npm run ci
```

`npm run ci` runs ESLint, content-purity and editorial checks, brand asset generation, Next.js static export (`out/`), sitemap/hreflang/llms.txt checks, heading localisation checks, SEO audit, and product-evidence verification.

## Deployment

Nginx vhost examples live under `deploy/nginx/`. Production deployment uses `scripts/deploy.sh`:

| Setting | Value |
| --- | --- |
| SSH alias | `browserhub-deploy` (`root@178.156.220.215`) |
| Deploy root | `/opt/browsertools` (`current` → `releases/<timestamp>`) |
| Keep releases | `5` (`KEEP_RELEASES`) |
| Origin domain | `browsers.draxgr.cc` |
| Public domain | `browserhub.co` (Cloudflare proxied) |

```bash
bash scripts/deploy.sh
```

## Related Repositories

- GitHub catalogue: [xxjrq/antidetect-browser-hub](https://github.com/xxjrq/antidetect-browser-hub)
- Gitee catalogue: [xxjrq/antidetect-browser-hub](https://gitee.com/xxjrq/antidetect-browser-hub)
