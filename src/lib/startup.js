export function completeStartup() {
  const root = document.documentElement;
  const boot = document.getElementById('boot');
  if (!boot || !root.classList.contains('boot-first')) {
    boot?.remove();
    root.classList.add('app-ready');
    return;
  }
  if (boot.dataset.finishing === 'true') return;
  boot.dataset.finishing = 'true';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elapsed = performance.now() - (window.__bootStartedAt || 0);
  window.setTimeout(() => {
    try {
      localStorage.setItem('sn:booted', '1');
    } catch {
      try { sessionStorage.setItem('sn:booted', '1'); } catch {}
    }
    root.classList.add('app-ready');
    boot.querySelector('.b-status').textContent = 'Ready';
    boot.classList.add('is-done');
    window.setTimeout(() => {
      boot.remove();
      root.classList.remove('boot-first');
    }, reducedMotion ? 0 : 180);
  }, reducedMotion ? 0 : Math.max(0, 500 - elapsed));
}