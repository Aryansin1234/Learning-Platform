import { useEffect, useRef, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { topics } from '../../lib/catalog.js';
import { MAX_BACKUP_BYTES, parseBackup, serializeBackup } from '../../lib/backup.js';
import { restoreLearningData, snapshotLearningData } from '../../lib/store.js';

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
  const [backupMessage, setBackupMessage] = useState('');
  const [pendingBackup, setPendingBackup] = useState(null);
  const [readingBackup, setReadingBackup] = useState(false);
  const backupInput = useRef(null);
  const restoreButton = useRef(null);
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

  useEffect(() => {
    if (!open) setPendingBackup(null);
  }, [open]);

  useEffect(() => {
    if (pendingBackup) restoreButton.current?.focus();
  }, [pendingBackup]);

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

  const exportBackup = () => {
    try {
      const text = serializeBackup(snapshotLearningData());
      const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `systems-notebook-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupMessage('Backup download started. Keep the file private; it includes your notes.');
    } catch (error) {
      setBackupMessage(error.message || 'Backup could not be created. Check browser storage.');
    }
  };

  const selectBackup = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setPendingBackup(null);
    setBackupMessage('');
    setReadingBackup(true);
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new Error('Choose a JSON backup smaller than 5 MB.');
      setPendingBackup(parseBackup(await file.text()));
    } catch (error) {
      setBackupMessage(error.message || 'The backup could not be read.');
    } finally {
      setReadingBackup(false);
    }
  };

  const restoreBackup = () => {
    if (!pendingBackup) return;
    try {
      restoreLearningData(pendingBackup);
      setPendingBackup(null);
      setBackupMessage('Progress restored. Reading preferences were kept.');
      backupInput.current?.previousElementSibling?.focus();
    } catch (error) {
      setBackupMessage(error.message || 'Progress could not be restored.');
    }
  };

  return (
    <div className="offline" ref={ref}>
      <button
        className={`tool offline-btn is-${state}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Offline, install, and backup options"
        title={state === 'ready' ? 'Available offline' : state === 'update' ? 'Update available' : 'Offline copy not ready yet'}
      >
        <CloudIcon state={state} />
        <span className="tool-label">{state === 'ready' ? 'Offline' : state === 'update' ? 'Update' : 'Saving'}</span>
        {needRefresh && <span className="offline-dot" />}
      </button>

      {open && (
        <div className="offline-panel" role="dialog" aria-label="Offline, install, and backup">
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

          <section className="offline-backup" aria-label="Progress backup">
            <b>Progress backup</b>
            <p className="muted small">Notes, saved topics, completion, reviews, study goals, and challenge history. Backup files contain private notes and reasoning.</p>
            <div className="offline-backup-actions">
              <button className="btn btn-sm" onClick={exportBackup} disabled={readingBackup}>Export backup</button>
              <button className="btn btn-sm" onClick={() => backupInput.current?.click()} disabled={readingBackup}>{readingBackup ? 'Reading backup...' : 'Import backup'}</button>
              <input ref={backupInput} type="file" accept=".json,application/json" aria-label="Choose progress backup" hidden onChange={selectBackup} />
            </div>
            {pendingBackup && (
              <div className="offline-backup-confirm">
                <b>Replace current progress?</b>
                <p className="muted small">{Object.keys(pendingBackup.progress).length} completed topics, {Object.keys(pendingBackup.drill).length} graded cards, {Object.keys(pendingBackup.notes).length} notes. Current learning data will be replaced. Export first to keep a copy.</p>
                <p className="muted small">{Object.hasOwn(pendingBackup, 'challenges') ? `${pendingBackup.challenges.length} challenge attempts; ${pendingBackup.goals ? 'saved study goal included' : 'no saved study goal'}. These will replace current history and goals.` : 'Older backup: current study goals and challenge history will be kept.'}</p>
                <div className="offline-backup-actions">
                  <button ref={restoreButton} className="btn btn-sm btn-primary" onClick={restoreBackup}>Replace progress</button>
                  <button className="btn btn-sm" onClick={() => setPendingBackup(null)}>Cancel</button>
                </div>
              </div>
            )}
            <p className="small" role="status">{backupMessage}</p>
          </section>
        </div>
      )}
    </div>
  );
}
