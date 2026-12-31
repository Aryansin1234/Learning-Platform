import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '../../lib/store.js';
import { ZoomControls, ZoomIcons, usePanZoom } from '../ZoomPan.jsx';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

let mermaidPromise;
const loadMermaid = () => (mermaidPromise ||= import('mermaid').then((m) => m.default));

const palettes = {
  light: {
    background: '#fffdf8',
    primaryColor: '#fffdf8',
    primaryTextColor: '#1c1b19',
    primaryBorderColor: '#3a3833',
    secondaryColor: '#fde9dd',
    secondaryBorderColor: '#d9541a',
    secondaryTextColor: '#1c1b19',
    tertiaryColor: '#e8eff8',
    tertiaryBorderColor: '#2f6db5',
    tertiaryTextColor: '#1c1b19',
    lineColor: '#6b675f',
    textColor: '#1c1b19',
    mainBkg: '#fffdf8',
    clusterBkg: '#f4f1ea',
    clusterBorder: '#cfc8b9',
    edgeLabelBackground: '#f6f4ef',
    noteBkgColor: '#fff4d6',
    noteBorderColor: '#c9a227',
    actorBkg: '#fffdf8',
    actorBorder: '#3a3833',
    signalColor: '#3a3833',
    labelBoxBkgColor: '#fde9dd',
    activationBkgColor: '#fde9dd',
  },
  dark: {
    background: '#1b1a17',
    primaryColor: '#24221e',
    primaryTextColor: '#ece8df',
    primaryBorderColor: '#8c877c',
    secondaryColor: '#3a2418',
    secondaryBorderColor: '#ff8a4c',
    secondaryTextColor: '#ece8df',
    tertiaryColor: '#1b2a3d',
    tertiaryBorderColor: '#74a9e8',
    tertiaryTextColor: '#ece8df',
    lineColor: '#9a958a',
    textColor: '#ece8df',
    mainBkg: '#24221e',
    clusterBkg: '#201f1b',
    clusterBorder: '#3b3933',
    edgeLabelBackground: '#1b1a17',
    noteBkgColor: '#3a3320',
    noteBorderColor: '#c9a227',
    noteTextColor: '#ece8df',
    actorBkg: '#24221e',
    actorBorder: '#8c877c',
    actorTextColor: '#ece8df',
    signalColor: '#c8c3b8',
    signalTextColor: '#ece8df',
    labelBoxBkgColor: '#3a2418',
    labelTextColor: '#ece8df',
    activationBkgColor: '#3a2418',
  },
};

// Light/sepia/dark palettes are read from the live CSS variables so diagrams match any theme.
function paletteFromCss(theme) {
  const cs = getComputedStyle(document.documentElement);
  const v = (name) => cs.getPropertyValue(name).trim();
  const base = palettes[theme === 'dark' ? 'dark' : 'light'];
  return {
    ...base,
    background: v('--surface'),
    primaryColor: v('--surface'),
    mainBkg: v('--surface'),
    actorBkg: v('--surface'),
    primaryTextColor: v('--ink'),
    textColor: v('--ink'),
    lineColor: v('--muted'),
    primaryBorderColor: v('--ink-2'),
    actorBorder: v('--ink-2'),
    secondaryColor: v('--accent-soft'),
    secondaryBorderColor: v('--accent'),
    tertiaryColor: v('--blue-soft'),
    tertiaryBorderColor: v('--blue'),
    clusterBkg: v('--surface-2'),
    clusterBorder: v('--line-strong'),
    edgeLabelBackground: v('--bg'),
    labelBoxBkgColor: v('--accent-soft'),
    activationBkgColor: v('--accent-soft'),
  };
}

