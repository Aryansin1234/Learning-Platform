import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FONTS, SIZE_MAX, SIZE_MIN, currentReading, fontById, patchReading, preloadFonts, stepSize, useReading } from '../lib/reading.js';
import { useProgress, useStored, useTheme } from '../lib/store.js';
import { topicHref, topics } from '../lib/catalog.js';

/*
  The cursor dial. Right-click anywhere (Shift + right-click keeps the browser menu),
  press "." or long-press on touch, and a radial menu opens under the pointer.
  Move toward a slice and click. Scroll while it is open to turn text size up or down.
  The last slice adapts to what was under the pointer: a diagram, a walkthrough or the topic.
*/

const R1 = 128;
const R0 = 50;
const RG = R1 + 24; // size gauge radius
const G0 = (-70 * Math.PI) / 180;
const G1 = (70 * Math.PI) / 180;
const PAD = 64;
const GAP = 0.035;
const TAU = Math.PI * 2;

const P = {
  plus: 'M5 19 10 5l5 14M6.8 14h6.4M18 7v6M15 10h6',
  minus: 'M5 19 10 5l5 14M6.8 14h6.4M15 10h6',
  font: 'M5 20 11 4h2l6 16M7.5 14h9',
  theme: 'M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z',
  ruler: 'M3 9h18v6H3zM7 9v3M11 9v3M15 9v3M19 9v3',
  focus: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  expand: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  play: 'M7 4.5v15l12-7.5z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  up: 'M12 19V5M6 11l6-6 6 6',
  spacing: 'M8 6h12M8 12h12M8 18h12M4 4v16',
  back: 'M15 6l-6 6 6 6',
};

const THEMES = [
  { value: 'light', label: 'Paper', bg: '#f5f2ea', fg: '#131a2a' },
  { value: 'sepia', label: 'Sepia', bg: '#f1e7d2', fg: '#2a1f15' },
  { value: 'dark', label: 'Night', bg: '#0a1120', fg: '#e9eef8' },
];

function sector(a0, a1, r0 = R0, r1 = R1) {
  const pt = (r, a) => [Math.sin(a) * r, -Math.cos(a) * r];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(r1, a0);
  const [x1, y1] = pt(r1, a1);
  const [x2, y2] = pt(r0, a1);
  const [x3, y3] = pt(r0, a0);
  return `M${x0} ${y0} A${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}

function arc(r, a0, a1) {
  const pt = (a) => [Math.sin(a) * r, -Math.cos(a) * r];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`;
}
const sizeAngle = (size) => G0 + ((size - SIZE_MIN) / (SIZE_MAX - SIZE_MIN)) * (G1 - G0);
const pol = (r, a) => [Math.sin(a) * r, -Math.cos(a) * r];

function Glyph({ d, x, y, size = 18 }) {
  const s = size / 24;
  return (
    <path d={d} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  );
}

function contextAt(el, pathname) {
  const diagram = el?.closest?.('.diagram');
  if (diagram?.querySelector('[aria-label="Open full screen"]')) return { kind: 'diagram', el: diagram };
  const wt = el?.closest?.('.walkthrough');
  if (wt) return { kind: 'walkthrough', el: wt };
  const topic = topics.find((t) => topicHref(t) === pathname);
  if (topic) return { kind: 'topic', topic };
  return { kind: 'top' };
}

