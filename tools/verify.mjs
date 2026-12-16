import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hostPath = path.resolve(root, '..', 'Hentai-Park', 'tools', 'source-runner', 'host.mjs');
const { loadSource, probeImage, persisted } = await import(pathToFileURL(hostPath).href);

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
console.log('[OK] Runtime loaded:', manifest.key, manifest.version, 'apiVersion:', index.apiVersion);
console.log('     capabilities:', JSON.stringify({
  search: manifest.capabilities.search,
  detail: manifest.capabilities.detail,
  videos: manifest.capabilities.videos,
  webVideo: manifest.capabilities.webVideo,
  filterOptions: manifest.capabilities.filterOptions,
  status: manifest.capabilities.status,
  subscriptionUpdates: manifest.capabilities.subscriptionUpdates,
}));
if (manifest.capabilities.videos !== false) throw new Error('Expected capabilities.videos === false');
if (manifest.capabilities.search !== true || manifest.capabilities.detail !== true) {
  throw new Error('Expected search and detail capabilities');
}
if (entry.key !== manifest.key || entry.version !== manifest.version) {
  throw new Error('index.json key/version does not match manifest');
}

// Check unauthenticated error handling
let authErrCode = null;
try {
  await call('feed', 'all', { page: 1 });
} catch (e) {
  authErrCode = e.code;
}
if (authErrCode !== 'LOGIN_REQUIRED') {
  throw new Error(`Expected LOGIN_REQUIRED when logged out, got: ${authErrCode}`);
}
console.log('[OK] Logged-out feed cleanly throws LOGIN_REQUIRED');

const live = process.argv.includes('--live');
if (!live) {
  console.log('\nStatic verification passed. Pass --live with TPDB_TOKEN env var for live API checks.');
  process.exit(0);
}

const token = String(process.env.TPDB_TOKEN || '').trim();
if (!token) throw new Error('Set TPDB_TOKEN env var for --live verification');

// 3. Invalid login check
let badCode = null;
try {
  await call('account.login', { session: 'invalid_token_12345' });
} catch (e) {
  badCode = e.code;
}
if (badCode !== 'LOGIN_REQUIRED') throw new Error(`Expected LOGIN_REQUIRED on bad token, got ${badCode}`);
console.log('[OK] Invalid token rejected with LOGIN_REQUIRED');

// 4. Valid login & status check
const loginRes = await call('account.login', { session: token });
console.log('[OK] account.login succeeded, user:', loginRes.name);
const statusRes = await call('account.status');
if (!statusRes.loggedIn || !statusRes.configured) throw new Error('account.status failed: ' + JSON.stringify(statusRes));
console.log('[OK] account.status verified:', JSON.stringify(statusRes));

// 5. Feeds page 1 & page 2 for all 4 tabs
const topByFeed = {};
for (const feedKey of ['all', 'brazzers', 'realitykings', 'teamskeet']) {
  const p1 = await call('feed', feedKey, { page: 1, options: { sort: 'recently_released' } });
  const p2 = await call('feed', feedKey, { page: 2, options: { sort: 'recently_released' } });
  if (!p1.items?.length) throw new Error(`Feed ${feedKey} page 1 returned 0 items`);
  if (!p2.items?.length) throw new Error(`Feed ${feedKey} page 2 returned 0 items`);
  const p1Ids = new Set(p1.items.map((x) => x.id));
  const overlap = p2.items.filter((x) => p1Ids.has(x.id)).length;
  console.log(`[OK] feed('${feedKey}'): p1=${p1.items.length}, p2=${p2.items.length}, overlap=${overlap}, hasNext=${p1.hasNext}`);
  console.log(`     top item: ${p1.items[0].uploaded} | [${p1.items[0].badge}] ${p1.items[0].title}`);
  topByFeed[feedKey] = p1.items[0];
}

// 6. Dynamic subsite filterOptions
for (const feedKey of ['brazzers', 'realitykings', 'teamskeet']) {
  const opts = await call('filterOptions', { scope: 'feed', feed: feedKey, filter: 'subsite', values: {} });
  if (!opts || opts.length < 5) throw new Error(`filterOptions(${feedKey}) returned too few subsites: ${opts?.length}`);
  console.log(`[OK] filterOptions('${feedKey}'): ${opts.length} choices (sample: ${opts[1].label}=${opts[1].value})`);
}

// 7. Search (all studios, single studio, performer tag, scene tag, subsite tag)
const sAll = await call('search', { keyword: 'office', page: 1, filters: { studio: 'all', sort: 'most_relevant' } });
if (!sAll.items?.length) throw new Error('Search all failed');
console.log(`[OK] search('office', all): ${sAll.items.length} items, first=[${sAll.items[0].badge}] ${sAll.items[0].title}`);

const sRk = await call('search', { keyword: 'office', page: 1, filters: { studio: 'realitykings', sort: 'recently_released' } });
if (!sRk.items?.length) throw new Error('Search realitykings failed');
console.log(`[OK] search('office', realitykings): ${sRk.items.length} items, first=[${sRk.items[0].badge}] ${sRk.items[0].title}`);

// 8. Detail + cover probe + clickable tag roundtrip for 1 item from each studio
for (const feedKey of ['brazzers', 'realitykings', 'teamskeet']) {
  const first = topByFeed[feedKey];
  const det = await call('detail', first.id);
  if (!det.url || !det.authorSearch?.url || !det.authors?.length) {
    throw new Error(`Detail for ${feedKey} missing redirect fields`);
  }
  const img = await probeImage(det.cover);
  if (img.status !== 200 || img.bytes < 1000) {
    throw new Error(`Cover probe failed for ${feedKey}: ${JSON.stringify(img)}`);
  }
  console.log(`[OK] detail('${feedKey}'): title="${det.title}"`);
  console.log(`     redirect=${det.url}`);
  console.log(`     iOS tap button="${det.authors[0]}" -> ${det.authorSearch.url}`);
  console.log(`     cover=${img.status} ${img.type} ${img.bytes}B (magic=${img.head})`);
  console.log(`     tagGroups=${det.tags.map((g) => `${g.namespace}(${g.tags.length})`).join(', ')}, related=${det.related.length}`);

  // Round-trip test clicking a performer tag and a regular tag on the first studio
  if (feedKey === 'brazzers') {
    const perfGroup = det.tags.find((g) => g.namespace === 'performer');
    if (perfGroup?.tags?.[0]) {
      const pt = perfGroup.tags[0];
      const pr = await call('search', { keyword: pt.keyword, page: 1, filters: pt.filters });
      console.log(`[OK] performer tag roundtrip (${pt.name} -> ${pt.keyword}): ${pr.items.length} items`);
      if (!pr.items.length) throw new Error(`Performer tag search returned 0 items for ${pt.keyword}`);
    }
    const tagGroup = det.tags.find((g) => g.namespace === 'tag');
    if (tagGroup?.tags?.[0]) {
      const tt = tagGroup.tags[0];
      const tr = await call('search', { keyword: tt.keyword, page: 1, filters: tt.filters });
      console.log(`[OK] scene tag roundtrip (${tt.name} -> ${tt.keyword}): ${tr.items.length} items`);
      if (!tr.items.length) throw new Error(`Scene tag search returned 0 items for ${tt.keyword}`);
    }
  }
}

// 9. Logout check
await call('account.logout');
const afterLogout = await call('account.status');
if (afterLogout.loggedIn || afterLogout.configured) throw new Error('Logout did not clear state');
console.log('[OK] account.logout cleanly cleared local token');
console.log('\nALL LIVE CHECKS PASSED!');
