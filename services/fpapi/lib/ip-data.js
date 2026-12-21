'use strict';

const fs = require('fs');
const path = require('path');
const net = require('net');
const maxmind = require('maxmind');

const FP_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(FP_ROOT, 'data');
const MAXMIND_CITY_PATH = path.resolve(FP_ROOT, '../static/GeoIP2-City.mmdb');

function ipv4ToInt(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let n = 0;
  for (let i = 0; i < 4; i++) {
    const v = Number(parts[i]);
    if (!Number.isInteger(v) || v < 0 || v > 255) return null;
    n = (n << 8) | v;
  }
  return n >>> 0;
}

function expandIpv6(ip) {
  let addr = String(ip).toLowerCase().split('%')[0];
  if (addr.includes('.')) {
    const lastColon = addr.lastIndexOf(':');
    const v4 = ipv4ToInt(addr.slice(lastColon + 1));
    if (v4 === null) return null;
    const hi = ((v4 >>> 16) & 0xffff).toString(16);
    const lo = (v4 & 0xffff).toString(16);
    addr = addr.slice(0, lastColon + 1) + hi + ':' + lo;
  }
  const halves = addr.split('::');
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - (left.length + right.length);
  if (halves.length === 1 && missing !== 0) return null;
  if (missing < 0) return null;
  const groups = [...left, ...Array(missing).fill('0'), ...right];
  if (groups.length !== 8) return null;
  let big = 0n;
  for (const g of groups) {
    const v = parseInt(g || '0', 16);
    if (Number.isNaN(v) || v < 0 || v > 0xffff) return null;
    big = (big << 16n) | BigInt(v);
  }
  return big;
}

function parseCidrV4(cidr) {
  const [ipStr, maskStr] = String(cidr).trim().split('/');
  const base = ipv4ToInt(ipStr);
  if (base === null) return null;
  const prefix = maskStr === undefined ? 32 : Number(maskStr);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const start = (base & mask) >>> 0;
  const end = (start | (~mask >>> 0)) >>> 0;
  return { start, end };
}

function parseCidrV6(cidr) {
  const [ipStr, maskStr] = String(cidr).trim().split('/');
  const base = expandIpv6(ipStr);
  if (base === null) return null;
  const prefix = maskStr === undefined ? 128 : Number(maskStr);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) return null;
  const shift = BigInt(128 - prefix);
  const netAddr = (base >> shift) << shift;
  return { netAddr, shift };
}

function mergeV4Intervals(list) {
  if (!list.length) return [];
  list.sort((a, b) => a.start - b.start || a.end - b.end);
  const out = [list[0]];
  for (let i = 1; i < list.length; i++) {
    const cur = list[i];
    const prev = out[out.length - 1];
    if (cur.start <= prev.end + 1) {
      if (cur.end > prev.end) prev.end = cur.end;
    } else {
      out.push(cur);
    }
  }
  return out;
}

function bsearchV4Intervals(intervals, ipInt) {
  let lo = 0;
  let hi = intervals.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const item = intervals[mid];
    if (ipInt < item.start) hi = mid - 1;
    else if (ipInt > item.end) lo = mid + 1;
    else return item;
  }
  return null;
}

function isPrivateOrReserved(ip) {
  const v = net.isIP(ip);
  if (v === 4) {
    const n = ipv4ToInt(ip);
    if (n === null) return true;
    const b0 = (n >>> 24) & 0xff;
    const b1 = (n >>> 16) & 0xff;
    if (b0 === 0 || b0 === 10 || b0 === 127) return true;
    if (b0 === 100 && b1 >= 64 && b1 <= 127) return true;
    if (b0 === 169 && b1 === 254) return true;
    if (b0 === 172 && b1 >= 16 && b1 <= 31) return true;
    if (b0 === 192 && b1 === 168) return true;
    if (b0 === 192 && b1 === 0 && ((n >>> 8) & 0xff) === 2) return true;
    if (b0 === 198 && (b1 === 18 || b1 === 19)) return true;
    if (b0 >= 224) return true;
    return false;
  }
  if (v === 6) {
    const lower = ip.toLowerCase();
    if (lower === '::1' || lower === '::') return true;
    if (lower.startsWith('fe80:') || lower.startsWith('fc') || lower.startsWith('fd')) return true;
    if (lower.startsWith('::ffff:')) {
      const mapped = lower.slice(7);
      if (net.isIP(mapped) === 4) return isPrivateOrReserved(mapped);
    }
    return false;
  }
  return true;
}

function readTextLines(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
}

