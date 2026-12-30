import { useCallback, useSyncExternalStore } from 'react';

// Tiny localStorage-backed store shared across components.
const PREFIX = 'sn:';
const cache = new Map();
const listeners = new Set();

export function read(key, fallback) {
  if (!cache.has(key)) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      cache.set(key, raw == null ? fallback : JSON.parse(raw));
    } catch {
      cache.set(key, fallback);
    }
  }
  return cache.get(key);
}

export function write(key, value) {
  cache.set(key, value);
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage full or disabled */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useStored(key, fallback) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback));
  const set = useCallback(
    (next) => write(key, typeof next === 'function' ? next(read(key, fallback)) : next),
    [key, fallback]
  );
  return [value, set];
}

const EMPTY = {};

export function useProgress() {
  const [progress, setProgress] = useStored('progress', EMPTY);
  const isDone = (key) => Boolean(progress[key]);
  const toggle = (key) =>
    setProgress((p) => {
      const next = { ...p };
      if (next[key]) delete next[key];
      else next[key] = Date.now();
      return next;
    });
  return { progress, isDone, toggle };
}

export function useDrillState() {
  return useStored('drill', EMPTY);
}

export function useTheme() {
  const initial = typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'light' : 'light';
  return useStored('theme', initial);
}
