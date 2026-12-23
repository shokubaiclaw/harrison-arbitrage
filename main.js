/* ==========================================================================
   GOOGLE ANALYTICS 4 (GA4) — GLOBAL TAG INJECTION (G-H4E91KQLMK)
   ========================================================================== */
const GA4_MEASUREMENT_ID = 'G-H4E91KQLMK';

(function initHarrisonAnalytics() {
  if (!GA4_MEASUREMENT_ID || window.__harrisonGa4Initialized) return;
  window.__harrisonGa4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);

  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(gaScript);

  if (!document.querySelector('link[rel="canonical"]') && window.location.protocol.startsWith('http')) {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${window.location.origin}${window.location.pathname}`;
    document.head.appendChild(canonical);
  }
})();

/* ==========================================================================
   HARRISON ARBITRAGE LLC — GLOBAL WEB COMPONENTS & THEME MEDIA ENGINE (/main.js)
   Sidebar Architecture: Approach C (Compact Executive Sidebar)
   Supports: All 12 Root HTML Pages + Multi-Brand 9:16, 1:1, Social & D&B Badge Sync
   ========================================================================== */

/* Immediate Theme Restoration (Prevents Flash on Page Load) */
(function restoreSavedTheme() {
  const savedTheme = localStorage.getItem('harrison-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

/* Official Social Asset Resolver (Flat Root Architecture) */
function getSocialIconPath(network, isLight, ext = 'jpg') {
  const mode = isLight ? 'Light' : 'Dark';
  return `Social_${network}_${mode}.${ext}`;
}

/* Official Social Channels Builder (LinkedIn & Instagram Only) */
function buildSocialIconsHTML(isLight, rowClass = 'sidebar-social-row', extraHTML = '') {
  const socials = [
    {
      network: 'LinkedIn',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/harrison-arbitrage/'
    },
    {
      network: 'Instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/harrisonarbitrage/'
    }
  ];

  const linksHTML = socials.map(item => {
    const jpgSrc = getSocialIconPath(item.network, isLight, 'jpg');
    const pngFallback = getSocialIconPath(item.network, isLight, 'png');
    return `
      <a
        href="${item.href}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-icon-link"
        aria-label="Harrison Arbitrage LLC on ${item.label}"
        title="Harrison Arbitrage on ${item.label}">
        <img
          src="${jpgSrc}"
          data-network="${item.network}"
          alt="${item.label}"
          class="social-icon-img theme-social-icon"
          onerror="if(!this.dataset.triedPng){this.dataset.triedPng='1';this.src='${pngFallback}';}else{this.style.display='none';}" />
      </a>
    `;
  }).join('');

  return `<div class="${rowClass}" aria-label="Official Social Channels">${linksHTML}${extraHTML}</div>`;
}

/* Isolated 80x80 Dun & Bradstreet Small Business Badge Builder (srcdoc-based for Global Injection) */
function buildDnbBadgeHTML() {
  const dnbScriptUrl =
    'https://dunsregistered.dnb.com/SBB.js?duns=bbd9799c15b0e67b52cbfacaef9f854a&amp;ProfileURL=https://www.dnb.com/business-directory/company-profiles/harrison-arbitrage-llc.bbd9799c15b0e67b52cbfacaef9f854a?referrer=SmallBusinessBadge';

  const srcDoc = [
    '<!DOCTYPE html>',
    '<html><head>',
    '<base target="_blank">',
    '<style>',
    'html,body{margin:0;padding:0;overflow:hidden;background:transparent;}',
    'iframe{border:0!important;background:transparent!important;width:300px!important;height:150px!important;transform:scale(0.62);transform-origin:top left;display:block;}',
    '</style>',
    '</head><body>',
    `<script src="${dnbScriptUrl}" type="text/javascript"><\/script>`,
    '</body></html>'
  ].join('');

  const escapedSrcDoc = srcDoc.replace(/"/g, '&quot;');

  return `
    <span class="footer-trust-divider" aria-hidden="true"></span>
    <div class="footer-dnb-badge" aria-label="Dun &amp; Bradstreet Registered Small Business">
      <iframe
        class="footer-dnb-host"
        title="Dun &amp; Bradstreet Small Business Registration Badge"
        scrolling="no"
        allowtransparency="true"
        srcdoc="${escapedSrcDoc}">
      </iframe>
    </div>
  `;
}

function syncThemeMediaAssets() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';

  /* 1. Sync 1:1 Sidebar & Mobile Brand Logos */
  const logoSrc = isLight ? 'Harrison_Arbitrage_Light.jpg' : 'Harrison_Arbitrage_Dark.jpg';
  document.querySelectorAll('.theme-brand-logo').forEach(img => {
    if (img.getAttribute('src') !== logoSrc) {
      img.setAttribute('src', logoSrc);
    }
  });

  /* 2. Sync 9:16 Animated Crest Videos & Posters (.theme-brand-video) */
  const videoSrc = isLight
    ? 'Harrison_Arbitrage_Light_9x16_Animated.mp4'
    : 'Harrison_Arbitrage_Dark_9x16_Animated.mp4';
  const posterSrc = isLight
    ? 'Harrison_Arbitrage_Light_9x16.jpg'
    : 'Harrison_Arbitrage_Dark_9x16.jpg';

  document.querySelectorAll('.theme-brand-video').forEach(video => {
    video.setAttribute('poster', posterSrc);
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (video.getAttribute('src') !== videoSrc) {
      video.setAttribute('src', videoSrc);
      video.load();
    }
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  });

  /* 3. Sync 9:16 Static Brand Cards (.theme-brand-9x16) across Arbitrage, Agents & Collectibles */
  const brandMap = {
    arbitrage: isLight ? 'Harrison_Arbitrage_Light_9x16.jpg' : 'Harrison_Arbitrage_Dark_9x16.jpg',
    agents: isLight ? 'Harrison_Agents_Light_9x16.jpg' : 'Harrison_Agents_Dark_9x16.jpg',
    collectibles: isLight ? 'Harrison_Collectibles_Light_9x16.jpg' : 'Harrison_Collectibles_Dark_9x16.jpg'
  };

  document.querySelectorAll('.theme-brand-9x16').forEach(img => {
    const brandKey = (img.dataset.brand || 'arbitrage').toLowerCase();
    const targetSrc = brandMap[brandKey] || brandMap.arbitrage;
    if (img.getAttribute('src') !== targetSrc) {
      img.setAttribute('src', targetSrc);
    }
  });

  /* 4. Sync Optional Status Captions */
  document.querySelectorAll('.theme-status-caption').forEach(cap => {
    const nextText = isLight ? cap.dataset.captionLight : cap.dataset.captionDark;
    if (nextText) cap.textContent = nextText;
  });

  /* 5. Sync Global Social Icons (.theme-social-icon) */
  document.querySelectorAll('.theme-social-icon').forEach(img => {
    const network = img.dataset.network;
    if (!network) return;
    const ext = img.dataset.triedPng === '1' ? 'png' : 'jpg';
    const targetSrc = getSocialIconPath(network, isLight, ext);
    if (img.getAttribute('src') !== targetSrc) {
      img.setAttribute('src', targetSrc);
    }
  });
}

class HarrisonSidebar extends HTMLElement {
  connectedCallback() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    /* 1. Three Primary Prominent Links (Home is linked via the top .brand-header crest) */
    const primaryItems = [
      {
        href: 'publishing.html',
        id: 'publishing.html',
        label: 'Publishing Hub',
        badge: '11 Books',
        badgeClass: 'gold',
        active: currentFile === 'publishing.html'
      },
      {
        href: 'spotlight.html',
        id: 'spotlight.html',
        label: 'Current Spotlight',
        badge: 'New',
        badgeClass: 'gold',
        active: currentFile === 'spotlight.html'
      },
      {
        href: 'brands.html',
        id: 'brands.html',
        label: 'Family of Brands',
        badge: '3 Divs',
        badgeClass: '',
        active: currentFile === 'brands.html'
      }
    ];

    /* 2. Expandable Series & Ecosystem Accordion Drawer */
    const seriesItems = [
      { href: 'series-ai-cybersecurity.html', id: 'series-ai-cybersecurity.html', label: 'AI, Cyber & Resilience' },
      { href: 'universe-substrate-simulation.html', id: 'universe-substrate-simulation.html', label: 'Substrate Simulation Universe' },
      { href: 'series-sovereign-protocol.html', id: 'series-sovereign-protocol.html', label: 'The Sovereign Protocol' },
      { href: 'series-omega-protocol.html', id: 'series-omega-protocol.html', label: 'The Omega Protocol (Jan 2027)' },
      { href: 'series-everyday-ai-workflow.html', id: 'series-everyday-ai-workflow.html', label: 'Everyday AI Workflow (Soon)' },
      { href: 'https://harrisonaiagents.com/', id: 'ext-agents', label: 'Harrison AI Agents ↗', external: true },
      { href: 'https://harrisonaiagents.com/academy/', id: 'ext-academy', label: 'AI Agents Academy ↗', external: true }
    ];

    const hasActiveSeries = seriesItems.some(item => !item.external && item.id === currentFile);

    /* 3. Single-Line Horizontal Governance Footer Links */
    const govItems = [
      { href: 'about.html', id: 'about.html', label: 'About Us' },
      { href: 'contact.html', id: 'contact.html', label: 'Contact' },
      { href: 'privacy.html', id: 'privacy.html', label: 'Privacy' }
    ];

    let primaryListHTML = `<div class="nav-section-label">Sovereign Divisions</div><ul class="nav-list">`;
    primaryItems.forEach(item => {
      const badgeHTML = item.badge
        ? `<span class="nav-badge ${item.badgeClass || ''}">${item.badge}</span>`
        : '';
      primaryListHTML += `
        <li>
          <a href="${item.href}" class="nav-link ${item.active ? 'active' : ''}">
            <span>${item.label}</span>
            ${badgeHTML}
          </a>
        </li>
      `;
    });
    primaryListHTML += `</ul>`;

    let seriesListHTML = `<ul class="nav-list" style="margin-bottom:0;">`;
    seriesItems.forEach(item => {
      const isActive = !item.external && currentFile === item.id;
      const extAttrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
      seriesListHTML += `
        <li>
          <a href="${item.href}" ${extAttrs} class="nav-link ${isActive ? 'active' : ''}" style="font-size:0.82rem; padding:0.45rem 0.65rem;">
            <span>${item.label}</span>
          </a>
        </li>
      `;
    });
    seriesListHTML += `</ul>`;

    const govInlineHTML = govItems
      .map((item, idx) => {
        const isActive = currentFile === item.id;
        const sep = idx < govItems.length - 1 ? '<span class="sidebar-gov-sep">•</span>' : '';
        return `<a href="${item.href}" class="${isActive ? 'active' : ''}">${item.label}</a>${sep}`;
      })
      .join('');

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const initialLogo = isLight ? 'Harrison_Arbitrage_Light.jpg' : 'Harrison_Arbitrage_Dark.jpg';
    const sidebarSocialHTML = buildSocialIconsHTML(isLight, 'sidebar-social-row');

    this.innerHTML = `
      <div class="mobile-topbar">
        <a href="index.html" style="display:flex; align-items:center; gap:0.6rem; text-decoration:none;">
          <img src="${initialLogo}" alt="Harrison Arbitrage Crest" class="theme-brand-logo" style="width:36px; height:36px; border-radius:8px; border:1px solid var(--accent-gold); object-fit:cover;" />
          <span class="brand-name">Harrison <span class="gold-accent">Arbitrage</span></span>
        </a>
        <button class="mobile-menu-btn" id="mobile-nav-toggle" aria-label="Toggle Menu">☰ MENU</button>
      </div>
      <aside class="sidebar" id="app-sidebar">
        <a href="index.html" class="brand-header" title="Return to Harrison Arbitrage Home">
          <img src="${initialLogo}" alt="Harrison Arbitrage Logo" class="brand-logo-img theme-brand-logo" />
          <div class="brand-title-group">
            <span class="brand-name">Harrison <span class="gold-accent">Arbitrage</span></span>
            <span class="brand-sub">Sovereignty • Home</span>
          </div>
        </a>
        <nav aria-label="Primary Sidebar Navigation" style="display:flex; flex-direction:column; flex:1;">
          ${primaryListHTML}
          <div class="nav-accordion-group ${hasActiveSeries ? 'is-open has-active-child' : ''}" id="arch-accordion-group">
            <button
              type="button"
              class="nav-accordion-trigger"
              id="arch-accordion-btn"
              aria-expanded="${hasActiveSeries ? 'true' : 'false'}">
              <span>Series &amp; Ecosystem</span>
              <span class="nav-accordion-chevron">▾</span>
            </button>
            <div class="nav-accordion-drawer" id="arch-accordion-drawer">
              ${seriesListHTML}
            </div>
          </div>
        </nav>
        <div class="sidebar-footer">
          <button id="theme-toggle" class="theme-toggle-btn" type="button" aria-label="Toggle Light/Dark Theme">
            ☀️ Switch to Light Mode
          </button>
          ${sidebarSocialHTML}
          <div class="sidebar-gov-inline" aria-label="Company and Governance">
            ${govInlineHTML}
          </div>
          <div class="sidebar-legal">© ${new Date().getFullYear()} Harrison Arbitrage LLC</div>
        </div>
      </aside>
    `;

    this.initThemeToggle();
    this.initMobileMenu();
    this.initArchAccordion();
    syncThemeMediaAssets();
  }

  initArchAccordion() {
    const group = this.querySelector('#arch-accordion-group');
    const btn = this.querySelector('#arch-accordion-btn');
    if (group && btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  }

  initThemeToggle() {
    const toggleBtn = this.querySelector('#theme-toggle');
    const rootEl = document.documentElement;

    const syncLabel = () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      toggleBtn.innerHTML = isLight ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode';
      syncThemeMediaAssets();
    };

    syncLabel();

    toggleBtn.addEventListener('click', () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const nextTheme = isLight ? 'dark' : 'light';
      rootEl.setAttribute('data-theme', nextTheme);
      localStorage.setItem('harrison-theme', nextTheme);
      syncLabel();
    });
  }

  initMobileMenu() {
    const menuBtn = this.querySelector('#mobile-nav-toggle');
    const sidebar = this.querySelector('#app-sidebar');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }
  }
}

class HarrisonFooterCTA extends HTMLElement {
  connectedCallback() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const heading = this.getAttribute('heading') || 'Advance Information Sovereignty & Strategic Arbitrage';
    const subtext = this.getAttribute('subtext') || 'Explore our 11-volume strategic publishing catalog—featuring The Determinism Paradox and The Labyrinth, Part 5: The Sovereign Family (Arc 1 Finale), plus our January 2027 4-book launch (The Omega Protocol Books 1–2 in the Substrate Simulation Universe and Everyday AI Workflow Books 1–2)—deploy autonomous enterprise AI via Harrison AI Agents, or inquire about curated physical collectibles.';
    const footerSocialHTML = buildSocialIconsHTML(isLight, 'footer-social-row', buildDnbBadgeHTML());

    this.innerHTML = `
      <section class="cta-banner">
        <span class="eyebrow">Harrison Arbitrage LLC • Maryland, USA</span>
        <h2>${heading}</h2>
        <p>${subtext}</p>
        <div class="btn-group" style="justify-content: center;">
          <a href="spotlight.html" class="btn btn-primary">📖 The Determinism Paradox →</a>
          <a href="universe-substrate-simulation.html" class="btn btn-silver-outline">Substrate Universe →</a>
          <a href="series-sovereign-protocol.html" class="btn btn-secondary">📖 The Labyrinth, Part 5 →</a>
          <a href="publishing.html" class="btn btn-secondary">Publishing Hub</a>
          <a href="brands.html" class="btn btn-secondary">Family of Brands</a>
          <a href="contact.html" class="btn btn-secondary">Enterprise Inquiries</a>
        </div>
        ${footerSocialHTML}
      </section>
    `;
  }
}

customElements.define('harrison-sidebar', HarrisonSidebar);
customElements.define('harrison-footer-cta', HarrisonFooterCTA);

document.addEventListener('DOMContentLoaded', () => {
  syncThemeMediaAssets();
});