function loadCidrFile(filePath) {
  const lines = readTextLines(filePath);
  if (!lines) return null;
  const v4 = [];
  const v6 = [];
  for (const raw of lines) {
    const line = raw.split('#')[0].split(';')[0].trim();
    if (!line) continue;
    const token = line.split(/[,\s]+/)[0];
    if (!token) continue;
    if (token.includes(':')) {
      const p = parseCidrV6(token);
      if (p) v6.push(p);
    } else if (token.includes('.')) {
      const p = parseCidrV4(token);
      if (p) v4.push(p);
    }
  }
  return { v4: mergeV4Intervals(v4), v6 };
}

function loadIpSetFile(filePath) {
  const lines = readTextLines(filePath);
  if (!lines) return null;
  const set = new Set();
  for (const raw of lines) {
    const line = raw.split('#')[0].split(';')[0].trim();
    if (!line) continue;
    if (net.isIP(line)) set.add(line.toLowerCase());
  }
  return set;
}

function matchCidrSet(compiled, ip, v) {
  if (!compiled) return false;
  if (v === 4) {
    const n = ipv4ToInt(ip);
    return n !== null && bsearchV4Intervals(compiled.v4, n) !== null;
  }
  if (v === 6) {
    const b = expandIpv6(ip);
    if (b === null) return false;
    for (const item of compiled.v6) {
      if (((b >> item.shift) << item.shift) === item.netAddr) return true;
    }
  }
  return false;
}

function extractCityRecord(rec, src) {
  if (!rec) return null;
  const country = (rec.country && rec.country.iso_code) || (rec.registered_country && rec.registered_country.iso_code) || null;
  const region = Array.isArray(rec.subdivisions) && rec.subdivisions[0] && rec.subdivisions[0].names
    ? (rec.subdivisions[0].names.en || '')
    : '';
  const city = rec.city && rec.city.names ? (rec.city.names.en || '') : '';
  const lat = rec.location && typeof rec.location.latitude === 'number' ? Number(rec.location.latitude.toFixed(4)) : null;
  const lon = rec.location && typeof rec.location.longitude === 'number' ? Number(rec.location.longitude.toFixed(4)) : null;
  const tz = rec.location && rec.location.time_zone ? rec.location.time_zone : null;
  if (!country && !city && lat === null) return null;
  return { src, country, region, city, lat, lon, tz };
}

class IpDataStore {
  constructor() {
    this.maxmindCity = null;
    this.dbipCity = null;
    this.dbipAsn = null;
    this.rirV4 = null;
    this.hostingCidrs = null;
    this.vpnCidrs = null;
    this.relayCidrs = null;
    this.torExits = null;
    this.blocklists = [];
    this.dataVersion = null;
    this.loadedAt = null;
    this.loadedFiles = {};
  }

  async reload() {
    const loadedFiles = {};

    if (fs.existsSync(MAXMIND_CITY_PATH)) {
      this.maxmindCity = await maxmind.open(MAXMIND_CITY_PATH);
      loadedFiles.maxmindCity = true;
    } else {
      this.maxmindCity = null;
      loadedFiles.maxmindCity = false;
    }

    const dbipCityPath = path.join(DATA_DIR, 'dbip-city-lite.mmdb');
    if (fs.existsSync(dbipCityPath)) {
      this.dbipCity = await maxmind.open(dbipCityPath);
      loadedFiles.dbipCity = true;
    } else {
      this.dbipCity = null;
      loadedFiles.dbipCity = false;
    }

    const dbipAsnPath = path.join(DATA_DIR, 'dbip-asn-lite.mmdb');
    if (fs.existsSync(dbipAsnPath)) {
      this.dbipAsn = await maxmind.open(dbipAsnPath);
      loadedFiles.dbipAsn = true;
    } else {
      this.dbipAsn = null;
      loadedFiles.dbipAsn = false;
    }

    const rirPath = path.join(DATA_DIR, 'rir-delegated.json');
    if (fs.existsSync(rirPath)) {
      try {
        const raw = JSON.parse(fs.readFileSync(rirPath, 'utf8'));
        const list = Array.isArray(raw.v4) ? raw.v4 : [];
        list.sort((a, b) => a[0] - b[0]);
        this.rirV4 = list.map((it) => ({ start: it[0], end: it[1], rir: it[2], country: it[3] }));
        loadedFiles.rir = true;
      } catch {
        this.rirV4 = null;
        loadedFiles.rir = false;
      }
    } else {
      this.rirV4 = null;
      loadedFiles.rir = false;
    }

    this.hostingCidrs = loadCidrFile(path.join(DATA_DIR, 'hosting-ranges.txt'));
    loadedFiles.hostingCidrs = Boolean(this.hostingCidrs);

    this.vpnCidrs = loadCidrFile(path.join(DATA_DIR, 'vpn-ranges.txt'));
    loadedFiles.vpnCidrs = Boolean(this.vpnCidrs);

    this.relayCidrs = loadCidrFile(path.join(DATA_DIR, 'icloud-relay.csv'));
    loadedFiles.relayCidrs = Boolean(this.relayCidrs);

    this.torExits = loadIpSetFile(path.join(DATA_DIR, 'tor-exits.txt'));
    loadedFiles.torExits = Boolean(this.torExits);

    const blocklistDefs = [
      { id: 'fireholL1', name: 'FireHOL Level 1', file: 'firehol-level1.netset' },
      { id: 'fireholL2', name: 'FireHOL Level 2', file: 'firehol-level2.netset' },
      { id: 'spamhausDrop', name: 'Spamhaus DROP', file: 'spamhaus-drop.txt' },
      { id: 'stopforumspam', name: 'StopForumSpam', file: 'stopforumspam.ipset' }
    ];
    const loadedBlocklists = [];
    for (const def of blocklistDefs) {
      const compiled = loadCidrFile(path.join(DATA_DIR, def.file));
      loadedFiles[def.id] = Boolean(compiled);
      if (compiled) loadedBlocklists.push({ id: def.id, name: def.name, data: compiled });
    }
    this.blocklists = loadedBlocklists;

    const verPath = path.join(DATA_DIR, 'version.txt');
    if (fs.existsSync(verPath)) {
      this.dataVersion = fs.readFileSync(verPath, 'utf8').trim();
    } else if (fs.existsSync(MAXMIND_CITY_PATH)) {
      this.dataVersion = fs.statSync(MAXMIND_CITY_PATH).mtime.toISOString().slice(0, 10);
    } else {
      this.dataVersion = new Date().toISOString().slice(0, 10);
    }

    this.loadedFiles = loadedFiles;
    this.loadedAt = Date.now();
    return this.getStatus();
  }

