const homeMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const stackMotion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 30rem)');

function revealHeading(heading) {
  const text = heading.textContent.trim();
  heading.setAttribute('aria-label', text);

  const words = text.split(/\s+/).flatMap((word, index) => {
    const frame = document.createElement('span');
    frame.className = 'split-word';
    frame.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = word;
    label.style.setProperty('--word-index', index);
    frame.append(label);

    return index ? [' ', frame] : [frame];
  });

  heading.replaceChildren(...words);
}

if ('IntersectionObserver' in window) {
  const headingsObserver = new IntersectionObserver((entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      if (homeMotion.matches) revealHeading(target);
      observer.unobserve(target);
    }
  }, { threshold: .4 });

  for (const heading of document.querySelectorAll('[data-split-text]')) {
    headingsObserver.observe(heading);
  }
}

const galleryStack = document.querySelector('.gallery-stack');
const galleryCards = [...galleryStack.children];
let stackFrame = 0;

function updateStack() {
  stackFrame = 0;
  if (!stackMotion.matches) return;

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
  if (!stackFrame && stackMotion.matches) {
    stackFrame = window.requestAnimationFrame(updateStack);
  }
}

window.addEventListener('scroll', scheduleStackUpdate, { passive: true });
window.addEventListener('resize', scheduleStackUpdate);
window.addEventListener('pageshow', scheduleStackUpdate);
stackMotion.addEventListener('change', scheduleStackUpdate);
scheduleStackUpdate();
