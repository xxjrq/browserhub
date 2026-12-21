#!/usr/bin/env bash
set -euo pipefail

# Atomic updater for free offline IP datasets used by browserhub-fpapi.
# Keeps existing files untouched if any download or validation fails.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="$SCRIPT_DIR/data"
TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/browserhub-fpapi-data.XXXXXX")"
trap 'rm -rf "$TMP_DIR"' EXIT

mkdir -p "$DATA_DIR"
MONTH="$(date -u +%Y-%m)"
PREV_MONTH="$(date -u -d '1 month ago' +%Y-%m 2>/dev/null || date -u -v-1m +%Y-%m 2>/dev/null || echo "$MONTH")"

fetch_to() {
  local url="$1"
  local dest="$2"
  curl -fsSL --retry 3 --retry-delay 2 --connect-timeout 10 --max-time 90 "$url" -o "$dest" && [ -s "$dest" ]
}

fetch_any() {
  local dest="$1"
  shift
  for url in "$@"; do
    if fetch_to "$url" "$dest"; then
      return 0
    fi
  done
  return 1
}

# 1. DB-IP Lite City & ASN (CC BY 4.0) with previous-month fallback
if fetch_any "$TMP_DIR/dbip-city.mmdb.gz" \
  "https://download.db-ip.com/free/dbip-city-lite-${MONTH}.mmdb.gz" \
  "https://download.db-ip.com/free/dbip-city-lite-${PREV_MONTH}.mmdb.gz"; then
  gzip -dc "$TMP_DIR/dbip-city.mmdb.gz" > "$TMP_DIR/dbip-city-lite.mmdb"
  [ -s "$TMP_DIR/dbip-city-lite.mmdb" ] && mv -f "$TMP_DIR/dbip-city-lite.mmdb" "$DATA_DIR/dbip-city-lite.mmdb"
  echo "[ok] dbip-city-lite.mmdb"
else
  echo "[warn] failed dbip-city-lite, keeping existing"
fi

if fetch_any "$TMP_DIR/dbip-asn.mmdb.gz" \
  "https://download.db-ip.com/free/dbip-asn-lite-${MONTH}.mmdb.gz" \
  "https://download.db-ip.com/free/dbip-asn-lite-${PREV_MONTH}.mmdb.gz"; then
  gzip -dc "$TMP_DIR/dbip-asn.mmdb.gz" > "$TMP_DIR/dbip-asn-lite.mmdb"
  [ -s "$TMP_DIR/dbip-asn-lite.mmdb" ] && mv -f "$TMP_DIR/dbip-asn-lite.mmdb" "$DATA_DIR/dbip-asn-lite.mmdb"
  echo "[ok] dbip-asn-lite.mmdb"
else
  echo "[warn] failed dbip-asn-lite, keeping existing"
fi

# 2. Tor bulk exit list (official + GitHub mirror fallback)
if fetch_any "$TMP_DIR/tor-exits.txt" \
  "https://check.torproject.org/torbulkexitlist" \
  "https://raw.githubusercontent.com/SecOps-Institute/Tor-IP-Addresses/master/tor-exit-nodes.lst"; then
  mv -f "$TMP_DIR/tor-exits.txt" "$DATA_DIR/tor-exits.txt"
  echo "[ok] tor-exits.txt"
else
  echo "[warn] failed tor-exits.txt, keeping existing"
fi

# 3. Apple iCloud Private Relay egress ranges
if fetch_to "https://mask-api.icloud.com/egress-ip-ranges.csv" "$TMP_DIR/icloud-relay.csv"; then
  mv -f "$TMP_DIR/icloud-relay.csv" "$DATA_DIR/icloud-relay.csv"
  echo "[ok] icloud-relay.csv"
else
  echo "[warn] failed icloud-relay.csv, keeping existing"
fi

# 4. Datacenter & VPN CIDRs (X4BNet lists)
if fetch_to "https://raw.githubusercontent.com/X4BNet/lists_vpn/main/output/datacenter/ipv4.txt" "$TMP_DIR/hosting-ranges.txt"; then
  mv -f "$TMP_DIR/hosting-ranges.txt" "$DATA_DIR/hosting-ranges.txt"
  echo "[ok] hosting-ranges.txt"
else
  echo "[warn] failed hosting-ranges.txt, keeping existing"
fi

if fetch_to "https://raw.githubusercontent.com/X4BNet/lists_vpn/main/output/vpn/ipv4.txt" "$TMP_DIR/vpn-ranges.txt"; then
  mv -f "$TMP_DIR/vpn-ranges.txt" "$DATA_DIR/vpn-ranges.txt"
  echo "[ok] vpn-ranges.txt"
