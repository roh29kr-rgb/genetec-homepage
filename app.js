/* ==========================================================================
   GENETEC CO., LTD. — Homepage v3.0
   Hash-router multi-page corporate site. All content comes from data.js.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.GENETEC_DATA;
  if (!DATA) { console.error('data.js를 불러오지 못했습니다.'); return; }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const digitsOnly = (value) => String(value ?? '').replace(/[^0-9+]/g, '');
  const num = (v) => (typeof v === 'number' ? v : parseFloat(String(v).replace(/[^0-9.]/g, '')) || 0);

  /* ------------------------------------------------------------------------
     Navigation model (5 groups / 15 sub pages + location)
     ------------------------------------------------------------------------ */
  const MENU = {
    about: {
      en: 'ABOUT US', kr: '회사소개',
      banner: 'assets/projects/2024-01-magok-mice-cp3.webp',
      items: [
        { key: 'greeting', kr: '인사말', en: 'Greeting', path: '/about/greeting', lead: '엔지니어링 기반의 인간존중 가치를 실현하는 제너텍' },
        { key: 'company', kr: '기업현황', en: 'Company', path: '/about/company', lead: '주요 경영 지표와 회사 개요, 보유 면허·인증을 안내합니다.' },
        { key: 'history', kr: '연혁', en: 'History', path: '/about/history', lead: '1999년 신한유리회사에서 2026년 오늘까지 — 제너텍의 발자취' },
        { key: 'organization', kr: '조직구성', en: 'Organization', path: '/about/organization', lead: '체계적인 업무 분담으로 최고의 업무효율을 냅니다.' },
        { key: 'location', kr: '위치안내', en: 'Location', path: '/about/location', lead: '부산 본사 · 양산 공장&연구소 · 서울 지사, 전국 3거점으로 고객 곁에 있습니다.' }
      ]
    },
    management: {
      en: 'MANAGEMENT', kr: '경영철학',
      banner: 'assets/projects/2025-02-daeyeon3-curtainwall.webp',
      items: [
        { key: 'ideology', kr: '경영이념', en: 'Ideology', path: '/management/ideology', lead: '기업의 경제적 가치와 함께 사회적 가치를 동시에 창출하는 경영' },
        { key: 'vision', kr: '비전', en: 'Vision', path: '/management/vision', lead: '고객에 대한 가치창조와 인간존중' },
        { key: 'values', kr: '핵심가치', en: 'Core Values', path: '/management/values', lead: '고객·품질·약속·화합 — 제너텍이 지켜온 네 가지 원칙' },
        { key: 'esg', kr: 'ESG경영', en: 'ESG Management', path: '/management/esg', lead: '환경(E)·사회(S)·지배구조(G)를 경영의 중심에 두고 지속가능경영의 기준을 세워갑니다.', banner: 'assets/projects/2024-01-magok-mice-cp3.webp' }
      ]
    },
    projects: {
      en: 'PROJECTS', kr: '시공실적',
      banner: 'assets/projects/2026-02-haeundae-centum.webp',
      items: [
        { key: 'all', kr: '전체', en: 'All', path: '/projects/all', lead: '최근 5년 공사지명원 실적과 기존 홈페이지 최신 실적을 대조·정리한 77건의 주요 시공실적입니다.' },
        { key: 'office', kr: '업무용 빌딩', en: 'Office', path: '/projects/office', lead: '업무용 빌딩 · 지식산업센터 · 사옥 시공실적' },
        { key: 'residential', kr: '주거용 빌딩', en: 'Residential', path: '/projects/residential', lead: '아파트 · 주상복합 · 재건축·재개발 주거용 빌딩 시공실적' },
        { key: 'complex', kr: '복합빌딩', en: 'Complex', path: '/projects/complex', lead: '호텔 · 병원 · 복합시설 등 복합빌딩 시공실적' }
      ]
    },
    recruit: {
      en: 'RECRUIT', kr: '인재채용',
      banner: 'assets/projects/2025-05-uam2.webp',
      items: [
        { key: 'talent', kr: '인재상', en: 'Talent', path: '/recruit/talent', lead: '열린 마음으로 소통하고, 열정으로 도전하는 인재와 함께 합니다.' },
        { key: 'guide', kr: '채용안내', en: 'Guide', path: '/recruit/guide', lead: '커튼월 설계기술자와 현장관리자는 연중 상시 모집합니다.' },
        { key: 'facilities', kr: '보유시설 및 장비', en: 'Facilities', path: '/recruit/facilities', lead: '양산 공장 & R&D 연구소를 기반으로 설계·제작·연구를 한 곳에서 수행합니다.' }
      ]
    },
    community: {
      en: 'COMMUNITY', kr: '커뮤니티',
      banner: 'assets/projects/2023-01-gimhae-hotel.webp',
      items: [
        { key: 'news', kr: '제너텍소식', en: 'News', path: '/community/news', lead: '공지사항과 사내 소식을 안내합니다.' },
        { key: 'resources', kr: '자료실', en: 'Resources', path: '/community/resources', lead: '공사지명원, ESG 보고서, 인증서·특허증을 확인하고 내려받을 수 있습니다.' },
        { key: 'report', kr: '청렴센터', en: 'Clean Center', path: '/community/report', lead: '제너텍은 건강하고 투명한 사내문화를 선도합니다.' }
      ]
    }
  };

  /* Photo ↔ project index mapping (assets/projects/* ↔ DATA.projects) */
  const PHOTO_PROJECT_INDEX = {
    '2026-01-centum-park': 9, '2026-02-haeundae-centum': 8, '2026-03-geomdan': 6, '2026-04-yangjeong3': 3,
    '2026-05-yongin-fab': 1, '2026-06-dogok-samho': 0, '2025-01-samseon5': 17, '2025-02-daeyeon3-curtainwall': 16,
    '2025-03-busan-beomil': 14, '2025-04-ecodelta-5bl': 13, '2025-05-uam2': 10, '2024-01-magok-mice-cp3': 33,
    '2024-02-seobusan-sk-v1': 32, '2024-03-daesin-it': 24, '2024-04-pohang-talent': 21, '2024-05-hyundai-dorm': 18,
    '2023-01-gimhae-hotel': 49, '2023-02-godeok-icount': 42, '2023-03-daeyeon4': 40, '2023-04-magok-mice-cp1': 37,
    '2022-01-dongtan-knowledge': 61, '2022-02-jwacheon-beomil': 64, '2022-03-yeongdeungpo': 67, '2022-04-bio-plaza': 60
  };
  const PROJECT_PHOTO = {};   // project index → photo object
  const PHOTO_GLOBAL_INDEX = {}; // photo id → index in DATA.photos
  (DATA.photos || []).forEach((photo, i) => {
    PHOTO_GLOBAL_INDEX[photo.id] = i;
    const pi = PHOTO_PROJECT_INDEX[photo.id];
    if (typeof pi === 'number') PROJECT_PHOTO[pi] = photo;
  });

  /* ------------------------------------------------------------------------
     Small view helpers
     ------------------------------------------------------------------------ */
  function pageHero(groupKey, itemKey, opts = {}) {
    const g = MENU[groupKey];
    const it = g.items.find((x) => x.key === itemKey);
    const banner = opts.banner || it.banner || g.banner;
    const crumbLast = opts.crumb || (itemKey === 'all' ? g.kr : it.kr);
    return `
    <section class="page-hero">
      <div class="page-hero-bg" style="background-image:url('${esc(banner)}')" role="img" aria-label="${esc(it.kr)} 배경"></div>
      <div class="container page-hero-inner">
        <p class="page-hero-en">${esc(opts.en || g.en)}</p>
        <h1 class="page-hero-title">${esc(opts.title || it.kr)}</h1>
        <p class="page-hero-lead">${esc(opts.lead || it.lead || '')}</p>
        <nav class="crumb" aria-label="현재 위치">
          <a href="#/">HOME</a>
          <span>${esc(g.kr)}</span>
          <span aria-current="page">${esc(crumbLast)}</span>
        </nav>
      </div>
    </section>`;
  }

  function subLayout(groupKey, itemKey, content, opts = {}) {
    const g = MENU[groupKey];
    return pageHero(groupKey, itemKey, opts) + `
    <section class="page-main">
      <div class="container page-grid">
        <aside class="side" aria-label="${esc(g.kr)} 하위 메뉴">
          <div class="side-head"><span class="side-en">${esc(g.en)}</span><strong>${esc(g.kr)}</strong></div>
          <ul class="side-list">
            ${g.items.map((it) => `<li><a href="#${esc(it.path)}"${it.key === itemKey ? ' class="is-active" aria-current="page"' : ''}>${esc(it.kr)}</a></li>`).join('')}
          </ul>
          <div class="side-quick">
            <span>TEL</span><a href="tel:0515171553">051-517-1553</a>
            <span>E-MAIL</span><a href="mailto:genetec@genetec.co.kr">genetec@genetec.co.kr</a>
          </div>
        </aside>
        <div class="page-content">${content}</div>
      </div>
    </section>`;
  }

  const BUSINESS_ICONS = {
    window: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M12 3.5v17M3.5 12h17"/></svg>',
    glass: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="12.5" height="16" rx="1"/><path d="M16.5 7.5H20v13H8.5v-3M8 8l4.5-1.5M8 12l4.5-1.5"/></svg>',
    building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5V5.5h9v15M13 10.5h7v10M7 9h3M7 13h3M7 17h3M16 14h1.5M16 17h1.5M2.5 20.5h19"/></svg>',
    rnd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 19 7.4v9.2L12 20.8 5 16.6V7.4L12 3.2Z"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8v6.4M8.8 12h6.4"/></svg>'
  };
  const FACILITY_ICONS = {
    factory: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20.5V10l5.5 3V10l5.5 3V4.5h6v16M2 20.5h20M17 9h2M17 12.5h2M17 16h2"/></svg>',
    flask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5h6M10 3.5v6L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 9.5v-6M7.5 15h9"/></svg>',
    patent: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5M9.5 9l2 2 3.5-3.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19.5 6v5.5c0 4.6-3 8.2-7.5 9.5-4.5-1.3-7.5-4.9-7.5-9.5V6L12 3Z"/><path d="m8.6 12 2.4 2.4 4.5-4.6"/></svg>'
  };

  const state = {
    projType: 'all', projYear: 'all', projQuery: '', projView: 'card',
    newsCat: 'all', resCat: 'all', esgTab: 'E',
    lightboxPhotos: [], lightboxIndex: 0
  };

  /* ------------------------------------------------------------------------
     HOME
     ------------------------------------------------------------------------ */
  function homeView() {
    const stats = (DATA.heroStats || []).map((s) => `
      <div class="home-hero-stat">
        <span class="label">${esc(s.label)}</span>
        <strong>${esc(s.value)}</strong>
        <span class="desc">${esc(s.desc)}</span>
      </div>`).join('');

    const biz = (DATA.business || []).map((b) => `
      <article class="biz-card">
        <div class="biz-top"><span class="biz-no">${esc(b.no)}</span><span class="biz-icon">${BUSINESS_ICONS[b.icon] || BUSINESS_ICONS.window}</span></div>
        <h3>${esc(b.title)}</h3>
        <p class="biz-en">${esc(b.en)}</p>
        <p class="biz-desc">${esc(b.desc)}</p>
        <ul class="biz-list">${(b.items || []).map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
        <div class="biz-tags">${(b.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
      </article>`).join('');

    const featuredIds = ['2026-02-haeundae-centum', '2026-05-yongin-fab', '2024-01-magok-mice-cp3', '2026-03-geomdan', '2024-03-daesin-it', '2025-02-daeyeon3-curtainwall'];
    const tiles = featuredIds.map((id) => {
      const gi = PHOTO_GLOBAL_INDEX[id];
      const p = DATA.photos[gi];
      if (!p) return '';
      return `
      <button class="proj-tile" type="button" data-photo-id="${esc(p.id)}" aria-label="${esc(p.name)} 사진 크게 보기">
        <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">
        <span class="proj-tile-shade" aria-hidden="true"></span>
        <span class="proj-tile-zoom" aria-hidden="true">⤢</span>
        <span class="proj-tile-cap"><em>${esc(p.client)} · ${esc(p.kind)} · ${esc(p.loc)}</em><strong>${esc(p.name)}</strong></span>
      </button>`;
    }).join('');

    const esg = DATA.management.esg;
    const bars = (esg.pillars || []).map((p) => `
      <div class="home-esg-bar-row">
        <span class="hb-code">${esc(p.code)}<i>${esc(p.grade)}</i></span>
        <span class="hb-track"><i style="--w:${Math.max(0, Math.min(100, (num(p.score) / num(p.max || 100)) * 100)).toFixed(1)}%"></i></span>
        <span class="hb-score">${num(p.score).toFixed(1)}</span>
      </div>`).join('');

    const news = (DATA.notices || []).slice(0, 4).map((n) => `
      <li><a href="#/community/news" data-notice-id="${esc(n.id)}" aria-label="${esc(n.title)} 상세 보기">
        <span class="nl-cat">${esc(n.category || '공지')}</span>
        <span class="nl-main"><strong>${esc(n.title)}</strong><span class="nl-sum">${esc(n.summary)}</span></span>
        <span class="nl-date">${esc(n.date)}</span>
      </a></li>`).join('');

    return `
    <section class="home-hero" aria-label="제너텍 소개">
      <div class="home-hero-bg" style="background-image:url('assets/images/og-image.jpg')" role="img" aria-label="제너텍이 시공한 커튼월 건축물"></div>
      <div class="home-hero-shade" aria-hidden="true"></div>
      <div class="container home-hero-inner">
        <div class="home-hero-copy">
          <p class="home-hero-en">Genesis of Technological Windows System</p>
          <h1>건축의 외피에<br><em>기준</em>을 만듭니다</h1>
          <p class="home-hero-lead">커튼월·알루미늄 창호·판유리·외장 — 설계와 견적부터 제작, 시공까지. 1999년부터 이어온 건축 외피 전문기업 제너텍(주)입니다.</p>
          <div class="home-hero-actions">
            <a class="btn btn-white" href="#/projects/all">시공실적 보기 <span aria-hidden="true">→</span></a>
            <a class="btn btn-ghost" href="#/about/greeting">회사소개</a>
          </div>
        </div>
        <div class="home-hero-stats" aria-label="제너텍 핵심 지표">${stats}</div>
      </div>
    </section>

    <section class="home-about" id="home-about">
      <div class="container home-about-grid">
        <div class="home-about-copy">
          <p class="eyebrow">ABOUT GENETEC</p>
          <h2 class="sec-title">사람과 환경을<br>먼저 생각합니다</h2>
          <div class="prose">
            <p>제너텍은 1999년 신한유리회사로 출발해 2001년 법인으로 전환한 이래, 커튼월·알루미늄 창호·판유리 시공을 중심으로 성장해 온 건축 외피 전문기업입니다.</p>
            <p>유리공사로 시작해 커튼월 외장, PVC·시스템 창호는 물론 크루즈 선박 창호와 공항 탑승교 같은 특수공사까지 수행하고 있습니다. 설계·견적부터 양산 공장 제작, 현장 시공까지 전 과정을 하나의 팀이 책임집니다.</p>
          </div>
          <div class="home-about-facts">
            <div class="home-about-fact"><strong>27년</strong><span>업력 · 1999년 출발</span></div>
            <div class="home-about-fact"><strong>3거점</strong><span>부산 · 서울 · 양산</span></div>
            <div class="home-about-fact"><strong>9개 팀</strong><span>운영본부 5 · 직속 4</span></div>
            <div class="home-about-fact"><strong>15종</strong><span>보유 면허 · 인증</span></div>
          </div>
          <a class="link-arrow" href="#/about/greeting">회사소개 보기 <span aria-hidden="true">→</span></a>
        </div>
        <figure class="home-about-visual">
          <img src="assets/projects/2024-01-magok-mice-cp3.webp" alt="마곡 MICE 복합단지 CP3-1 시공 모습" loading="lazy">
          <figcaption><span>마곡 MICE 복합단지 CP3-1</span><em>롯데건설 · AL창호 · 커튼월 · 서울</em></figcaption>
        </figure>
      </div>
    </section>

    <section class="home-biz">
      <div class="container">
        <header class="sec-head">
          <div>
            <p class="eyebrow">BUSINESS AREA</p>
            <h2 class="sec-title">건축 외피의 전 과정을<br>하나의 팀으로</h2>
          </div>
          <p class="sec-lead">커튼월·창호·유리·외장 리모델링부터 R&amp;D·금형 설계까지. 설계와 견적, 공장 제작, 현장 시공을 한 팀이 이어서 수행합니다.</p>
        </header>
        <div class="biz-grid">${biz}</div>
      </div>
    </section>

    <section class="home-proj">
      <div class="container">
        <header class="sec-head sec-head--row">
          <div>
            <p class="eyebrow">FEATURED PROJECTS</p>
            <h2 class="sec-title">제너텍이 세운 기준</h2>
          </div>
          <a class="link-arrow" href="#/projects/all">전체 시공실적 보기 <span aria-hidden="true">→</span></a>
        </header>
        <div class="proj-mosaic">${tiles}</div>
      </div>
    </section>

    <section class="home-esg">
      <div class="container home-esg-grid">
        <div class="home-esg-copy">
          <p class="eyebrow light">ESG MANAGEMENT</p>
          <h2>지속가능경영의<br>기준을 세웁니다</h2>
          <p class="home-esg-lead">환경·사회·지배구조를 경영의 중심에 두고, 안전보건경영과 투명경영을 꾸준히 이어가고 있습니다. 2026년 ESG 종합평가에서 <strong style="color:#fff">ESG2 등급</strong>을 받았습니다.</p>
          <a class="btn btn-outline-light" href="#/management/esg">ESG 경영 보기 <span aria-hidden="true">→</span></a>
        </div>
        <div class="home-esg-panel">
          <div class="esg-hero-kpi">
            <span class="k-label">2026 ESG 종합평가</span>
            <strong>${esc(esg.grade)}</strong>
            <em>Score ${esc(esg.score)} · ${esc(esg.percentile)}</em>
          </div>
          <div class="home-esg-bars">${bars}</div>
          <div class="home-esg-foot"><span>평가기관 ${esc(esg.agency)} · ${esc(esg.gradeDate)}</span><span>등급 이력 ${(esg.gradeHistory || []).map((h) => `${esc(h.year)} ${esc(h.grade)}`).join(' → ')}</span></div>
        </div>
      </div>
    </section>

    <section class="home-news">
      <div class="container home-news-grid">
        <div>
          <header class="home-sec-head">
            <div><p class="eyebrow">GENETEC NEWS</p><h2 class="sec-title">제너텍 소식</h2></div>
            <a class="link-arrow" href="#/community/news">소식 더보기 <span aria-hidden="true">→</span></a>
          </header>
          <ul class="news-list">${news}</ul>
        </div>
        <div class="home-quick">
          <a class="quick-card quick-recruit" href="#/recruit/guide">
            <span class="eyebrow light plain">RECRUIT</span>
            <strong>제너텍과 신뢰의 창을 만들어 갈 인재를 기다립니다</strong>
            <span class="quick-more">채용안내 <span aria-hidden="true">→</span></span>
          </a>
          <a class="quick-card quick-report" href="#/community/report">
            <span class="eyebrow plain">CLEAN CENTER</span>
            <strong>청렴센터</strong>
            <p>부패·성희롱·공정거래 위반 행위를 제보받습니다.</p>
            <span class="quick-more">제보하기 <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </div>
    </section>`;
  }

  /* ------------------------------------------------------------------------
     ABOUT US
     ------------------------------------------------------------------------ */
  function aboutGreeting() {
    const g = DATA.about.greeting;
    const content = `
    <div class="greet-grid">
      <div class="greet-copy">
        <p class="eyebrow">CEO MESSAGE</p>
        <h2 class="greet-title">${esc(g.title)}</h2>
        <p class="greet-en">${esc(g.en || DATA.meta.slogan)}</p>
        <div class="prose">${(g.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="greet-sign"><span>${esc(g.sign)}</span><strong>${esc(g.names)}</strong></div>
      </div>
      <figure class="greet-visual">
        <img src="assets/images/hq-crop.jpg" alt="제너텍빌딩 — 부산 본사 사옥" loading="lazy">
        <figcaption><span>제너텍빌딩 · 부산 본사</span><span>부산광역시 금정구 체육공원로 399번길 325-8</span></figcaption>
      </figure>
    </div>`;
    return subLayout('about', 'greeting', content);
  }

  function aboutCompany() {
    const about = DATA.about;
    const figures = (about.keyFigures || []).map((f) => `
      <div class="stat"><span class="s-label">${esc(f.label)}</span><strong class="s-value">${esc(f.value)}</strong><span class="s-sub">${esc(f.sub)}</span></div>`).join('');

    const company = (about.company || []).map((item) => {
      let value = esc(item.value);
      if (item.label === '홈페이지') value = `<a href="https://www.${esc(item.value)}" target="_blank" rel="noopener">${value}</a>`;
      if (item.label === '이메일') value = `<a href="mailto:${esc(item.value)}">${value}</a>`;
      return `<div class="dl-row"><dt>${esc(item.label)}</dt><dd>${value}</dd></div>`;
    }).join('');

    const revenue = DATA.revenue;
    const revenueTable = `
      <div class="table-wrap">
        <table class="data-table">
          <caption>단위: 천원</caption>
          <thead><tr><th scope="col">구분</th>${(revenue.years || []).map((y) => `<th scope="col">${esc(y)}년</th>`).join('')}</tr></thead>
          <tbody>${(revenue.rows || []).map((row, i) => `<tr class="${i === 0 ? 'is-main' : ''}"><td>${esc(row.label)}</td>${(row.values || []).map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;

    const limits = DATA.limits;
    const limitsTable = `
      <div class="table-wrap">
        <table class="data-table">
          <caption>단위: 천원</caption>
          <thead><tr><th scope="col">보유 면허</th><th scope="col">허가지역</th><th scope="col">번호</th>${(limits.years || []).map((y) => `<th scope="col">${esc(y)}년</th>`).join('')}</tr></thead>
          <tbody>${(limits.rows || []).map((row) => `<tr><td>${esc(row.license)}</td><td>${esc(row.area)}</td><td>${esc(row.no)}</td>${(row.values || []).map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>`;

    const tech = DATA.techManpower || [];
    const maxTech = Math.max(...tech.filter((t) => t.label !== '합계').map((t) => num(t.value)), 1);
    const techBars = tech.map((t) => {
      const isTotal = t.label === '합계';
      const w = isTotal ? 100 : Math.round((num(t.value) / maxTech) * 100);
      return `<div class="bar-row"><span class="b-label">${isTotal ? '<strong>' + esc(t.label) + '</strong>' : esc(t.label)}</span><span class="b-track"><i style="--w:${isTotal ? 100 : w}%"></i></span><span class="b-val">${esc(t.value)}</span></div>`;
    }).join('');

    const creds = (DATA.credentials || []).map((c) => `
      <article class="cred">
        <span class="cred-cat">${esc(c.category)}</span>
        <h4>${esc(c.title)}</h4>
        <p>${esc(c.desc)}</p>
        <small>${esc(c.detail)}</small>
      </article>`).join('');

    const content = `
    <div class="block">
      <div class="block-head">
        <p class="eyebrow">KEY FIGURES</p>
        <h2 class="sec-title">제너텍은 매년 성장하고 있습니다</h2>
        <p class="sec-lead">업력·도급한도·매출·기술인력·신용과 ESG까지, 제너텍의 주요 경영 지표입니다.</p>
      </div>
      <div class="stat-row cols-3">${figures}</div>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">COMPANY OUTLINE</p><h2 class="sec-title">회사 개요</h2></div>
      <dl class="dl-grid">${company}</dl>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">FINANCIAL PERFORMANCE</p><h2 class="sec-title">매출 추이 · 도급한도액</h2></div>
      ${revenueTable}
      <div style="margin-top:32px">${limitsTable}</div>
      <p class="small-note" style="margin-top:14px">※ 위 자료는 제너텍(주) 결산 재무제표와 건설업등록수첩에 기재된 도급한도액 기준입니다.</p>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">TECHNICAL MANPOWER</p><h2 class="sec-title">기술인력 현황</h2></div>
      <div class="bar-list">${techBars}</div>
    </div>

    <div class="block">
      <div class="block-head">
        <p class="eyebrow">LICENSES &amp; CERTIFICATIONS</p>
        <h2 class="sec-title">보유 면허 · 인증</h2>
        <p class="sec-lead">공사지명원 원본 증빙으로 확인되는 15종의 자격과 인증입니다.</p>
      </div>
      <div class="cred-grid">${creds}</div>
    </div>`;
    return subLayout('about', 'company', content);
  }

  function aboutHistory() {
    const items = (DATA.about.history || []).map((h) => {
      const m = String(h.date).match(/^(\d{4})/);
      const year = m ? m[1] : String(h.date);
      const rest = String(h.date).replace(/^\d{4}\.?\s*/, '').trim();
      return { year, when: rest || '연중', text: h.text };
    });
    const years = Array.from(new Set(items.map((i) => i.year))).sort((a, b) => b - a);
    const rows = years.map((y) => {
      const list = items.filter((i) => i.year === y);
      return `<div class="tl-row">
        <div class="tl-year">${esc(y)}</div>
        <ul class="tl-items">${list.map((i) => `<li><time>${esc(i.when)}</time><span>${esc(i.text)}</span></li>`).join('')}</ul>
      </div>`;
    }).join('');

    const content = `
    <div class="block">
      <div class="block-head">
        <p class="eyebrow">HISTORY</p>
        <h2 class="sec-title">설립 이후 지금까지</h2>
        <p class="sec-lead tl-lead">제너텍은 설립 이후 지금까지 다양한 분야에서 단순한 창호 기능을 넘어 아름다움과 실용성을 겸비한 세계적인 품질의 창을 시공하고 있습니다.</p>
      </div>
      <div class="tl">${rows}</div>
    </div>`;
    return subLayout('about', 'history', content);
  }

  function aboutOrganization() {
    const org = DATA.org;
    const stats = (org.stats || []).map((s) => `
      <div class="stat"><span class="s-label">${esc(s.label)}</span><strong class="s-value${String(s.value).length > 6 ? ' is-sm' : ''}">${esc(s.value)}</strong><span class="s-sub">${esc(s.desc)}</span></div>`).join('');
    const gov = (org.governance || []).map((g) => `
      <article class="gov-card"><span class="gov-code">${esc(g.code)}</span><strong>${esc(g.role)}</strong><p>${esc(g.desc)}</p></article>`).join('');
    const teams = (org.teams || []).map((t) => `
      <div class="team-panel">
        <div class="team-head"><strong>${esc(t.group)}</strong><span>${(t.items || []).length}개 팀</span></div>
        <div class="team-tags">${(t.items || []).map((it) => `<span>${esc(it)}</span>`).join('')}</div>
        <p>${esc(t.note)}</p>
      </div>`).join('');

    const content = `
    <div class="block">
      <div class="block-head"><p class="eyebrow">ORGANIZATION</p><h2 class="sec-title">제너텍 회사조직도</h2><p class="sec-lead">제너텍은 체계적인 업무 분담으로 최고의 업무효율을 내고 있습니다.</p></div>
      <div class="stat-row">${stats}</div>
      <div class="org-chart" style="margin-top:36px">
        <img src="${esc(org.image)}" width="2924" height="2067" alt="${esc(org.alt)}" id="orgChartImage" data-open-org>
      </div>
      <div class="org-chart-hint"><span>※ 기준일 ${esc(org.updated)} · ${esc(org.footnote)}</span><button class="btn btn-outline btn-sm" type="button" data-open-org>조직도 크게 보기</button></div>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">GOVERNANCE</p><h2 class="sec-title">경영진과 독립 견제 체계</h2></div>
      <div class="gov-grid">${gov}</div>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">TEAMS</p><h2 class="sec-title">팀 구성</h2></div>
      <div class="team-grid">${teams}</div>
    </div>`;
    return subLayout('about', 'organization', content);
  }

  function aboutLocation() {
    const cards = (DATA.branches || []).map((b) => `
      <article class="branch">
        <div class="branch-map"><img src="${esc(b.map)}" alt="${esc(b.name)} 약도" loading="lazy"></div>
        <div class="branch-body">
          ${b.postalBadge ? `<span class="branch-badge">${esc(b.postalBadge)}</span>` : ''}
          <div class="branch-head"><h3>${esc(b.name)}</h3><span class="branch-en">${esc(b.en)}</span></div>
          <p class="branch-address">${esc(b.address)}</p>
          <div class="branch-contact">
            <a class="tel" href="tel:${digitsOnly(b.tel)}">TEL ${esc(b.tel)}</a>
            <span class="fax">FAX ${esc(b.fax)}</span>
          </div>
          <p class="branch-note">${esc(b.note)}</p>
        </div>
      </article>`).join('');
    const content = `
    <div class="block">
      <div class="block-head"><p class="eyebrow">LOCATION</p><h2 class="sec-title">오시는 길</h2><p class="sec-lead">부산 본사, 양산 공장&amp;연구소, 서울 지사까지 전국 3거점으로 고객을 가까이에서 지원합니다.</p></div>
      <div class="branch-grid">${cards}</div>
      <p class="small-note" style="margin-top:20px">※ 본사 우편물 수령지는 경상남도 양산시 그린공단4길 26 (매곡동) 양산 공장&amp;연구소입니다.</p>
    </div>`;
    return subLayout('about', 'location', content, { title: '위치안내' });
  }

  /* ------------------------------------------------------------------------
     MANAGEMENT
     ------------------------------------------------------------------------ */
  function managementIdeology() {
    const m = DATA.management.ideology;
    const content = `
    <div class="statement">
      <p class="eyebrow">CREATING SHARED VALUE</p>
      <h2 class="statement-quote">사람과 환경을<br><em>먼저</em> 생각합니다</h2>
      <p class="statement-lead">제너텍은 인간생명존중과 환경에 도움이 되는 기술개발로 공유가치창출의 경영이념을 실현하기 위해 연구개발부서를 통한 본격적인 R&amp;D 투자를 시작하여 엔지니어링 역량을 강화하고, 안전인력 및 예산을 확대하여 보다 안전하고 쾌적한 근로환경을 만들어 가고 있습니다.</p>
    </div>
    <div class="block" style="margin-top:56px">
      <div class="block-head">
        <p class="eyebrow">${esc(m.en || 'CSV')}</p>
        <h2 class="sec-title">${esc(m.title)}</h2>
        <p class="sec-lead">${esc(m.lead)}</p>
      </div>
      <div class="point-list">
        ${(m.points || []).map((p, i) => `<div class="point"><span class="point-no">${String(i + 1).padStart(2, '0')}</span><strong>${esc(p.title)}</strong><p>${esc(p.desc)}</p></div>`).join('')}
      </div>
    </div>`;
    return subLayout('management', 'ideology', content);
  }

  function managementVision() {
    const v = DATA.management.vision;
    const content = `
    <div class="statement">
      <p class="eyebrow">VISION</p>
      <h2 class="statement-quote">고객에 대한<br><em>가치창조</em>와 <em>인간존중</em></h2>
      <p class="statement-lead">${esc(v.desc)}</p>
    </div>
    <div class="block" style="margin-top:56px">
      <div class="block-head"><p class="eyebrow">VISION KEYWORDS</p><h2 class="sec-title">비전 키워드</h2></div>
      <div class="keyword-grid">
        ${(v.keywords || []).map((k, i) => `<div class="keyword"><span>0${i + 1}</span><strong>${esc(k)}</strong></div>`).join('')}
      </div>
    </div>`;
    return subLayout('management', 'vision', content);
  }

  function managementValues() {
    const values = DATA.management.values || [];
    const content = `
    <div class="block" style="margin-top:0">
      <div class="block-head">
        <p class="eyebrow">CORE VALUES</p>
        <h2 class="sec-title">제너텍의 네 가지 핵심가치</h2>
        <p class="sec-lead">고객·품질·약속·화합 — 제너텍이 지켜온 네 가지 원칙입니다.</p>
      </div>
      <div class="value-list">
        ${values.map((v) => `<div class="value-row"><span class="value-no">${esc(v.no)}</span><h3>${esc(v.title)}</h3><p>${esc(v.desc)}</p></div>`).join('')}
      </div>
    </div>`;
    return subLayout('management', 'values', content);
  }

  function esgStatusRows(p) {
    return (p.statusItems || []).map((s) => {
      const sw = Math.max(0, Math.min(100, (num(s.score) / num(s.max)) * 100)).toFixed(1);
      const cls = s.status === '양호' ? 'good' : s.status === '보통' ? 'mid' : 'low';
      return `<div class="esg-status">
        <span class="es-name">${esc(s.name)}<small>${esc(s.desc)}</small></span>
        <span class="es-track"><i style="--w:${sw}%"></i></span>
        <span class="es-score">${num(s.score).toFixed(1)}<small>/${esc(s.max)}</small></span>
        <span class="es-tag ${cls}">${esc(s.status)}</span>
      </div>`;
    }).join('');
  }

  function esgPanel(p, isActive) {
    const w = Math.max(0, Math.min(100, (num(p.score) / num(p.max || 100)) * 100)).toFixed(1);
    return `<div class="esg-panel" id="esgPanel-${p.code}" role="tabpanel" aria-labelledby="esgTab-${p.code}"${isActive ? '' : ' hidden'}>
      <div class="esg-panel-top">
        <div class="esg-grade-block">
          <p class="eg-kicker">${esc(p.kicker)} · ${esc(p.title)}</p>
          <div class="eg-grade"><strong>${esc(p.grade)}</strong><span>${esc(p.title)}</span></div>
          <p class="eg-score"><strong>${num(p.score).toFixed(1)}</strong><span>/ 100점</span></p>
          <div class="eg-bar"><i style="--w:${w}%"></i></div>
          <p class="eg-desc">${esc(p.desc)}</p>
          <span class="eg-badge">2026 ESG 종합평가 · ${esc(p.grade)} 등급</span>
        </div>
        <div>
          <div class="esg-status-list">${esgStatusRows(p)}</div>
          <div class="esg-facts"><h5>주요 활동 · 사실</h5><ul>${(p.facts || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
        </div>
      </div>
      <div class="esg-panel-cols">
        <div class="esg-col">
          <h4>실행 과제 <span>ACTION</span></h4>
          <ul>${(p.course || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
        <div class="esg-col is-improve">
          <h4>개선 과제 <span>IMPROVEMENT</span></h4>
          <ul>${(p.improve || []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>`;
  }

  function managementEsg() {
    const esg = DATA.management.esg;
    const pillars = esg.pillars || [];
    state.esgTab = pillars[0] ? pillars[0].code : 'E';

    const kpis = (esg.kpis || []).map((k, i) => `
      <div class="esg-kpi${i === 0 ? ' grade' : ''}"><span class="k-label">${esc(k.label)}</span><strong${i >= 2 ? ' class="is-small"' : ''}>${esc(k.value)}</strong><em>${esc(k.sub)}</em></div>`).join('');
    const history = (esg.gradeHistory || []).map((h, i, arr) => `
      <div class="esg-history-item${i === arr.length - 1 ? ' is-current' : ''}"><span>${esc(h.year)}</span><strong>${esc(h.grade)}</strong><i aria-hidden="true"></i></div>`).join('');

    const tabs = pillars.map((p) => `<button class="esg-tab${p.code === state.esgTab ? ' is-active' : ''}" type="button" role="tab" id="esgTab-${p.code}" aria-controls="esgPanel-${p.code}" aria-selected="${p.code === state.esgTab}" data-esg-tab="${esc(p.code)}"><b>${esc(p.code)}</b>${esc(p.title)}<small>${esc(p.grade)} · ${num(p.score).toFixed(1)}</small></button>`).join('');
    const panels = pillars.map((p) => esgPanel(p, p.code === state.esgTab)).join('');

    const gov = esg.governance || { tiers: [] };
    const tiers = (gov.tiers || []).map((t, i) => {
      const cls = i === 0 ? 'is-top' : i === 1 ? 'is-mid' : 'is-base';
      return `<div class="gov-tier ${cls}">
        <span class="gov-tier-label">${esc(t.label)}</span>
        <div class="gov-tier-nodes">${(t.nodes || []).map((n) => `<div class="gov-node"><strong>${esc(n.code)}</strong><span>${esc(n.role)}</span></div>`).join('')}</div>
      </div>`;
    }).join('');

    const s = esg.safety || {};
    const docs = (esg.documents || []).map((d) => `
      <article class="doc-card">
        <div class="doc-thumb"><img src="${esc(d.preview)}" alt="${esc(d.title)} 미리보기" loading="lazy"></div>
        <div class="doc-info">
          <span class="doc-tag">${esc(d.tag)}</span>
          <h4>${esc(d.title)}</h4>
          <p>${esc(d.meta)}</p>
          <div class="doc-actions"><a class="primary" href="${esc(d.file)}" target="_blank" rel="noopener">PDF 보기 ↗</a><a href="${esc(d.file)}" download>다운로드</a></div>
        </div>
      </article>`).join('');

    const content = `
    <div class="block" style="margin-top:0">
      <div class="esg-claim">
        <div>
          <p class="eyebrow">ESG VISION</p>
          <h2 class="statement-quote">${esc(esg.visionTitle)}</h2>
          <p class="statement-lead">${esc(esg.visionText)}</p>
        </div>
        <figure class="esg-claim-visual">
          <img src="${esc(esg.image)}" alt="${esc(esg.imageAlt)}" loading="lazy">
          <figcaption>${esc(esg.headline)} · ${esc(esg.agency)} · ${esc(esg.gradeDate)}</figcaption>
        </figure>
      </div>
    </div>

    <div class="block">
      <div class="esg-band">
        <div class="esg-band-head">
          <div><p class="eyebrow light">ESG PERFORMANCE</p><h3>2026년 ESG 종합평가</h3></div>
          <div class="esg-band-meta"><strong>${esc(esg.agency)}</strong>평가일 ${esc(esg.gradeDate)} · 보고서번호 ${esc(esg.reportNo)}<br>유효기간 ${esc(esg.valid)}</div>
        </div>
        <div class="esg-kpi-grid">${kpis}</div>
        <div class="esg-history" aria-label="등급 변동 이력">${history}</div>
        <div class="esg-band-foot"><span>${esc(esg.summary)}</span><span>출처 · 2026년 ESG 종합평가 보고서</span></div>
      </div>
    </div>

    <div class="block">
      <div class="block-head">
        <p class="eyebrow">E · S · G STRATEGY</p>
        <h2 class="sec-title">환경 · 사회 · 지배구조 3기둥 전략</h2>
        <p class="sec-lead">2026년 ESG 종합평가의 분야별 등급과 세부 평가항목, 실행 과제와 개선 과제를 확인하세요.</p>
      </div>
      <div class="esg-tabs" role="tablist" aria-label="ESG 분야">${tabs}</div>
      ${panels}
    </div>

    <div class="block">
      <div class="block-head">
        <p class="eyebrow">ESG GOVERNANCE</p>
        <h2 class="sec-title">ESG 추진체계</h2>
        <p class="sec-lead">주주총회와 CEO를 정점으로, 안전·품질·기술 전담임원의 독립 견제 아래 전사가 ESG 경영을 실천합니다.</p>
      </div>
      <div class="gov-diagram">
        ${tiers}
        <div class="gov-base"><span>${esc(gov.base || '')}</span></div>
      </div>
      <p class="gov-diagram-note">※ ${esc(gov.note || '')}</p>
    </div>

    <div class="block">
      <div class="block-head">
        <p class="eyebrow">SAFETY &amp; HEALTH</p>
        <h2 class="sec-title">안전보건경영방침</h2>
      </div>
      <div class="safety-band">
        <figure class="safety-cover"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" loading="lazy"></figure>
        <div class="safety-body">
          <h3 class="sb-title">${esc(s.title)}</h3>
          <span class="sb-signed">${esc(s.signed)}</span>
          <p class="sb-lead">${esc(s.lead)}</p>
          <ol class="safety-principles">${(s.principles || []).map((p, i) => `<li><b>0${i + 1}</b><span>${esc(p)}</span></li>`).join('')}</ol>
          <div class="safety-goals">${(s.goals || []).map((g) => `<div class="safety-goal"><strong>${esc(g.value)}</strong><span>${esc(g.label)}</span></div>`).join('')}</div>
          <div class="safety-actions">
            <a class="btn btn-ink btn-sm" href="${esc(s.file)}" target="_blank" rel="noopener">방침 전문 보기 <span aria-hidden="true">↗</span></a>
            <a class="btn btn-outline btn-sm" href="${esc(s.file)}" download>PDF 다운로드</a>
          </div>
        </div>
      </div>
    </div>

    <div class="block">
      <div class="block-head">
        <p class="eyebrow">ESG REPORTS &amp; CERTIFICATES</p>
        <h2 class="sec-title">ESG 보고서 · 인증서</h2>
        <p class="sec-lead">ESG 종합평가 보고서와 안전보건·품질경영 인증서를 바로 확인하고 내려받을 수 있습니다.</p>
      </div>
      <div class="doc-grid">${docs}</div>
    </div>`;

    return subLayout('management', 'esg', content, { en: 'ESG MANAGEMENT', lead: '환경(E)·사회(S)·지배구조(G)를 경영의 중심에 두고, 지속가능경영의 기준을 세워갑니다.' });
  }

  /* ------------------------------------------------------------------------
     PROJECTS
     ------------------------------------------------------------------------ */
  const PROJECT_TYPE_BY_KEY = { all: 'all', office: '업무용빌딩', residential: '주거용빌딩', complex: '복합빌딩' };
  const PROJECT_PAGE_TITLE = { all: '시공실적', office: '업무용 빌딩', residential: '주거용 빌딩', complex: '복합빌딩' };

  function projectYears() {
    return Array.from(new Set((DATA.projects || []).map((p) => p.year))).sort((a, b) => b - a);
  }
  function filteredProjects() {
    const q = state.projQuery.trim().toLowerCase().replace(/\s+/g, '');
    const out = [];
    (DATA.projects || []).forEach((p, idx) => {
      if (state.projType !== 'all' && p.type !== state.projType) return;
      if (state.projYear !== 'all' && String(p.year) !== String(state.projYear)) return;
      if (q) {
        const hay = [p.year, p.client, p.name, p.kind, p.loc, p.type, p.source].join(' ').toLowerCase().replace(/\s+/g, '');
        if (!hay.includes(q)) return;
      }
      out.push(Object.assign({ idx }, p));
    });
    return out;
  }
  function countFor(type, year) {
    return (DATA.projects || []).filter((p) => (type === 'all' || p.type === type) && (year === 'all' || String(p.year) === String(year))).length;
  }

  function projectsView(key) {
    state.projType = PROJECT_TYPE_BY_KEY[key] || 'all';
    state.projYear = 'all';
    state.projQuery = '';
    state.projView = 'card';

    const latest = (DATA.projects || []).find((p) => p.isLatest);
    let latestHTML = '';
    if (latest && state.projType === 'all') {
      const photo = PROJECT_PHOTO[(DATA.projects || []).indexOf(latest)] || (DATA.photos || [])[0] || {};
      latestHTML = `
      <div class="latest-strip">
        <img src="${esc(photo.src || 'assets/images/hero-project.jpg')}" alt="${esc(photo.alt || latest.name)}" loading="lazy">
        <div class="latest-body">
          <span class="latest-kicker"><b>NEW</b> LATEST PROJECT · ${esc(latest.posted || '2026.12.24')} 게시</span>
          <strong>${esc(latest.name)}</strong>
          <span>${esc(latest.client)} · ${esc(latest.kind)} · ${esc(latest.loc)}</span>
        </div>
        <div class="latest-meta">
          <span>공사기간 <b>${esc(latest.period || '-')}</b></span>
          <span>위치 <b>${esc(latest.addr || latest.loc)}</b></span>
        </div>
      </div>`;
    }

    const content = `
    <div class="block" style="margin-top:0">
      ${latestHTML}
      <div class="proj-toolbar">
        <div class="year-chips" id="yearChips" role="group" aria-label="연도 선택"></div>
        <div class="proj-tools">
          <div class="proj-search">
            <input id="projSearch" type="search" placeholder="공사명 · 발주처 · 공종 검색" aria-label="시공실적 검색" autocomplete="off">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
          </div>
          <div class="view-toggle" role="group" aria-label="보기 방식">
            <button type="button" data-view="card" class="is-active" aria-pressed="true">카드</button>
            <button type="button" data-view="list" aria-pressed="false">목록</button>
          </div>
        </div>
      </div>
      <div class="proj-count"><span id="projCount"></span><span id="projFilterLabel"></span></div>
      <div id="projResults"></div>
      <p class="small-note" style="margin-top:22px">※ ${esc(DATA.projectMeta.note)} 최신 게시 실적은 ${esc(DATA.projectMeta.latest)}입니다.</p>
    </div>`;

    return subLayout('projects', key, content, {
      title: PROJECT_PAGE_TITLE[key] || '시공실적',
      crumb: PROJECT_PAGE_TITLE[key] || '시공실적'
    });
  }

  function renderYearChips() {
    const target = $('#yearChips');
    if (!target) return;
    const chips = [`<button class="chip${state.projYear === 'all' ? ' is-active' : ''}" type="button" data-year="all" aria-pressed="${state.projYear === 'all'}">전체 <em>${countFor(state.projType, 'all')}</em></button>`]
      .concat(projectYears().map((y) => {
        const active = String(state.projYear) === String(y);
        return `<button class="chip${active ? ' is-active' : ''}" type="button" data-year="${y}" aria-pressed="${active}">${y} <em>${countFor(state.projType, y)}</em></button>`;
      }));
    target.innerHTML = chips.join('');
  }

  function renderProjectResults() {
    const target = $('#projResults');
    if (!target) return;
    const rows = filteredProjects();

    const count = $('#projCount');
    if (count) count.innerHTML = `<strong>${rows.length}건</strong> 표시 · 전체 ${(DATA.projects || []).length}건`;
    const label = $('#projFilterLabel');
    if (label) {
      const bits = [];
      if (state.projType !== 'all') bits.push(state.projType);
      if (state.projYear !== 'all') bits.push(state.projYear + '년');
      if (state.projQuery.trim()) bits.push(`‘${state.projQuery.trim()}’ 검색`);
      label.textContent = bits.length ? bits.join(' · ') : '최근 5년 · 2022~2026';
    }

    if (!rows.length) {
      target.innerHTML = `<p class="empty-state">조건에 맞는 시공실적이 없습니다. 검색어나 연도를 바꿔 보세요.</p>`;
      return;
    }

    if (state.projView === 'list') {
      target.innerHTML = `<div class="table-wrap"><table class="proj-table">
        <thead><tr><th scope="col">연도</th><th scope="col">발주처</th><th scope="col">공사명</th><th scope="col">건물유형</th><th scope="col">공종</th><th scope="col">위치</th></tr></thead>
        <tbody>${rows.map((p) => `<tr>
          <td class="year">${esc(p.year)}</td>
          <td>${esc(p.client)}</td>
          <td class="name">${esc(p.name)}${p.isLatest ? '<span class="latest-chip">최신</span>' : ''}${p.source === '홈페이지' ? ' <span class="type-chip">기존 홈페이지 보강</span>' : ''}</td>
          <td><span class="type-chip">${esc(p.type)}</span></td>
          <td>${esc(p.kind)}</td>
          <td>${esc(p.loc)}</td>
        </tr>`).join('')}</tbody>
      </table></div>`;
      return;
    }

    target.innerHTML = `<div class="proj-grid">${rows.map((p) => {
      const photo = PROJECT_PHOTO[p.idx];
      if (photo) {
        return `<article class="pcard is-button" data-photo-id="${esc(photo.id)}" role="button" tabindex="0" aria-label="${esc(p.name)} 사진 크게 보기">
          <div class="pcard-media">
            <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy">
            <span class="pcard-year">${esc(p.year)}</span>
            <span class="pcard-zoom" aria-hidden="true">⤢</span>
          </div>
          <div class="pcard-body">
            <div class="pcard-top"><span class="pcard-type">${esc(p.type)}</span><span>${esc(p.client)}</span></div>
            <h3 class="pcard-name">${esc(p.name)}${p.isLatest ? '<span class="latest-chip">최신</span>' : ''}</h3>
            <div class="pcard-meta"><span>${esc(p.kind)}</span><span>${esc(p.loc)}</span>${p.source === '홈페이지' ? '<span>기존 홈페이지 보강</span>' : ''}</div>
          </div>
        </article>`;
      }
      return `<article class="pcard">
        <div class="pcard-media pcard-media--text">
          <span class="pm-type">${esc(p.type)}</span>
          <span class="pm-big" aria-hidden="true">${esc(p.year)}</span>
          <span class="pm-name">${esc(p.name)}</span>
        </div>
        <div class="pcard-body">
          <div class="pcard-top"><span class="pcard-type">${esc(p.year)}</span><span>${esc(p.client)}</span></div>
          <div class="pcard-meta"><span>${esc(p.kind)}</span><span>${esc(p.loc)}</span>${p.source === '홈페이지' ? '<span>기존 홈페이지 보강</span>' : ''}</div>
        </div>
      </article>`;
    }).join('')}</div>`;
  }

  function bindProjects() {
    renderYearChips();
    renderProjectResults();

    const chips = $('#yearChips');
    if (chips) chips.addEventListener('click', (e) => {
      const b = e.target.closest('[data-year]');
      if (!b) return;
      state.projYear = b.dataset.year || 'all';
      renderYearChips();
      renderProjectResults();
    });
    const search = $('#projSearch');
    if (search) search.addEventListener('input', () => { state.projQuery = search.value; renderProjectResults(); });
    const toggle = $('.view-toggle');
    if (toggle) toggle.addEventListener('click', (e) => {
      const b = e.target.closest('[data-view]');
      if (!b) return;
      state.projView = b.dataset.view;
      $$('[data-view]', toggle).forEach((x) => { const on = x.dataset.view === state.projView; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
      renderProjectResults();
    });
  }

  /* ------------------------------------------------------------------------
     RECRUIT
     ------------------------------------------------------------------------ */
  function recruitTalent() {
    const t = DATA.recruit.talents || [];
    const content = `
    <div class="block" style="margin-top:0">
      <div class="block-head">
        <p class="eyebrow">TALENT</p>
        <h2 class="sec-title">열린 마음으로 소통하고,<br>열정으로 도전하는 인재와 함께 합니다</h2>
        <p class="sec-lead">제너텍이 찾는 네 가지 인재상입니다.</p>
      </div>
      <div class="talent-grid">
        ${t.map((x) => `<article class="talent-card"><span class="t-no">${esc(x.no)}</span><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></article>`).join('')}
      </div>
      <div class="recruit-cta">
        <div><strong>제너텍과 신뢰의 창을 만들어 갈 인재를 기다립니다</strong><span>커튼월 설계기술자와 현장관리자를 연중 상시 모집합니다.</span></div>
        <a class="btn btn-white" href="#/recruit/guide">채용안내 보기 <span aria-hidden="true">→</span></a>
      </div>
    </div>`;
    return subLayout('recruit', 'talent', content);
  }

  function recruitGuide() {
    const g = DATA.recruit.guide;
    const benefits = DATA.recruit.benefits || [];
    const content = `
    <div class="block" style="margin-top:0">
      <div class="recruit-guide-top">
        <div>
          <p class="eyebrow">RECRUIT GUIDE</p>
          <h2 class="recruit-headline">${esc(g.headline)}</h2>
          <p class="recruit-lead">${esc(g.lead)}</p>
        </div>
        <div class="apply-box">
          <h4>입사지원서 보내실 곳</h4>
          <a class="apply-mail" href="mailto:${esc(g.email)}">${esc(g.email)}</a>
          <a class="apply-tel" href="tel:${digitsOnly(g.phone)}">본사 ${esc(g.phone)} (인사담당자)</a>
          <div class="btn-row">
            <a class="btn btn-ink btn-sm" href="${esc(g.formHtml)}" target="_blank" rel="noopener">입사지원서 양식 보기 ↗</a>
            <a class="btn btn-outline btn-sm" href="${esc(g.formXlsx)}" download>지원서 XLSX 다운로드</a>
          </div>
          <ul class="apply-notes">${(g.notes || []).map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">PROCESS</p><h2 class="sec-title">채용 절차</h2></div>
      <div class="steps cols-3">
        <div class="step"><span class="st-no">01</span><strong>입사지원서 제출</strong><p>지정 양식 작성 후 ${esc(g.email)} 로 제출해 주세요. 빠른 심사를 위해 유선 연락을 권장합니다.</p></div>
        <div class="step"><span class="st-no">02</span><strong>서류 심사</strong><p>제출하신 서류를 검토하고, 합격자에게 개별 연락드립니다.</p></div>
        <div class="step"><span class="st-no">03</span><strong>면접</strong><p>서류 합격 후 면접 시 각종 증명서 사본을 제출해 주시기 바랍니다.</p></div>
      </div>
    </div>

    <div class="block">
      <div class="block-head"><p class="eyebrow">BENEFITS</p><h2 class="sec-title">복리후생</h2></div>
      <div class="benefit-grid">${benefits.map((b) => `<div class="benefit">${esc(b)}</div>`).join('')}</div>
    </div>`;
    return subLayout('recruit', 'guide', content);
  }

  function recruitFacilities() {
    const f = DATA.recruit.facilities;
    const content = `
    <div class="block" style="margin-top:0">
      <div class="block-head">
        <p class="eyebrow">FACILITIES &amp; EQUIPMENT</p>
        <h2 class="sec-title">${esc(f.title)}</h2>
        <p class="sec-lead">${esc(f.intro)}</p>
      </div>
      <div class="facility-grid">
        ${(f.cards || []).map((c) => `<article class="facility">
          <div class="facility-top"><span class="facility-icon">${FACILITY_ICONS[c.icon] || FACILITY_ICONS.factory}</span><div><h3>${esc(c.title)}</h3><span class="f-sub">${esc(c.sub)}</span></div></div>
          <ul>${(c.facts || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </article>`).join('')}
      </div>
      <p class="small-note" style="margin-top:18px">${esc(f.note)}</p>
      <div class="btn-row" style="margin-top:20px">
        <a class="btn btn-outline btn-sm" href="#/community/resources">증빙 자료실 보기 <span aria-hidden="true">→</span></a>
        <a class="btn btn-outline btn-sm" href="#/about/location">양산 공장&연구소 위치안내 <span aria-hidden="true">→</span></a>
      </div>
    </div>`;
    return subLayout('recruit', 'facilities', content);
  }

  /* ------------------------------------------------------------------------
     COMMUNITY
     ------------------------------------------------------------------------ */
  function newsCategories() {
    const cats = [];
    (DATA.notices || []).forEach((n) => { const c = n.category || '공지'; if (!cats.includes(c)) cats.push(c); });
    return cats;
  }
  function renderNewsList() {
    const wrap = $('#newsListWrap');
    if (!wrap) return;
    const tabs = $('#newsTabs');
    if (tabs) {
      const cats = newsCategories();
      tabs.innerHTML = [`<button class="filter-tab${state.newsCat === 'all' ? ' is-active' : ''}" type="button" data-news-cat="all">전체 <em>${(DATA.notices || []).length}</em></button>`]
        .concat(cats.map((c) => `<button class="filter-tab${state.newsCat === c ? ' is-active' : ''}" type="button" data-news-cat="${esc(c)}">${esc(c)} <em>${(DATA.notices || []).filter((n) => (n.category || '공지') === c).length}</em></button>`)).join('');
    }
    const list = (DATA.notices || []).filter((n) => state.newsCat === 'all' || (n.category || '공지') === state.newsCat);
    wrap.innerHTML = `<table class="news-table"><tbody>${list.map((n) => `
      <tr>
        <td class="n-cat"><span class="${n.pinned ? 'is-pin' : ''}">${esc(n.pinned ? '공지' : (n.category || n.no))}</span></td>
        <td class="n-title"><a href="#/community/news" data-notice-id="${esc(n.id)}" aria-label="${esc(n.title)} 상세 보기"><strong>${esc(n.title)}</strong><p>${esc(n.summary)}</p></a></td>
        <td class="n-date">${esc(n.date)}</td>
      </tr>`).join('')}</tbody></table>`;
  }
  function communityNews() {
    const content = `
    <div class="block" style="margin-top:0">
      <div class="block-head">
        <p class="eyebrow">GENETEC NEWS</p>
        <h2 class="sec-title">제너텍소식</h2>
        <p class="sec-lead">공지사항과 사내 소식을 안내합니다. 제목을 누르면 내용을 볼 수 있습니다.</p>
      </div>
      <div class="filter-tabs" id="newsTabs" role="tablist" aria-label="소식 분류"></div>
      <div id="newsListWrap"></div>
    </div>`;
    return subLayout('community', 'news', content);
  }
  function bindNews() {
    state.newsCat = 'all';
    renderNewsList();
    const tabs = $('#newsTabs');
    if (tabs) tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-news-cat]');
      if (!b) return;
      state.newsCat = b.dataset.newsCat;
      renderNewsList();
    });
  }

  function resCategories() {
    const cats = [];
    (DATA.resources || []).forEach((r) => { if (r.category && !cats.includes(r.category)) cats.push(r.category); });
    return cats;
  }
  function renderResources() {
    const grid = $('#resGrid');
    if (!grid) return;
    const tabs = $('#resTabs');
    if (tabs) {
      tabs.innerHTML = [`<button class="filter-tab${state.resCat === 'all' ? ' is-active' : ''}" type="button" data-res-cat="all">전체 <em>${(DATA.resources || []).length}</em></button>`]
        .concat(resCategories().map((c) => `<button class="filter-tab${state.resCat === c ? ' is-active' : ''}" type="button" data-res-cat="${esc(c)}">${esc(c)} <em>${(DATA.resources || []).filter((r) => r.category === c).length}</em></button>`)).join('');
    }
    const list = (DATA.resources || []).filter((r) => state.resCat === 'all' || r.category === state.resCat);
    grid.innerHTML = list.map((r) => `
      <article class="res-card">
        <div class="res-thumb"><img src="${esc(r.preview)}" alt="${esc(r.title)} 미리보기" loading="lazy"><span class="res-badge">${esc(r.badge || r.category)}</span></div>
        <div class="res-body">
          <div class="res-meta"><span class="cat">${esc(r.category)}</span><span>${esc(r.date)}</span></div>
          <h4>${esc(r.title)}</h4>
          <p>${esc(r.desc)}</p>
          <div class="res-actions">
            <a class="primary" href="${esc(r.file)}" target="_blank" rel="noopener">PDF 보기 ↗</a>
            <a href="${esc(r.file)}" download>다운로드</a>
            <span class="res-size">${esc(r.size || '')}</span>
          </div>
        </div>
      </article>`).join('');
  }
  function communityResources() {
    const content = `
    <div class="block" style="margin-top:0">
      <div class="block-head">
        <p class="eyebrow">RESOURCES</p>
        <h2 class="sec-title">자료실</h2>
        <p class="sec-lead">공사지명원, ESG 보고서, 인증서·특허증을 확인하고 내려받을 수 있습니다.</p>
      </div>
      <div class="filter-tabs" id="resTabs" role="tablist" aria-label="자료 분류"></div>
      <div class="res-grid" id="resGrid" style="margin-top:24px"></div>
    </div>`;
    return subLayout('community', 'resources', content);
  }
  function bindResources() {
    state.resCat = 'all';
    renderResources();
    const tabs = $('#resTabs');
    if (tabs) tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-res-cat]');
      if (!b) return;
      state.resCat = b.dataset.resCat;
      renderResources();
    });
  }

  function communityReport() {
    const r = DATA.report || {};
    const content = `
    <div class="report-grid">
      <div class="report-intro">
        <p class="eyebrow">CLEAN MANAGEMENT CENTER</p>
        <h2 class="sec-title">${esc(r.title)}</h2>
        <div class="prose">
          <p>제너텍은 부패행위, 성희롱 행위, 공정거래 위반행위 등 부정·불공정 행위를 제보받는 청렴센터를 운영합니다. 아래 양식에 따라 제보 내용을 작성해 주세요.</p>
        </div>
        <div class="report-contact">
          <div><span>제보 접수 이메일</span><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></div>
          <div><span>대표 연락처</span><a href="tel:0515171553">051-517-1553</a></div>
          <div><span>제보 유형</span><strong>${(r.categories || []).map(esc).join(' · ')}</strong></div>
        </div>
        <div class="report-notes">
          <div class="report-note">${esc(r.staticNote)}</div>
          <div class="report-note is-warn">${esc(r.anonymousNote)}</div>
        </div>
      </div>

      <form class="report-form" id="reportForm" novalidate>
        <h3>청렴센터 제보</h3>
        <div class="form-row">
          <label class="form-check"><input type="checkbox" id="reportAnonymous"><span>익명으로 제보하기 <em style="font-style:normal;color:var(--slate-500)">— 실명으로 제보 시 빠른 대처가 가능합니다.</em></span></label>
        </div>
        <div class="form-row">
          <label for="reportName">제보자 <span class="req">*</span></label>
          <input type="text" id="reportName" autocomplete="name" placeholder="성함을 입력해 주세요">
        </div>
        <div class="form-row">
          <label for="reportContact">연락처</label>
          <input type="text" id="reportContact" autocomplete="tel" placeholder="연락 가능한 전화번호 또는 이메일">
        </div>
        <div class="form-row">
          <label for="reportType">위반행위 <span class="req">*</span></label>
          <select id="reportType"></select>
        </div>
        <div class="form-row">
          <label for="reportContent">내용 <span class="req">*</span></label>
          <textarea id="reportContent" placeholder="제보 내용을 구체적으로 적어 주세요"></textarea>
        </div>
        <div class="form-row">
          <label class="form-check"><input type="checkbox" id="reportConsent"><span>${esc(r.privacyConsent)}</span></label>
        </div>
        <div class="form-actions">
          <button class="btn btn-blue" type="submit" id="reportSubmit">제보하기 <span aria-hidden="true">→</span></button>
          <button class="btn btn-outline" type="button" id="reportCopy">제보 내용 복사</button>
        </div>
        <p class="form-status" id="reportStatus" role="status" aria-live="polite"></p>
      </form>
    </div>`;
    return subLayout('community', 'report', content, { crumb: '청렴센터' });
  }

  function setupReportForm() {
    const report = DATA.report || {};
    const form = $('#reportForm');
    if (!form) return;
    const typeSelect = $('#reportType');
    if (typeSelect) typeSelect.innerHTML = '<option value="">선택해 주세요</option>' + (report.categories || []).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    const nameInput = $('#reportName');
    const contactInput = $('#reportContact');
    const anonCheck = $('#reportAnonymous');
    const contentInput = $('#reportContent');
    const consentInput = $('#reportConsent');
    const status = $('#reportStatus');
    const copyBtn = $('#reportCopy');

    const setStatus = (msg, isError = false) => { if (!status) return; status.textContent = msg; status.classList.toggle('is-error', Boolean(isError)); };
    const toggleAnonymous = () => {
      const anon = Boolean(anonCheck && anonCheck.checked);
      if (nameInput) { nameInput.disabled = anon; nameInput.required = !anon; if (anon) nameInput.value = ''; }
      if (contactInput) { contactInput.disabled = anon; if (anon) contactInput.value = ''; }
    };
    if (anonCheck) anonCheck.addEventListener('change', toggleAnonymous);
    toggleAnonymous();

    const buildBody = () => {
      const anon = Boolean(anonCheck && anonCheck.checked);
      const lines = [];
      lines.push(`제보 구분: ${anon ? '익명' : '실명'}`);
      if (!anon) lines.push(`제보자: ${(nameInput && nameInput.value.trim()) || ''}`);
      if (!anon && contactInput && contactInput.value.trim()) lines.push(`연락처: ${contactInput.value.trim()}`);
      lines.push(`위반행위: ${(typeSelect && typeSelect.value) || ''}`);
      lines.push('');
      lines.push('내용:');
      lines.push((contentInput && contentInput.value.trim()) || '');
      lines.push('');
      lines.push(`접수일시: ${new Date().toLocaleString('ko-KR')}`);
      return lines.join('\n');
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const anon = Boolean(anonCheck && anonCheck.checked);
      if (!anon && nameInput && !nameInput.value.trim()) { setStatus('제보자 성명을 입력하거나 익명 제보를 선택해 주세요.', true); nameInput.focus(); return; }
      if (typeSelect && !typeSelect.value) { setStatus('위반행위 항목을 선택해 주세요.', true); typeSelect.focus(); return; }
      if (contentInput && !contentInput.value.trim()) { setStatus('제보 내용을 입력해 주세요.', true); contentInput.focus(); return; }
      if (consentInput && !consentInput.checked) { setStatus('개인정보 수집·이용에 동의해 주세요.', true); consentInput.focus(); return; }
      const subject = `[청렴센터 제보] ${typeSelect.value} (${anon ? '익명' : '실명'})`;
      const mailto = `mailto:${report.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
      setStatus('메일 앱을 여는 중입니다. 메일 앱이 열리지 않으면 제보 내용을 복사해 직접 보내 주세요.');
      window.location.href = mailto;
    });

    if (copyBtn) copyBtn.addEventListener('click', async () => {
      const body = buildBody();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(body);
        else { const ta = document.createElement('textarea'); ta.value = body; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        setStatus(`제보 내용을 복사했습니다. ${report.email} 로 보내 주세요.`);
      } catch (err) { setStatus('복사가 되지 않았습니다. 내용을 직접 선택해 복사해 주세요.', true); }
    });
  }

  /* ------------------------------------------------------------------------
     ROUTES
     ------------------------------------------------------------------------ */
  const DEFAULT_TITLE = '제너텍(주) | GENETEC — 커튼월·창호·유리·외장 전문 시공기업';
  const ROUTES = {
    '/': { group: null, key: null, view: homeView, title: DEFAULT_TITLE, label: 'HOME' },
    '/about/greeting': { group: 'about', key: 'greeting', view: aboutGreeting, title: '인사말 | 제너텍(주)' },
    '/about/company': { group: 'about', key: 'company', view: aboutCompany, title: '기업현황 | 제너텍(주)' },
    '/about/history': { group: 'about', key: 'history', view: aboutHistory, title: '연혁 | 제너텍(주)' },
    '/about/organization': { group: 'about', key: 'organization', view: aboutOrganization, title: '조직구성 | 제너텍(주)' },
    '/about/location': { group: 'about', key: 'location', view: aboutLocation, title: '위치안내 | 제너텍(주)' },
    '/management/ideology': { group: 'management', key: 'ideology', view: managementIdeology, title: '경영이념 | 제너텍(주)' },
    '/management/vision': { group: 'management', key: 'vision', view: managementVision, title: '비전 | 제너텍(주)' },
    '/management/values': { group: 'management', key: 'values', view: managementValues, title: '핵심가치 | 제너텍(주)' },
    '/management/esg': { group: 'management', key: 'esg', view: managementEsg, title: 'ESG경영 | 제너텍(주)' },
    '/projects/all': { group: 'projects', key: 'all', view: () => projectsView('all'), title: '시공실적 | 제너텍(주)', after: bindProjects },
    '/projects/office': { group: 'projects', key: 'office', view: () => projectsView('office'), title: '업무용 빌딩 시공실적 | 제너텍(주)', after: bindProjects },
    '/projects/residential': { group: 'projects', key: 'residential', view: () => projectsView('residential'), title: '주거용 빌딩 시공실적 | 제너텍(주)', after: bindProjects },
    '/projects/complex': { group: 'projects', key: 'complex', view: () => projectsView('complex'), title: '복합빌딩 시공실적 | 제너텍(주)', after: bindProjects },
    '/recruit/talent': { group: 'recruit', key: 'talent', view: recruitTalent, title: '인재상 | 제너텍(주)' },
    '/recruit/guide': { group: 'recruit', key: 'guide', view: recruitGuide, title: '채용안내 | 제너텍(주)' },
    '/recruit/facilities': { group: 'recruit', key: 'facilities', view: recruitFacilities, title: '보유시설 및 장비 | 제너텍(주)' },
    '/community/news': { group: 'community', key: 'news', view: communityNews, title: '제너텍소식 | 제너텍(주)', after: bindNews },
    '/community/resources': { group: 'community', key: 'resources', view: communityResources, title: '자료실 | 제너텍(주)', after: bindResources },
    '/community/report': { group: 'community', key: 'report', view: communityReport, title: '청렴센터 | 제너텍(주)', after: setupReportForm }
  };
  const ALIASES = {
    '/about': '/about/greeting', '/about/introduce': '/about/greeting', '/about/status': '/about/company',
    '/management': '/management/ideology', '/management/esg-management': '/management/esg',
    '/projects': '/projects/all', '/recruit': '/recruit/talent',
    '/community': '/community/news', '/notice': '/community/news', '/resource': '/community/resources'
  };

  function parseHash() {
    let h = location.hash || '';
    h = h.replace(/^#\/?/, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
    if (!h) return '/';
    return '/' + h;
  }

  let currentPath = null;

  function handleRoute() {
    let path = parseHash();
    if (ALIASES[path]) { location.replace('#' + ALIASES[path]); return; }
    const route = ROUTES[path];
    if (!route) { location.replace('#/'); return; }
    currentPath = path;

    document.title = route.title || DEFAULT_TITLE;
    const app = $('#app');
    app.innerHTML = route.view();
    if (route.after) route.after();

    updateNav(route);
    updateHeaderState(true);
    closeMobileNav();
    window.scrollTo(0, 0);
    document.documentElement.classList.remove('modal-open');
  }

  function updateNav(route) {
    $$('.gnb-link').forEach((a) => a.classList.remove('is-active'));
    if (!route || !route.group) return;
    if (route.path === '/about/location' || (route.group === 'about' && route.key === 'location')) {
      const single = $('.gnb-single');
      if (single) single.classList.add('is-active');
      return;
    }
    const link = $('.gnb-link[data-group="' + route.group + '"]');
    if (link) link.classList.add('is-active');
  }

  /* ------------------------------------------------------------------------
     Header state (transparent over home hero → solid on scroll)
     ------------------------------------------------------------------------ */
  const gnb = $('#gnb');
  function updateHeaderState(initial) {
    if (!gnb) return;
    const isHome = currentPath === '/';
    const scrollY = window.scrollY || 0;
    const overlay = isHome && scrollY < 48;
    gnb.classList.toggle('is-overlay', overlay);
    gnb.classList.toggle('is-solid', !overlay);
    if (initial) gnb.classList.remove('is-hover');
  }
  window.addEventListener('scroll', () => {
    updateHeaderState(false);
    const toTop = $('#toTop');
    if (toTop) toTop.classList.toggle('is-visible', (window.scrollY || 0) > 600);
  }, { passive: true });

  /* Mega menu hover state on transparent header */
  $$('.gnb-item').forEach((item) => {
    item.addEventListener('mouseenter', () => { if (gnb && gnb.classList.contains('is-overlay')) gnb.classList.add('is-hover'); });
    item.addEventListener('mouseleave', () => { if (gnb) gnb.classList.remove('is-hover'); });
    item.addEventListener('focusin', () => { if (gnb && gnb.classList.contains('is-overlay')) gnb.classList.add('is-hover'); });
    item.addEventListener('focusout', () => { if (gnb && gnb.classList.contains('is-overlay')) gnb.classList.remove('is-hover'); });
  });

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  const mobileNav = $('#mobileNav');
  const menuToggle = $('#menuToggle');
  function openMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('mobile-open');
  }
  function closeMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('mobile-open');
    $$('.mobile-group', mobileNav).forEach((g) => { g.classList.remove('is-open'); const b = $('.mobile-group-toggle', g); if (b) b.setAttribute('aria-expanded', 'false'); });
  }
  if (menuToggle) menuToggle.addEventListener('click', () => { mobileNav.classList.contains('is-open') ? closeMobileNav() : openMobileNav(); });
  const menuClose = $('#menuClose');
  if (menuClose) menuClose.addEventListener('click', closeMobileNav);
  $$('.mobile-group-toggle', mobileNav || document).forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.mobile-group');
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      $$('.mobile-group', mobileNav).forEach((g) => { if (g !== group) { g.classList.remove('is-open'); const b = $('.mobile-group-toggle', g); if (b) b.setAttribute('aria-expanded', 'false'); } });
      btn.setAttribute('aria-expanded', String(willOpen));
      if (group) group.classList.toggle('is-open', willOpen);
    });
  });
  if (mobileNav) $$('a', mobileNav).forEach((a) => a.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) closeMobileNav(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024) closeMobileNav(); });

  /* ------------------------------------------------------------------------
     Dialogs: lightbox, notice, privacy, org
     ------------------------------------------------------------------------ */
  function syncModalState() { document.documentElement.classList.toggle('modal-open', Boolean($('dialog[open]'))); }
  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    syncModalState();
  }

  function openLightbox(list, index) {
    const dialog = $('#lightbox');
    if (!dialog || !list || !list.length) return;
    state.lightboxPhotos = list;
    state.lightboxIndex = ((index % list.length) + list.length) % list.length;
    syncLightbox();
    openDialog(dialog);
  }
  function syncLightbox() {
    const photo = state.lightboxPhotos[state.lightboxIndex];
    if (!photo) return;
    const img = $('#lightboxImage');
    if (img) { img.src = photo.src; img.alt = photo.alt || photo.name; }
    const title = $('#lightboxTitle'); if (title) title.textContent = photo.name;
    const kicker = $('#lightboxKicker'); if (kicker) kicker.textContent = `PROJECT PHOTO · ${String(state.lightboxIndex + 1).padStart(2, '0')} / ${String(state.lightboxPhotos.length).padStart(2, '0')}`;
    const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
    set('#lightboxYear', photo.year + '년');
    set('#lightboxClient', photo.client);
    set('#lightboxKind', photo.kind);
    set('#lightboxLoc', photo.loc);
    const single = state.lightboxPhotos.length <= 1;
    const prev = $('#lightboxPrev'); const next = $('#lightboxNext');
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;
  }
  function moveLightbox(step) {
    if (!state.lightboxPhotos.length) return;
    state.lightboxIndex = (state.lightboxIndex + step + state.lightboxPhotos.length) % state.lightboxPhotos.length;
    syncLightbox();
  }
  (function setupLightbox() {
    const dialog = $('#lightbox');
    if (!dialog) return;
    const closeBtn = $('[data-close-lightbox]', dialog);
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
    const prev = $('#lightboxPrev'); const next = $('#lightboxNext');
    if (prev) prev.addEventListener('click', () => moveLightbox(-1));
    if (next) next.addEventListener('click', () => moveLightbox(1));
    document.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveLightbox(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); moveLightbox(1); }
    });
  })();

  function openNotice(id) {
    const dialog = $('#noticeDialog');
    if (!dialog) return;
    const notice = (DATA.notices || []).find((n) => String(n.id) === String(id));
    if (!notice) return;
    const set = (sel, v) => { const el = $(sel); if (el) el.textContent = v; };
    set('#noticeDialogKicker', notice.category || 'GENETEC NEWS');
    set('#noticeDialogTitle', notice.title);
    set('#noticeDialogDate', `작성일 ${notice.date}`);
    const text = $('#noticeDialogText');
    if (text) text.innerHTML = (notice.body || [notice.summary]).map((line) => `<p>${esc(line)}</p>`).join('');
    const images = $('#noticeDialogImages');
    if (images) images.innerHTML = (notice.images || []).map((src, i) => `<img src="${esc(src)}" alt="${esc(notice.title)} 사진 ${i + 1}" loading="lazy">`).join('');
    openDialog(dialog);
  }
  (function setupNoticeDialog() {
    const dialog = $('#noticeDialog');
    if (!dialog) return;
    const closeBtn = $('[data-close-notice]', dialog);
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  })();

  function renderPrivacy() {
    const privacy = DATA.privacy || {};
    const upd = $('#privacyUpdated'); if (upd) upd.textContent = privacy.updated || '';
    const body = $('#privacyBody');
    if (!body) return;
    const intro = (privacy.intro || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const sections = (privacy.sections || []).map((section) => `
      <section class="privacy-section">
        <h4>${esc(section.title)}</h4>
        ${section.lead ? `<p>${esc(section.lead)}</p>` : ''}
        ${section.items ? `<ul class="privacy-items">${section.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        ${section.contact ? `<div class="privacy-contact">${section.contact.map((c) => `<span><b>${esc(c.label)}</b>${esc(c.value)}</span>`).join('')}</div>` : ''}
      </section>`).join('');
    body.innerHTML = intro + sections;
  }
  (function setupPrivacy() {
    const dialog = $('#privacyDialog');
    const openBtn = $('#openPrivacy');
    if (!dialog) return;
    if (openBtn) openBtn.addEventListener('click', () => openDialog(dialog));
    const closeBtn = $('[data-close-privacy]', dialog);
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  })();

  (function setupOrgDialog() {
    const dialog = $('#orgDialog');
    if (!dialog) return;
    const closeBtn = $('[data-close-org]', dialog);
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  })();

  /* ------------------------------------------------------------------------
     Global delegated clicks (photo tiles, notice rows, org chart)
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const photoEl = e.target.closest('[data-photo-id]');
    if (photoEl) {
      const id = photoEl.dataset.photoId;
      if (photoEl.closest('#projResults')) {
        const list = filteredProjects().map((p) => PROJECT_PHOTO[p.idx]).filter(Boolean);
        const idx = list.findIndex((p) => p.id === id);
        openLightbox(list, idx >= 0 ? idx : 0);
      } else {
        openLightbox(DATA.photos || [], PHOTO_GLOBAL_INDEX[id] || 0);
      }
      return;
    }
    const noticeEl = e.target.closest('[data-notice-id]');
    if (noticeEl) { e.preventDefault(); openNotice(noticeEl.dataset.noticeId); return; }
    const orgEl = e.target.closest('[data-open-org]');
    if (orgEl) { openDialog($('#orgDialog')); return; }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest && e.target.closest('[data-photo-id][role="button"]');
    if (el) { e.preventDefault(); el.click(); }
  });

  /* ESG tabs (delegated on #app) */
  $('#app').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-esg-tab]');
    if (!tab) return;
    const code = tab.dataset.esgTab;
    state.esgTab = code;
    $$('[data-esg-tab]').forEach((t) => {
      const on = t.dataset.esgTab === code;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    $$('.esg-panel').forEach((p) => { p.hidden = p.id !== 'esgPanel-' + code; });
  });

  /* Back to top */
  const toTop = $('#toTop');
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  renderPrivacy();
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
})();
