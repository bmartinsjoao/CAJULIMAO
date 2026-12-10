(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  let loader;
  let navigationTimer;
  let recoveryTimer;

  const introMarkup = `
    <div class="site-preloader-intro" aria-hidden="true">
      <div class="site-preloader-intro-mark"><span></span><span></span><span></span><span></span></div>
      <p class="site-preloader-intro-title">Caju Limão</p>
      <div class="site-preloader-progress"><span></span></div>
    </div>`;

  const brandMarkup = `
    <div class="site-preloader-brand" aria-hidden="true">
      <div class="site-preloader-text"></div>
      <img class="site-preloader-logo" src="assets/logo.png" alt="" width="160" height="160">
    </div>`;

  function showLoader(markup, message) {
    const overlay = document.createElement('div');
    overlay.className = 'site-preloader';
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

  function hideLoader(animate = true) {
    if (!loader) return;
    const overlay = loader;
    loader = null;
    root.classList.remove('is-loading');

    if (animate && !reducedMotion.matches) {
      overlay.setAttribute('aria-hidden', 'true');
      overlay.classList.add('is-leaving');
      window.setTimeout(() => overlay.remove(), 280);
    } else {
      overlay.remove();
    }
  }

  async function showPageIntro(overlay = showLoader(introMarkup, 'Carregando o Boteco Caju Limão')) {
    loader = overlay;
    const progress = overlay.querySelector('.site-preloader-progress span');
    const fillAnimation = progress.getAnimations().find(({ animationName }) => animationName === 'fill-preloader-progress');
    const introFinished = fillAnimation ? fillAnimation.finished.catch(() => {}) : wait(350);
    const pageLoaded = new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    let timeout;

    await Promise.race([
      Promise.all([introFinished, pageLoaded]),
      new Promise((resolve) => { timeout = window.setTimeout(resolve, 6500); }),
    ]);

    window.clearTimeout(timeout);
    if (loader === overlay) hideLoader(false);
  }

  function showTopicTransition() {
    const overlay = showLoader(brandMarkup, 'Abrindo a página');
    const ring = overlay.querySelector('.site-preloader-text');
    const letters = Array.from('BOTECO CAJU LIMÃO • '.repeat(2));

    ring.replaceChildren(...letters.map((letter, index) => {
      const glyph = document.createElement('span');
      glyph.textContent = letter;
      glyph.style.setProperty('--angle', `${index / letters.length}turn`);
      if (letter === '•') glyph.className = 'site-preloader-divider';
      return glyph;
    }));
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
  const homeIntro = document.querySelector('#home-intro:not([hidden])');
  if (homeIntro || navigationType === 'reload') showPageIntro(homeIntro ?? undefined);

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest('a[data-topic]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

    const currentPage = new URL(window.location.href);
    const destination = new URL(link.href);
    if (destination.origin !== currentPage.origin || destination.pathname === currentPage.pathname) return;

    event.preventDefault();
    if (loader) return;
    showTopicTransition();
    navigationTimer = window.setTimeout(() => {
      recoveryTimer = window.setTimeout(hideLoader, 6500);
      window.location.assign(destination.href);
    }, reducedMotion.matches ? 300 : 650);
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    window.clearTimeout(navigationTimer);
    window.clearTimeout(recoveryTimer);
    hideLoader(false);
  });
})();
