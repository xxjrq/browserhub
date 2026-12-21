'use strict';

const net = require('net');
const dns = require('dns');
const express = require('express');
const { LruCache } = require('./lib/lru');
const { IpDataStore, isPrivateOrReserved } = require('./lib/ip-data');
const { evaluateIpPurity, buildExtLinks } = require('./lib/purity');

const STRIP_HEADERS = new Set([
  'connection',
  'x-real-ip',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
  'x-forwarded-url',
  'x-fp-proto',
  'x-fp-tls',
  'x-fp-cipher',
  'x-fp-ciphers',
  'x-fp-curves',
  'x-fp-port',
  'cf-connecting-ip',
  'cf-ipcountry',
  'cf-ray',
  'cf-visitor',
  'cdn-loop',
  'true-client-ip'
]);

function normalizeIp(raw) {
  if (!raw) return '';
  let s = String(raw).trim();
  if (s.includes(',')) s = s.split(',')[0].trim();
  if (s.startsWith('::ffff:')) {
    const mapped = s.slice(7);
    if (net.isIP(mapped) === 4) return mapped;
  }
  return s;
}

function getClientIp(req) {
  const candidates = [
    req.headers['cf-connecting-ip'],
    req.headers['true-client-ip'],
    req.headers['x-real-ip'],
    req.headers['x-forwarded-for'],
    req.socket && req.socket.remoteAddress
  ];
  for (const c of candidates) {
    const ip = normalizeIp(c);
    if (net.isIP(ip)) return ip;
  }
  return '127.0.0.1';
}

function parseListHeader(val) {
  if (!val) return [];
  return String(val)
    .split(/[:,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function preserveRawHeaders(rawHeaders) {
  const out = [];
  if (!Array.isArray(rawHeaders)) return out;
  for (let i = 0; i < rawHeaders.length; i += 2) {
    const name = String(rawHeaders[i] || '');
    const val = String(rawHeaders[i + 1] || '');
    if (STRIP_HEADERS.has(name.toLowerCase())) continue;
    out.push([name, val]);
  }
  return out;
}

function reverseDnsWithTimeout(ip, timeoutMs = 800) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, timeoutMs);
    dns.promises.reverse(ip).then(
      (hosts) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(Array.isArray(hosts) && hosts[0] ? hosts[0] : null);
        }
      },
      () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(null);
        }
      }
    );
  });
}

const ALLOWED_ORIGINS = new Set([
  'https://browserhub.co',
  'https://www.browserhub.co',
  'https://browsers.draxgr.cc'
]);
const LOCAL_ORIGIN_RE = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/;

function isAllowedOrigin(origin) {
  if (!origin) return true;
  return ALLOWED_ORIGINS.has(origin) || LOCAL_ORIGIN_RE.test(origin);
}

function createRateLimiter(limit, windowMs) {
  const buckets = new Map();
  return function check(key) {
    const now = Date.now();
    const cutoff = now - windowMs;
    let hits = buckets.get(key);
    if (!hits) {
      hits = [];
      buckets.set(key, hits);
    }
    while (hits.length && hits[0] <= cutoff) hits.shift();
    if (hits.length >= limit) return false;
    hits.push(now);
    if (buckets.size > 10000) {
      for (const [k, arr] of buckets) {
        if (!arr.length || arr[arr.length - 1] <= cutoff) buckets.delete(k);
      }
    }
    return true;
  };
}

