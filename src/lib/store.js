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

const LEARNING_KEYS = ['progress', 'saved', 'drill', 'reviews'];

function storedNoteKeys(storage) {
  const keys = new Set([...cache.keys()].filter((key) => key.startsWith('notes:')));
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (key?.startsWith(`${PREFIX}notes:`)) keys.add(key.slice(PREFIX.length));
  }
  return [...keys];
}

export function snapshotLearningData(storage = localStorage) {
  return {
    ...Object.fromEntries(LEARNING_KEYS.map((key) => [key, read(key, {})])),
    notes: Object.fromEntries(storedNoteKeys(storage).map((key) => [key.slice('notes:'.length), read(key, '')])),
    goals: read('study-goal', null),
    challenges: read('challenge:url-cache-outage', []),
  };
}

export function restoreLearningData(data, storage = localStorage) {
  const entries = [
    ...LEARNING_KEYS.map((key) => [key, data[key]]),
    ...Object.entries(data.notes).map(([key, value]) => [`notes:${key}`, value]),
    ...(Object.hasOwn(data, 'goals') ? [['study-goal', data.goals]] : []),
    ...(Object.hasOwn(data, 'challenges') ? [['challenge:url-cache-outage', data.challenges]] : []),
  ];
  const incoming = new Set(entries.map(([key]) => key));
  const removed = storedNoteKeys(storage).filter((key) => !incoming.has(key));
  const previous = new Map([...incoming, ...removed].map((key) => [key, storage.getItem(PREFIX + key)]));
  try {
    for (const [key, value] of entries) storage.setItem(PREFIX + key, JSON.stringify(value));
    for (const key of removed) storage.removeItem(PREFIX + key);
  } catch {
    try {
      for (const [key, value] of previous) {
        if (value === null) storage.removeItem(PREFIX + key);
        else storage.setItem(PREFIX + key, value);
      }
    } catch {
      throw new Error('Restore failed and storage could not be rolled back. Keep your backup and free browser storage before retrying.');
    }
    throw new Error('Restore failed. Your previous progress has been kept. Check browser storage and try again.');
  }
  for (const [key, value] of entries) cache.set(key, value);
  for (const key of removed) cache.set(key, '');
  listeners.forEach((listener) => listener());
}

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

export function useReviewSchedule() {
  return useStored('reviews', EMPTY);
}

export function useTheme() {
  const initial = typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'light' : 'light';
  return useStored('theme', initial);
}
