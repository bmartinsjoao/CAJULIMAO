(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const stackMotion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 30rem)');
  let revealObserver;
  let galleryStack = null;
  let galleryCards = [];
  let stackFrame = 0;
  let listenersBound = false;

  function prepareWordmark() {
    const title = document.querySelector('.hero-wordmark');
    if (!title || title.hasAttribute('aria-label')) return;

    title.setAttribute('aria-label', title.textContent.trim());
    for (const word of title.children) {
      word.setAttribute('aria-hidden', 'true');
      const letters = Array.from(word.textContent, (character, index) => {
        const letter = document.createElement('span');
        letter.textContent = character;
        if (character === 'J') letter.className = 'wordmark-j';
        letter.style.setProperty('--letter-index', index);
        return letter;
      });
      word.replaceChildren(...letters);
    }
  }

  let stopScenes;
  function initScenes() {
    stopScenes?.();
    const frame = document.querySelector('.hero-frame');
    if (!frame) return;

    let timer;
    let visible = true;
    let locked = false;
    const toast = frame.querySelector('.hero-toast');
    const facade = frame.querySelector('.hero-image');
    const scenes = [toast, facade];
    const existingTable = frame.querySelector('.hero-table');
    if (existingTable) scenes.push(existingTable);
    function show(index) {
      frame.dataset.scene = String(index);
      scenes.forEach((photo, n) => photo.setAttribute('aria-hidden', String(n !== index)));
    }
    function schedule() {
      clearTimeout(timer);
      if (locked || !visible || !motion.matches || document.hidden) return;
      timer = setTimeout(() => {
        if (!frame.isConnected) return;
        if (!document.documentElement.classList.contains('is-loading')) {
          const next = (Number(frame.dataset.scene) + 1) % 3;
          if (next === 1 && scenes.length === 2) {
            const table = document.querySelector('.story-table').cloneNode();
            table.className = 'hero-table';
            table.loading = 'eager';
            table.sizes = '(max-width: 48rem) 100vw, 72vw';
            table.setAttribute('aria-hidden', 'true');
            frame.prepend(table);
            scenes.push(table);
          }
          if (scenes[next]?.naturalWidth) show(next);
          else if (next === 2) show(0);
        }
        schedule();
      }, 5500);
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }) : null;
    observer?.observe(frame);
    const preview = () => {
      locked = true;
      clearTimeout(timer);
      show(1);
    };
    frame.addEventListener('preview-facade', preview);
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', schedule);
    stopScenes = () => {
      locked = true;
      clearTimeout(timer);
      observer?.disconnect();
      frame.removeEventListener('preview-facade', preview);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', schedule);
      stopScenes = null;
    };
    schedule();
  }

  function initRibbon() {
    const ribbon = document.querySelector('.caju-ribbon');
    if (!ribbon || ribbon.dataset.ready) return;
    ribbon.append(ribbon.querySelector('.ribbon-track').cloneNode(true));
    ribbon.dataset.ready = '1';
  }

  function initReveals() {
    prepareWordmark();
    if (!motion.matches) return;
    if (!('IntersectionObserver' in window)) return;

    revealObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('home-enter');
        observer.unobserve(target);
      }
    });

    const blocks = document.querySelectorAll(
      '[data-reveal], .home-gallery-title, .gallery-card, .home-farewell .wrap > *, .footer-inner > *, .footer-meta'
    );
    for (const block of blocks) revealObserver.observe(block);
  }

  function updateStack() {
    stackFrame = 0;
    if (!stackMotion.matches || !galleryStack || !galleryStack.isConnected) return;

    const { top, bottom } = galleryStack.getBoundingClientRect();
    if (top > window.innerHeight || bottom < 0) return;

    const depths = galleryCards.slice(1).map((card) => {
      const { top: cardTop, height } = card.getBoundingClientRect();
      const pinTop = parseFloat(getComputedStyle(card).top);
      const progress = 1 - (cardTop - pinTop) / (height * .65);
      return Math.min(1, Math.max(0, progress)).toFixed(3);
    });

    depths.forEach((depth, index) => {
      const { style } = galleryCards[index];
      if (style.getPropertyValue('--stack-depth') !== depth) {
        style.setProperty('--stack-depth', depth);
      }
    });
  }

  function scheduleStackUpdate() {
    if (!stackFrame && stackMotion.matches && galleryStack && galleryStack.isConnected) {
      stackFrame = window.requestAnimationFrame(updateStack);
    }
  }

  function initHome() {
    revealObserver?.disconnect();
    initScenes();
    galleryStack = document.querySelector('.gallery-stack');
    galleryCards = galleryStack ? [...galleryStack.children] : [];
    if (!galleryStack) {
      if (listenersBound) {
        window.removeEventListener('scroll', scheduleStackUpdate);
        window.removeEventListener('resize', scheduleStackUpdate);
        window.removeEventListener('pageshow', scheduleStackUpdate);
        stackMotion.removeEventListener('change', scheduleStackUpdate);
        listenersBound = false;
      }
      return;
    }

    initRibbon();
    initReveals();
    if (!listenersBound) {
      listenersBound = true;
      window.addEventListener('scroll', scheduleStackUpdate, { passive: true });
      window.addEventListener('resize', scheduleStackUpdate);
      window.addEventListener('pageshow', scheduleStackUpdate);
      stackMotion.addEventListener('change', scheduleStackUpdate);
    }

    scheduleStackUpdate();
  }

  window.cajuInitHome = initHome;
  initHome();
})();
