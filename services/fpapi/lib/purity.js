'use strict';

const hostingSeed = require('../seed/hosting-asns.json');
const mobileSeed = require('../seed/mobile-asns.json');
const extLinksSeed = require('../seed/ext-links.json');

const HOSTING_RDNS_RE = /(?:^|[.\-])(static|vps|cloud|server|your-server|compute|amazonaws|googleusercontent|linode|vultr|digitalocean|hetzner|ovh|contabo|host|dedi|colo)(?:[.\-\d]|$)/i;
const TOR_RDNS_RE = /(?:^|[.\-])tor(?:[.\-]?exit|node|relay)?(?:[.\-\d]|$)/i;
const VPN_PROXY_RDNS_RE = /(?:^|[.\-])(vpn|proxy|socks|exitnode|anonymizer)(?:[.\-\d]|$)/i;
const EDU_ORG_RE = /\b(university|college|institute of technology|academy|school|edu|cern|research network)\b/i;

function buildExtLinks(ip) {
  const safeIp = encodeURIComponent(String(ip || ''));
  return extLinksSeed.map((item) => ({
    id: item.id,
    name: item.name,
    descZh: item.descZh,
    descEn: item.descEn,
    url: item.url.replace('{ip}', safeIp)
  }));
}

function matchesSeed(asn, seed) {
  if (!asn) return false;
  if (asn.number && seed.asns && Object.prototype.hasOwnProperty.call(seed.asns, String(asn.number))) {
    return true;
  }
  const org = String(asn.org || '').toLowerCase();
  if (!org) return false;
  return Array.isArray(seed.keywords) && seed.keywords.some((kw) => org.includes(kw));
}

function haversineKm(a, b) {
  if (!a || !b || typeof a.lat !== 'number' || typeof a.lon !== 'number' || typeof b.lat !== 'number' || typeof b.lon !== 'number') {
    return null;
  }
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLon / 2);
  const h = s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

function purityLevel(score) {
  if (score >= 85) return { key: 'very_clean', zh: '极度纯净', en: 'Very Clean' };
  if (score >= 70) return { key: 'clean', zh: '纯净', en: 'Clean' };
  if (score >= 50) return { key: 'moderate', zh: '一般', en: 'Moderate' };
  if (score >= 30) return { key: 'poor', zh: '较差', en: 'Poor' };
  return { key: 'high_risk', zh: '高危', en: 'High Risk' };
}

/**
 * Pure IP purity evaluator using local DB signals only.
 */
function evaluateIpPurity({ ip, maxmind = null, dbip = null, asn = null, registry = null, flags = {}, blocklists = null, rdns = null, partial = false }) {
  const locatedCountry = (maxmind && maxmind.country) || (dbip && dbip.country) || null;
  const isTor = Boolean(flags.tor || (rdns && TOR_RDNS_RE.test(rdns)));
  const isVpn = Boolean(flags.vpnRange || (rdns && VPN_PROXY_RDNS_RE.test(rdns)));
  const isRelay = Boolean(flags.relay);
  const blChecked = blocklists && Array.isArray(blocklists.checked) ? blocklists.checked : [];
  const blHits = blocklists && Array.isArray(blocklists.hits) ? blocklists.hits : [];
  const isBlocklisted = Boolean(flags.blocklist || blHits.length > 0);
  const isHostingByAsn = matchesSeed(asn, hostingSeed);
  const isMobileByAsn = matchesSeed(asn, mobileSeed);
  const isHosting = Boolean(flags.hostingRange || isHostingByAsn);
  const isEdu = Boolean(asn && EDU_ORG_RE.test(asn.org || ''));

  let type = 'residential';
  if (isTor) type = 'tor';
  else if (isMobileByAsn && !isHosting) type = 'mobile';
  else if (isHosting) type = 'hosting';
  else if (isEdu) type = 'education';

  let nativeInfo = { value: null, registered: registry ? registry.country : null, located: locatedCountry };
  if (registry && registry.country && locatedCountry) {
    nativeInfo.value = registry.country.toUpperCase() === locatedCountry.toUpperCase();
  }

  const dbCountryMismatch = Boolean(
    maxmind && maxmind.country && dbip && dbip.country &&
    maxmind.country.toUpperCase() !== dbip.country.toUpperCase()
  );
  const geoDistanceKm = haversineKm(maxmind, dbip);
  const rdnsHosting = Boolean(rdns && HOSTING_RDNS_RE.test(rdns));

  const factors = [];
  let score = 100;
  const apply = (id, delta, detail) => {
    score = Math.max(0, score + delta);
    factors.push({ id, delta, detail });
  };

  if (isTor) apply('tor', -75, 'Tor exit node');
  if (isBlocklisted) apply('blocklist', blHits.length >= 2 ? -50 : -40, blHits.length ? blHits.join(', ') : 'Open-source threat blocklist');
  if (type === 'hosting') apply('hosting', -45, asn && asn.org ? asn.org : 'Datacenter / cloud network');
  if (isVpn) apply('vpn', -35, flags.vpnRange ? 'Known VPN IP range' : rdns);
  if (nativeInfo.value === false) apply('broadcast', -15, `${nativeInfo.registered} -> ${nativeInfo.located}`);
  if (dbCountryMismatch) apply('geo_mismatch', -10, `${maxmind.country} vs ${dbip.country}`);
  if (rdnsHosting && !isTor) apply('rdns', -5, rdns);

  const lvl = purityLevel(score);

  return {
    type,
    native: nativeInfo,
    flags: {
      tor: isTor,
      vpnRange: isVpn,
      hosting: Boolean(isHosting),
      relay: isRelay,
      blocklist: isBlocklisted
    },
    blocklists: {
      checked: blChecked,
      hits: blHits
    },
    dbMatch: {
      countryConsistent: !dbCountryMismatch,
      distanceKm: geoDistanceKm
    },
    rdnsHosting,
    purity: {
      score,
      levelKey: lvl.key,
      level: lvl.zh,
      levelEn: lvl.en,
      factors,
      partial: Boolean(partial)
    },
    ext: buildExtLinks(ip)
  };
}

module.exports = {
  evaluateIpPurity,
  buildExtLinks,
  purityLevel,
  HOSTING_RDNS_RE
};