const THEME_CSS = `
  .node rect, .node polygon, .node circle, .node ellipse, .node path { stroke-width: 1.4px; filter: drop-shadow(0 1px 1.5px rgba(0,0,0,.08)); }
  .node rect { rx: 10px; ry: 10px; }
  .node polygon { fill: var(--yellow-soft) !important; stroke: var(--yellow) !important; }
  .node path { fill: var(--green-soft); stroke: var(--green); }
  .node circle { fill: var(--accent-soft); stroke: var(--accent); }
  .cluster rect { rx: 14px; ry: 14px; stroke-dasharray: 5 4; stroke-width: 1.2px; }
  .cluster-label, .cluster .nodeLabel { font-weight: 600; }
  .nodeLabel, .label { font-weight: 500; }
  .flowchart-link, .edgePath path { stroke-width: 1.6px; }
  .edgeLabel { background: transparent !important; }
  .edgeLabel p { margin: 0; background: var(--surface) !important; border: 1px solid var(--line); border-radius: 6px; padding: 1px 6px; font-size: 13px; color: var(--ink-2); }
  .edgeLabel span.edgeLabel { background: transparent !important; }
  .labelBkg { background: transparent !important; }
  rect.actor { rx: 10px; ry: 10px; fill: var(--blue-soft) !important; stroke: var(--blue) !important; stroke-width: 1.4px; }
  text.actor > tspan { font-weight: 600; }
  .actor-line { stroke: var(--line-strong) !important; stroke-dasharray: 3 4; }
  .messageLine0, .messageLine1 { stroke-width: 1.5px; }
  .messageText { font-weight: 500; }
  .note { rx: 8px; ry: 8px; }
  .loopLine { stroke-dasharray: 4 4; }
  .labelBox { rx: 6px; ry: 6px; }
  .stateGroup rect, .statediagram-state rect { rx: 10px; ry: 10px; }
`;

const KINDS = [
  [/^(flowchart|graph)\b/, 'Flow'],
  [/^sequenceDiagram/, 'Sequence'],
  [/^stateDiagram/, 'State machine'],
  [/^erDiagram/, 'Data model'],
  [/^classDiagram/, 'Classes'],
  [/^gantt/, 'Timeline'],
  [/^timeline/, 'Timeline'],
  [/^pie/, 'Breakdown'],
  [/^mindmap/, 'Mind map'],
  [/^quadrantChart/, 'Quadrant'],
  [/^(xychart|xychart-beta)/, 'Chart'],
  [/^journey/, 'Journey'],
];
const kindOf = (chart) => {
  const first = chart.trim().replace(/^%%.*\n/gm, '').trim();
  return (KINDS.find(([re]) => re.test(first)) || [null, 'Diagram'])[1];
};

const NARROW = '(max-width: 640px)';

function useNarrow() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(NARROW).matches);
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

// Wide left-to-right flowcharts become unreadable on a phone; stack them vertically instead.
const forPhone = (chart) => chart.replace(/^(\s*(?:flowchart|graph)\s+)(LR|RL)\b/m, '$1TD');