export default function Dial({ onSearch }) {
  const [state, setState] = useState(null); // { x, y, ctx }
  const [ring, setRing] = useState('main');
  const [hover, setHover] = useState(-1);
  const [flash, setFlash] = useState('');
  const dragRef = useRef(false);
  const [reading] = useReading();
  const [theme, setTheme] = useTheme();
  const { isDone, toggle } = useProgress();
  const location = useLocation();
  const pointer = useRef({ x: innerWidth / 2, y: innerHeight / 2, el: null });
  const [tipSeen, setTipSeen] = useStored('dial-tip', false);
  const [tip, setTip] = useState(false);

  const open = useCallback(
    (x, y, el) => {
      const m = RG + PAD - 20;
      preloadFonts();
      setRing('main');
      setHover(-1);
      setFlash('');
      setState({ x: Math.min(innerWidth - m, Math.max(m, x)), y: Math.min(innerHeight - m, Math.max(m + 40, y)), ctx: contextAt(el, location.pathname) });
      setTip(false);
      if (!tipSeen) setTipSeen(true);
    },
    [location.pathname, tipSeen, setTipSeen]
  );
  const close = useCallback(() => setState(null), []);

  // Triggers: right-click, ".", long-press.
  useEffect(() => {
    const onMove = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY, el: e.target };
    };
    const onContext = (e) => {
      if (e.shiftKey || !currentReading().dialClick) return;
      const t = e.target;
      // Leave the browser menu where it is genuinely useful.
      if (t.closest('a[href], img, video, audio, pre, code, input, textarea, select, [contenteditable="true"], .zoom-overlay, .search-modal, .dial-layer')) return;
      if (String(window.getSelection?.() || '').trim()) return;
      e.preventDefault();
      open(e.clientX, e.clientY, t);
    };
    const onKey = (e) => {
      if (e.key !== '.' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
      if (document.querySelector('.search-modal, .zoom-overlay')) return;
      e.preventDefault();
      const p = pointer.current;
      open(p.x, p.y, p.el);
    };
    let press = null;
    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const target = e.target;
      press = setTimeout(() => {
        if (target.closest?.('a, button, input, textarea')) return;
        open(t.clientX, t.clientY, target);
      }, 550);
    };
    const cancel = () => clearTimeout(press);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('contextmenu', onContext);
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', cancel, { passive: true });
    window.addEventListener('touchend', cancel);
    const openFromButton = (e) => open(e.detail.x, e.detail.y, null);
    window.addEventListener('sn:open-dial', openFromButton);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('contextmenu', onContext);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', cancel);
      window.removeEventListener('touchend', cancel);
      window.removeEventListener('sn:open-dial', openFromButton);
    };
  }, [open]);

  // One-time hint so people discover the dial.
  useEffect(() => {
    if (tipSeen || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const t = setTimeout(() => setTip(true), 3500);
    return () => clearTimeout(t);
  }, [tipSeen]);

  const ctxItem = useMemo(() => {
    const ctx = state?.ctx;
    if (!ctx) return null;
    if (ctx.kind === 'diagram') return { id: 'ctx', icon: P.expand, label: 'Full screen', run: () => ctx.el.querySelector('[aria-label="Open full screen"]')?.click() };
    if (ctx.kind === 'walkthrough') return { id: 'ctx', icon: P.play, label: 'Play flow', run: () => ctx.el.querySelector('.wt-play')?.click() };
    if (ctx.kind === 'topic') {
      const done = isDone(ctx.topic.key);
      return { id: 'ctx', icon: P.check, label: done ? 'Completed' : 'Mark done', on: done, stay: true, run: () => toggle(ctx.topic.key) };
    }
    return { id: 'ctx', icon: P.up, label: 'To top', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) };
  }, [state, isDone, toggle]);

  const items = useMemo(() => {
    if (ring === 'font')
      return FONTS.map((f) => ({ id: f.id, sample: f.stack, label: f.label, on: reading.font === f.id, stay: true, run: () => patchReading({ font: f.id }) }));
    if (ring === 'theme') return THEMES.map((t) => ({ id: t.value, swatch: t, label: t.label, on: theme === t.value, stay: true, run: () => setTheme(t.value) }));
    if (ring === 'spacing')
      return [
        ['compact', 'Tight'],
        ['comfortable', 'Normal'],
        ['airy', 'Airy'],
      ].map(([v, l]) => ({ id: v, icon: P.spacing, label: l, on: reading.leading === v, stay: true, run: () => patchReading({ leading: v }) }));
    return [
      { id: 'plus', icon: P.plus, label: 'Bigger', stay: true, disabled: reading.size >= SIZE_MAX, run: () => stepSize(1) },
      { id: 'font', icon: P.font, label: 'Font', sub: 'font' },
      { id: 'theme', icon: P.theme, label: 'Theme', sub: 'theme' },
      { id: 'ruler', icon: P.ruler, label: 'Ruler', on: reading.ruler, stay: true, run: () => patchReading({ ruler: !currentReading().ruler }) },
      ctxItem,
      { id: 'focus', icon: P.focus, label: 'Focus', on: reading.focus, stay: true, run: () => patchReading({ focus: !currentReading().focus }) },
      { id: 'search', icon: P.search, label: 'Search', run: () => onSearch() },
      { id: 'spacing', icon: P.spacing, label: 'Spacing', sub: 'spacing' },
      { id: 'minus', icon: P.minus, label: 'Smaller', stay: true, disabled: reading.size <= SIZE_MIN, run: () => stepSize(-1) },
    ].filter(Boolean);
  }, [ring, reading, theme, setTheme, ctxItem, onSearch]);

  const n = items.length;
  const step = TAU / n;

  const choose = useCallback(
    (i) => {
      const it = items[i];
      if (!it || it.disabled) return;
      if (it.sub) {
        setRing(it.sub);
        setHover(-1);
        return;
      }
      it.run();
      if (it.stay) {
        setFlash(it.id);
        setTimeout(() => setFlash(''), 260);
      } else close();
    },
    [items, close]
  );

  // Turn the knob the short way round, so neighbouring slices never trigger a full spin.
  const knobRef = useRef(0);
  const knobDeg = useMemo(() => {
    const target = hover >= 0 ? hover * step * (180 / Math.PI) : Math.round(knobRef.current / 360) * 360;
    const delta = ((((target - knobRef.current) % 360) + 540) % 360) - 180;
    knobRef.current += delta;
    return knobRef.current;
  }, [hover, step]);

  // Direction-based hover: anything past the inner disc picks the slice in that direction.
  const angleAt = (e) => {
    const dx = e.clientX - state.x;
    const dy = e.clientY - state.y;
    return { d: Math.hypot(dx, dy), a: Math.atan2(dx, -dy) };
  };
  const sizeFromAngle = (a) => {
    const t = Math.min(1, Math.max(0, (a - G0) / (G1 - G0)));
    return Math.round(SIZE_MIN + t * (SIZE_MAX - SIZE_MIN));
  };
  const onMove = (e) => {
    if (!state) return;
    const { d, a } = angleAt(e);
    if (dragRef.current) {
      const size = sizeFromAngle(a);
      if (size !== currentReading().size) {
        patchReading({ size });
        navigator.vibrate?.(4);
      }
      return;
    }
    if (d < R0 || d > R1 + 12) return setHover(-1);
    const aa = (a + TAU) % TAU;
    setHover(Math.floor((aa + step / 2) / step) % n);
  };

  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (ring !== 'main') setRing('main');
        else close();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setHover((h) => (h + 1 + n) % n);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setHover((h) => (h - 1 + n) % n);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (hover >= 0) choose(hover);
      }
    };
    const onWheel = (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 4) return;
      stepSize(e.deltaY < 0 ? 1 : -1);
      setFlash('plus');
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('wheel', onWheel);
    };
  }, [state, ring, n, hover, choose, close]);

  const font = fontById(reading.font);
  const hovered = items[hover];
  const centerTitle = hovered ? hovered.label : ring === 'main' ? `${reading.size}px` : 'Back';
  const centerSub = hovered
    ? hovered.sub
      ? 'Open'
      : hovered.on
        ? 'On'
        : hovered.id === 'plus' || hovered.id === 'minus'
          ? `${reading.size}px`
          : ''
    : ring === 'main'
      ? `${font.label}`
      : ring === 'font'
        ? font.label
        : '';

  return (
    <>
      {tip && !state && (
        <div className="dial-tip" role="dialog" aria-label="Quick settings dial">
          <button className="dt-close" onClick={() => setTip(false)} aria-label="Dismiss">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <div className="dt-art" aria-hidden="true">
            <svg width="64" height="64" viewBox="-32 -32 64 64">
              <g className="dt-spin">
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <path key={k} d={sector(k * (TAU / 6) + 0.09, (k + 1) * (TAU / 6) - 0.09, 13, 29)} className={k === 0 ? 'is-lit' : ''} />
                ))}
              </g>
              <circle r="10" className="dt-knob" />
            </svg>
          </div>
          <div className="dt-body">
            <b className="dt-title">Meet the quick dial</b>
            <p className="dt-sub">Text size, fonts, theme and focus mode, right where your cursor is.</p>
            <ul className="dt-keys">
              <li>
                <span className="dt-combo">
                  <kbd>Right-click</kbd>
                  <em>or</em>
                  <kbd>.</kbd>
                </span>
                <span>Open the dial</span>
              </li>
              <li>
                <span className="dt-combo">
                  <kbd>Shift</kbd>
                  <em>+</em>
                  <kbd>Right-click</kbd>
                </span>
                <span>Browser menu</span>
              </li>
            </ul>
            <div className="dt-actions">
              <button
                className="btn btn-accent dt-try"
                onClick={() => {
                  setTip(false);
                  open(innerWidth / 2, innerHeight / 2, document.body);
                }}
              >
                Try it now
              </button>
              <button className="btn" onClick={() => setTip(false)}>
                Got it
              </button>
              <button
                className="link-btn muted dt-off"
                onClick={() => {
                  patchReading({ dialClick: false });
                  setTip(false);
                }}
              >
                Keep the browser menu on right-click
              </button>
            </div>
          </div>
        </div>
      )}

      {state && (
        <div
          className="dial-layer"
          onPointerMove={onMove}
          onPointerDown={(e) => {
            const { d, a } = angleAt(e);
            if (d > R1 + 12 && d < RG + 26 && a >= G0 - 0.1 && a <= G1 + 0.1) {
              dragRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              patchReading({ size: sizeFromAngle(a) });
              return;
            }
            if (d > RG + 40) close();
          }}
          onPointerUp={() => {
            dragRef.current = false;
          }}
          onContextMenu={() => {
            // A second right-click closes the dial and lets the browser menu open.
            close();
          }}
        >
          <div className="dial" style={{ left: state.x, top: state.y }} role="menu" aria-label="Quick settings dial">
            <svg width={(RG + PAD) * 2} height={(RG + PAD) * 2} viewBox={`${-RG - PAD} ${-RG - PAD} ${(RG + PAD) * 2} ${(RG + PAD) * 2}`}>
              <defs>
                <radialGradient id="dial-knob" cx="40%" cy="30%" r="80%">
                  <stop offset="0%" stopColor="var(--ink-2)" />
                  <stop offset="100%" stopColor="var(--ink)" />
                </radialGradient>
              </defs>
              <circle r={RG + 18} className="dial-halo" />
              <circle r={R1 + 8} className="dial-plate" />

              {/* text-size gauge on the bezel, drag it */}
              <g className="dial-gauge">
                <path d={arc(RG, G0, G1)} className="dg-track" />
                <path d={arc(RG, G0, sizeAngle(reading.size))} className="dg-fill" />
                {Array.from({ length: (SIZE_MAX - SIZE_MIN) * 2 + 1 }, (_, k) => {
                  const v = SIZE_MIN + k / 2;
                  const ang = sizeAngle(v);
                  const major = Number.isInteger(v);
                  const [x0, y0] = pol(RG - (major ? 10 : 7), ang);
                  const [x1, y1] = pol(RG - 4, ang);
                  return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} className={`dg-tick ${major ? 'is-major' : ''} ${v <= reading.size ? 'is-lit' : ''}`} />;
                })}
                {(() => {
                  const [x, y] = pol(RG, sizeAngle(reading.size));
                  const [lx, ly] = pol(RG + 22, sizeAngle(reading.size));
                  return (
                    <g>
                      <circle cx={x} cy={y} r="7" className="dg-knob" />
                      <text x={lx} y={ly + 4} textAnchor="middle" className="dg-value">
                        {reading.size}
                      </text>
                    </g>
                  );
                })()}
                {[SIZE_MIN, SIZE_MAX].map((v) => {
                  const [x, y] = pol(RG + 6, sizeAngle(v) + (v === SIZE_MIN ? -0.2 : 0.2));
                  return (
                    <text key={v} x={x} y={y + 4} textAnchor="middle" className={`dg-end ${v === SIZE_MIN ? 'sm' : 'lg'}`}>
                      A
                    </text>
                  );
                })}
              </g>

              <g className="dial-slices" key={ring}>
                {items.map((it, i) => {
                  const a0 = i * step - step / 2 + GAP;
                  const a1 = (i + 1) * step - step / 2 - GAP;
                  const mid = i * step;
                  const rm = (R0 + R1) / 2 + 4;
                  const [cx, cy] = pol(rm, mid);
                  const [ox, oy] = pol(hover === i ? 7 : 0, mid);
                  return (
                    <g
                      key={it.id}
                      role="menuitem"
                      aria-label={it.label}
                      className={`dial-slice ${hover === i ? 'is-hover' : ''} ${it.on ? 'is-on' : ''} ${it.disabled ? 'is-disabled' : ''} ${flash === it.id ? 'is-flash' : ''}`}
                      style={{ '--i': i, transform: `translate(${ox}px, ${oy}px)` }}
                      onClick={() => choose(i)}
                    >
                      <path
                        d={sector(a0, a1, R0 + 5, R1)}
                        className="dial-sector"
                        style={it.swatch ? { fill: it.swatch.bg, stroke: hover === i ? 'var(--accent)' : 'var(--line-strong)' } : undefined}
                      />
                      {it.swatch ? (
                        <>
                          <text x={cx} y={cy - 2} textAnchor="middle" fill={it.swatch.fg} className="dial-swatch-text">
                            Aa
                          </text>
                          <text x={cx} y={cy + 15} textAnchor="middle" fill={it.swatch.fg} className="dial-label" style={{ opacity: 0.75 }}>
                            {it.label}
                          </text>
                        </>
                      ) : it.sample ? (
                        <text x={cx} y={cy + 7} textAnchor="middle" className="dial-sample" style={{ fontFamily: it.sample }}>
                          Ag
                        </text>
                      ) : (
                        <>
                          <Glyph d={it.icon} x={cx} y={cy - 7} size={19} />
                          <text x={cx} y={cy + 17} textAnchor="middle" className="dial-label">
                            {it.label}
                          </text>
                        </>
                      )}
                      {it.on && <circle cx={pol(R1 - 10, mid)[0]} cy={pol(R1 - 10, mid)[1]} r="3" className="dial-on-dot" />}
                      {it.sub && <path d={sector(a0 + 0.05, a1 - 0.05, R1 - 5, R1 - 2)} className="dial-sub-mark" />}
                    </g>
                  );
                })}
              </g>

              <g className={`dial-center ${ring !== 'main' ? 'is-back' : ''}`} onClick={() => (ring !== 'main' ? setRing('main') : close())} role="button" aria-label={ring !== 'main' ? 'Back' : 'Close dial'}>
                <circle r={R0 - 1} className="dc-knob" />
                <g className="dc-ticks" style={{ transform: `rotate(${knobDeg}deg)` }}>
                  {Array.from({ length: 24 }, (_, k) => {
                    const ang = (k / 24) * TAU;
                    const [x0, y0] = pol(R0 - 7, ang);
                    const [x1, y1] = pol(R0 - (k === 0 ? 14 : 10), ang);
                    return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} className={k === 0 ? 'is-index' : ''} />;
                  })}
                </g>
                {hovered?.sample ? (
                  <>
                    <text y={8} textAnchor="middle" className="dc-preview" style={{ fontFamily: hovered.sample }}>
                      Ag
                    </text>
                    <text y={26} textAnchor="middle" className="dc-sub">
                      {hovered.label.split(' ')[0]}
                    </text>
                  </>
                ) : hovered ? (
                  <>
                    <text y={centerSub ? 0 : 5} textAnchor="middle" className="dc-title">
                      {centerTitle}
                    </text>
                    {centerSub && (
                      <text y={15} textAnchor="middle" className="dc-sub">
                        {centerSub}
                      </text>
                    )}
                  </>
                ) : ring !== 'main' ? (
                  <>
                    <Glyph d={P.back} x={0} y={-8} size={16} />
                    <text y={14} textAnchor="middle" className="dc-sub">
                      back
                    </text>
                  </>
                ) : (
                  <>
                    <text y={6} textAnchor="middle" className="dc-preview" style={{ fontFamily: font.stack, fontSize: Math.min(30, reading.size + 6) }}>
                      Aa
                    </text>
                    <text y={26} textAnchor="middle" className="dc-sub">
                      {font.label.split(' ')[0]}
                    </text>
                  </>
                )}
              </g>
              {/* pointer on the knob rim: turns with the knob toward whatever you point at */}
              <g className={`dial-needle ${hover >= 0 ? 'is-on' : ''}`} style={{ transform: `rotate(${knobDeg}deg)` }}>
                <path d={`M-7 ${-R0 + 2} L0 ${-R0 - 9} L7 ${-R0 + 2} Z`} />
              </g>
            </svg>
            <div className="dial-help">
              {ring === 'main' ? 'Drag the ring or scroll to resize · right-click again for the browser menu' : `Choose a ${ring} · esc to go back`}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
