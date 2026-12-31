import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CollapseIcon, ExpandIcon, PauseIcon, PlayIcon, ResetIcon } from '../Icons.jsx';
import { NODE_GLYPHS } from '../glyphs.jsx';

/*
  Animated step-by-step flow.

  <Walkthrough
    title="Cache-aside read"
    height={300}
    nodes={[{ id: 'app', label: 'App', sub: 'Node.js', x: 20, y: 50, kind: 'service' }, ...]}
    steps={[{ from: 'app', to: 'cache', label: 'GET user:42', detail: 'Plain text', tone: 'ok' }, ...]}
    groups={[{ label: 'VPC 10.0.0.0/16', x1: 30, y1: 8, x2: 95, y2: 92 }]}   // optional
  />

  x / y are percentages of the canvas. kind: user | client | edge | lb | service | worker | cache | db | queue | external
  A step with from === to is local work on that node.

  Optional step fields:
    phase: 'Write path'            starts a named phase (detail card, scrubber, step list)
    ms: 12                         hop latency; a running clock appears when any step has it
    state: { cache: 'user:42' }    tag shown under a node from this step on (null clears it)
  Optional node field: note (shown on hover)
*/

const W = 800;
const NW = 136;
const NH = 52;
const SPEEDS = [1, 1.5, 2];

const KIND = {
  user: { c: 'var(--ink)', tag: 'User' },
  client: { c: 'var(--ink)', tag: 'Client' },
  edge: { c: 'var(--blue)', tag: 'Edge' },
  lb: { c: 'var(--blue)', tag: 'Proxy / LB' },
  service: { c: 'var(--accent)', tag: 'Service' },
  worker: { c: 'var(--accent)', tag: 'Worker' },
  cache: { c: 'var(--red)', tag: 'Cache' },
  db: { c: 'var(--green)', tag: 'Database' },
  queue: { c: 'var(--yellow)', tag: 'Queue' },
  external: { c: 'var(--muted)', tag: 'External' },
};

const GLYPH = NODE_GLYPHS;

const fmtMs = (v) => (v >= 1000 ? `${+(v / 1000).toFixed(2)} s` : `${+v.toFixed(v < 10 ? 1 : 0)} ms`);

// Longer explanations stay on screen longer during autoplay.
const dwell = (s, speed) => Math.min(5600, Math.max(2400, 1600 + (s?.detail?.length || 0) * 22)) / speed;

function clip(cx, cy, tx, ty, pad = 2) {
  // Where the ray from the node centre toward (tx,ty) leaves the node box.
  const dx = tx - cx;
  const dy = ty - cy;
  if (!dx && !dy) return [cx, cy];
  const sx = dx ? (NW / 2 + pad) / Math.abs(dx) : Infinity;
  const sy = dy ? (NH / 2 + pad) / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return [cx + dx * s, cy + dy * s];
}