  getStatus() {
    const optionalMissing = !this.loadedFiles.dbipCity || !this.loadedFiles.dbipAsn || !this.loadedFiles.rir;
    return {
      dataVersion: this.dataVersion,
      loadedAt: this.loadedAt,
      partial: optionalMissing,
      loadedFiles: { ...this.loadedFiles }
    };
  }

  lookupIp(ip) {
    const v = net.isIP(ip);
    if (!v) return null;

    let mmRec = null;
    if (this.maxmindCity) {
      try {
        mmRec = extractCityRecord(this.maxmindCity.get(ip), 'maxmind');
      } catch {
        mmRec = null;
      }
    }

    let dbipRec = null;
    if (this.dbipCity) {
      try {
        dbipRec = extractCityRecord(this.dbipCity.get(ip), 'dbip');
      } catch {
        dbipRec = null;
      }
    }

    let asn = null;
    if (this.dbipAsn) {
      try {
        const a = this.dbipAsn.get(ip);
        if (a && (a.autonomous_system_number || a.autonomous_system_organization)) {
          asn = {
            number: a.autonomous_system_number || null,
            org: a.autonomous_system_organization || ''
          };
        }
      } catch {
        asn = null;
      }
    }

    let registry = null;
    if (v === 4 && this.rirV4) {
      const n = ipv4ToInt(ip);
      if (n !== null) {
        const hit = bsearchV4Intervals(this.rirV4, n);
        if (hit) registry = { rir: hit.rir, country: hit.country };
      }
    }

    const checkedNames = [];
    const hitNames = [];
    if (Array.isArray(this.blocklists)) {
      for (const bl of this.blocklists) {
        checkedNames.push(bl.name);
        if (matchCidrSet(bl.data, ip, v)) hitNames.push(bl.name);
      }
    }

    const flags = {
      tor: Boolean(this.torExits && this.torExits.has(ip.toLowerCase())),
      vpnRange: matchCidrSet(this.vpnCidrs, ip, v),
      hostingRange: matchCidrSet(this.hostingCidrs, ip, v),
      relay: matchCidrSet(this.relayCidrs, ip, v),
      blocklist: hitNames.length > 0
    };

    const geo = [];
    if (mmRec) geo.push(mmRec);
    if (dbipRec) geo.push(dbipRec);

    return {
      ip,
      ipVersion: v,
      geo,
      maxmind: mmRec,
      dbip: dbipRec,
      asn,
      registry,
      flags,
      blocklists: { checked: checkedNames, hits: hitNames },
      dataVersion: this.dataVersion,
      partial: this.getStatus().partial
    };
  }
}

module.exports = {
  IpDataStore,
  ipv4ToInt,
  isPrivateOrReserved
};
