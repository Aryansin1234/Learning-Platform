import { useEffect, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { topics } from '../../lib/catalog.js';

// The install prompt fires once, often before React mounts, so capture it at module load.
let deferredPrompt = null;
const listeners = new Set();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    listeners.forEach((l) => l());
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    listeners.forEach((l) => l());
  });
}

const isStandalone = () =>
  typeof window !== 'undefined' && (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
const isIOS = () => typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

const CloudIcon = ({ state }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 15.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3.5" />
    {state === 'ready' ? <path d="M8 10.5l3 3 5.5-6.5" /> : <path d="M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5" />}
  </svg>
);

export default function OfflineMenu() {
  const [open, setOpen] = useState(false);
  const [, setTick] = useState(0);
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  const [cached, setCached] = useState(false);
  const ref = useRef(null);

  const {
    offlineReady: [offlineReady],
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      if (reg?.active) setCached(true);
      // Look for a new version every hour while the tab is open.
      if (reg) setInterval(() => reg.update(), 60 * 60 * 1000);
    },
  });

  useEffect(() => {
    const l = () => setTick((t) => t + 1);
    listeners.add(l);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      listeners.delete(l);
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const ready = offlineReady || cached;
  const state = needRefresh ? 'update' : ready ? 'ready' : 'pending';
  const supported = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice.catch(() => null);
    deferredPrompt = null;
    setTick((t) => t + 1);
  };

  return (
    <div className="offline" ref={ref}>
      <button
        className={`tool offline-btn is-${state}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Offline and install options"
        title={state === 'ready' ? 'Available offline' : state === 'update' ? 'Update available' : 'Offline copy not ready yet'}
      >
        <CloudIcon state={state} />
        <span className="tool-label">{state === 'ready' ? 'Offline' : state === 'update' ? 'Update' : 'Saving'}</span>
        {needRefresh && <span className="offline-dot" />}
      </button>

      {open && (
        <div className="offline-panel" role="dialog" aria-label="Offline and install">
          <div className="offline-row">
            <span className={`offline-status is-${state}`} />
            <div>
              <b>{!supported ? 'Offline not supported here' : ready ? 'Saved for offline reading' : 'Preparing offline copy…'}</b>
              <p>
                {!supported
                  ? 'This browser can’t store the site offline.'
                  : ready
                    ? `All ${topics.length} topics, diagrams and simulators are stored in this browser.${online ? '' : ' You are offline right now.'}`
                    : 'The site is downloading in the background. It takes a few seconds on first visit.'}
              </p>
            </div>
          </div>

          {needRefresh && (
            <div className="offline-row">
              <span className="offline-status is-update" />
              <div>
                <b>New content available</b>
                <p>Reload to get the latest topics.</p>
                <button className="btn btn-sm btn-primary" onClick={() => updateServiceWorker(true)}>
                  Reload now
                </button>
              </div>
            </div>
          )}

          <div className="offline-install">
            {isStandalone() ? (
              <p className="muted">Installed as an app.</p>
            ) : deferredPrompt ? (
              <>
                <p>Install it like an app: own window, opens from your dock or home screen, works without internet.</p>
                <button className="btn btn-primary" onClick={install}>
                  Install app
                </button>
              </>
            ) : isIOS() ? (
              <p>
                To install on iPhone or iPad: tap <b>Share</b>, then <b>Add to Home Screen</b>.
              </p>
            ) : (
              <p>
                To install, use your browser’s install button in the address bar, or the menu item <b>Install Systems Notebook</b> / <b>Add to Home screen</b>.
              </p>
            )}
            <p className="muted small">Single topics can also be saved as PDF with the Print button on each page.</p>
          </div>
        </div>
      )}
    </div>
  );
}