function Glyph({ kind, x, y, size = 14 }) {
  const s = size / 24;
  return (
    <path
      d={GLYPH[kind] || GLYPH.service}
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

function NodeNote({ x, y, text, fresh }) {
  const w = Math.min(NW + 30, text.length * 6.4 + 16);
  return (
    <g className={`wt-note ${fresh ? 'is-fresh' : ''}`}>
      <rect x={x - w / 2} y={y - 9} width={w} height="18" rx="9" />
      <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="middle">
        {text}
      </text>
    </g>
  );
}

function NodeShape({ n, x, y, state, pulse, note, noteFresh, noteAbove, onPick }) {
  const k = KIND[n.kind] || KIND.service;
  const left = x - NW / 2;
  const top = y - NH / 2;
  const round = n.kind === 'client' || n.kind === 'user' ? 26 : n.kind === 'lb' || n.kind === 'edge' ? 16 : 9;
  return (
    <g className={`wt-node is-${state}`} style={{ '--kc': k.c }} onClick={onPick}>
      <title>{`${n.label} (${k.tag})${n.note ? `: ${n.note}` : ''}. Click to jump to its next step.`}</title>
      {pulse && <rect key={pulse} x={left} y={top} width={NW} height={NH} rx={round} className="wt-pulse" />}
      <rect x={left} y={top} width={NW} height={NH} rx={round} className="wt-box" />
      {n.kind === 'db' && <path d={`M${left + 10} ${top + 9} h${NW - 20}`} className="wt-box-line" />}
      {n.kind === 'queue' &&
        [0.72, 0.8, 0.88].map((f) => <line key={f} x1={left + NW * f} x2={left + NW * f} y1={top + 12} y2={top + NH - 12} className="wt-box-line" />)}
      <g className="wt-badge">
        <circle cx={left + 6} cy={top + 6} r="11" />
        <g style={{ color: 'var(--surface)' }}>
          <Glyph kind={n.kind} x={left + 6} y={top + 6} size={13} />
        </g>
      </g>
      <text x={x} y={n.sub ? y - 4 : y + 1} className="wt-label" textAnchor="middle" dominantBaseline="middle">
        {n.label}
      </text>
      {n.sub && (
        <text x={x} y={y + 13} className="wt-sub" textAnchor="middle" dominantBaseline="middle">
          {n.sub}
        </text>
      )}
      {note && <NodeNote key={note} x={x} y={noteAbove ? top - 13 : top + NH + 13} text={note} fresh={noteFresh} />}
    </g>
  );
}

function Chip({ x, y, text, tone, strong }) {
  const w = Math.min(300, text.length * 6.75 + 20);
  return (
    <g className={`wt-chip ${strong ? 'is-strong' : ''} tone-${tone || 'none'}`}>
      <rect x={x - w / 2} y={y - 12} width={w} height="24" rx="12" />
      <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="middle">
        {text}
      </text>
    </g>
  );
}

export default function Walkthrough({ title = 'Step-by-step flow', nodes = [], steps = [], groups = [], height = 300, caption }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [fresh, setFresh] = useState(true);
  const [full, setFull] = useState(false);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const scrollRef = useRef(null);
  const H = height;
  const canFull = typeof document !== 'undefined' && document.fullscreenEnabled;

  // keep the current step visible inside the scrolling list (without moving the page)
  useEffect(() => {
    const list = listRef.current;
    const row = list?.querySelector(`[data-idx="${i}"]`);
    if (!showAll || !row) return;
    const top = row.offsetTop - list.offsetTop;
    if (top < list.scrollTop + 8 || top + row.offsetHeight > list.scrollTop + list.clientHeight - 8) {
      list.scrollTo({ top: top - list.clientHeight / 3, behavior: 'smooth' });
    }
  }, [i, showAll]);

  // stop autoplay when the walkthrough scrolls out of view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === rootRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const pos = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, [(n.x / 100) * W, (n.y / 100) * H]])), [nodes, H]);
  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

  const phases = useMemo(() => {
    let cur = null;
    return steps.map((s) => (cur = s.phase || cur));
  }, [steps]);
  const hasClock = steps.some((s) => typeof s.ms === 'number');
  const totalMs = hasClock ? steps.reduce((a, s) => a + (s.ms || 0), 0) : 0;
  const elapsed = hasClock ? steps.slice(0, i + 1).reduce((a, s) => a + (s.ms || 0), 0) : 0;

  const notes = useMemo(() => {
    const m = {};
    steps.slice(0, i + 1).forEach((s) => {
      Object.entries(s.state || {}).forEach(([id, v]) => {
        if (v == null || v === '') delete m[id];
        else m[id] = String(v);
      });
    });
    return m;
  }, [steps, i]);

  useEffect(() => {
    if (!playing) return undefined;
    if (i >= steps.length - 1) {
      setPlaying(false);
      return undefined;
    }
    const t = setTimeout(() => setI((v) => v + 1), dwell(steps[i], speed));
    return () => clearTimeout(t);
  }, [playing, i, steps, speed]);

  const go = useCallback(
    (n) => {
      setPlaying(false);
      setFresh(false);
      setI(Math.max(0, Math.min(steps.length - 1, n)));
    },
    [steps.length]
  );

  const jumpToNode = (id) => {
    for (let k = 1; k <= steps.length; k++) {
      const idx = (i + k) % steps.length;
      if (steps[idx].from === id || steps[idx].to === id) return go(idx);
    }
    return undefined;
  };

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else rootRef.current?.requestFullscreen?.().catch(() => {});
  };

  const onKey = (e) => {
    if (e.target.closest('button') && (e.key === ' ' || e.key === 'Enter')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(i + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(i - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(steps.length - 1);
    } else if (e.key === ' ') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'f' && canFull) {
      toggleFull();
    }
  };

  const togglePlay = () => {
    setFresh(false);
    if (i >= steps.length - 1) setI(0);
    setPlaying((p) => !p);
  };

  const step = steps[i];
  const active = new Set(step ? [step.from, step.to] : []);
  const touched = new Set(steps.slice(0, i + 1).flatMap((s) => [s.from, s.to]));

  const geometry = (s) => {
    const a = pos[s.from];
    const b = pos[s.to];
    if (!a || !b) return null;
    if (s.from === s.to) return { self: true, x: a[0], y: a[1] };
    // Curve request and reply to opposite sides so they never sit on top of each other.
    const [lo, hi] = s.from < s.to ? [a, b] : [b, a];
    const dx = hi[0] - lo[0];
    const dy = hi[1] - lo[1];
    const len = Math.hypot(dx, dy) || 1;
    const dir = s.from < s.to ? 1 : -1;
    const bend = Math.min(46, Math.max(16, len * 0.13)) * dir;
    const cx = (a[0] + b[0]) / 2 + (-dy / len) * bend;
    const cy = (a[1] + b[1]) / 2 + (dx / len) * bend;
    const [x1, y1] = clip(a[0], a[1], cx, cy);
    const [x2, y2] = clip(b[0], b[1], cx, cy, 6);
    const mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
    const my = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
    return { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, mx, my };
  };

  const g = step && geometry(step);
  const dur = `${1.5 / speed}s`;
  const focusX = g ? (g.self ? g.x : g.mx) : null;

  // On narrow screens the canvas scrolls sideways; keep the active hop in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || focusX == null || el.scrollWidth <= el.clientWidth + 4) return;
    const px = ((focusX + 16) / (W + 32)) * el.scrollWidth;
    el.scrollTo({ left: px - el.clientWidth / 2, behavior: 'smooth' });
  }, [focusX]);

  return (
    <figure
      className={`walkthrough ${playing ? 'is-playing' : ''} ${full ? 'is-full' : ''}`}
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKey}
      aria-label={`${title}. Use left and right arrow keys to step.`}
    >
      <header className="wt-head">
        <div className="wt-titles">
          <span className="widget-kicker">
            Walkthrough · {steps.length} steps{hasClock ? ` · ${fmtMs(totalMs)} end to end` : ''}
          </span>
          <h4 className="widget-title">{title}</h4>
        </div>
        <div className="wt-controls">
          <button className="btn btn-sm btn-ghost" onClick={() => go(0)} aria-label="Restart" title="Restart">
            <ResetIcon width={14} height={14} />
          </button>
          <button className="btn btn-sm" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous step" title="Previous (←)">
            <ArrowLeft width={14} height={14} />
          </button>
          <button className={`btn btn-sm btn-primary wt-play ${fresh ? 'is-fresh' : ''}`} onClick={togglePlay} title="Play / pause (space)">
            {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
            {playing ? 'Pause' : i >= steps.length - 1 ? 'Replay' : i === 0 ? 'Play' : 'Resume'}
          </button>
          <button className="btn btn-sm" onClick={() => go(i + 1)} disabled={i >= steps.length - 1} aria-label="Next step" title="Next (→)">
            <ArrowRight width={14} height={14} />
          </button>
          <button className="btn btn-sm btn-ghost wt-speed" onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])} title="Playback speed">
            {speed}×
          </button>
          {canFull && (
            <button className="btn btn-sm btn-ghost" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'} title="Full screen (f)">
              {full ? <CollapseIcon width={14} height={14} /> : <ExpandIcon width={14} height={14} />}
            </button>
          )}
        </div>
      </header>

      <div className="wt-canvas">
        <div className="wt-scroll" ref={scrollRef}>
        <svg viewBox={`-16 -16 ${W + 32} ${H + 32}`} role="img" aria-label={title}>
          <defs>
            <marker id="wt-head-past" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9 z" className="wt-arrowhead" />
            </marker>
            {['none', 'ok', 'warn', 'bad'].map((t) => (
              <marker key={t} id={`wt-head-${t}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 1 L9 5 L0 9 z" className={`wt-arrowhead-active tone-${t}`} />
              </marker>
            ))}
          </defs>

          {groups.map((gr, gi) => {
            const x1 = (gr.x1 / 100) * W;
            const y1 = (gr.y1 / 100) * H;
            const x2 = (gr.x2 / 100) * W;
            const y2 = (gr.y2 / 100) * H;
            return (
              <g key={gi} className="wt-group">
                <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx="14" />
                <text x={x1 + 12} y={y1 + 16}>{gr.label}</text>
              </g>
            );
          })}

          {steps.slice(0, i).map((s, idx) => {
            const pg = geometry(s);
            if (!pg || pg.self) return null;
            return (
              <g key={`p${idx}`} className="wt-past">
                <path d={pg.d} className="wt-edge" markerEnd="url(#wt-head-past)" />
                <g className="wt-num" onClick={() => go(idx)}>
                  <circle cx={pg.mx} cy={pg.my} r="9" />
                  <text x={pg.mx} y={pg.my + 0.5} textAnchor="middle" dominantBaseline="middle">
                    {idx + 1}
                  </text>
                </g>
              </g>
            );
          })}

          {nodes.map((n) => (
            <NodeShape
              key={n.id}
              n={n}
              x={pos[n.id][0]}
              y={pos[n.id][1]}
              state={active.has(n.id) ? 'active' : touched.has(n.id) ? 'touched' : 'idle'}
              pulse={step && step.to === n.id ? `${i}-${n.id}` : null}
              note={notes[n.id]}
              noteFresh={!!step?.state && n.id in step.state}
              noteAbove={n.y > 78}
              onPick={() => jumpToNode(n.id)}
            />
          ))}

          {g && !g.self && (
            <g key={`a${i}-${speed}`} className={`wt-current tone-${step.tone || 'none'}`}>
              <path d={g.d} className="wt-edge-glow" />
              <path d={g.d} className="wt-edge is-active" pathLength="1" markerEnd={`url(#wt-head-${step.tone || 'none'})`} />
              {[
                [3, 'wt-trail is-2', 0.12],
                [4.5, 'wt-trail', 0.06],
                [6.5, 'wt-packet', 0],
              ].map(([r, cls, lag]) => (
                <circle key={cls} r={r} className={cls}>
                  <animateMotion
                    dur={dur}
                    begin={`${0.35 + lag}s`}
                    repeatCount="indefinite"
                    path={g.d}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="spline"
                    keySplines="0.4 0 0.2 1"
                  />
                </circle>
              ))}
              <Chip x={g.mx} y={g.my} text={step.label} tone={step.tone} strong />
            </g>
          )}
          {g && g.self && (
            <g key={`s${i}`} className={`wt-current tone-${step.tone || 'none'}`}>
              <circle cx={g.x} cy={g.y} r={NW / 2 + 4} className="wt-self-ring" />
              <Chip x={g.x} y={g.y - NH / 2 - 22} text={step.label} tone={step.tone} strong />
            </g>
          )}
        </svg>
        </div>
        {playing && i < steps.length - 1 && (
          <span className="wt-timer" key={`${i}-${speed}`} style={{ animationDuration: `${dwell(step, speed)}ms` }} aria-hidden="true" />
        )}
      </div>

      {step && (
        <div className={`wt-detail tone-${step.tone || 'none'}`} aria-live="polite" key={i}>
          <div className="wt-step">
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <small className="mono">of {steps.length}</small>
          </div>
          <div className="wt-detail-body">
            {phases[i] && <span className="wt-phase">{phases[i]}</span>}
            <div className="wt-route">
              <span className="wt-route-node" style={{ '--kc': (KIND[byId[step.from]?.kind] || KIND.service).c }}>
                {byId[step.from]?.label || step.from}
              </span>
              {step.from !== step.to && (
                <>
                  <span className="wt-route-arrow" aria-hidden="true">→</span>
                  <span className="wt-route-node" style={{ '--kc': (KIND[byId[step.to]?.kind] || KIND.service).c }}>
                    {byId[step.to]?.label || step.to}
                  </span>
                </>
              )}
              <span className="wt-tags">
                {hasClock && (
                  <span className="wt-clock mono" title="Hop latency · elapsed time">
                    {step.ms ? `+${fmtMs(step.ms)} · ` : ''}t = {fmtMs(elapsed)}
                  </span>
                )}
                {step.tone && <span className={`wt-tone tone-${step.tone}`}>{step.tone === 'ok' ? 'success' : step.tone === 'bad' ? 'failure' : 'caution'}</span>}
              </span>
            </div>
            <code className="wt-msg">{step.label}</code>
            {step.detail && <p>{step.detail}</p>}
            {step.state && (
              <div className="wt-changes">
                {Object.entries(step.state).map(([id, v]) => (
                  <span key={id} className={v == null || v === '' ? 'is-cleared' : ''}>
                    <b>{byId[id]?.label || id}</b> {v == null || v === '' ? 'cleared' : String(v)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="wt-scrub" role="tablist" aria-label="Steps">
        {steps.map((s, idx) => (
          <button
            key={idx}
            role="tab"
            aria-selected={idx === i}
            title={`${idx + 1}. ${s.phase ? `${s.phase}: ` : ''}${s.label}`}
            className={`${idx === i ? 'is-on' : idx < i ? 'is-past' : ''} tone-${s.tone || 'none'} ${s.phase && idx > 0 ? 'is-phase-start' : ''}`}
            onClick={() => go(idx)}
          >
            <span>{idx + 1}</span>
          </button>
        ))}
        <button className="wt-all-toggle" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
          {showAll ? 'Hide steps' : 'All steps'}
        </button>
      </div>

      <div className={`wt-list-wrap ${showAll ? 'is-open' : ''}`} aria-hidden={!showAll}>
      <div className="wt-list-clip">
      <ol className="wt-list" ref={listRef}>
        {steps.map((s, idx) => {
          const from = byId[s.from]?.label || s.from;
          const to = byId[s.to]?.label || s.to;
          const row = (
            <li key={idx} data-idx={idx} className={`${idx === i ? 'is-on' : ''} tone-${s.tone || 'none'}`}>
              <button onClick={() => go(idx)} tabIndex={showAll ? 0 : -1}>
                <span className="wt-list-num mono">{idx + 1}</span>
                <span className="wt-list-main">
                  <span className="wt-list-route">{s.from === s.to ? from : `${from} → ${to}`}</span>
                  <code>{s.label}</code>
                  {s.detail && <span className="wt-list-detail">{s.detail}</span>}
                </span>
              </button>
            </li>
          );
          return s.phase
            ? [<li key={`ph${idx}`} className="wt-list-phase" aria-hidden="true">{s.phase}</li>, row]
            : row;
        })}
      </ol>
      </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
