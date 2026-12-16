import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hostPath = path.resolve(root, '..', 'Hentai-Park', 'tools', 'source-runner', 'host.mjs');
const { loadSource, probeImage } = await import(pathToFileURL(hostPath).href);

const pluginPath = path.join(root, 'tpdb_curated.js');
const indexPath = path.join(root, 'index.json');

const rawScript = fs.readFileSync(pluginPath, 'utf8');
const actualSha = crypto.createHash('sha256').update(rawScript, 'utf8').digest('hex');
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const entry = index.sources?.[0];
if (!entry || entry.sha256 !== actualSha) {
  throw new Error(`index.json sha256 mismatch: expected ${actualSha}, got ${entry?.sha256}`);
}
console.log('[OK] index.json SHA-256 matches tpdb_curated.js');

const relFromAssetsSources = path.relative(
  path.resolve(root, '..', 'Hentai-Park', 'assets', 'sources'),
  pluginPath
);
const { manifest, call } = await loadSource(relFromAssetsSources, {});
console.log('[OK] Runtime loaded:', manifest.key, manifest.version, 'feeds:', manifest.feeds.length, 'defaultFeed:', manifest.defaultFeed);
if (manifest.capabilities.videos !== false) throw new Error('Expected capabilities.videos === false');
if (manifest.feeds.length !== 38) throw new Error(`Expected 38 feeds (all_33 + 4 bundles + 33 studios), got ${manifest.feeds.length}`);
if (entry.key !== manifest.key || entry.version !== manifest.version) {
  throw new Error('index.json key/version does not match manifest');
}

let authErrCode = null;
try { await call('feed', 'all_33', { page: 1 }); } catch (e) { authErrCode = e.code; }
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

// Cold page 1 fetch of All 33 Latest
const t0 = Date.now();
const p1 = await call('feed', 'all_33', { page: 1, options: { sort: 'recently_released' } });
const dt1 = Date.now() - t0;
if (!p1.items?.length) throw new Error('all_33 page 1 returned 0 items');
console.log(`[OK] feed('all_33') p1: count=${p1.items.length}, hasNext=${p1.hasNext}, time=${dt1}ms`);
console.log('     sample top 6:', p1.items.slice(0, 6).map((x) => `${x.uploaded} [${x.authors?.[0]}]`).join(' | '));
if (p1.items.some((x) => x.badge)) throw new Error('Expected no badge overlay on thumbnails');

// Cached page 2 & page 3 (should be instant, 0 extra API calls!)
const t2 = Date.now();
const p2 = await call('feed', 'all_33', { page: 2, options: { sort: 'recently_released' } });
const p3 = await call('feed', 'all_33', { page: 3, options: { sort: 'recently_released' } });
const dtCache = Date.now() - t2;
const ids1 = new Set(p1.items.map((x) => x.id));
const overlap = p2.items.filter((x) => ids1.has(x.id)).length;
console.log(`[OK] feed('all_33') p2=${p2.items.length}, p3=${p3.items.length}, overlap=${overlap}, cacheTime=${dtCache}ms`);
if (!p2.items.length || !p3.items.length || overlap > 0) throw new Error('all_33 pagination/cache check failed');

// Verify distinct studios across pages 1-3
const distinctBadges = new Set([...p1.items, ...p2.items, ...p3.items].map((x) => x.authors?.[0]).filter(Boolean));
console.log(`[OK] Distinct studio/sub-site labels below thumbnails in top 90 items: ${distinctBadges.size} (${[...distinctBadges].slice(0, 10).join(', ')}...)`);

// Detail + cover check on top item
const det = await call('detail', p1.items[0].id);
const img = await probeImage(det.cover);
if (!det.url || !det.authorSearch?.url || img.status !== 200 || img.bytes < 1000) {
  throw new Error('Detail/cover verification failed');
}
console.log(`[OK] detail('${det.title}'): redirect=${det.url}, cover=${img.status} ${img.type} ${img.bytes}B`);
console.log('\nALL LIVE v0.3.0 CHECKS PASSED!');
