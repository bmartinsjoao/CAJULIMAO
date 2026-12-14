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
        letter.style.setProperty('--letter-index', index);
        return letter;
      });
      word.replaceChildren(...letters);
    }
  }

  function initScenes() {
    const frame = document.querySelector('.hero-frame');
    if (!frame || frame.dataset.ready) return;
    const controls = frame.querySelector('.scene-controls');
    const [prev, next] = controls.querySelectorAll('button');
    const count = controls.querySelector('.scene-counter span');
    const message = controls.querySelector('[aria-live]');
    const toast = frame.querySelector('.hero-toast');
    const facade = frame.querySelector('.hero-image');
    const table = document.querySelector('.story-table').cloneNode();
    table.className = 'hero-table';
    table.sizes = '(max-width: 48rem) 100vw, 72vw';
    const scenes = [toast, facade, table];
    let index = 0;

    function change(step) {
      index = (index + step + scenes.length) % scenes.length;
      if (index === 2 && !table.isConnected) {
        table.loading = 'eager';
        frame.prepend(table);
      }
      frame.dataset.scene = String(index);
      count.textContent = String(index + 1).padStart(2, '0');
      scenes.forEach((photo, n) => photo.setAttribute('aria-hidden', String(n !== index)));
      message.textContent = (index + 1) + ' de 3. ' + scenes[index].alt;
    }

    prev.addEventListener('click', () => change(-1));
    next.addEventListener('click', () => change(1));
    controls.hidden = false;
    frame.dataset.ready = '1';
  }

  function initRibbon() {
    const ribbon = document.querySelector('.caju-ribbon');
    if (!ribbon || ribbon.dataset.ready) return;
    const track = ribbon.querySelector('.ribbon-track');
    ribbon.append(track.cloneNode(true));
    const toggle = ribbon.querySelector('button');
    toggle.addEventListener('click', () => {
      const paused = ribbon.classList.toggle('is-paused');
      toggle.setAttribute('aria-label', paused ? 'Retomar faixa animada' : 'Pausar faixa animada');
    });
    toggle.hidden = false;
    ribbon.dataset.ready = '1';
  }

  function initReveals() {
    if (!motion.matches) return;
    prepareWordmark();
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

    initScenes();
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
