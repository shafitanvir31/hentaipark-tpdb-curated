import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hostPath = path.resolve(root, '..', 'Hentai-Park', 'tools', 'source-runner', 'host.mjs');
const { loadSource, probeImage } = await import(pathToFileURL(hostPath).href);

const pluginPath = path.join(root, 'tpdb_curated.js');
const indexPath = path.join(root, 'index.json');

// 1. Static index.json & SHA-256 verification
const rawScript = fs.readFileSync(pluginPath, 'utf8');
const actualSha = crypto.createHash('sha256').update(rawScript, 'utf8').digest('hex');
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = index.sources?.[0];
if (!entry || entry.sha256 !== actualSha) {
  throw new Error(`index.json sha256 mismatch: expected ${actualSha}, got ${entry?.sha256}`);
}
console.log('[OK] index.json SHA-256 matches tpdb_curated.js');

// 2. Load inside real Hentai-Park runtime
const relFromAssetsSources = path.relative(
  path.resolve(root, '..', 'Hentai-Park', 'assets', 'sources'),
  pluginPath
);
const { manifest, call } = await loadSource(relFromAssetsSources, {});
console.log('[OK] Runtime loaded:', manifest.key, manifest.version, 'feeds:', manifest.feeds.length);
if (manifest.capabilities.videos !== false) throw new Error('Expected capabilities.videos === false');
if (manifest.feeds.length !== 37) throw new Error(`Expected 37 feeds (4 bundles + 33 studios), got ${manifest.feeds.length}`);
if (entry.key !== manifest.key || entry.version !== manifest.version) {
  throw new Error('index.json key/version does not match manifest');
}

// Check unauthenticated error handling
let authErrCode = null;
try { await call('feed', 'bundle_top', { page: 1 }); } catch (e) { authErrCode = e.code; }
if (authErrCode !== 'LOGIN_REQUIRED') throw new Error(`Expected LOGIN_REQUIRED when logged out, got: ${authErrCode}`);
console.log('[OK] Logged-out feed cleanly throws LOGIN_REQUIRED');

if (!process.argv.includes('--live')) {
  console.log('\nStatic verification passed.');
  process.exit(0);
}

const token = String(process.env.TPDB_TOKEN || '').trim();
if (!token) throw new Error('Set TPDB_TOKEN env var for --live verification');

const loginRes = await call('account.login', { session: token });
console.log('[OK] account.login succeeded, user:', loginRes.name);

// Test curated bundle + sample new studios (kept compact to stay well under TPDB rate limit)
for (const feedKey of ['bundle_top', 'bangbros', 'naughtyamerica', 'sislovesme', 'brattysis', 'puretaboo', 'swappz']) {
  const p1 = await call('feed', feedKey, { page: 1, options: { sort: 'recently_released' } });
  if (!p1.items?.length) throw new Error(`Feed ${feedKey} returned 0 items`);
  console.log(`[OK] feed('${feedKey}'): count=${p1.items.length}, hasNext=${p1.hasNext} | top=${p1.items[0].uploaded} [${p1.items[0].badge}] ${p1.items[0].title}`);
}

// Test dynamic sub-site filter on BangBros
const subs = await call('filterOptions', { scope: 'feed', feed: 'bangbros', filter: 'subsite', values: {} });
if (!subs || subs.length < 5) throw new Error(`filterOptions(bangbros) failed: ${subs?.length}`);
console.log(`[OK] filterOptions('bangbros'): ${subs.length} choices (sample: ${subs[1].label}=${subs[1].value})`);

// Test scoped search on Naughty America
const sNa = await call('search', { keyword: 'office', page: 1, filters: { studio: 'naughtyamerica', sort: 'most_relevant' } });
if (!sNa.items?.length) throw new Error('Search naughtyamerica failed');
console.log(`[OK] search('office', naughtyamerica): ${sNa.items.length} items | top=[${sNa.items[0].badge}] ${sNa.items[0].title}`);

// Test detail + cover probe on Naughty America scene
const det = await call('detail', sNa.items[0].id);
const img = await probeImage(det.cover);
if (!det.url || !det.authorSearch?.url || img.status !== 200 || img.bytes < 1000) {
  throw new Error('Detail/cover verification failed');
}
console.log(`[OK] detail('${det.title}'): redirect=${det.url}, cover=${img.status} ${img.type} ${img.bytes}B`);
console.log('\nALL LIVE v0.2.0 CHECKS PASSED!');
