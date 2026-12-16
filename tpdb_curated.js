/* Curated ThePornDB catalog plugin for HentaiPark (Brazzers, Reality Kings, TeamSkeet).
 * Browse, search, favorite, and redirect to original studio pages — no playback/downloads.
 */
Park.register({
  i18n: {
    'zh-Hant': {
      'TPDB Studios': 'TPDB Studios',
      '仅收录 Brazzers、Reality Kings 与 TeamSkeet 的最新作品目录、搜索与原站跳转': '僅收錄 Brazzers、Reality Kings 與 TeamSkeet 的最新作品目錄、搜尋與原站跳轉',
      '全部精选': '全部精選',
      '最新发行': '最新發行',
      '最新收录': '最新收錄',
      '最长时长': '最長時長',
      '最早发行': '最早發行',
      '相关度': '相關度',
      '厂牌': '廠牌',
      '子站': '子站',
      '全部子站': '全部子站',
      '全部三家厂牌': '全部三家廠牌',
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
      '仅收录 Brazzers、Reality Kings 与 TeamSkeet 的最新作品目录、搜索与原站跳转': 'Curated catalog, search, and original studio links for Brazzers, Reality Kings, and TeamSkeet via TPDB',
      '全部精选': 'All 3 Latest',
      '最新发行': 'Latest Released',
      '最新收录': 'Newly Added',
      '最长时长': 'Longest',
      '最早发行': 'Oldest',
      '相关度': 'Most Relevant',
      '排序': 'Sort',
      '厂牌': 'Studio',
      '子站': 'Sub-site',
      '全部子站': 'All Sub-sites',
      '全部三家厂牌': 'All 3 Studios',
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
  version: '0.1.0',
  minAppVersion: '0.13.6',
  type: 'video',
  category: 'adult',
  color: '#E5484D',
  description: '仅收录 Brazzers、Reality Kings 与 TeamSkeet 的最新作品目录、搜索与原站跳转',
  homepage: 'https://theporndb.net',
  domains: ['theporndb.net'],
  language: 'en',
  network: { mode: 'native' },
  linkPatterns: ['theporndb\\.net/scenes/([A-Za-z0-9_-]+)'],
  idPattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',

  API_BASE: 'https://api.theporndb.net',
  STUDIOS: {
    brazzers: { id: 92, label: 'Brazzers', color: '#F5B400' },
    realitykings: { id: 20, label: 'Reality Kings', color: '#E53935' },
    teamskeet: { id: 278, label: 'TeamSkeet', color: '#00ACC1' },
  },
  ALLOWED_PARENT_IDS: new Set([92, 20, 278]),
  VALID_SORTS: ['recently_released', 'recently_created', 'duration_desc', 'former_released'],
  VALID_SEARCH_SORTS: ['most_relevant', 'recently_released', 'recently_created', 'duration_desc', 'former_released'],

  defaultFeed: 'all',
  feeds: [
    {
      key: 'all',
      label: '全部精选',
      options: [
        {
          key: 'sort',
          label: '排序',
          type: 'select',
          default: 'recently_released',
          values: [
            { value: 'recently_released', label: '最新发行' },
            { value: 'recently_created', label: '最新收录' },
            { value: 'duration_desc', label: '最长时长' },
            { value: 'former_released', label: '最早发行' },
          ],
        },
      ],
    },
    {
      key: 'brazzers',
      label: 'Brazzers',
      options: [
        {
          key: 'sort',
          label: '排序',
          type: 'select',
          default: 'recently_released',
          values: [
            { value: 'recently_released', label: '最新发行' },
            { value: 'recently_created', label: '最新收录' },
            { value: 'duration_desc', label: '最长时长' },
            { value: 'former_released', label: '最早发行' },
          ],
        },
        { key: 'subsite', label: '子站', type: 'select', default: '', dynamic: true, values: [] },
      ],
    },
    {
      key: 'realitykings',
      label: 'Reality Kings',
      options: [
        {
          key: 'sort',
          label: '排序',
          type: 'select',
          default: 'recently_released',
          values: [
            { value: 'recently_released', label: '最新发行' },
            { value: 'recently_created', label: '最新收录' },
            { value: 'duration_desc', label: '最长时长' },
            { value: 'former_released', label: '最早发行' },
          ],
        },
        { key: 'subsite', label: '子站', type: 'select', default: '', dynamic: true, values: [] },
      ],
    },
    {
      key: 'teamskeet',
      label: 'TeamSkeet',
      options: [
        {
          key: 'sort',
          label: '排序',
          type: 'select',
          default: 'recently_released',
          values: [
            { value: 'recently_released', label: '最新发行' },
            { value: 'recently_created', label: '最新收录' },
            { value: 'duration_desc', label: '最长时长' },
            { value: 'former_released', label: '最早发行' },
          ],
        },
        { key: 'subsite', label: '子站', type: 'select', default: '', dynamic: true, values: [] },
      ],
    },
  ],

  searchHint: '输入片名、演员或关键词',
  searchFilters: [
    {
      key: 'studio',
      label: '厂牌',
      type: 'select',
      default: 'all',
      values: [
        { value: 'all', label: '全部三家厂牌' },
        { value: 'brazzers', label: 'Brazzers' },
        { value: 'realitykings', label: 'Reality Kings' },
        { value: 'teamskeet', label: 'TeamSkeet' },
      ],
    },
    {
      key: 'sort',
      label: '排序',
      type: 'select',
      default: 'most_relevant',
      values: [
        { value: 'most_relevant', label: '相关度' },
        { value: 'recently_released', label: '最新发行' },
        { value: 'recently_created', label: '最新收录' },
        { value: 'duration_desc', label: '最长时长' },
        { value: 'former_released', label: '最早发行' },
      ],
    },
  ],

  account: {
    type: 'session',
    title: '登录 TPDB',
    hint: '请在 theporndb.net/user/api-tokens 生成免费 API Token 并粘贴到此处（仅保存在本机）。',
    required: true,
    fields: [
      { key: 'session', label: 'TPDB API Token', secret: true },
    ],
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

  async apiGet(path, params = {}) {
    const token = this.getToken();
    if (!this._limiter) this._limiter = Park.utils.rateLimiter(200);
    const cleanParams = {};
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') cleanParams[k] = String(v);
    }
    let res;
    for (let attempt = 0; attempt < 2; attempt++) {
      await this._limiter();
      res = await this.http.request({
        url: this.API_BASE + path,
        method: 'GET',
        params: cleanParams,
        headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
        timeout: 25000,
      });
      if (res.status !== 429 || attempt === 1) break;
      const waitSec = Math.min(4, Math.max(1, Number(res.headers?.['retry-after']) || 2));
      await Park.utils.sleep(waitSec * 1000);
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

  studioBadge(scene) {
    const siteId = Number(scene?.site?.id || scene?.site_id || 0);
    const parentId = Number(scene?.site?.parent_id || 0);
    for (const st of Object.values(this.STUDIOS)) {
      if (siteId === st.id || parentId === st.id) {
        return { label: st.label, color: st.color };
      }
    }
    return { label: String(scene?.site?.name || 'TPDB'), color: '#E5484D' };
  },

  sceneUrl(scene) {
    const direct = this.safeHttps(scene?.url);
    if (direct) return direct;
    const slug = String(scene?.slug || scene?.id || '').trim();
    return slug ? `https://theporndb.net/scenes/${encodeURIComponent(slug)}` : 'https://theporndb.net';
  },

  isAllowedScene(scene) {
    const sid = Number(scene?.site?.id || scene?.site_id || 0);
    const pid = Number(scene?.site?.parent_id || 0);
    return this.ALLOWED_PARENT_IDS.has(sid) || this.ALLOWED_PARENT_IDS.has(pid);
  },

  toWorkItem(scene) {
    const id = String(scene?.id || '').trim();
    const title = String(scene?.title || '').trim();
    if (!id || !title) return null;
    const siteName = String(scene?.site?.name || '').trim();
    const date = String(scene?.date || '').trim();
    const duration = this.formatDuration(scene?.duration);
    const badge = this.studioBadge(scene);
    const performers = Array.isArray(scene?.performers)
      ? scene.performers.map((p) => String(p?.parent?.name || p?.name || '').trim()).filter(Boolean)
      : [];
    const subtitleParts = [siteName, date, performers.slice(0, 3).join(', ')].filter(Boolean);
    return {
      id,
      title,
      subtitle: subtitleParts.join(' · '),
      cover: this.coverFromScene(scene),
      coverAspect: 16 / 9,
      duration,
      uploaded: date,
      badge: siteName || badge.label,
      badgeColor: badge.color,
      mediaKind: 'video',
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

  async queryStudioScenes(studioKey, { page, perPage, sort, subsite, extraParams = {} }) {
    const studio = this.STUDIOS[studioKey];
    if (!studio) throw Park.error('CONFIG', '未知列表');
    const subId = String(subsite || '').trim();
    const params = {
      site_id: subId && /^\d+$/.test(subId) ? subId : String(studio.id),
      site_operation: subId && /^\d+$/.test(subId) ? 'Site' : 'Site/Parent',
      orderBy: sort,
      page: String(page),
      per_page: String(perPage),
      ...extraParams,
    };
    const data = await this.apiGet('/scenes', params);
    const rows = Array.isArray(data?.data) ? data.data : [];
    const lastPage = Number(data?.meta?.last_page || 1);
    const total = Number(data?.meta?.total || rows.length);
    return { rows, hasNext: page < lastPage && rows.length > 0, total, totalPages: lastPage };
  },

  async queryAllStudios({ page, sort, extraParams = {} }) {
    const keys = Object.keys(this.STUDIOS);
    const batches = await Promise.all(
      keys.map((k) => this.queryStudioScenes(k, { page, perPage: 10, sort, subsite: '', extraParams }))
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
    if (!studio) return [];
    const options = [{ value: '', label: '全部子站' }];
    const seen = new Set();
    for (let p = 1; p <= 3; p++) {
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
    if (key === 'all') {
      return this.queryAllStudios({ page, sort });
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
    const studio = String(req.filters?.studio || 'all');
    if (studio !== 'all' && !this.STUDIOS[studio]) throw Park.error('CONFIG', '筛选参数无效');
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
    if (studio === 'all') {
      return this.queryAllStudios({ page, sort: effectiveSort, extraParams: parsed.extraParams });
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
    const data = await this.apiGet('/scenes/' + encodeURIComponent(cleanId));
    const scene = data?.data;
    if (!scene || !scene.id || !scene.title) throw Park.error('NOT_FOUND', '作品不存在');

    const originalUrl = this.sceneUrl(scene);
    const badge = this.studioBadge(scene);
    const siteName = String(scene?.site?.name || badge.label).trim();
    const date = String(scene?.date || '').trim();
    const duration = this.formatDuration(scene?.duration);
    const synopsis = String(scene?.description || '').trim();

    const descParts = [];
    const metaLine = [siteName, date, duration].filter(Boolean).join(' · ');
    if (metaLine) descParts.push(metaLine);
    if (synopsis) descParts.push(synopsis);
    descParts.push('Original Link: ' + originalUrl);

    const studioTags = [];
    if (scene?.site?.id && siteName) {
      studioTags.push({ name: siteName, keyword: `subsite:${scene.site.id}:${siteName}`, filters: {} });
    }
    const parentId = Number(scene?.site?.parent_id || 0);
    for (const [k, st] of Object.entries(this.STUDIOS)) {
      if (parentId === st.id || Number(scene?.site?.id) === st.id) {
        if (st.label !== siteName) {
          studioTags.push({ name: st.label, keyword: st.label, filters: { studio: k, sort: 'recently_released' } });
        }
      }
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
        filters: { studio: 'all', sort: 'recently_released' },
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
        filters: { studio: 'all', sort: 'recently_released' },
      });
    }

    const tagGroups = [];
    if (studioTags.length) tagGroups.push({ namespace: 'site', label: '站点', tags: studioTags });
    if (performerTags.length) tagGroups.push({ namespace: 'performer', label: '演员', tags: performerTags });
    if (sceneTags.length) tagGroups.push({ namespace: 'tag', label: '标签', tags: sceneTags });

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
      description: descParts.join('\n\n'),
      uploaded: date,
      duration,
      badge: siteName,
      badgeColor: badge.color,
      mediaKind: 'video',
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
