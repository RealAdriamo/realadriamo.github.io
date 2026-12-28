(() => {
  const projects = window.PROJECTS || [];
  const config = window.SITE_CONFIG || {};

  function renderCards() {
    const workGrid = document.querySelector('#project-grid');
    if (!workGrid) return;

    const flagshipGrid = document.querySelector('#flagship-grid');
    if (flagshipGrid) {
      projects.filter(p => p.category === 'featured' && p.id !== 'morningafter').forEach(p => {
        flagshipGrid.insertAdjacentHTML('beforeend', `
          <article class="flagship-tile reveal">
            <a class="flagship-visual" href="project.html?id=${p.id}" aria-label="View ${p.title} case study">
              <img src="${p.thumbnail || p.image}" alt="${p.thumbnailAlt || p.imageAlt}" loading="lazy" decoding="async">
            </a>
            <div class="flagship-body">
              <div class="project-meta"><span class="dot ${p.tone}"></span>${p.eyebrow}</div>
              <h3><a href="project.html?id=${p.id}">${p.title}</a></h3>
              <p>${p.summary}</p>
              <div class="flagship-stats"><span><strong>${p.statA}</strong></span><span><strong>${p.statB}</strong></span></div>
              <div class="tag-row">${p.stack.slice(0,4).map(t => `<span>${t}</span>`).join('')}</div>
              <div class="flagship-actions"><a class="button primary" href="project.html?id=${p.id}">Case study ↗</a>${p.url ? `<a class="button ghost" href="${p.url}" target="_blank" rel="noopener">Live demo ↗</a>` : ''}${p.sourceUrl ? `<a class="button ghost" href="${p.sourceUrl}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}</div>
            </div>
          </article>`);
      });
    }

    projects.filter(p => p.category === 'work').forEach(p => {
      workGrid.insertAdjacentHTML('beforeend', `
        <a class="project-card reveal" href="project.html?id=${p.id}">
          
          <div class="card-top"><span><span class="dot ${p.tone}"></span>${p.eyebrow}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="tag-row">${p.stack.slice(0,4).map(t => `<span>${t}</span>`).join('')}</div>
        </a>`);
    });

  }

  function renderProject() {
    const root = document.querySelector('#project-root');
    if (!root) return;
    const id = new URLSearchParams(location.search).get('id');
    const p = projects.find(x => x.id === id) || projects[0];
    document.title = `${p.title} — Adriamo Han`;
    const current = projects.indexOf(p);
    const next = projects[(current + 1) % projects.length];

    root.innerHTML = `
      <a class="backlink" href="index.html#work">← BACK TO WORK</a>
      <section class="case-hero reveal">
        <div class="project-meta"><span class="dot ${p.tone}"></span>${p.eyebrow} · ${p.year}</div>
        <h1>${p.title}</h1>
        <p class="case-lede">${p.tagline}</p>
        <div class="tag-row case-tags">${p.stack.map(t => `<span>${t}</span>`).join('')}</div>
        ${p.url ? `<div class="case-actions"><a class="button primary project-cta" href="${p.url}" target="_blank" rel="noreferrer">${p.urlLabel || 'Visit project'} <span>↗</span></a>${p.sourceUrl ? `<a class="button ghost project-cta" href="${p.sourceUrl}" target="_blank" rel="noreferrer">View source on GitHub <span>↗</span></a>` : ''}</div>` : ''}
        <div class="case-stats">
          <div class="case-stat"><strong>${p.statA}</strong><span>PROJECT CHARACTER</span></div>
          <div class="case-stat"><strong>${p.statB}</strong><span>WHAT MAKES IT INTERESTING</span></div>
        </div>
      </section>
      ${p.video ? `
      <section class="case-media reveal" aria-labelledby="project-showcase-title">
        <div class="case-media-heading">
          <span class="case-label">PROJECT SHOWCASE</span>
          <h2 id="project-showcase-title">${p.title} in action</h2>
        </div>
        <video class="case-video" controls playsinline preload="metadata" aria-label="${p.title} project showcase">
          <source src="${p.video}" type="video/mp4">
          Your browser does not support embedded video.
        </video>
      </section>` : ''}
      <section class="case-grid reveal">
        <div class="case-label">THE PROBLEM</div>
        <div class="case-content"><h2>Why this exists</h2><p>${p.why}</p></div>
      </section>
      <section class="case-grid reveal">
        <div class="case-label">THE BUILD</div>
        <div class="case-content"><h2>What I made</h2><p>${p.solution}</p><div class="case-list">${p.details.map(d => `<div>${d}</div>`).join('')}</div>${p.image ? `<figure class="case-figure"><a href="${p.image}" target="_blank" rel="noopener" aria-label="Open full-size project image"><img class="case-image" src="${p.image}" alt="${p.imageAlt || p.title}" width="${p.imageWidth || 1320}" height="${p.imageHeight || 673}" loading="lazy" decoding="async"></a></figure>` : ''}</div>
      </section>
      <section class="case-grid reveal">
        <div class="case-label">THE TAKEAWAY</div>
        <div class="case-content"><h2>What mattered</h2><p>${p.lessons}</p></div>
      </section>
      <a class="next-project reveal" href="project.html?id=${next.id}"><span><span class="case-label">NEXT PROJECT</span><br><strong>${next.title}</strong></span><span class="card-arrow">↗</span></a>
    `;
  }

  function applyConfig() {
    document.querySelectorAll('[data-config-link]').forEach(link => {
      const key = link.dataset.configLink;
      const value = config[key];
      if (!value) return;
      link.href = key === 'email' ? `mailto:${value}` : value;
    });
  }

  function initTheme() {
    const saved = localStorage.getItem('portfolio-theme');
    document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light';
    document.querySelectorAll('.theme-toggle').forEach(btn => btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('portfolio-theme', next);
    }));
  }

  renderCards();
  renderProject();
  applyConfig();
  initTheme();
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
})();
