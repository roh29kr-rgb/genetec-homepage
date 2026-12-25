/* ==========================================================================
   GENETEC CO., LTD. — Homepage v2.0 behavior
   데이터는 data.js 한 곳에서 관리합니다. 이 파일은 화면 동작만 담당합니다.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.GENETEC_DATA;
  if (!DATA) {
    console.error('data.js를 불러오지 못했습니다.');
    return;
  }

  document.documentElement.classList.add('js-ready');

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const digitsOnly = (value) => String(value ?? '').replace(/[^0-9+]/g, '');
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value ?? ''; };

  /* ------------------------------------------------------------------------
     Hero stats
     ------------------------------------------------------------------------ */
  function renderHeroStats() {
    const target = $('#heroStats');
    if (!target) return;
    target.innerHTML = (DATA.heroStats || []).map((stat) => `
      <div class="hero-stat">
        <span class="hero-stat-label">${esc(stat.label)}</span>
        <strong class="hero-stat-value">${esc(stat.value)}</strong>
        <span class="hero-stat-desc">${esc(stat.desc)}</span>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     About
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const about = DATA.about || {};
    const greeting = about.greeting || {};
    setText('#greetingTitle', greeting.title);
    setText('#greetingSign', greeting.sign);
    setText('#greetingNames', greeting.names);
    const paragraphs = $('#greetingParagraphs');
    if (paragraphs) paragraphs.innerHTML = (greeting.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('');

    const figures = $('#keyFigures');
    if (figures) {
      figures.innerHTML = (about.keyFigures || []).map((item) => `
        <div class="key-figure">
          <span>${esc(item.label)}</span>
          <strong>${esc(item.value)}</strong>
          <small>${esc(item.sub)}</small>
        </div>
      `).join('');
    }

    const company = $('#companyList');
    if (company) {
      company.innerHTML = (about.company || []).map((item) => {
        let value = esc(item.value);
        if (item.label === '홈페이지') value = `<a href="https://www.${esc(item.value)}" target="_blank" rel="noopener">${value}</a>`;
        if (item.label === '이메일') value = `<a href="mailto:${esc(item.value)}">${value}</a>`;
        return `<div class="company-row"><dt>${esc(item.label)}</dt><dd>${value}</dd></div>`;
      }).join('');
    }

    const history = $('#timeline');
    if (history) {
      const items = about.history || [];
      const mid = Math.ceil(items.length / 2);
      const columns = [items.slice(0, mid), items.slice(mid)];
      history.innerHTML = columns.map((column) => `
        <ol class="timeline">
          ${column.map((item) => `
            <li>
              <span class="timeline-date">${esc(item.date)}</span>
              <span class="timeline-text">${esc(item.text)}</span>
            </li>
          `).join('')}
        </ol>
      `).join('');
    }
  }

  const BUSINESS_ICONS = {
    window: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M12 3.5v17M3.5 12h17"/></svg>',
    glass: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="12.5" height="16" rx="1"/><path d="M16.5 7.5H20v13H8.5v-3M8 8l4.5-1.5M8 12l4.5-1.5"/></svg>',
    building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5V5.5h9v15M13 10.5h7v10M7 9h3M7 13h3M7 17h3M16 14h1.5M16 17h1.5M2.5 20.5h19"/></svg>',
    rnd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 19 7.4v9.2L12 20.8 5 16.6V7.4L12 3.2Z"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8v6.4M8.8 12h6.4"/></svg>'
  };

  function renderBusiness() {
    const target = $('#businessGrid');
    if (!target) return;
    target.innerHTML = (DATA.business || []).map((item) => `
      <article class="business-card">
        <div class="business-top">
          <span class="business-no">${esc(item.no)}</span>
          <span class="business-icon">${BUSINESS_ICONS[item.icon] || BUSINESS_ICONS.window}</span>
        </div>
        <h3>${esc(item.title)}</h3>
        <p class="business-en">${esc(item.en)}</p>
        <p class="business-desc">${esc(item.desc)}</p>
        <ul class="business-list">
          ${(item.items || []).map((line) => `<li>${esc(line)}</li>`).join('')}
        </ul>
        <div class="business-tags">
          ${(item.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join('')}
        </div>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Management & ESG
     ------------------------------------------------------------------------ */
  function renderManagement() {
    const mgmt = DATA.management || {};
    const vision = mgmt.vision || {};
    setText('#visionTitle', vision.title);
    setText('#visionDesc', vision.desc);
    const keywords = $('#visionKeywords');
    if (keywords) keywords.innerHTML = (vision.keywords || []).map((k) => `<li>${esc(k)}</li>`).join('');

    const ideology = mgmt.ideology || {};
    setText('#ideologyTitle', ideology.title);
    setText('#ideologyLead', ideology.lead);
    const points = $('#ideologyPoints');
    if (points) {
      points.innerHTML = (ideology.points || []).map((p, i) => `
        <div class="ideology-point">
          <span class="point-no">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <strong>${esc(p.title)}</strong>
            <p>${esc(p.desc)}</p>
          </div>
        </div>
      `).join('');
    }

    const values = $('#valueGrid');
    if (values) {
      values.innerHTML = (mgmt.values || []).map((v) => `
        <article class="value-card">
          <span class="value-no">${esc(v.no)}</span>
          <h4>${esc(v.title)}</h4>
          <p>${esc(v.desc)}</p>
        </article>
      `).join('');
    }

    const esg = mgmt.esg || {};
    setText('#esgGrade', esg.grade);
    setText('#esgScore', esg.score);
    setText('#esgPercentile', esg.percentile);
    setText('#esgAgency', esg.agency);
    setText('#esgGradeDate', esg.gradeDate);
    setText('#esgSummary', esg.summary);

    const history = $('#esgHistory');
    if (history) {
      history.innerHTML = (esg.gradeHistory || []).map((g, i) => `
        <div class="esg-history-item ${i === (esg.gradeHistory || []).length - 1 ? 'is-current' : ''}">
          <span>${esc(g.year)}</span><strong>${esc(g.grade)}</strong>
        </div>
      `).join('');
    }

    const pillars = $('#esgPillars');
    if (pillars) {
      pillars.innerHTML = (esg.pillars || []).map((p) => {
        const width = Math.max(0, Math.min(100, (Number(p.score) / Number(p.max || 100)) * 100));
        return `
          <div class="pillar">
            <span class="pillar-code">${esc(p.code)}<span>${esc(p.grade)}</span></span>
            <span class="pillar-bar"><i style="--v:${width.toFixed(1)}%"></i></span>
            <span class="pillar-score">${esc(p.score)}<small>/100</small></span>
            <p class="pillar-desc">${esc(p.title)} · ${esc(p.desc)}</p>
          </div>
        `;
      }).join('');
    }

    const reportImage = $('#esgReportImage');
    if (reportImage && esg.image) { reportImage.src = esg.image; reportImage.alt = esg.imageAlt || ''; }

    const safety = esg.safety || {};
    setText('#safetyTitle', safety.title);
    setText('#safetySigned', safety.signed);
    setText('#safetyLead', safety.lead);
    const safetyImage = $('#safetyImage');
    if (safetyImage && safety.image) { safetyImage.src = safety.image; safetyImage.alt = safety.imageAlt || ''; }
    const principles = $('#safetyPrinciples');
    if (principles) principles.innerHTML = (safety.principles || []).map((p) => `<li>${esc(p)}</li>`).join('');
    const goals = $('#safetyGoals');
    if (goals) {
      goals.innerHTML = (safety.goals || []).map((g) => `
        <div class="safety-goal"><strong>${esc(g.value)}</strong><span>${esc(g.label)}</span></div>
      `).join('');
    }
    const safetyLink = $('.esg-doc-link');
    if (safetyLink && safety.file) safetyLink.href = safety.file;

    const highlights = $('#esgHighlights');
    if (highlights) {
      highlights.innerHTML = (esg.highlights || []).map((h) => `
        <div class="esg-highlight">
          <strong>${esc(h.title)}</strong>
          <p>${esc(h.desc)}</p>
        </div>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Organization, credentials, performance
     ------------------------------------------------------------------------ */
  function renderOrg() {
    const org = DATA.org || {};
    const chart = $('#orgChartImage');
    if (chart && org.image) { chart.src = org.image; chart.alt = org.alt || chart.alt; }
    const modalChart = $('#orgDialog img');
    if (modalChart && org.image) { modalChart.src = org.image; modalChart.alt = org.alt || modalChart.alt; }
    setText('#orgUpdated', org.updated);
    setText('#orgFootnote', org.footnote);

    const stats = $('#orgStats');
    if (stats) {
      stats.innerHTML = (org.stats || []).map((item) => `
        <div class="org-stat">
          <span>${esc(item.label)}</span>
          <strong>${esc(item.value)}</strong>
          <small>${esc(item.desc)}</small>
        </div>
      `).join('');
    }

    const governance = $('#governanceGrid');
    if (governance) {
      governance.innerHTML = (org.governance || []).map((g) => `
        <div class="gov-card">
          <span class="gov-code">${esc(g.code)}</span>
          <strong>${esc(g.role)}</strong>
          <p>${esc(g.desc)}</p>
        </div>
      `).join('');
    }

    const teams = $('#teamPanels');
    if (teams) {
      teams.innerHTML = (org.teams || []).map((t) => `
        <div class="team-panel">
          <div class="team-panel-head"><strong>${esc(t.group)}</strong><span>${(t.items || []).length}개 팀</span></div>
          <div class="team-tags">${(t.items || []).map((item) => `<span class="team-tag">${esc(item)}</span>`).join('')}</div>
          <p>${esc(t.note)}</p>
        </div>
      `).join('');
    }

    const credentials = $('#credentialGrid');
    if (credentials) {
      credentials.innerHTML = (DATA.credentials || []).map((item, index) => `
        <article class="credential-card">
          <span class="credential-index">${String(index + 1).padStart(2, '0')}</span>
          <span class="credential-category">${esc(item.category)}</span>
          <h4>${esc(item.title)}</h4>
          <p class="credential-desc">${esc(item.desc)}</p>
          <p class="credential-detail">${esc(item.detail)}</p>
        </article>
      `).join('');
    }

    const limits = DATA.limits || {};
    const limitsTarget = $('#limitsTable');
    if (limitsTarget) {
      limitsTarget.innerHTML = `
        <table class="perf-table">
          <thead>
            <tr><th>보유면허</th><th>허가지역</th><th>번호</th>${(limits.years || []).map((y) => `<th>${esc(y)}년</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${(limits.rows || []).map((row) => `
              <tr>
                <td>${esc(row.license)}</td><td>${esc(row.area)}</td><td>${esc(row.no)}</td>
                ${(row.values || []).map((v) => `<td>${esc(v)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>`;
    }

    const revenue = DATA.revenue || {};
    const revenueTarget = $('#revenueTable');
    if (revenueTarget) {
      revenueTarget.innerHTML = `
        <table class="perf-table">
          <thead>
            <tr><th>구분</th>${(revenue.years || []).map((y) => `<th>${esc(y)}년</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${(revenue.rows || []).map((row, index) => `
              <tr class="${index === 0 ? 'is-highlight' : ''}">
                <td>${esc(row.label)}</td>${(row.values || []).map((v) => `<td>${esc(v)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>`;
    }

    const techTarget = $('#techGrid');
    if (techTarget) {
      techTarget.innerHTML = (DATA.techManpower || []).map((item) => `
        <div class="tech-item"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Projects: filters, type filter, live search
     ------------------------------------------------------------------------ */
  const state = {
    projectYear: 'all',
    projectType: 'all',
    projectQuery: '',
    photoYear: 'all',
    filteredPhotos: [],
    lightboxIndex: 0
  };

  function renderLatestProject() {
    const target = $('#latestProject');
    if (!target) return;
    const latest = (DATA.projects || []).find((p) => p.isLatest);
    if (!latest) { target.hidden = true; return; }
    const photo = (DATA.photos || []).find((p) => p.name && p.name.replace(/\s/g, '') === latest.name.replace(/\s/g, '')) || (DATA.photos || [])[0] || {};
    target.innerHTML = `
      <div class="latest-photo"><img src="${esc(photo.src || 'assets/images/hero-project.jpg')}" alt="${esc(photo.alt || latest.name)}" loading="lazy"></div>
      <div class="latest-body">
        <span class="latest-kicker"><span class="latest-tag">NEW</span> LATEST PROJECT · ${esc(latest.posted || '2026.12.24')} 게시</span>
        <strong>${esc(latest.name)}</strong>
        <span>${esc(latest.client)} · ${esc(latest.kind)} · ${esc(latest.loc)}</span>
      </div>
      <div class="latest-meta">
        <span>공사기간 <b>${esc(latest.period || '-')}</b></span>
        <span>위치 <b>${esc(latest.addr || latest.loc)}</b></span>
      </div>
    `;
  }

  function projectYears() {
    return Array.from(new Set((DATA.projects || []).map((p) => p.year))).sort((a, b) => b - a);
  }
  function projectCountByYear(year) {
    return (DATA.projects || []).filter((p) => String(p.year) === String(year)).length;
  }
  function projectTypeCount(type) {
    return (DATA.projects || []).filter((p) => p.type === type).length;
  }
  const PROJECT_TYPES = ['업무용빌딩', '주거용빌딩', '복합빌딩'];

  function renderProjectFilters() {
    const target = $('#projectFilters');
    if (!target) return;
    const total = (DATA.projects || []).length;
    const buttons = [
      `<button class="filter-tab ${state.projectYear === 'all' ? 'is-active' : ''}" type="button" data-project-year="all" aria-pressed="${state.projectYear === 'all'}"><span>전체</span><em>${total}</em></button>`
    ].concat(projectYears().map((year) => {
      const active = String(state.projectYear) === String(year);
      return `<button class="filter-tab ${active ? 'is-active' : ''}" type="button" data-project-year="${year}" aria-pressed="${active}"><span>${year}</span><em>${projectCountByYear(year)}</em></button>`;
    }));
    target.innerHTML = buttons.join('');

    const typeTarget = $('#projectTypeFilters');
    if (typeTarget) {
      const typeButtons = [
        `<button class="type-tab ${state.projectType === 'all' ? 'is-active' : ''}" type="button" data-project-type="all" aria-pressed="${state.projectType === 'all'}">전체 건물유형<em>${total}</em></button>`
      ].concat(PROJECT_TYPES.map((type) => {
        const active = state.projectType === type;
        return `<button class="type-tab ${active ? 'is-active' : ''}" type="button" data-project-type="${esc(type)}" aria-pressed="${active}">${esc(type)}<em>${projectTypeCount(type)}</em></button>`;
      }));
      typeTarget.innerHTML = typeButtons.join('');
    }
  }

  function filterProjects() {
    const query = state.projectQuery.trim().toLowerCase().replace(/\s+/g, ' ');
    return (DATA.projects || []).filter((p) => {
      if (state.projectYear !== 'all' && String(p.year) !== String(state.projectYear)) return false;
      if (state.projectType !== 'all' && p.type !== state.projectType) return false;
      if (!query) return true;
      const haystack = [p.year, p.client, p.name, p.kind, p.loc, p.type, p.source]
        .join(' ').toLowerCase().replace(/\s+/g, ' ');
      return haystack.includes(query);
    });
  }

  function renderProjectRows() {
    const tbody = $('#projectTableBody');
    const table = $('.projects-table');
    const empty = $('#projectEmpty');
    const count = $('#projectCount');
    const label = $('#projectFilterLabel');
    if (!tbody) return;

    const rows = filterProjects();
    tbody.innerHTML = rows.map((p) => `
      <tr>
        <td data-label="연도"><span class="year-badge">${esc(p.year)}</span></td>
        <td data-label="발주처">${esc(p.client)}</td>
        <td data-label="공사명">${esc(p.name)}${p.isLatest ? '<span class="source-chip latest-chip">최신</span>' : ''}${p.source === '홈페이지' ? '<span class="source-chip">홈페이지 보강</span>' : ''}</td>
        <td data-label="건물유형"><span class="type-chip">${esc(p.type)}</span></td>
        <td data-label="공종">${esc(p.kind)}</td>
        <td data-label="위치">${esc(p.loc)}</td>
      </tr>
    `).join('');

    if (table) table.hidden = rows.length === 0;
    if (empty) empty.hidden = rows.length !== 0;

    if (count) {
      const isDefault = rows.length === (DATA.projects || []).length && state.projectYear === 'all' && state.projectType === 'all' && !state.projectQuery.trim();
      count.textContent = isDefault ? `전체 ${rows.length}건` : `${rows.length}건`;
    }
    if (label) {
      const bits = [];
      if (state.projectYear !== 'all') bits.push(`${state.projectYear}년`);
      if (state.projectType !== 'all') bits.push(state.projectType);
      if (state.projectQuery.trim()) bits.push(`‘${state.projectQuery.trim()}’ 검색`);
      label.textContent = bits.length ? `· ${bits.join(' · ')}` : '';
    }
  }

  function setupProjects() {
    const filterTarget = $('#projectFilters');
    if (filterTarget) {
      filterTarget.addEventListener('click', (event) => {
        const button = event.target.closest('[data-project-year]');
        if (!button) return;
        state.projectYear = button.dataset.projectYear || 'all';
        renderProjectFilters();
        renderProjectRows();
      });
    }

    const typeTarget = $('#projectTypeFilters');
    if (typeTarget) {
      typeTarget.addEventListener('click', (event) => {
        const button = event.target.closest('[data-project-type]');
        if (!button) return;
        state.projectType = button.dataset.projectType || 'all';
        renderProjectFilters();
        renderProjectRows();
      });
    }

    const search = $('#projectSearch');
    if (search) {
      search.addEventListener('input', () => {
        state.projectQuery = search.value;
        renderProjectRows();
      });
    }

    $$('[data-type-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        state.projectType = link.dataset.typeJump || 'all';
        state.projectYear = 'all';
        renderProjectFilters();
        renderProjectRows();
      });
    });

    const note = $('#projectSourceNote');
    if (note && DATA.projectMeta) note.textContent = `※ ${DATA.projectMeta.note} 최신 게시 실적은 ${DATA.projectMeta.latest}입니다.`;

    renderLatestProject();
    renderProjectFilters();
    renderProjectRows();
  }

  /* ------------------------------------------------------------------------
     Portfolio + lightbox
     ------------------------------------------------------------------------ */
  function photoYears() {
    return Array.from(new Set((DATA.photos || []).map((p) => p.year))).sort((a, b) => b - a);
  }
  function photoCountByYear(year) {
    return (DATA.photos || []).filter((p) => String(p.year) === String(year)).length;
  }
  function renderPhotoFilters() {
    const target = $('#photoFilters');
    if (!target) return;
    const total = (DATA.photos || []).length;
    const buttons = [
      `<button class="filter-tab ${state.photoYear === 'all' ? 'is-active' : ''}" type="button" data-photo-year="all" aria-pressed="${state.photoYear === 'all'}"><span>전체</span><em>${total}</em></button>`
    ].concat(photoYears().map((year) => {
      const active = String(state.photoYear) === String(year);
      return `<button class="filter-tab ${active ? 'is-active' : ''}" type="button" data-photo-year="${year}" aria-pressed="${active}"><span>${year}</span><em>${photoCountByYear(year)}</em></button>`;
    }));
    target.innerHTML = buttons.join('');
  }

  function renderPortfolio() {
    const grid = $('#portfolioGrid');
    const count = $('#photoCount');
    if (!grid) return;
    state.filteredPhotos = (DATA.photos || []).filter((photo) => (
      state.photoYear === 'all' || String(photo.year) === String(state.photoYear)
    ));
    grid.innerHTML = state.filteredPhotos.map((photo, index) => `
      <button class="portfolio-card" type="button" data-photo-index="${index}" aria-label="${esc(photo.name)} 사진 크게 보기">
        <div class="portfolio-image">
          <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy">
          <span class="portfolio-year">${esc(photo.year)}</span>
        </div>
        <div class="portfolio-body">
          <span class="portfolio-client">${esc(photo.client)}</span>
          <strong class="portfolio-name">${esc(photo.name)}</strong>
          <span class="portfolio-meta">${esc(photo.kind)} · ${esc(photo.loc)}</span>
        </div>
      </button>
    `).join('');
    if (count) count.textContent = `${state.filteredPhotos.length}장 표시`;
  }

  function syncModalState() {
    document.documentElement.classList.toggle('modal-open', Boolean($('dialog[open]')));
  }

  function openLightbox(index) {
    const dialog = $('#lightbox');
    if (!dialog || !state.filteredPhotos.length) return;
    state.lightboxIndex = ((index % state.filteredPhotos.length) + state.filteredPhotos.length) % state.filteredPhotos.length;
    syncLightbox();
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      syncModalState();
    }
  }

  function syncLightbox() {
    const photo = state.filteredPhotos[state.lightboxIndex];
    if (!photo) return;
    const image = $('#lightboxImage');
    if (image) { image.src = photo.src; image.alt = photo.alt; }
    setText('#lightboxTitle', photo.name);
    setText('#lightboxKicker', `PROJECT PHOTO · ${String(state.lightboxIndex + 1).padStart(2, '0')} / ${String(state.filteredPhotos.length).padStart(2, '0')}`);
    setText('#lightboxYear', photo.year);
    setText('#lightboxClient', photo.client);
    setText('#lightboxKind', photo.kind);
    setText('#lightboxLoc', photo.loc);
    const single = state.filteredPhotos.length <= 1;
    const prev = $('#lightboxPrev'); const next = $('#lightboxNext');
    if (prev) prev.hidden = single;
    if (next) next.hidden = single;
  }

  function moveLightbox(step) {
    if (!state.filteredPhotos.length) return;
    state.lightboxIndex = (state.lightboxIndex + step + state.filteredPhotos.length) % state.filteredPhotos.length;
    syncLightbox();
  }

  function setupPortfolioAndLightbox() {
    const filterTarget = $('#photoFilters');
    if (filterTarget) {
      filterTarget.addEventListener('click', (event) => {
        const button = event.target.closest('[data-photo-year]');
        if (!button) return;
        state.photoYear = button.dataset.photoYear || 'all';
        renderPhotoFilters();
        renderPortfolio();
      });
    }
    const grid = $('#portfolioGrid');
    if (grid) {
      grid.addEventListener('click', (event) => {
        const card = event.target.closest('[data-photo-index]');
        if (!card) return;
        openLightbox(Number(card.dataset.photoIndex));
      });
    }

    const dialog = $('#lightbox');
    if (dialog) {
      const prev = $('#lightboxPrev'); const next = $('#lightboxNext');
      const closeButton = $('[data-close-lightbox]', dialog);
      if (prev) prev.addEventListener('click', () => moveLightbox(-1));
      if (next) next.addEventListener('click', () => moveLightbox(1));
      if (closeButton) closeButton.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener('close', syncModalState);
      document.addEventListener('keydown', (event) => {
        if (!dialog.open) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); moveLightbox(-1); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); moveLightbox(1); }
      });
    }

    renderPhotoFilters();
    renderPortfolio();
  }

  /* ------------------------------------------------------------------------
     Recruit & facilities
     ------------------------------------------------------------------------ */
  const FACILITY_ICONS = {
    factory: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20.5V10l5.5 3V10l5.5 3V4.5h6v16M2 20.5h20M17 9h2M17 12.5h2M17 16h2"/></svg>',
    flask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5h6M10 3.5v6L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 9.5v-6M7.5 15h9"/></svg>',
    patent: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5M9.5 9l2 2 3.5-3.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19.5 6v5.5c0 4.6-3 8.2-7.5 9.5-4.5-1.3-7.5-4.9-7.5-9.5V6L12 3Z"/><path d="m8.6 12 2.4 2.4 4.5-4.6"/></svg>'
  };

  function renderRecruit() {
    const recruit = DATA.recruit || {};
    const talents = $('#talentGrid');
    if (talents) {
      talents.innerHTML = (recruit.talents || []).map((t) => `
        <article class="talent-card">
          <span class="talent-no">${esc(t.no)}</span>
          <h4>${esc(t.title)}</h4>
          <p>${esc(t.desc)}</p>
        </article>
      `).join('');
    }

    const benefits = $('#benefitList');
    if (benefits) benefits.innerHTML = (recruit.benefits || []).map((b) => `<li>${esc(b)}</li>`).join('');

    const guide = recruit.guide || {};
    setText('#recruitHeadline', guide.headline);
    setText('#recruitLead', guide.lead);
    setText('#recruitEmail', guide.email);
    const htmlLink = $('#recruitFormHtml');
    if (htmlLink && guide.formHtml) htmlLink.href = guide.formHtml;
    const xlsxLink = $('#recruitFormXlsx');
    if (xlsxLink && guide.formXlsx) xlsxLink.href = guide.formXlsx;
    const notes = $('#recruitNotes');
    if (notes) notes.innerHTML = (guide.notes || []).map((n) => `<li>${esc(n)}</li>`).join('');

    const facilities = recruit.facilities || {};
    setText('#facilitiesTitle', facilities.title || '보유시설 및 장비');
    setText('#facilitiesIntro', facilities.intro);
    setText('#facilityNote', facilities.note);
    const grid = $('#facilityGrid');
    if (grid) {
      grid.innerHTML = (facilities.cards || []).map((card) => `
        <article class="facility-card">
          <span class="facility-icon">${FACILITY_ICONS[card.icon] || FACILITY_ICONS.factory}</span>
          <h4>${esc(card.title)}</h4>
          <p class="facility-sub">${esc(card.sub)}</p>
          <ul class="facility-facts">${(card.facts || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        </article>
      `).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Community: notices, resources, report form
     ------------------------------------------------------------------------ */
  function renderNotices() {
    const list = $('#noticeList');
    if (!list) return;
    setText('#noticeCount', `전체 ${(DATA.notices || []).length}건 · 최신 ${(DATA.notices || [])[0]?.date || ''}`);
    list.innerHTML = (DATA.notices || []).map((n) => `
      <button class="notice-item" type="button" data-notice-id="${esc(n.id)}" aria-label="${esc(n.title)} 상세 보기">
        <span class="notice-badge ${n.pinned ? 'is-pinned' : ''}">${esc(n.pinned ? '공지' : n.no)}</span>
        <span class="notice-main">
          <span class="notice-title">${esc(n.title)}</span>
          <span class="notice-summary">${esc(n.summary)}</span>
        </span>
        <span class="notice-date">${esc(n.date)}</span>
      </button>
    `).join('');

    const dialog = $('#noticeDialog');
    if (!dialog) return;
    const openNotice = (id) => {
      const notice = (DATA.notices || []).find((n) => String(n.id) === String(id));
      if (!notice) return;
      setText('#noticeDialogKicker', notice.category || 'GENETEC NEWS');
      setText('#noticeDialogTitle', notice.title);
      setText('#noticeDialogDate', `작성일 ${notice.date}`);
      const text = $('#noticeDialogText');
      if (text) text.innerHTML = (notice.body || [notice.summary]).map((line) => `<p>${esc(line)}</p>`).join('');
      const images = $('#noticeDialogImages');
      if (images) images.innerHTML = (notice.images || []).map((src, i) => `<img src="${esc(src)}" alt="${esc(notice.title)} 사진 ${i + 1}" loading="lazy">`).join('');
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      syncModalState();
    };
    list.addEventListener('click', (event) => {
      const item = event.target.closest('[data-notice-id]');
      if (!item) return;
      openNotice(item.dataset.noticeId);
    });
    const closeButton = $('[data-close-notice]', dialog);
    if (closeButton) closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  }

  function renderResources() {
    const grid = $('#resourceGrid');
    if (!grid) return;
    setText('#resourceCount', `전체 ${(DATA.resources || []).length}건 · 최신 2026.12.25`);
    grid.innerHTML = (DATA.resources || []).map((r) => `
      <article class="resource-card ${r.featured ? 'is-featured' : ''}">
        <div class="resource-thumb">
          <img src="${esc(r.preview || 'assets/images/resources/brochure-summary.webp')}" alt="${esc(r.title)} 미리보기" loading="lazy">
          <span class="resource-badge">${esc(r.badge || r.category)}</span>
        </div>
        <div class="resource-body">
          <div class="resource-date"><span>${esc(r.category)}</span><span>${esc(r.date)}</span></div>
          <h4 class="resource-title">${esc(r.title)}</h4>
          <p class="resource-desc">${esc(r.desc)}</p>
          <div class="resource-actions">
            <a class="resource-link is-primary" href="${esc(r.file)}" target="_blank" rel="noopener">PDF 보기</a>
            <a class="resource-link" href="${esc(r.file)}" download>다운로드</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  function setupReportForm() {
    const report = DATA.report || {};
    const form = $('#reportForm');
    if (!form) return;
    setText('#reportTitle', report.title);
    setText('#reportEmailInline', report.email);
    const emailLink = $('#reportEmailLink');
    if (emailLink) { emailLink.textContent = report.email; emailLink.href = `mailto:${report.email}`; }
    setText('#reportStaticNote', report.staticNote);
    setText('#reportAnonNote', report.anonymousNote);
    setText('#reportConsentText', report.privacyConsent);

    const typeSelect = $('#reportType');
    if (typeSelect) {
      typeSelect.innerHTML = `<option value="">선택해 주세요</option>` + (report.categories || []).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    }

    const nameInput = $('#reportName');
    const contactInput = $('#reportContact');
    const anonCheck = $('#reportAnonymous');
    const typeInput = $('#reportType');
    const contentInput = $('#reportContent');
    const consentInput = $('#reportConsent');
    const status = $('#reportStatus');
    const submitBtn = $('#reportSubmit');
    const copyBtn = $('#reportCopy');

    const setStatus = (message, isError = false) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('is-error', Boolean(isError));
    };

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
      lines.push(`위반행위: ${(typeInput && typeInput.value) || ''}`);
      lines.push('');
      lines.push('내용:');
      lines.push((contentInput && contentInput.value.trim()) || '');
      lines.push('');
      lines.push(`접수일시: ${new Date().toLocaleString('ko-KR')}`);
      return lines.join('\n');
    };

    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const anon = Boolean(anonCheck && anonCheck.checked);
        if (!anon && nameInput && !nameInput.value.trim()) { setStatus('제보자 성명을 입력하거나 익명 제보를 선택해 주세요.', true); nameInput.focus(); return; }
        if (typeInput && !typeInput.value) { setStatus('위반행위 항목을 선택해 주세요.', true); typeInput.focus(); return; }
        if (contentInput && !contentInput.value.trim()) { setStatus('제보 내용을 입력해 주세요.', true); contentInput.focus(); return; }
        if (consentInput && !consentInput.checked) { setStatus('개인정보 수집·이용에 동의해 주세요.', true); consentInput.focus(); return; }
        const subject = `[청렴센터 제보] ${typeInput.value} (${anon ? '익명' : '실명'})`;
        const mailto = `mailto:${report.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
        setStatus('메일 앱을 여는 중입니다. 메일 앱이 열리지 않으면 제보 내용을 복사해 직접 보내 주세요.');
        window.location.href = mailto;
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const body = buildBody();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(body);
          } else {
            const ta = document.createElement('textarea');
            ta.value = body; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
          }
          setStatus(`제보 내용을 복사했습니다. ${report.email} 로 보내 주세요.`);
        } catch (err) {
          setStatus('복사가 되지 않았습니다. 내용을 직접 선택해 복사해 주세요.', true);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Branches & brochures
     ------------------------------------------------------------------------ */
  function renderBranches() {
    const target = $('#branchGrid');
    if (!target) return;
    target.innerHTML = (DATA.branches || []).map((branch) => `
      <article class="branch-card reveal">
        <div class="branch-map">
          <img src="${esc(branch.map)}" alt="${esc(branch.name)} 약도" loading="lazy">
        </div>
        <div class="branch-body">
          ${branch.postalBadge ? `<span class="postal-badge">${esc(branch.postalBadge)}</span>` : ''}
          <div class="branch-head">
            <h3>${esc(branch.name)}</h3>
            <span class="branch-en">${esc(branch.en)}</span>
          </div>
          <p class="branch-address">${esc(branch.address)}</p>
          <div class="branch-contact">
            <a class="tel" href="tel:${digitsOnly(branch.tel)}">${esc(branch.tel)}</a>
            <span class="fax">FAX ${esc(branch.fax)}</span>
          </div>
          <p class="branch-note">${esc(branch.note)}</p>
        </div>
      </article>
    `).join('');
  }

  function renderBrochures() {
    const target = $('#brochureGrid');
    if (!target) return;
    target.innerHTML = (DATA.brochures || []).map((item) => `
      <article class="brochure-card">
        <div class="brochure-top">
          <span class="brochure-badge">${esc(item.badge)}</span>
          <span class="brochure-pages">${esc(item.pages)} · 2026. 12. 25</span>
        </div>
        <h4>${esc(item.title)}</h4>
        <p>${esc(item.desc)}</p>
        <div class="brochure-actions">
          <a class="btn btn-navy btn-small" href="${esc(item.file)}" target="_blank" rel="noopener">PDF 보기 <span aria-hidden="true">↗</span></a>
          <a class="btn btn-outline btn-small" href="${esc(item.file)}" download>다운로드</a>
          <span class="brochure-file">${esc(item.size)}</span>
        </div>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Privacy policy
     ------------------------------------------------------------------------ */
  function renderPrivacy() {
    const privacy = DATA.privacy || {};
    setText('#privacyUpdated', privacy.updated);
    const body = $('#privacyBody');
    if (!body) return;
    const intro = (privacy.intro || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const sections = (privacy.sections || []).map((section) => `
      <section class="privacy-section">
        <h4>${esc(section.title)}</h4>
        ${section.lead ? `<p>${esc(section.lead)}</p>` : ''}
        ${section.items ? `<ul class="privacy-items">${section.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        ${section.contact ? `<div class="privacy-contact">${section.contact.map((c) => `<span><b>${esc(c.label)}</b>${esc(c.value)}</span>`).join('')}</div>` : ''}
      </section>
    `).join('');
    body.innerHTML = intro + sections;
  }

  function setupPrivacyDialog() {
    const dialog = $('#privacyDialog');
    const openBtn = $('#openPrivacy');
    if (!dialog) return;
    const open = () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      syncModalState();
    };
    if (openBtn) openBtn.addEventListener('click', open);
    const closeButton = $('[data-close-privacy]', dialog);
    if (closeButton) closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  }

  function setupOrgDialog() {
    const dialog = $('#orgDialog');
    if (!dialog) return;
    const open = () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      syncModalState();
    };
    ['#openOrgModal', '#orgChartButton'].forEach((selector) => {
      const button = $(selector);
      if (button) button.addEventListener('click', open);
    });
    const closeButton = $('[data-close-org]', dialog);
    if (closeButton) closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', syncModalState);
  }

  /* ------------------------------------------------------------------------
     Mobile menu, header state, active nav, reveal, back-to-top
     ------------------------------------------------------------------------ */
  function setupMobileMenu() {
    const toggle = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '모바일 메뉴 열기');
      menu.classList.remove('is-open');
      document.body.classList.remove('mobile-menu-open');
    };
    toggle.addEventListener('click', () => {
      const willOpen = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.setAttribute('aria-label', willOpen ? '모바일 메뉴 닫기' : '모바일 메뉴 열기');
      menu.classList.toggle('is-open', willOpen);
      document.body.classList.toggle('mobile-menu-open', willOpen);
    });
    $$('.mobile-group-toggle', menu).forEach((button) => {
      button.addEventListener('click', () => {
        const group = button.closest('.mobile-group');
        const willOpen = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(willOpen));
        if (group) group.classList.toggle('is-open', willOpen);
      });
    });
    $$('a', menu).forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1080) closeMenu(); });
  }

  function setupScrollUI() {
    const header = $('#siteHeader');
    const backToTop = $('#backToTop');
    const navLinksInit = $$('.desktop-nav [data-nav]');
    const onScroll = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 12);
      if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > 640);
      if (window.scrollY < 120) navLinksInit.forEach((link) => link.classList.remove('is-active'));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const navLinks = $$('.desktop-nav [data-nav]');
    if ('IntersectionObserver' in window && navLinks.length) {
      const map = {
        about: 'about', management: 'management', esg: 'management', organization: 'about',
        projects: 'projects', portfolio: 'projects', recruit: 'recruit', community: 'community', location: 'location'
      };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = map[entry.target.id];
          navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.nav === key));
        });
      }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });
      Object.keys(map).forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    }
  }

  function setupReveal() {
    const elements = $$('.reveal');
    if (!elements.length) return;
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -36px 0px', threshold: 0.06 });
    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    renderHeroStats();
    renderAbout();
    renderBusiness();
    renderManagement();
    renderOrg();
    renderRecruit();
    renderNotices();
    renderResources();
    renderPrivacy();
    renderBranches();
    renderBrochures();
    setupProjects();
    setupPortfolioAndLightbox();
    setupReportForm();
    setupOrgDialog();
    setupPrivacyDialog();
    setupMobileMenu();
    setupScrollUI();
    setupReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