function downloadSvg(svg, name) {
  // Resolve CSS variables so the file looks right outside the app.
  const cs = getComputedStyle(document.documentElement);
  const out = svg.replace(/var\((--[a-z0-9-]+)\)/gi, (_, v) => cs.getPropertyValue(v).trim() || '#888');
  const url = URL.createObjectURL(new Blob([out], { type: 'image/svg+xml' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name || 'diagram'}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Mermaid({ chart, caption }) {
  const [theme] = useTheme();
  const rid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(null);
  const narrow = useNarrow();

  useEffect(() => {
    let cancelled = false;
    loadMermaid().then(async (mermaid) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        securityLevel: 'strict',
        fontFamily: '"Geist", system-ui, sans-serif',
        themeVariables: { ...paletteFromCss(theme), fontSize: '16px' },
        themeCSS: THEME_CSS,
        flowchart: { curve: 'basis', padding: 16, nodeSpacing: 44, rankSpacing: 52, htmlLabels: true },
        sequence: { mirrorActors: false, messageMargin: 36, boxMargin: 12, actorMargin: 60, noteMargin: 12 },
        state: { padding: 12 },
      });
      const id = `mmd-${rid}-${theme}-${Date.now()}`;
      try {
        const { svg } = await mermaid.render(id, narrow ? forPhone(chart.trim()) : chart.trim());
        if (!cancelled) {
          setSvg(svg);
          setError(null);
        }
      } catch (e) {
        document.getElementById(`d${id}`)?.remove();
        if (!cancelled) setError(String(e?.message || e));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [chart, theme, rid, narrow]);

  const [expanded, setExpanded] = useState(false);

  const kind = kindOf(chart);

  return (
    <figure className={`diagram kind-${kind.toLowerCase().replace(/\s+/g, '-')}`}>
      {error ? (
        <pre className="diagram-error">Diagram error: {error}</pre>
      ) : (
        <InlineZoom svg={svg} kind={kind} caption={caption} onExpand={() => setExpanded(true)} />
      )}
      {expanded && svg && <ZoomOverlay svg={svg} caption={caption} onClose={() => setExpanded(false)} />}
    </figure>
  );
}

const MAX_H = 640;

function InlineZoom({ svg, kind, caption, onExpand }) {
  const [hint, setHint] = useState(false);
  const timer = useRef();
  const flashHint = useCallback(() => {
    setHint(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHint(false), 1400);
  }, []);
  const pz = usePanZoom({ min: 1, max: 6, onModifierlessWheel: flashHint });
  const { contentRef, containerRef } = pz;

  // Size for reading: small diagrams grow a little, tall ones are capped, wide ones fit.
  useLayoutEffect(() => {
    const el = contentRef.current?.querySelector('svg');
    const c = containerRef.current;
    if (!el || !c) return undefined;
    const fit = () => {
      const vb = el.viewBox?.baseVal;
      if (!vb?.width) return;
      const cw = c.clientWidth - 8;
      const maxH = window.matchMedia(NARROW).matches ? 1400 : MAX_H;
      const w = Math.min(cw, vb.width * 1.25, (maxH * vb.width) / vb.height);
      el.style.maxWidth = 'none';
      el.style.width = `${Math.max(Math.min(cw, 260), w)}px`;
      el.style.height = 'auto';
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  }, [svg, contentRef, containerRef]);

  const name = (caption || kind).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

  return (
    <div className={`diagram-zoom ${pz.zoomed ? 'is-zoomed' : ''}`}>
      <header className="diagram-head">
        <span className="dh-kind">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {kind === 'Sequence' ? (
              <path d="M6 3v18M18 3v18M6 8h12M18 14H6" />
            ) : kind === 'State machine' ? (
              <path d="M6 6a3 3 0 1 0 0 .01M18 18a3 3 0 1 0 0 .01M8.5 8.5l7 7" />
            ) : kind === 'Data model' || kind === 'Classes' ? (
              <path d="M3 4h8v6H3zM13 14h8v6h-8zM7 10v7h6" />
            ) : (
              <path d="M3 5h6v5H3zM15 14h6v5h-6zM9 7.5h3a3 3 0 0 1 3 3v6" />
            )}
          </svg>
          {kind}
        </span>
        {caption && <span className="dh-title">{caption}</span>}
        <span className="dh-tools">
          <ZoomControls {...pz} onExpand={onExpand} className="is-head" />
          <button className="dh-btn" onClick={() => downloadSvg(svg, name)} disabled={!svg} title="Download as SVG" aria-label="Download diagram as SVG">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </button>
        </span>
      </header>
      <div className="diagram-canvas" ref={pz.containerRef}>
        {svg ? (
          <div className="diagram-inner" ref={pz.contentRef} style={pz.style} dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <div className="diagram-loading">Drawing diagram…</div>
        )}
      </div>
      <div className={`zoom-hint ${hint ? 'is-on' : ''}`} aria-hidden="true">
        {isMac ? '⌘' : 'Ctrl'} + scroll or pinch to zoom · double-click to zoom · ⤢ for full screen
      </div>
    </div>
  );
}

function ZoomOverlay({ svg, caption, onClose }) {
  const pz = usePanZoom({ min: 0.2, max: 10, free: true });
  const { containerRef, contentRef, setHome, zoomAt, reset } = pz;

  const fit = useCallback(() => {
    const c = containerRef.current;
    const el = contentRef.current?.querySelector('svg');
    if (!c || !el) return;
    const vb = el.viewBox?.baseVal;
    const w = vb?.width || el.getBoundingClientRect().width;
    const h = vb?.height || el.getBoundingClientRect().height;
    el.style.maxWidth = 'none';
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    const s = Math.min((c.clientWidth * 0.92) / w, (c.clientHeight * 0.88) / h, 2.5);
    setHome({ s, x: (c.clientWidth - w * s) / 2, y: (c.clientHeight - h * s) / 2 });
  }, [containerRef, contentRef, setHome]);

  useLayoutEffect(() => {
    fit();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('resize', fit);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('resize', fit);
    };
  }, [fit]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === '+' || e.key === '=') zoomAt(1.25);
      else if (e.key === '-') zoomAt(0.8);
      else if (e.key === '0') reset();
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, zoomAt, reset]);

  return createPortal(
    <div className="zoom-overlay" role="dialog" aria-modal="true" aria-label={caption || 'Diagram'}>
      <div className="zo-stage" ref={containerRef}>
        <div className="zo-inner" ref={contentRef} style={pz.style} dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      <div className="zo-top">
        <span className="zo-title">{caption || 'Diagram'}</span>
        <button className="zo-close" onClick={onClose} aria-label="Close full screen" title="Close (esc)">
          {ZoomIcons.close(18)}
        </button>
      </div>
      <div className="zo-bottom">
        <ZoomControls {...pz} />
        <span className="zo-help muted">Scroll or pinch to zoom · drag to pan · double-click to zoom · 0 to fit</span>
      </div>
    </div>,
    document.body
  );
}
