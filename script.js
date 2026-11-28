const mask = document.querySelector('.mask');
const overlay = document.querySelector('.viewport-mask');

for (const link of document.querySelectorAll('.header a')) {
  const label = link.textContent.trim();
  const roll = document.createElement('span');
  roll.className = 'header-roll';
  roll.setAttribute('aria-hidden', 'true');
  Array.from(label).forEach((character, index) => {
    const letter = document.createElement('span');
    letter.textContent = character;
    letter.style.setProperty('--letter-index', index);
    roll.append(letter);
  });
  link.setAttribute('aria-label', label);
  link.replaceChildren(roll);
}

const floatingMask = overlay && createFloatingCircleMask(overlay);
if (floatingMask) {
  mask.addEventListener('click', () => {
    const active = mask.getAttribute('aria-pressed') === 'false';
    if (active) floatingMask.start();
    else floatingMask.stop();
    mask.setAttribute('aria-pressed', String(active));
  });
}

function releaseCursor() {
  document.documentElement.classList.remove('cursor-pressed');
}

window.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button === 0) {
    document.documentElement.classList.add('cursor-pressed');
  }
});
window.addEventListener('pointerup', releaseCursor);
window.addEventListener('pointercancel', releaseCursor);
window.addEventListener('blur', releaseCursor);
document.documentElement.addEventListener('pointerleave', releaseCursor);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) releaseCursor();
});
