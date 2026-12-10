const stackMotion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 30rem)');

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