function createApp(options = {}) {
  const store = options.store || new IpDataStore();
  const cache = options.cache || new LruCache(50000, 3600000);
  const reverseFn = options.reverseDns || reverseDnsWithTimeout;
  const manualLimit = Number.isInteger(options.manualRateLimit) ? options.manualRateLimit : 30;
  const manualWindowMs = Number.isInteger(options.manualRateWindowMs) ? options.manualRateWindowMs : 60000;
  const checkManualRate = createRateLimiter(manualLimit, manualWindowMs);
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    const origin = req.headers.origin;
    if (origin) {
      if (isAllowedOrigin(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      } else {
        if (req.method === 'OPTIONS') return res.status(403).end();
        if (req.path === '/ip' || req.path === '/echo') {
          return res.status(403).json({ ok: false, error: 'forbidden_origin' });
        }
      }
    }
    if (req.method === 'OPTIONS') return res.status(204).end();
    next();
  });

  app.get('/health', (req, res) => {
    res.json({
      ok: true,
      service: 'browserhub-fpapi',
      uptime: Math.round(process.uptime()),
      dataStatus: store.getStatus()
    });
  });

  app.get('/echo', (req, res) => {
    const ip = getClientIp(req);
    const ipVersion = net.isIP(ip);
    const proto = req.headers['x-fp-proto'] || `HTTP/${req.httpVersion}`;
    const tls = req.headers['x-fp-tls'] || null;
    const cipher = req.headers['x-fp-cipher'] || null;
    const clientCiphers = parseListHeader(req.headers['x-fp-ciphers']);
    const curves = parseListHeader(req.headers['x-fp-curves']);
    const cfCountry = req.headers['cf-ipcountry'] ? String(req.headers['cf-ipcountry']).toUpperCase() : null;

    res.json({
      ok: true,
      ip,
      ipVersion,
      cfCountry,
      http: {
        version: String(proto),
        tls: tls ? String(tls) : null,
        cipher: cipher ? String(cipher) : null,
        clientCiphers,
        curves
      },
      headers: preserveRawHeaders(req.rawHeaders),
      ts: Date.now()
    });
  });

  app.get('/ip', async (req, res) => {
    const start = Date.now();
    const rawQueryIp = req.query.ip !== undefined ? normalizeIp(req.query.ip) : '';
    const isSelf = !rawQueryIp;
    const targetIp = rawQueryIp || getClientIp(req);

    if (!net.isIP(targetIp)) {
      return res.status(400).json({ ok: false, error: 'invalid_ip', ext: [] });
    }

    if (!isSelf) {
      const clientIp = getClientIp(req);
      if (!checkManualRate(clientIp)) {
        return res.status(429).json({ ok: false, error: 'rate_limited', ext: buildExtLinks(targetIp) });
      }
    }

    if (isPrivateOrReserved(targetIp)) {
      return res.json({
        ok: true,
        ip: targetIp,
        ipVersion: net.isIP(targetIp),
        isSelf,
        private: true,
        geo: [],
        asn: null,
        registry: null,
        type: 'private',
        native: { value: null, registered: null, located: null },
        flags: { tor: false, vpnRange: false, hosting: false, relay: false, blocklist: false },
        blocklists: { checked: [], hits: [] },
        rdns: null,
        purity: null,
        dataVersion: store.getStatus().dataVersion,
        ext: [],
        elapsedMs: Date.now() - start
      });
    }

    const cached = cache.get(targetIp);
    if (cached) {
      return res.json({ ...cached, isSelf, cached: true, elapsedMs: Date.now() - start });
    }

    let timeoutHandle;
    try {
      const workPromise = (async () => {
        const looked = store.lookupIp(targetIp);
        if (!looked) throw new Error('lookup_failed');
        const rdns = await reverseFn(targetIp, 800);
        const evalRes = evaluateIpPurity({
          ip: targetIp,
          maxmind: looked.maxmind,
          dbip: looked.dbip,
          asn: looked.asn,
          registry: looked.registry,
          flags: looked.flags,
          blocklists: looked.blocklists,
          rdns,
          partial: looked.partial
        });
        return {
          ok: true,
          ip: targetIp,
          ipVersion: looked.ipVersion,
          private: false,
          geo: looked.geo,
          asn: looked.asn,
          registry: looked.registry,
          type: evalRes.type,
          native: evalRes.native,
          flags: evalRes.flags,
          blocklists: evalRes.blocklists,
          dbMatch: evalRes.dbMatch,
          rdns,
          purity: evalRes.purity,
          dataVersion: looked.dataVersion,
          ext: evalRes.ext
        };
      })();

      const timeoutPromise = new Promise((_, reject) => {
        timeoutHandle = setTimeout(() => reject(new Error('timeout')), 2500);
      });

      const payload = await Promise.race([workPromise, timeoutPromise]);
      clearTimeout(timeoutHandle);
      cache.set(targetIp, payload);
      return res.json({ ...payload, isSelf, cached: false, elapsedMs: Date.now() - start });
    } catch {
      clearTimeout(timeoutHandle);
      return res.json({
        ok: false,
        ip: targetIp,
        isSelf,
        ext: buildExtLinks(targetIp),
        elapsedMs: Date.now() - start
      });
    }
  });

  return { app, store, cache };
}

async function startServer() {
  const port = Number(process.env.FPAPI_PORT || 3018);
  const host = process.env.FPAPI_HOST || '127.0.0.1';
  const { app, store, cache } = createApp();
  await store.reload();

  process.on('SIGHUP', () => {
    store.reload().then(() => {
      cache.clear();
      console.log('[browserhub-fpapi] reloaded local IP data');
    }).catch((err) => {
      console.error('[browserhub-fpapi] reload failed:', err && err.message);
    });
  });

  const server = app.listen(port, host, () => {
    console.log(`[browserhub-fpapi] listening on http://${host}:${port} (dataVersion=${store.getStatus().dataVersion})`);
  });
  return { app, server, store, cache };
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('[browserhub-fpapi] startup failed:', err);
    process.exit(1);
  });
}

module.exports = {
  createApp,
  startServer,
  normalizeIp,
  preserveRawHeaders
};
