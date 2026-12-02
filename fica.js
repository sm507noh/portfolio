// Keep the gauge number on the same 2-second timeline as its arc and endpoint.
(() => {
  const output = document.querySelector('[data-node-id="1039:13720"]');
  if (!output) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) { output.textContent = '76%'; return; }
  const start = performance.now();
  function frame(now) {
    const progress = Math.min(((now - start) % 2000) / 1600, 1);
    const eased = 1 - (1 - progress) * (1 - progress);
    output.textContent = Math.round(eased * 76) + '%';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();