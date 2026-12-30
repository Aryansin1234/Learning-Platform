import { useEffect, useRef } from 'react';
import { useReading } from '../lib/reading.js';

/*
  A context-aware cursor companion. The native pointer stays (no lag when clicking);
  a soft ring follows it and adapts to what is underneath:
  - buttons, links, chips: the ring wraps the control like a focus halo
  - diagrams: hint to zoom, or "drag" once zoomed
  - walkthrough canvases, flashcards, simulators: what the keys do
  - prose: the ring shrinks to a caret-dot so it never covers words
  Any element can set data-cursor="Label" to override the hint.
*/

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], [role="radio"], [role="option"], summary, label, select, input[type="range"], input[type="checkbox"]';
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

function hintFor(el) {
  const own = el.closest('[data-cursor]');
  if (own) return { label: own.dataset.cursor, mode: 'hint' };
  const zoomedDiagram = el.closest('.diagram-zoom.is-zoomed .diagram-canvas, .zo-stage');
  if (zoomedDiagram) return { label: 'Drag to pan', mode: 'drag' };
  if (el.closest('.diagram-canvas')) return { label: `${isMac ? '⌘' : 'Ctrl'} + scroll to zoom`, mode: 'hint' };
  if (el.closest('.wt-canvas')) return { label: '← → to step', mode: 'hint' };
  if (el.closest('.hero-map .lm-node')) return { label: 'Open topic', mode: 'hint' };
  if (el.closest('.flashcard') && !el.closest(INTERACTIVE)) return { label: 'Space to reveal', mode: 'hint' };
  return null;
}

export default function SmartCursor() {
  const [r] = useReading();
  if (!r.cursor && !r.ruler) return null;
  return <CursorLayer ring={r.cursor} ruler={r.ruler} />;
}

function CursorLayer({ ring, ruler }) {
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const rulerRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ringEl = ringRef.current;
    const labelEl = labelRef.current;
    const rulerEl = rulerRef.current;

    const mouse = { x: -100, y: -100 };
    const cur = { x: -100, y: -100, w: 28, h: 28, r: 14 };
    let target = null;
    let mode = 'idle';
    let visible = false;
    let pressed = false;
    let raf = 0;
    let lastLabel = '';

    const setLabel = (text) => {
      if (!labelEl || text === lastLabel) return;
      lastLabel = text;
      labelEl.textContent = text;
      labelEl.classList.toggle('is-on', Boolean(text));
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        cur.x = mouse.x;
        cur.y = mouse.y;
        document.documentElement.classList.add('has-smart-cursor');
      }
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      const hint = hintFor(el);
      const ctl = el.closest(INTERACTIVE);
      if (ctl && !ctl.disabled && !hint && ctl.getBoundingClientRect().width < 520) {
        target = ctl;
        mode = 'wrap';
        setLabel('');
      } else if (hint) {
        target = null;
        mode = hint.mode;
        setLabel(hint.label);
      } else if (el.closest('.prose p, .prose li, .prose td, .qa-body, .flashcard-a')) {
        target = null;
        mode = 'text';
        setLabel('');
      } else {
        target = null;
        mode = 'idle';
        setLabel('');
      }

      if (rulerEl) {
        const block = el.closest('.prose p, .prose li, .prose blockquote, .callout-body, .qa-body p, .flashcard-a p');
        if (block) {
          const lh = parseFloat(getComputedStyle(block).lineHeight) || 28;
          const rect = block.getBoundingClientRect();
          const prose = block.closest('.prose') || block;
          const pr = prose.getBoundingClientRect();
          // Snap to the text line under the pointer.
          const line = Math.floor((mouse.y - rect.top) / lh);
          const top = rect.top + line * lh;
          rulerEl.style.transform = `translate(${pr.left - 12}px, ${top - 3}px)`;
          rulerEl.style.width = `${pr.width + 24}px`;
          rulerEl.style.height = `${lh + 6}px`;
          rulerEl.classList.add('is-on');
        } else rulerEl.classList.remove('is-on');
      }
    };

    const onLeave = () => {
      visible = false;
      document.documentElement.classList.remove('has-smart-cursor');
      ringEl?.classList.remove('is-on');
      rulerEl?.classList.remove('is-on');
    };
    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const onScroll = () => rulerEl?.classList.remove('is-on');

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!ringEl) return;
      let tx = mouse.x;
      let ty = mouse.y;
      let tw = 30;
      let th = 30;
      let tr = 15;
      if (mode === 'wrap' && target?.isConnected) {
        const b = target.getBoundingClientRect();
        const pad = 5;
        // Pulled slightly toward the pointer so it feels magnetic, not stuck.
        tx = b.left + b.width / 2 + (mouse.x - (b.left + b.width / 2)) * 0.12;
        ty = b.top + b.height / 2 + (mouse.y - (b.top + b.height / 2)) * 0.12;
        tw = b.width + pad * 2;
        th = b.height + pad * 2;
        const br = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 6;
        tr = Math.min(th / 2, br + pad);
      } else if (mode === 'text') {
        tw = 8;
        th = 8;
        tr = 4;
      } else if (mode === 'hint' || mode === 'drag') {
        tw = 40;
        th = 40;
        tr = 20;
      }
      if (pressed) {
        tw *= 0.9;
        th *= 0.9;
      }
      const k = reduce ? 1 : mode === 'wrap' ? 0.24 : 0.3;
      cur.x += (tx - cur.x) * k;
      cur.y += (ty - cur.y) * k;
      cur.w += (tw - cur.w) * k;
      cur.h += (th - cur.h) * k;
      cur.r += (tr - cur.r) * k;
      ringEl.style.transform = `translate(${cur.x - cur.w / 2}px, ${cur.y - cur.h / 2}px)`;
      ringEl.style.width = `${cur.w}px`;
      ringEl.style.height = `${cur.h}px`;
      ringEl.style.borderRadius = `${cur.r}px`;
      ringEl.dataset.mode = mode;
      ringEl.classList.toggle('is-on', visible);
      if (labelEl) labelEl.style.transform = `translate(${mouse.x + 18}px, ${mouse.y + 18}px)`;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    if (ring) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-smart-cursor');
    };
  }, [ring, ruler]);

  return (
    <>
      {ruler && <div className="reading-ruler" ref={rulerRef} aria-hidden="true" />}
      {ring && (
        <>
          <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
          <div className="cursor-label" ref={labelRef} aria-hidden="true" />
        </>
      )}
    </>
  );
}
