import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/*
  Pan + zoom for any content element inside a container.
  - wheel: zooms at the cursor (inline mode needs ⌘/Ctrl, which is also what trackpad pinch sends)
  - drag: pans once zoomed in (always in free mode)
  - two-finger touch: pinch zoom
  - double click: zoom in at the point, or reset when already zoomed
*/
export function usePanZoom({ min = 1, max = 6, free = false, onModifierlessWheel } = {}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [t, setT] = useState({ x: 0, y: 0, s: 1 });
  const tRef = useRef(t);
  tRef.current = t;
  const home = useRef({ x: 0, y: 0, s: 1 });

  const localPoint = useCallback((clientX, clientY) => {
    const c = containerRef.current.getBoundingClientRect();
    const el = contentRef.current;
    return [clientX - c.left - (el?.offsetLeft || 0), clientY - c.top - (el?.offsetTop || 0)];
  }, []);

  const zoomAt = useCallback(
    (factor, px, py) => {
      setT((cur) => {
        const s = clamp(cur.s * factor, min, max);
        if (s === cur.s) return cur;
        if (px === undefined) {
          const c = containerRef.current;
          const el = contentRef.current;
          px = c.clientWidth / 2 - (el?.offsetLeft || 0);
          py = c.clientHeight / 2 - (el?.offsetTop || 0);
        }
        const k = s / cur.s;
        const next = { s, x: px - (px - cur.x) * k, y: py - (py - cur.y) * k };
        return !free && s === 1 ? { x: 0, y: 0, s: 1 } : next;
      });
    },
    [min, max, free]
  );

  const reset = useCallback(() => setT(home.current), []);
  const setHome = useCallback((h) => {
    home.current = h;
    setT(h);
  }, []);

  // Non-passive wheel listener so we can stop the page from scrolling while zooming.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      const wants = free || e.ctrlKey || e.metaKey;
      if (!wants) {
        onModifierlessWheel?.();
        return;
      }
      e.preventDefault();
      const [px, py] = localPoint(e.clientX, e.clientY);
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(Math.exp(-delta * (Math.abs(delta) < 40 ? 0.012 : 0.0022)), px, py);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [free, localPoint, zoomAt, onModifierlessWheel]);

  // Pointer pan + pinch.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const pts = new Map();
    let pinch = null;
    let dragging = false;

    const down = (e) => {
      if (e.button !== 0 || e.target.closest('button')) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) };
      } else if (free || tRef.current.s > 1) {
        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add('is-dragging');
      }
    };
    const move = (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2 && pinch) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        const [px, py] = localPoint((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        zoomAt(d / pinch.d, px, py);
        pinch.d = d;
        e.preventDefault();
      } else if (dragging) {
        const dx = e.clientX - prev[0];
        const dy = e.clientY - prev[1];
        setT((cur) => ({ ...cur, x: cur.x + dx, y: cur.y + dy }));
      }
    };
    const up = (e) => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (!pts.size) {
        dragging = false;
        el.classList.remove('is-dragging');
      }
    };
    const dbl = (e) => {
      if (e.target.closest('button')) return;
      if (tRef.current.s > home.current.s * 1.05) reset();
      else {
        const [px, py] = localPoint(e.clientX, e.clientY);
        zoomAt(2, px, py);
      }
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('dblclick', dbl);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('dblclick', dbl);
    };
  }, [free, localPoint, zoomAt, reset]);

  const style = { transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})`, transformOrigin: '0 0' };
  return { containerRef, contentRef, t, style, zoomAt, reset, setHome, zoomed: t.s > home.current.s * 1.01 || t.x !== home.current.x || t.y !== home.current.y };
}

const Svg = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export const ZoomIcons = {
  in: (s) => <Svg size={s} d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4M11 8v6M8 11h6" />,
  out: (s) => <Svg size={s} d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4M8 11h6" />,
  fit: (s) => <Svg size={s} d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
  expand: (s) => <Svg size={s} d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />,
  close: (s) => <Svg size={s} d="M6 6l12 12M18 6 6 18" />,
};

export function ZoomControls({ t, zoomAt, reset, onExpand, zoomed, className = '' }) {
  return (
    <div className={`zoom-controls ${className}`} role="toolbar" aria-label="Diagram zoom">
      <button onClick={() => zoomAt(1 / 1.3)} aria-label="Zoom out" title="Zoom out">
        {ZoomIcons.out(16)}
      </button>
      <button className="zc-pct mono" onClick={reset} title="Reset zoom" disabled={!zoomed}>
        {Math.round(t.s * 100)}%
      </button>
      <button onClick={() => zoomAt(1.3)} aria-label="Zoom in" title="Zoom in">
        {ZoomIcons.in(16)}
      </button>
      {onExpand && (
        <>
          <span className="zc-sep" />
          <button onClick={onExpand} aria-label="Open full screen" title="Full screen">
            {ZoomIcons.expand(16)}
          </button>
        </>
      )}
    </div>
  );
}
