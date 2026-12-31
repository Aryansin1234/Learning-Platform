import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/prose.css';
import './styles/pages.css';
import './styles/widgets.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Boot screen: the app fills the bar as it gets ready, holds briefly at 100%,
// then fades. First visit in a session gets a fuller beat than reloads.
(function finishBoot() {
  const boot = document.getElementById('boot');
  const bar = window.__boot;
  const done = () => document.documentElement.classList.add('app-ready');
  if (!boot) return done();
  const seen = sessionStorage.getItem('sn:booted');
  sessionStorage.setItem('sn:booted', '1');
  const minMs = seen ? 700 : 1700;
  const t0 = performance.now();
  bar?.set(0.55); // JS bundle is running

  const fonts = document.fonts?.ready || Promise.resolve();
  const cap = new Promise((r) => setTimeout(r, 2600));
  requestAnimationFrame(() => {
    bar?.set(0.7); // first paint of the app
    Promise.race([fonts, cap]).then(() => {
      bar?.set(0.85);
      const wait = Math.max(0, minMs - (performance.now() - t0) - 450);
      setTimeout(() => {
        window.__bootStop?.();
        bar?.set(1);
        const st = boot.querySelector('.b-status');
        if (st) st.textContent = 'Ready';
        setTimeout(() => {
          boot.classList.add('is-done');
          done();
          setTimeout(() => boot.remove(), 500);
        }, 450);
      }, wait);
    });
  });
})();
