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
      '.home-gallery-title, .gallery-card, .home-farewell .wrap > *, .footer-inner > *, .footer-meta'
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