else
  echo "[warn] failed vpn-ranges.txt, keeping existing"
fi

# 5. Free open-source threat blocklists (FireHOL L1/L2, Spamhaus DROP, StopForumSpam 30d)
if fetch_to "https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/firehol_level1.netset" "$TMP_DIR/firehol-level1.netset"; then
  mv -f "$TMP_DIR/firehol-level1.netset" "$DATA_DIR/firehol-level1.netset"
  echo "[ok] firehol-level1.netset"
else
  echo "[warn] failed firehol-level1.netset, keeping existing"
fi

if fetch_to "https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/firehol_level2.netset" "$TMP_DIR/firehol-level2.netset"; then
  mv -f "$TMP_DIR/firehol-level2.netset" "$DATA_DIR/firehol-level2.netset"
  echo "[ok] firehol-level2.netset"
else
  echo "[warn] failed firehol-level2.netset, keeping existing"
fi

if fetch_to "https://www.spamhaus.org/drop/drop.txt" "$TMP_DIR/spamhaus-drop.txt"; then
  mv -f "$TMP_DIR/spamhaus-drop.txt" "$DATA_DIR/spamhaus-drop.txt"
  echo "[ok] spamhaus-drop.txt"
else
  echo "[warn] failed spamhaus-drop.txt, keeping existing"
fi

if fetch_to "https://raw.githubusercontent.com/firehol/blocklist-ipsets/master/stopforumspam_30d.ipset" "$TMP_DIR/stopforumspam.ipset"; then
  mv -f "$TMP_DIR/stopforumspam.ipset" "$DATA_DIR/stopforumspam.ipset"
  echo "[ok] stopforumspam.ipset"
else
  echo "[warn] failed stopforumspam.ipset, keeping existing"
fi

# 6. RIR delegated-extended files -> rir-delegated.json
RIR_DIR="$TMP_DIR/rir"
mkdir -p "$RIR_DIR"
fetch_to "https://ftp.arin.net/pub/stats/arin/delegated-arin-extended-latest" "$RIR_DIR/arin.txt" || true
fetch_to "https://ftp.ripe.net/pub/stats/ripencc/delegated-ripencc-extended-latest" "$RIR_DIR/ripencc.txt" || true
fetch_to "https://ftp.apnic.net/pub/stats/apnic/delegated-apnic-extended-latest" "$RIR_DIR/apnic.txt" || true
fetch_to "https://ftp.lacnic.net/pub/stats/lacnic/delegated-lacnic-extended-latest" "$RIR_DIR/lacnic.txt" || true
fetch_to "https://ftp.afrinic.net/pub/stats/afrinic/delegated-afrinic-extended-latest" "$RIR_DIR/afrinic.txt" || true

node - "$RIR_DIR" "$TMP_DIR/rir-delegated.json" <<'NODE'
const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
const out = process.argv[3];
function ipToInt(ip) {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some(x => !Number.isInteger(x) || x < 0 || x > 255)) return null;
  return (((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0);
}
const v4 = [];
for (const file of fs.readdirSync(dir)) {
  const lines = fs.readFileSync(path.join(dir, file), 'utf8').split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.startsWith('#')) continue;
    const cols = line.split('|');
    if (cols.length < 7) continue;
    const [rir, cc, type, startIp, value, , status] = cols;
    if (type !== 'ipv4' || !cc || cc.length !== 2) continue;
    if (status !== 'allocated' && status !== 'assigned') continue;
    const start = ipToInt(startIp);
    const count = Number(value);
    if (start === null || !Number.isInteger(count) || count <= 0) continue;
    v4.push([start, (start + count - 1) >>> 0, rir, cc.toUpperCase()]);
  }
}
if (v4.length > 1000) {
  v4.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(out, JSON.stringify({ v4 }));
}
NODE

if [ -s "$TMP_DIR/rir-delegated.json" ]; then
  mv -f "$TMP_DIR/rir-delegated.json" "$DATA_DIR/rir-delegated.json"
  echo "[ok] rir-delegated.json"
else
  echo "[warn] skipped rir-delegated.json"
fi

date -u +%Y-%m-%d > "$DATA_DIR/version.txt"

if command -v pm2 >/dev/null 2>&1; then
  pm2 sendSignal SIGHUP browserhub-fpapi >/dev/null 2>&1 || true
fi
echo "[done] updated browserhub-fpapi data ($(cat "$DATA_DIR/version.txt"))"
