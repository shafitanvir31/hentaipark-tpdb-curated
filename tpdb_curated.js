/* Curated ThePornDB catalog plugin for HentaiPark (33 selected studios & networks).
 * Browse, search, favorite, and redirect to original studio pages — no playback/downloads.
 */
(function () {
  const STUDIOS = {
    brazzers:           { id: 92,    op: 'Site/Parent', label: 'Brazzers',             color: '#F5B400', subsites: true },
    bangbros:           { id: 786,   op: 'Site/Parent', label: 'BangBros',             color: '#FF6D00', subsites: true },
    realitykings:       { id: 20,    op: 'Site/Parent', label: 'Reality Kings',        color: '#E53935', subsites: true },
    teamskeet:          { id: 278,   op: 'Site/Parent', label: 'TeamSkeet',            color: '#00ACC1', subsites: true },
    naughtyamerica:     { id: 130,   op: 'Site/Parent', label: 'Naughty America',      color: '#D81B60', subsites: true },
    adulttime:          { id: 4432,  op: 'Site/Parent', label: 'Adult Time',           color: '#8E24AA', subsites: true },
    mofos:              { id: 65,    op: 'Site/Parent', label: 'Mofos',                color: '#43A047', subsites: true },
    mylf:               { id: 2601,  op: 'Site/Parent', label: 'MYLF',                 color: '#FB8C00', subsites: true },
    nubiles:            { id: 844,   op: 'Site/Parent', label: 'Nubiles Porn',         color: '#EC407A', subsites: true },
    nubilefilms:        { id: 203,   op: 'Site',        label: 'Nubile Films',         color: '#F06292', subsites: false },
    brattysis:          { id: 126,   op: 'Site',        label: 'Bratty Sis',           color: '#AB47BC', subsites: false },
    familystrokes:      { id: 441,   op: 'Site/Parent', label: 'Family Strokes',       color: '#26A69A', subsites: true },
    sislovesme:         { id: 19,    op: 'Site',        label: 'Sis Loves Me',         color: '#26C6DA', subsites: false },
    pervmom:            { id: 1489,  op: 'Site',        label: 'Perv Mom',             color: '#FF7043', subsites: false },
    dadcrush:           { id: 1507,  op: 'Site',        label: 'Dad Crush',            color: '#5C6BC0', subsites: false },
    stepsiblingscaught: { id: 82,    op: 'Site',        label: 'Step Siblings Caught', color: '#EC407A', subsites: false },
    momsteachsex:       { id: 78,    op: 'Site',        label: 'Moms Teach Sex',       color: '#AD1457', subsites: false },
    puretaboo:          { id: 4633,  op: 'Site',        label: 'Pure Taboo',           color: '#6A1B9A', subsites: false },
    iknowthatgirl:      { id: 66,    op: 'Site',        label: 'I Know That Girl',     color: '#66BB6A', subsites: false },
    letsdoeit:          { id: 415,   op: 'Site/Parent', label: 'LetsDoeIt',            color: '#EF5350', subsites: true },
    adultprime:         { id: 6744,  op: 'Site/Parent', label: 'Adult Prime',          color: '#1E88E5', subsites: true },
    babes:              { id: 267,   op: 'Site/Parent', label: 'Babes',                color: '#F48FB1', subsites: true },
    milfed:             { id: 2585,  op: 'Site',        label: 'MILFed',               color: '#8D6E63', subsites: false },
    passionhd:          { id: 250,   op: 'Site',        label: 'Passion HD',           color: '#C2185B', subsites: false },
    newsensations:      { id: 3374,  op: 'Site/Parent', label: 'New Sensations',       color: '#3949AB', subsites: true },
    familyxxx:          { id: 4580,  op: 'Site',        label: 'Family XXX',           color: '#5E35B1', subsites: false },
    familytherapyxxx:   { id: 4554,  op: 'Site',        label: 'Family Therapy XXX',   color: '#00897B', subsites: false },
    mypervyfamily:      { id: 436,   op: 'Site',        label: 'My Pervy Family',      color: '#7CB342', subsites: false },
    propertysex:        { id: 346,   op: 'Site/Parent', label: 'Property Sex',         color: '#039BE5', subsites: true },
    bang:               { id: 988,   op: 'Site/Parent', label: 'BANG!',                color: '#E53935', subsites: true },
    spicevids:          { id: 72983, op: 'Site/Parent', label: 'SpiceVids',            color: '#F4511E', subsites: true },
    swappz:             { id: 47267, op: 'Site',        label: 'Swappz',               color: '#00838F', subsites: false, extraIds: [37654, 37570] },
    pervz:              { id: 46615, op: 'Site',        label: 'Pervz',                color: '#6D4C41', subsites: false, extraIds: [51259] },
  };

  // 21 deduplicated parent/site queries covering all 33 studios at once.
  const ALL_33_QUERIES = [
    { id: 92,    op: 'Site/Parent' },         // Brazzers
    { id: 786,   op: 'Site/Parent' },         // BangBros
    { id: 20,    op: 'Site/Parent' },         // Reality Kings
    { id: 278,   op: 'Site/Parent' },         // TeamSkeet (+ Swappz, Pervz)
    { id: 441,   op: 'Site/Parent' },         // Family Strokes (+ Sis Loves Me, Perv Mom, Dad Crush)
    { id: 130,   op: 'Site/Parent' },         // Naughty America
    { id: 4432,  op: 'Site/Parent' },         // Adult Time (+ Pure Taboo)
    { id: 65,    op: 'Site/Parent' },         // Mofos (+ I Know That Girl)
    { id: 2601,  op: 'Site/Parent' },         // MYLF
    { id: 127,   op: 'Site/Parent/Network' }, // Nubiles (+ Nubiles Porn, Nubile Films, Bratty Sis, Step Siblings Caught, Moms Teach Sex)
    { id: 415,   op: 'Site/Parent' },         // LetsDoeIt
    { id: 6744,  op: 'Site/Parent' },         // Adult Prime
    { id: 3374,  op: 'Site/Parent' },         // New Sensations (+ Family XXX)
    { id: 988,   op: 'Site/Parent' },         // BANG!
    { id: 267,   op: 'Site/Parent' },         // Babes
    { id: 346,   op: 'Site/Parent' },         // Property Sex
    { id: 2585,  op: 'Site' },                // MILFed
    { id: 250,   op: 'Site' },                // Passion HD
    { id: 4554,  op: 'Site' },                // Family Therapy XXX
    { id: 436,   op: 'Site' },                // My Pervy Family
    { id: 72983, op: 'Site/Parent' },         // SpiceVids
  ];

  const BUNDLES = {
    bundle_top: {
      label: '热门大厂精选',
      keys: ['brazzers', 'bangbros', 'realitykings', 'teamskeet', 'naughtyamerica', 'adulttime'],
    },
    bundle_networks: {
      label: '更多厂牌精选',
      keys: ['mofos', 'mylf', 'nubiles', 'letsdoeit', 'adultprime', 'newsensations'],
    },
    bundle_family: {
      label: '家庭与剧情精选',
      keys: ['familystrokes', 'brattysis', 'nubiles', 'puretaboo', 'familytherapyxxx', 'mypervyfamily'],
    },
    bundle_more: {
      label: '其他收录站点',
      keys: ['bang', 'babes', 'milfed', 'passionhd', 'nubilefilms', 'propertysex'],
    },
  };

  const SORT_OPTIONS = [
    { value: 'recently_released', label: '最新发行' },
    { value: 'recently_created',  label: '最新收录' },
    { value: 'duration_desc',     label: '最长时长' },
    { value: 'former_released',   label: '最早发行' },
  ];

  const SEARCH_SORT_OPTIONS = [
    { value: 'most_relevant',     label: '相关度' },
    { value: 'recently_released', label: '最新发行' },
    { value: 'recently_created',  label: '最新收录' },
    { value: 'duration_desc',     label: '最长时长' },
    { value: 'former_released',   label: '最早发行' },
  ];

  const feeds = [
    {
      key: 'all_33',
      label: '全部33站最新',
      options: [{ key: 'sort', label: '排序', type: 'select', default: 'recently_released', values: SORT_OPTIONS }],
    },
    ...Object.entries(BUNDLES).map(([key, b]) => ({
      key,
      label: b.label,
      options: [{ key: 'sort', label: '排序', type: 'select', default: 'recently_released', values: SORT_OPTIONS }],
    })),
    ...Object.entries(STUDIOS).map(([key, st]) => ({
      key,
      label: st.label,
      options: st.subsites
        ? [
            { key: 'sort', label: '排序', type: 'select', default: 'recently_released', values: SORT_OPTIONS },
            { key: 'subsite', label: '子站', type: 'select', default: '', dynamic: true, values: [] },
          ]
        : [{ key: 'sort', label: '排序', type: 'select', default: 'recently_released', values: SORT_OPTIONS }],
    })),
  ];

  const searchStudioValues = [
    { value: 'all_33', label: '全部33站' },
    ...Object.entries(BUNDLES).map(([key, b]) => ({ value: key, label: b.label })),
    ...Object.entries(STUDIOS).map(([key, st]) => ({ value: key, label: st.label })),
  ];

  Park.register({
    i18n: {
      'zh-Hant': {
        'TPDB Studios': 'TPDB Studios',
        '精选 33 家欧美知名厂牌的 TPDB 最新目录、搜索与原站跳转': '精選 33 家歐美知名廠牌的 TPDB 最新目錄、搜尋與原站跳轉',
        '全部33站最新': '全部33站最新',
        '全部33站': '全部33站',
        '热门大厂精选': '熱門大廠精選',
        '更多厂牌精选': '更多廠牌精選',
        '家庭与剧情精选': '家庭與劇情精選',
        '其他收录站点': '其他收錄站點',
        '最新发行': '最新發行',
        '最新收录': '最新收錄',
        '最长时长': '最長時長',
        '最早发行': '最早發行',
        '相关度': '相關度',
        '厂牌': '廠牌',
        '子站': '子站',
        '全部子站': '全部子站',
        '输入片名、演员或关键词': '輸入片名、演員或關鍵字',
        '登录 TPDB': '登入 TPDB',
        '请在 theporndb.net/user/api-tokens 生成免费 API Token 并粘贴到此处（仅保存在本机）。': '請在 theporndb.net/user/api-tokens 產生免費 API Token 並貼到此處（僅儲存在本機）。',
        'TPDB API Token 无效或已过期，请重新输入': 'TPDB API Token 無效或已過期，請重新輸入',
        '请先登录并填写 TPDB API Token': '請先登入並填寫 TPDB API Token',
        'TPDB 请求失败（HTTP {status}）': 'TPDB 請求失敗（HTTP {status}）',
        '请求过于频繁，请稍后再试': '請求過於頻繁，請稍後再試',
        '作品不存在': '作品不存在',
        '作品编号无效': '作品編號無效',
        '未知列表': '未知列表',
        '筛选参数无效': '篩選參數無效',
        '响应数据无效': '回應資料無效',
        '演员': '演員',
        '站点': '站點',
        '标签': '標籤',
        '搜索关键词': '搜尋關鍵字',
        '输入片名、演员或标签关键词': '輸入片名、演員或標籤關鍵字',
        '标签或演员筛选': '標籤或演員篩選',
        '从详情页标签菜单添加': '從詳情頁標籤選單新增',
      },
      'en': {
        'TPDB Studios': 'TPDB Studios',
        '精选 33 家欧美知名厂牌的 TPDB 最新目录、搜索与原站跳转': 'Curated catalog, search, and original studio links for 33 top studios via TPDB',
        '全部33站最新': 'All 33 Latest',
        '全部33站': 'All 33 Studios',
        '热门大厂精选': 'Top 6 Networks',
        '更多厂牌精选': 'More Networks',
        '家庭与剧情精选': 'Family & Taboo',
        '其他收录站点': 'More Studios',
        '最新发行': 'Latest Released',
        '最新收录': 'Newly Added',
        '最长时长': 'Longest',
        '最早发行': 'Oldest',
        '相关度': 'Most Relevant',
        '排序': 'Sort',
        '厂牌': 'Studio',
        '子站': 'Sub-site',
        '全部子站': 'All Sub-sites',
        '输入片名、演员或关键词': 'Search title, performer, or keyword',
        '登录 TPDB': 'Sign in to TPDB',
        '请在 theporndb.net/user/api-tokens 生成免费 API Token 并粘贴到此处（仅保存在本机）。': 'Create a free API token at theporndb.net/user/api-tokens and paste it here (stored locally only).',
        'TPDB API Token 无效或已过期，请重新输入': 'Invalid or expired TPDB API Token. Please re-enter it.',
        '请先登录并填写 TPDB API Token': 'Please sign in with your TPDB API Token first.',
        'TPDB 请求失败（HTTP {status}）': 'TPDB request failed (HTTP {status})',
        '请求过于频繁，请稍后再试': 'Rate limited by TPDB, please retry shortly',
        '作品不存在': 'Scene not found',
        '作品编号无效': 'Invalid scene ID',
        '未知列表': 'Unknown feed',
        '筛选参数无效': 'Invalid filter option',
        '响应数据无效': 'Invalid TPDB response data',
        '演员': 'Performers',
        '站点': 'Studio',
        '标签': 'Tags',
        '搜索关键词': 'Search keyword',
        '输入片名、演员或标签关键词': 'Enter title, performer, or tag keyword',
        '标签或演员筛选': 'Tag or performer filter',
        '从详情页标签菜单添加': 'Add from detail page tag menu',
      },
    },

    key: 'tpdb_curated',
    name: 'TPDB Studios',
    version: '0.3.3',
    minAppVersion: '0.13.6',
    type: 'article',
    category: 'adult',
    browseLayout: 'list',
    color: '#E5484D',
    description: '精选 33 家欧美知名厂牌的 TPDB 最新目录、搜索与原站跳转',
    homepage: 'https://theporndb.net',
    domains: ['theporndb.net'],
    language: 'en',
    network: { mode: 'native' },
    linkPatterns: ['theporndb\\.net/scenes/([A-Za-z0-9_-]+)'],
    idPattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',

    API_BASE: 'https://api.theporndb.net',
    STUDIOS,
    ALL_33_QUERIES,
    BUNDLES,
    VALID_SORTS: SORT_OPTIONS.map((x) => x.value),
    VALID_SEARCH_SORTS: SEARCH_SORT_OPTIONS.map((x) => x.value),

    defaultFeed: 'all_33',
    feeds,

    searchHint: '输入片名、演员或关键词',
    searchFilters: [
      { key: 'studio', label: '厂牌', type: 'select', default: 'all_33', values: searchStudioValues },
      { key: 'sort', label: '排序', type: 'select', default: 'most_relevant', values: SEARCH_SORT_OPTIONS },
    ],

    account: {
      type: 'session',
      title: '登录 TPDB',
      hint: '请在 theporndb.net/user/api-tokens 生成免费 API Token 并粘贴到此处（仅保存在本机）。',
      required: true,
      fields: [{ key: 'session', label: 'TPDB API Token', secret: true }],
      async login(values) {
        const raw = String(values?.session || '').trim().replace(/^Bearer\s+/i, '');
        if (!raw) throw Park.error('LOGIN_REQUIRED', '请先登录并填写 TPDB API Token');
        const res = await this.http.request({
          url: this.API_BASE + '/auth/user',
          method: 'GET',
          headers: { Authorization: 'Bearer ' + raw, Accept: 'application/json' },
          timeout: 20000,
        });
        if (res.status === 401 || res.status === 403) {
          throw Park.error('LOGIN_REQUIRED', 'TPDB API Token 无效或已过期，请重新输入');
        }
        if (!res.ok) {
          throw Park.error('HTTP', 'TPDB 请求失败（HTTP {status}）', { params: { status: res.status }, status: res.status });
        }
        let data;
        try { data = JSON.parse(res.body); } catch (_) { throw Park.error('PARSE', '响应数据无效'); }
        const name = String(data?.data?.name || '').trim();
        if (!name) throw Park.error('LOGIN_REQUIRED', 'TPDB API Token 无效或已过期，请重新输入');
        this.store.set('apiToken', raw);
        this.store.set('accountName', name);
        await this.store.flush();
        return { name };
      },
      async logout() {
        this.store.set('apiToken', '');
        this.store.set('accountName', '');
        await this.store.flush();
      },
      async status() {
        const token = String(this.store.get('apiToken', '') || '').trim();
        if (!token) return { loggedIn: false, name: '', configured: false };
        try {
          const res = await this.http.request({
            url: this.API_BASE + '/auth/user',
            method: 'GET',
            headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
            timeout: 15000,
          });
          if (res.status === 401 || res.status === 403) {
            return { loggedIn: false, name: '', configured: true };
          }
          if (res.ok) {
            const data = JSON.parse(res.body);
            const name = String(data?.data?.name || this.store.get('accountName', '') || '').trim();
            if (name) {
              this.store.set('accountName', name);
              await this.store.flush();
            }
            return { loggedIn: !!name, name, configured: true };
          }
        } catch (_) {
          const cached = String(this.store.get('accountName', '') || '').trim();
          if (cached) return { loggedIn: true, name: cached, configured: true };
        }
        return { loggedIn: false, name: '', configured: true };
      },
    },

    getToken() {
      const token = String(this.store.get('apiToken', '') || '').trim();
      if (!token) throw Park.error('LOGIN_REQUIRED', '请先登录并填写 TPDB API Token');
      return token;
    },

    async apiGet(path, params = {}, opts = {}) {
      const token = this.getToken();
      if (!this._limiter) this._limiter = Park.utils.rateLimiter(180);
      const cleanParams = {};
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== null && v !== '') cleanParams[k] = String(v);
      }
      let res;
      const maxAttempts = opts.bestEffort ? 2 : 2;
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        await this._limiter();
        res = await this.http.request({
          url: this.API_BASE + path,
          method: 'GET',
          params: cleanParams,
          headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
          timeout: opts.bestEffort ? 15000 : 25000,
        });
        if (res.status !== 429 || attempt === maxAttempts - 1) break;
        const waitMs = opts.bestEffort ? 1500 : Math.min(5, Math.max(2, Number(res.headers?.['retry-after']) || 3)) * 1000;
        await Park.utils.sleep(waitMs);
      }
      if (res.status === 401 || res.status === 403) {
        throw Park.error('LOGIN_REQUIRED', 'TPDB API Token 无效或已过期，请重新输入');
      }
      if (res.status === 429) {
        throw Park.error('BLOCKED', '请求过于频繁，请稍后再试');
      }
      if (res.status === 404) {
        throw Park.error('NOT_FOUND', '作品不存在');
      }
      if (!res.ok) {
        throw Park.error('HTTP', 'TPDB 请求失败（HTTP {status}）', { params: { status: res.status }, status: res.status });
      }
      try {
        return JSON.parse(res.body);
      } catch (_) {
        throw Park.error('PARSE', '响应数据无效');
      }
    },

    safeHttps(value) {
      if (!value || typeof value !== 'string') return '';
      try {
        const u = new URL(value.trim());
        if (u.protocol !== 'https:' || u.username || u.password) return '';
        if (u.port && u.port !== '443') return '';
        return u.href;
      } catch (_) {
        return '';
      }
    },

    coverFromScene(scene) {
      const candidates = [
        scene?.background?.large,
        scene?.background?.medium,
        scene?.background?.full,
        scene?.posters?.large,
        scene?.image,
      ];
      for (const c of candidates) {
        const u = this.safeHttps(c);
        if (u) return u;
      }
      return '';
    },

    formatDuration(seconds) {
      const n = Number(seconds);
      if (!Number.isFinite(n) || n <= 0) return '';
      const total = Math.floor(n);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      const pad = (x) => String(x).padStart(2, '0');
      return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
    },

    matchStudio(scene) {
      const siteId = Number(scene?.site?.id || scene?.site_id || 0);
      const parentId = Number(scene?.site?.parent_id || 0);
      for (const [key, st] of Object.entries(this.STUDIOS)) {
        if (siteId === st.id || (st.extraIds && st.extraIds.includes(siteId))) {
          return { key, ...st };
        }
      }
      for (const [key, st] of Object.entries(this.STUDIOS)) {
        if (parentId === st.id) return { key, ...st };
      }
      return null;
    },

    sceneUrl(scene) {
      const direct = this.safeHttps(scene?.url);
      if (direct) return direct;
      const slug = String(scene?.slug || scene?.id || '').trim();
      return slug ? `https://theporndb.net/scenes/${encodeURIComponent(slug)}` : 'https://theporndb.net';
    },

    cacheScene(scene) {
      if (!scene || !scene.id) return;
      if (!this._sceneCache) this._sceneCache = Park.utils.lruMap(500);
      this._sceneCache.set(String(scene.id), scene);
    },

    toWorkItem(scene) {
      this.cacheScene(scene);
      const id = String(scene?.id || '').trim();
      const title = String(scene?.title || '').trim();
      if (!id || !title) return null;
      const siteName = String(scene?.site?.name || '').trim();
      const date = String(scene?.date || '').trim();
      const duration = this.formatDuration(scene?.duration);
      const matched = this.matchStudio(scene);
      const performers = Array.isArray(scene?.performers)
        ? scene.performers.map((p) => String(p?.parent?.name || p?.name || '').trim()).filter(Boolean)
        : [];
      return {
        id,
        title,
        subtitle: performers.slice(0, 4).join(', '),
        cover: this.coverFromScene(scene),
        coverAspect: 16 / 9,
        duration,
        uploaded: date,
        authors: siteName ? [siteName] : (matched?.label ? [matched.label] : []),
        mediaKind: 'article',
        tags: Array.isArray(scene?.tags)
          ? scene.tags.slice(0, 12).map((t) => String(t?.name || '').trim()).filter(Boolean)
          : [],
      };
    },

    sortMerged(scenes, sort) {
      return scenes.sort((a, b) => {
        if (sort === 'duration_desc') return (Number(b?.duration) || 0) - (Number(a?.duration) || 0);
        if (sort === 'former_released') return String(a?.date || '9999').localeCompare(String(b?.date || '9999'));
        if (sort === 'recently_created') return (Number(b?._id) || 0) - (Number(a?._id) || 0);
        const cmp = String(b?.date || '').localeCompare(String(a?.date || ''));
        return cmp !== 0 ? cmp : (Number(b?._id) || 0) - (Number(a?._id) || 0);
      });
    },

    async queryAll33({ page, sort, extraParams = {} }) {
      const PAGE_SIZE = 30;
      const PAGES_PER_BATCH = 8; // 21 studios * 15 = ~315 scenes -> serves 8-10 pages from 1 cached batch!
      const isSearch = Object.keys(extraParams).length > 0;
      const perUpstream = isSearch ? 10 : 15;
      const pagesPerBatch = isSearch ? 6 : PAGES_PER_BATCH;
      const batchIndex = Math.floor((page - 1) / pagesPerBatch) + 1;
      const offsetInBatch = ((page - 1) % pagesPerBatch) * PAGE_SIZE;

      if (!this._all33Cache) this._all33Cache = new Map();
      const cacheKey = JSON.stringify({ b: batchIndex, sort, extra: extraParams });
      const cached = this._all33Cache.get(cacheKey);
      const TTL_MS = 10 * 60 * 1000;

      let entry;
      if (cached && Date.now() - cached.time < TTL_MS) {
        entry = cached;
      } else {
        // Ensure token exists up front before launching batch
        this.getToken();
        let authErr = null;
        let lastErr = null;
        let succeeded = 0;
        let anyMoreUpstream = false;

        const results = await Park.utils.mapLimit(this.ALL_33_QUERIES, 4, async (q) => {
          try {
            const data = await this.apiGet(
              '/scenes',
              {
                site_id: String(q.id),
                site_operation: q.op,
                orderBy: sort,
                page: String(batchIndex),
                per_page: String(perUpstream),
                ...extraParams,
              },
              { bestEffort: true }
            );
            succeeded++;
            const rows = Array.isArray(data?.data) ? data.data : [];
            const lastPage = Number(data?.meta?.last_page || 1);
            if (batchIndex < lastPage && rows.length > 0) anyMoreUpstream = true;
            return rows;
          } catch (e) {
            if (e?.code === 'LOGIN_REQUIRED') authErr = e;
            lastErr = e;
            return [];
          }
        });

        if (succeeded === 0) {
          throw authErr || lastErr || Park.error('HTTP', 'TPDB 请求失败（HTTP {status}）', { params: { status: 0 } });
        }

        const seen = new Set();
        const combined = [];
        for (const rows of results) {
          for (const row of rows) {
            if (row?.id && !seen.has(row.id)) {
              seen.add(row.id);
              combined.push(row);
            }
          }
        }
        if (sort !== 'most_relevant') this.sortMerged(combined, sort);
        const items = combined.map((s) => this.toWorkItem(s)).filter(Boolean);
        entry = { time: Date.now(), items, anyMoreUpstream };
        if (this._all33Cache.size >= 16) {
          this._all33Cache.delete(this._all33Cache.keys().next().value);
        }
        this._all33Cache.set(cacheKey, entry);
      }

      const slice = entry.items.slice(offsetInBatch, offsetInBatch + PAGE_SIZE);
      const moreInBatch = offsetInBatch + PAGE_SIZE < entry.items.length;
      const hasNext = moreInBatch || (slice.length > 0 && entry.anyMoreUpstream);
      return { items: slice, page, hasNext };
    },

    async queryStudioScenes(studioKey, { page, perPage, sort, subsite, extraParams = {} }) {
      const studio = this.STUDIOS[studioKey];
      if (!studio) throw Park.error('CONFIG', '未知列表');
      const subId = String(subsite || '').trim();
      const cappedPerPage = Math.min(25, Math.max(1, perPage));
      if (!subId && Array.isArray(studio.extraIds) && studio.extraIds.length) {
        const ids = [studio.id, ...studio.extraIds];
        const batches = await Promise.all(
          ids.map((sid) =>
            this.apiGet('/scenes', {
              site_id: String(sid),
              site_operation: 'Site',
              orderBy: sort,
              page: String(page),
              per_page: String(Math.min(12, cappedPerPage)),
              ...extraParams,
            })
          )
        );
        const seen = new Set();
        const combined = [];
        let hasNext = false;
        let total = 0;
        for (const data of batches) {
          const rows = Array.isArray(data?.data) ? data.data : [];
          const lastPage = Number(data?.meta?.last_page || 1);
          total += Number(data?.meta?.total || rows.length);
          if (page < lastPage && rows.length > 0) hasNext = true;
          for (const row of rows) {
            if (row?.id && !seen.has(row.id)) {
              seen.add(row.id);
              combined.push(row);
            }
          }
        }
        if (sort !== 'most_relevant') this.sortMerged(combined, sort);
        return { rows: combined, hasNext, total, totalPages: hasNext ? page + 1 : page };
      }
      const params = {
        site_id: subId && /^\d+$/.test(subId) ? subId : String(studio.id),
        site_operation: subId && /^\d+$/.test(subId) ? 'Site' : studio.op,
        orderBy: sort,
        page: String(page),
        per_page: String(cappedPerPage),
        ...extraParams,
      };
      const data = await this.apiGet('/scenes', params);
      const rows = Array.isArray(data?.data) ? data.data : [];
      const lastPage = Number(data?.meta?.last_page || 1);
      const total = Number(data?.meta?.total || rows.length);
      return { rows, hasNext: page < lastPage && rows.length > 0, total, totalPages: lastPage };
    },

    async queryBundle(bundleKey, { page, sort, extraParams = {} }) {
      const bundle = this.BUNDLES[bundleKey];
      if (!bundle) throw Park.error('CONFIG', '未知列表');
      const perEach = Math.max(4, Math.floor(25 / bundle.keys.length) + 1);
      const batches = await Promise.all(
        bundle.keys.map((k) =>
          this.queryStudioScenes(k, { page, perPage: perEach, sort, subsite: '', extraParams })
        )
      );
      const seen = new Set();
      const combined = [];
      for (const b of batches) {
        for (const row of b.rows) {
          if (row?.id && !seen.has(row.id)) {
            seen.add(row.id);
            combined.push(row);
          }
        }
      }
      if (sort !== 'most_relevant') this.sortMerged(combined, sort);
      const items = combined.map((s) => this.toWorkItem(s)).filter(Boolean);
      const hasNext = batches.some((b) => b.hasNext);
      return { items, page, hasNext };
    },

    async filterOptions(request) {
      if (request?.scope !== 'feed' || request?.filter !== 'subsite') return [];
      const studio = this.STUDIOS[request.feed];
      if (!studio || !studio.subsites) return [];
      const options = [{ value: '', label: '全部子站' }];
      const seen = new Set();
      for (let p = 1; p <= 2; p++) {
        const data = await this.apiGet('/sites', { parent_id: String(studio.id), per_page: '100', page: String(p) });
        const rows = Array.isArray(data?.data) ? data.data : [];
        for (const row of rows) {
          const sid = String(row?.id || '').trim();
          const label = String(row?.name || '').trim();
          if (!sid || !label || seen.has(sid)) continue;
          seen.add(sid);
          options.push({ value: sid, label });
          if (options.length >= 499) break;
        }
        const lastPage = Number(data?.meta?.last_page || 1);
        if (p >= lastPage || !rows.length || options.length >= 499) break;
      }
      return options;
    },

    async feed(key, req = {}) {
      const page = Math.max(1, Math.floor(Number(req.page) || 1));
      const sort = String(req.options?.sort || 'recently_released');
      if (!this.VALID_SORTS.includes(sort)) throw Park.error('CONFIG', '筛选参数无效');
      if (key === 'all_33') {
        return this.queryAll33({ page, sort });
      }
      if (this.BUNDLES[key]) {
        return this.queryBundle(key, { page, sort });
      }
      const subsite = String(req.options?.subsite || '').trim();
      if (subsite && !/^\d+$/.test(subsite)) throw Park.error('CONFIG', '筛选参数无效');
      const res = await this.queryStudioScenes(key, { page, perPage: 24, sort, subsite });
      const items = res.rows.map((s) => this.toWorkItem(s)).filter(Boolean);
      return { items, page, total: res.total, totalPages: res.totalPages, hasNext: res.hasNext };
    },

    parseStructuredQuery(rawKeyword) {
      const text = String(rawKeyword || '').trim();
      const tagMatch = /^tag:(\d+):(.+)$/i.exec(text);
      if (tagMatch) {
        return { extraParams: { [`tags[${tagMatch[1]}]`]: tagMatch[2].trim() }, defaultSort: 'recently_released' };
      }
      const perfMatch = /^performer:(\d+)(?::.*)?$/i.exec(text);
      if (perfMatch) {
        return { extraParams: { performer_id: perfMatch[1] }, defaultSort: 'recently_released' };
      }
      const subMatch = /^subsite:(\d+)(?::.*)?$/i.exec(text);
      if (subMatch) {
        return { subsiteId: subMatch[1], extraParams: {}, defaultSort: 'recently_released' };
      }
      return { extraParams: { q: text }, defaultSort: 'most_relevant' };
    },

    async search(req = {}) {
      const keyword = String(req.keyword || '').trim();
      if (!keyword) return { items: [], page: 1, hasNext: false };
      const page = Math.max(1, Math.floor(Number(req.page) || 1));
      const rawStudio = String(req.filters?.studio || 'all_33');
      const studio = rawStudio === 'all' ? 'all_33' : rawStudio;
      if (studio !== 'all_33' && !this.BUNDLES[studio] && !this.STUDIOS[studio]) {
        throw Park.error('CONFIG', '筛选参数无效');
      }
      const parsed = this.parseStructuredQuery(keyword);
      const requestedSort = String(req.filters?.sort || '');
      const sort = requestedSort && this.VALID_SEARCH_SORTS.includes(requestedSort)
        ? requestedSort
        : parsed.defaultSort;
      if (requestedSort && !this.VALID_SEARCH_SORTS.includes(requestedSort)) {
        throw Park.error('CONFIG', '筛选参数无效');
      }
      if (parsed.subsiteId) {
        const data = await this.apiGet('/scenes', {
          site_id: parsed.subsiteId,
          site_operation: 'Site',
          orderBy: sort === 'most_relevant' ? 'recently_released' : sort,
          page: String(page),
          per_page: '24',
        });
        const rows = Array.isArray(data?.data) ? data.data : [];
        const lastPage = Number(data?.meta?.last_page || 1);
        return {
          items: rows.map((s) => this.toWorkItem(s)).filter(Boolean),
          page,
          total: Number(data?.meta?.total || rows.length),
          totalPages: lastPage,
          hasNext: page < lastPage && rows.length > 0,
        };
      }
      const effectiveSort = (parsed.extraParams.q || sort !== 'most_relevant') ? sort : 'recently_released';
      if (studio === 'all_33') {
        return this.queryAll33({ page, sort: effectiveSort, extraParams: parsed.extraParams });
      }
      if (this.BUNDLES[studio]) {
        return this.queryBundle(studio, { page, sort: effectiveSort, extraParams: parsed.extraParams });
      }
      const res = await this.queryStudioScenes(studio, {
        page,
        perPage: 24,
        sort: effectiveSort,
        subsite: '',
        extraParams: parsed.extraParams,
      });
      return {
        items: res.rows.map((s) => this.toWorkItem(s)).filter(Boolean),
        page,
        total: res.total,
        totalPages: res.totalPages,
        hasNext: res.hasNext,
      };
    },

    async detail(id) {
      const cleanId = String(id || '').trim();
      if (!/^[A-Za-z0-9_-]{4,128}$/.test(cleanId)) throw Park.error('NOT_FOUND', '作品编号无效');
      let scene = this._sceneCache?.get(cleanId);
      if (!scene || !scene.id || !scene.title || !Array.isArray(scene.tags)) {
        const data = await this.apiGet('/scenes/' + encodeURIComponent(cleanId));
        scene = data?.data;
        if (scene) this.cacheScene(scene);
      }
      if (!scene || !scene.id || !scene.title) throw Park.error('NOT_FOUND', '作品不存在');

      const originalUrl = this.sceneUrl(scene);
      const matched = this.matchStudio(scene);
      const siteName = String(scene?.site?.name || matched?.label || 'TPDB').trim();
      const date = String(scene?.date || '').trim();
      const duration = this.formatDuration(scene?.duration);
      const synopsis = String(scene?.description || '').trim();

      const descParts = [];
      const metaLine = [siteName, date, duration].filter(Boolean).join(' · ');
      if (metaLine) descParts.push(metaLine);
      if (synopsis) descParts.push(synopsis);
      descParts.push('Original Link: ' + originalUrl);

      const defaultScope = matched?.key || 'all_33';
      const studioTags = [];
      if (scene?.site?.id && siteName) {
        studioTags.push({ name: siteName, keyword: `subsite:${scene.site.id}:${siteName}`, filters: {} });
      }
      if (matched && matched.label !== siteName) {
        studioTags.push({
          name: matched.label,
          keyword: matched.label,
          filters: { studio: matched.key, sort: 'recently_released' },
        });
      }

      const performerTags = [];
      const seenPerfs = new Set();
      for (const p of (Array.isArray(scene?.performers) ? scene.performers : [])) {
        const pName = String(p?.parent?.name || p?.name || '').trim();
        const pId = p?.parent?._id || p?._id;
        if (!pName || seenPerfs.has(pName.toLowerCase())) continue;
        seenPerfs.add(pName.toLowerCase());
        performerTags.push({
          name: pName,
          keyword: pId ? `performer:${pId}:${pName}` : pName,
          filters: { studio: defaultScope, sort: 'recently_released' },
        });
      }

      const sceneTags = [];
      const seenTags = new Set();
      for (const t of (Array.isArray(scene?.tags) ? scene.tags : [])) {
        const tName = String(t?.name || '').trim();
        const tId = t?.id;
        if (!tName || seenTags.has(tName.toLowerCase())) continue;
        seenTags.add(tName.toLowerCase());
        sceneTags.push({
          name: tName,
          keyword: tId ? `tag:${tId}:${tName}` : tName,
          filters: { studio: defaultScope, sort: 'recently_released' },
        });
      }

      const tagGroups = [];
      if (studioTags.length) tagGroups.push({ namespace: 'site', label: '站点', tags: studioTags });
      if (performerTags.length) tagGroups.push({ namespace: 'performer', label: '演员', tags: performerTags });
      if (sceneTags.length) tagGroups.push({ namespace: 'tag', label: '标签', tags: sceneTags });

      const bodyText = descParts.join('\n\n') || originalUrl;

      return {
        id: String(scene.id),
        title: String(scene.title).trim(),
        subtitle: metaLine,
        cover: this.coverFromScene(scene),
        coverAspect: 16 / 9,
        url: originalUrl,
        // On iOS, tapping this author row triggers contentLink -> Safari openURL(originalUrl).
        authors: [`Open on ${siteName} ↗`],
        authorSearch: { url: originalUrl },
        description: '',
        blocks: [{ type: 'text', text: bodyText }],
        uploaded: date,
        duration,
        badge: siteName,
        badgeColor: matched?.color || '#E5484D',
        mediaKind: 'article',
        tags: tagGroups,
        chapters: null,
        related: [],
      };
    },
  });

  Park.enableUpdateSubscriptions(Park.__pending, {
    dimensions: [
      { key: 'search', label: '搜索关键词', hint: '输入片名、演员或标签关键词' },
      { key: 'filter', label: '标签或演员筛选', hint: '从详情页标签菜单添加' },
    ],
  });
})();
