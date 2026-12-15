(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  const BRAND_NAME = 'Caju Limão';
  const ENTRY_KEY = 'caju_site_entered';
  const TRANSITION_KEY = 'caju_page_transition';
  const canUseSpa = location.protocol !== 'file:'
    && typeof window.fetch === 'function'
    && typeof window.DOMParser === 'function'
    && typeof window.history?.pushState === 'function';
  const loadedScripts = new Map();

  let loader;
  let navigationTimer;
  let recoveryTimer;
  let isNavigating = false;
  let currentPathname = window.location.pathname;

  function buildSplitTitle(text) {
    let index = 0;
    return text
      .split(' ')
      .map((word) => {
        const chars = Array.from(word)
          .map((char) => {
            const delay = 140 + index * 34;
            index += 1;
            return `<span class="title-char-mask"><span class="title-char" style="--d:${delay}">${char}</span></span>`;
          })
          .join('');
        return `<span class="title-word">${chars}</span>`;
      })
      .join('');
  }

  function diamondRow(count = 4) {
    return Array.from({ length: count }, () => '<span class="diamond"></span>').join('');
  }

  const introMarkup = `
    <div class="site-preloader-deco deco-tr" aria-hidden="true">${diamondRow()}</div>
    <div class="site-preloader-deco deco-bl" aria-hidden="true">${diamondRow()}</div>
    <div class="site-preloader-intro" aria-hidden="true">
      <div class="site-preloader-intro-mark">${diamondRow()}</div>
      <p class="site-preloader-intro-title">${buildSplitTitle(BRAND_NAME)}</p>
      <div class="site-preloader-progress"><span></span></div>
    </div>`;

  const brandMarkup = `
    <div class="site-preloader-brand" aria-hidden="true">
      <div class="site-preloader-text"></div>
      <div class="site-preloader-core">
        <img class="site-preloader-logo" src="assets/preloader-logo.webp" alt="" width="326" height="326">
      </div>
    </div>`;

  function showLoader(markup, message) {
    const overlay = document.createElement('div');
    overlay.className = 'site-preloader';
    // Somente os dois modelos fixos da marca. Mensagens usam textContent.
    overlay.innerHTML = markup;

    const status = document.createElement('p');
    status.className = 'site-preloader-status';
    status.setAttribute('role', 'status');
    status.textContent = message;
    overlay.append(status);

    root.classList.add('is-loading');
    document.body.append(overlay);
    loader = overlay;
    return overlay;
  }

  function scrollToTarget(hash) {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  function hideLoader(animate = true, hash = window.location.hash) {
    if (!loader) {
      root.classList.remove('is-loading');
      return;
    }

    const overlay = loader;
    loader = null;
    root.classList.remove('is-loading');

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'auto' });
    }

    if (animate && !reducedMotion.matches) {
      overlay.setAttribute('aria-hidden', 'true');
      overlay.classList.add('is-leaving');
      const exit = overlay.getAnimations?.().find(animation => animation.animationName === 'curtain-exit');
      if (exit) exit.finished.then(() => overlay.remove(), () => overlay.remove());
      else window.setTimeout(() => overlay.remove(), 250);
    } else {
      overlay.remove();
    }
  }

  function createTopicOverlay(settled = false) {
    const overlay = showLoader(brandMarkup, 'Abrindo a página');
    const logo = overlay.querySelector('img');
    logo.addEventListener('error', () => {
      const text = document.createElement('span');
      text.className = 'site-preloader-logo-fallback';
      text.textContent = BRAND_NAME;
      logo.replaceWith(text);
    }, { once: true });
    if (settled) overlay.classList.add('is-settled');

    const ring = overlay.querySelector('.site-preloader-text');
    const letters = Array.from('BOTECO CAJU LIMÃO • '.repeat(2));
    const total = letters.length;

    ring.replaceChildren(...letters.map((letter, index) => {
      const glyph = document.createElement('span');
      glyph.textContent = letter;
      glyph.style.setProperty('--angle', `${index / total}turn`);
      glyph.style.transform = `rotate(${index / total}turn) translateY(calc(var(--size) * -.43))`;
      if (!settled) glyph.style.animationDelay = `${(index / total) * 0.42}s`;
      if (letter === '•') glyph.className = 'site-preloader-divider';
      return glyph;
    }));

    return overlay;
  }

  async function showPageIntro() {
    const overlay = showLoader(introMarkup, 'Carregando o Boteco Caju Limão');
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const progress = overlay.querySelector('.site-preloader-progress span');
    const fillAnimation = progress.getAnimations?.().find(({ animationName }) => animationName === 'fill-preloader-progress');
    const introFinished = fillAnimation?.finished.catch(() => {});
    const contentReady = document.readyState === 'loading'
      ? new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }))
      : Promise.resolve();
    let timeout;

    await Promise.race([
      Promise.all([introFinished, contentReady]),
      new Promise((resolve) => { timeout = window.setTimeout(resolve, 3000); }),
    ]);

    window.clearTimeout(timeout);
    if (loader === overlay) hideLoader(true);
  }

  function showTopicTransition() {
    const overlay = createTopicOverlay(false);
    const duration = reducedMotion.matches ? 250 : 800;
    overlay.style.setProperty('--dur', `${Math.round(duration * 0.85)}ms`);
    return duration;
  }

  function showTopicExit() {
    const overlay = createTopicOverlay(true);
    const domReady = document.readyState !== 'loading'
      ? Promise.resolve()
      : new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
    const pageLoaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    domReady
      .then(() => Promise.race([pageLoaded, wait(420)]))
      .then(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      .then(() => {
        if (loader === overlay) hideLoader(true);
      });
  }

  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return loadedScripts.get(src);

    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      const done = Promise.resolve();
      loadedScripts.set(src, done);
      return done;
    }

    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = () => {
        loadedScripts.delete(src);
        reject(new Error(`Falha ao carregar ${src}`));
      };
      document.head.append(script);
    });

    loadedScripts.set(src, promise);
    return promise;
  }

  function syncHead(doc) {
    document.title = doc.title;

    const pairs = [
      ['meta[name="description"]', 'content'],
      ['link[rel="canonical"]', 'href'],
      ['meta[property="og:url"]', 'content'],
      ['meta[property="og:title"]', 'content'],
      ['meta[property="og:description"]', 'content'],
      ['meta[property="og:image"]', 'content'],
      ['meta[property="og:image:alt"]', 'content'],
    ];

    for (const [selector, attr] of pairs) {
      const next = doc.head.querySelector(selector);
      const curr = document.head.querySelector(selector);
      if (next && curr) curr.setAttribute(attr, next.getAttribute(attr));
    }

    const schema = 'script[type="application/ld+json"]';
    document.head.querySelectorAll(schema).forEach(node => node.remove());
    for (const data of doc.head.querySelectorAll(schema)) {
      const node = document.createElement('script');
      node.type = 'application/ld+json';
      node.textContent = data.textContent;
      document.head.append(node);
    }
  }

  function swapBodyContent(doc) {
    if (doc.body.dataset.page) {
      document.body.dataset.page = doc.body.dataset.page;
    } else {
      delete document.body.dataset.page;
    }

    const nextHeader = doc.body.querySelector('header.site-header');
    const nextMain = doc.body.querySelector('main');
    const nextFooter = doc.body.querySelector('footer.site-footer');

    const currHeader = document.body.querySelector('header.site-header');
    const currMain = document.body.querySelector('main');
    const currFooter = document.body.querySelector('footer.site-footer');

    if (nextHeader && currHeader) currHeader.replaceWith(document.importNode(nextHeader, true));
    if (nextMain && currMain) currMain.replaceWith(document.importNode(nextMain, true));
    if (nextFooter && currFooter) currFooter.replaceWith(document.importNode(nextFooter, true));
  }

  function fallbackNavigate(href, duration) {
    navigationTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(TRANSITION_KEY, String(Date.now()));
      } catch {}
      recoveryTimer = window.setTimeout(hideLoader, 6500);
      window.location.assign(href);
    }, duration);
  }

  async function navigateSpa(destination, { push = true } = {}) {
    if (loader || isNavigating) return;
    isNavigating = true;

    const duration = showTopicTransition();
    const minWait = wait(duration);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(destination.href, { mode: 'same-origin', signal: controller.signal });
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('Página indisponível');
      }

      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      if (!doc.body?.querySelector('main') || !doc.body?.querySelector('header.site-header')) {
        throw new Error('Estrutura de página inválida');
      }

      const scriptPromises = [];
      if (doc.querySelector('script[src*="menu-data.js"]') && typeof botecoMenu === 'undefined') {
        scriptPromises.push(loadScriptOnce('menu-data.js'));
      }
      if (doc.querySelector('script[src="menu-sp.js"]') && typeof botecoMenuSP === 'undefined') {
        scriptPromises.push(loadScriptOnce('menu-sp.js'));
      }
      const homeScript = doc.querySelector('script[src*="home.js"]');
      if (homeScript && typeof window.cajuInitHome !== 'function') {
        scriptPromises.push(loadScriptOnce(homeScript.getAttribute('src')));
      }

      const aborted = new Promise((_, reject) => {
        controller.signal.addEventListener('abort', () => reject(controller.signal.reason), { once: true });
      });
      await Promise.race([Promise.all([minWait, ...scriptPromises]), aborted]);

      if (push) {
        history.pushState({ url: destination.href }, '', destination.href);
      }
      currentPathname = destination.pathname;

      syncHead(doc);
      swapBodyContent(doc);

      root.classList.remove('is-loading');
      scrollToTarget(destination.hash);

      window.cajuInitPage?.();
      window.cajuInitHome?.();

      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      hideLoader(true, destination.hash);
      const target = document.getElementById(destination.hash.slice(1));
      const focus = target?.hasAttribute('tabindex') ? target : document.querySelector('main');
      focus?.focus({ preventScroll: true });
    } catch {
      try {
        sessionStorage.setItem(TRANSITION_KEY, String(Date.now()));
      } catch {}
      if (location.href === destination.href) window.location.reload();
      else window.location.assign(destination.href);
    } finally {
      window.clearTimeout(timeout);
      isNavigating = false;
    }
  }

  const previousSections = {
    '#cardapio': 'cardapio.html',
    '#unidades': 'unidades.html',
    '#reserva': 'unidades.html',
    '#asa-norte': 'unidades.html#asa-norte',
    '#sudoeste': 'unidades.html#sudoeste',
    '#delivery': 'delivery.html',
    '#eventos': 'eventos.html',
    '#contato': 'contato.html',
  };

  const isHome = document.body.dataset.page === 'inicio';
  if (isHome && Object.hasOwn(previousSections, window.location.hash)) {
    const destination = new URL(previousSections[window.location.hash], window.location.href);
    destination.search = window.location.search;
    window.location.replace(destination.href);
    return;
  }

  const navigationType = performance.getEntriesByType('navigation')[0]?.type;
  let hasEnteredSite = false;
  let hasTopicTransition = false;
  try {
    hasEnteredSite = sessionStorage.getItem(ENTRY_KEY) === '1';
    sessionStorage.setItem(ENTRY_KEY, '1');

    const transitionRaw = sessionStorage.getItem(TRANSITION_KEY);
    sessionStorage.removeItem(TRANSITION_KEY);
    const transitionTimestamp = transitionRaw === null ? NaN : Number(transitionRaw);
    hasTopicTransition = navigationType === 'navigate'
      && Number.isFinite(transitionTimestamp)
      && (Date.now() - transitionTimestamp) < 10000;
  } catch {}

  let fromOutsideSite = !document.referrer;
  if (!fromOutsideSite && location.protocol !== 'file:') {
    try {
      fromOutsideSite = new URL(document.referrer).origin !== location.origin;
    } catch {
      fromOutsideSite = true;
    }
  } else if (location.protocol === 'file:') {
    fromOutsideSite = true;
  }

  const isFirstContact = navigationType !== 'back_forward' && !hasEnteredSite && fromOutsideSite;
  if (navigationType === 'reload' || isFirstContact) {
    showPageIntro().catch(() => hideLoader(false));
  } else if (hasTopicTransition) {
    showTopicExit();
  } else {
    root.classList.remove('is-loading');
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest('a[data-topic]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    const currentPage = new URL(window.location.href);
    const destination = new URL(link.href);
    if (destination.origin !== currentPage.origin || destination.pathname === currentPage.pathname) return;

    event.preventDefault();
    if (loader || isNavigating) return;

    if (canUseSpa) {
      navigateSpa(destination, { push: true });
    } else {
      const duration = showTopicTransition();
      fallbackNavigate(destination.href, duration);
    }
  });

  if (canUseSpa) {
    window.addEventListener('popstate', () => {
      if (window.location.pathname === currentPathname) return;
      if (isNavigating) {
        window.location.reload();
        return;
      }
      navigateSpa(new URL(window.location.href), { push: false });
    });
  }

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    window.clearTimeout(navigationTimer);
    window.clearTimeout(recoveryTimer);
    isNavigating = false;
    hideLoader(false);
  });
})();
