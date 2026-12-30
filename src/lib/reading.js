import { useEffect } from 'react';
import { read, useStored, write } from './store.js';

const GF = (q) => `https://fonts.googleapis.com/css2?family=${q}&display=swap`;

export const FONT_GROUPS = ['Sans', 'Serif', 'Accessible'];

export const FONTS = [
  { id: 'geist', group: 'Sans', label: 'Geist', note: 'Default, crisp', stack: '"Geist", system-ui, sans-serif' },
  { id: 'plex', group: 'Sans', label: 'IBM Plex Sans', note: 'Technical, humanist', stack: '"IBM Plex Sans", system-ui, sans-serif' },
  { id: 'nunito', group: 'Sans', label: 'Nunito', note: 'Rounded and friendly', stack: '"Nunito", system-ui, sans-serif', href: GF('Nunito:ital,wght@0,400;0,600;0,700;1,400') },
  { id: 'fraunces', group: 'Serif', label: 'Fraunces', note: 'Soft, expressive', stack: '"Fraunces", Georgia, serif' },
  { id: 'system', group: 'Sans', label: 'System', note: 'Your device’s own', stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  { id: 'literata', group: 'Serif', label: 'Literata', note: 'Book serif for long reads', stack: '"Literata", Georgia, serif', href: GF('Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400') },
  { id: 'source-serif', group: 'Serif', label: 'Source Serif', note: 'Crisp on screens', stack: '"Source Serif 4", Georgia, serif', href: GF('Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400') },
  { id: 'atkinson', group: 'Accessible', label: 'Atkinson Hyperlegible', note: 'Designed for low vision', stack: '"Atkinson Hyperlegible", system-ui, sans-serif', href: GF('Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400') },
  { id: 'lexend', group: 'Accessible', label: 'Lexend', note: 'Wide spacing, easier tracking', stack: '"Lexend", system-ui, sans-serif', href: GF('Lexend:wght@300;400;600') },
  { id: 'opendyslexic', group: 'Accessible', label: 'OpenDyslexic', note: 'Weighted letters for dyslexia', stack: '"OpenDyslexic", "Comic Sans MS", sans-serif', href: 'https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/index.css', leadingBoost: 0.08 },
];

export const LEADING = { compact: 1.55, comfortable: 1.72, airy: 1.95 };
export const WIDTHS = { narrow: '660px', standard: '760px', wide: '900px' };
export const SIZE_MIN = 14;
export const SIZE_MAX = 24;

export const DEFAULT_READING = { size: 17, font: 'geist', leading: 'comfortable', width: 'standard', focus: false, everywhere: false, cursor: true, ruler: false, dialClick: true };

export function useReading() {
  const [reading, setReading] = useStored('reading', DEFAULT_READING);
  const r = { ...DEFAULT_READING, ...reading };
  const update = (patch) => setReading((cur) => ({ ...DEFAULT_READING, ...cur, ...patch }));
  return [r, update, () => setReading(DEFAULT_READING)];
}

// Imperative helpers for the command palette and keyboard shortcuts.
export function patchReading(patch) {
  write('reading', { ...DEFAULT_READING, ...read('reading', DEFAULT_READING), ...patch });
}
export function currentReading() {
  return { ...DEFAULT_READING, ...read('reading', DEFAULT_READING) };
}
export function stepSize(delta) {
  const s = currentReading().size + delta;
  patchReading({ size: Math.min(SIZE_MAX, Math.max(SIZE_MIN, s)) });
}
export function cycleFont(dir = 1) {
  const i = FONTS.findIndex((f) => f.id === currentReading().font);
  patchReading({ font: FONTS[(i + dir + FONTS.length) % FONTS.length].id });
}
export const fontById = (id) => FONTS.find((f) => f.id === id) || FONTS[0];

export const preloadFonts = () => FONTS.forEach(ensureFont);

export function ensureFont(font) {
  if (!font?.href || document.getElementById(`font-${font.id}`)) return;
  const link = document.createElement('link');
  link.id = `font-${font.id}`;
  link.rel = 'stylesheet';
  link.href = font.href;
  document.head.appendChild(link);
}

// Pushes reading preferences into CSS custom properties on <html>.
export function useApplyReading() {
  const [r] = useReading();
  useEffect(() => {
    const root = document.documentElement;
    const font = FONTS.find((f) => f.id === r.font) || FONTS[0];
    ensureFont(font);
    root.style.setProperty('--read-size', `${r.size}px`);
    root.style.setProperty('--read-font', font.stack);
    root.style.setProperty('--read-leading', String((LEADING[r.leading] || LEADING.comfortable) + (font.leadingBoost || 0)));
    root.style.setProperty('--content-w', WIDTHS[r.width] || WIDTHS.standard);
    root.dataset.focus = r.focus ? 'on' : 'off';
    root.dataset.fontScope = r.everywhere ? 'all' : 'content';
  }, [r.size, r.font, r.leading, r.width, r.focus, r.everywhere]);
}
