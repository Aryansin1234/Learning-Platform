import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NODE_GLYPHS } from './glyphs.jsx';
import { topicHref, topics } from '../lib/catalog.js';

/*
  Live system map. Requests are simulated in JS and drawn with a pool of SVG packets
  (no React re-render per frame). Pick a scenario to isolate one path and read what
  happens hop by hop; hover or click any component to learn about it.
*/

const W = 860;
const H = 530;
const NW = 156;
const NH = 50;

const NODES = {
  users: { x: 86, y: 258, label: 'Clients', meta: 'web · mobile', kind: 'user', c: 'var(--ink)', topic: 'foundations/scalability', what: 'Browsers and apps. Every design starts by estimating how many of them there are and what they do.' },
  cdn: { x: 290, y: 100, label: 'CDN edge', meta: '300+ cities', kind: 'edge', c: 'var(--blue)', topic: 'traffic-edge/cdn', what: 'Serves static and cacheable responses from a city near the user, so most bytes never reach your servers.' },
  lb: { x: 290, y: 258, label: 'Load balancer', meta: 'L7 · 10 targets', kind: 'lb', c: 'var(--blue)', topic: 'traffic-edge/load-balancers', what: 'Spreads requests over healthy instances and takes failed ones out of rotation.' },
  orders: { x: 494, y: 178, label: 'Orders API', meta: 'stateless · ×6', kind: 'service', c: 'var(--accent)', topic: 'architecture-ops/microservices', what: 'Stateless service: any instance can serve any request, so you scale it by adding copies.' },
  feed: { x: 494, y: 338, label: 'Feed API', meta: 'stateless · ×4', kind: 'service', c: 'var(--accent)', topic: 'hld-case-studies/news-feed', what: 'Writes go to the database first, then fan out asynchronously through a queue.' },
  cache: { x: 752, y: 100, label: 'Redis', meta: 'cache-aside', kind: 'cache', c: 'var(--red)', topic: 'data-storage/caching', what: 'In-memory cache. A hit answers in about a millisecond; a miss falls through to the database.' },
  db: { x: 752, y: 258, label: 'Postgres', meta: 'primary · 2 replicas', kind: 'db', c: 'var(--green)', topic: 'data-storage/replication', what: 'Source of truth. Writes go to the primary, reads can be spread over replicas.' },
  queue: { x: 494, y: 472, label: 'Kafka', meta: 'feed-events', kind: 'queue', c: 'var(--yellow)', topic: 'communication/message-queues', what: 'Durable log that decouples the fast request path from slow background work.' },
  worker: { x: 752, y: 472, label: 'Workers', meta: '8 consumers', kind: 'worker', c: 'var(--accent)', topic: 'communication/kafka-deep-dive', what: 'Consume events at their own pace: fan-out, notifications, search indexing.' },
};

const EDGES = [
  ['users', 'cdn'],
  ['users', 'lb'],
  ['lb', 'orders'],
  ['lb', 'feed'],
  ['orders', 'cache'],
  ['orders', 'db'],
  ['feed', 'db'],
  ['feed', 'queue'],
  ['queue', 'worker'],
  ['worker', 'db'],
];

const SCENARIOS = [
  {
    id: 'static',
    label: 'CDN hit',
    color: 'var(--blue)',
    weight: 0.28,
    ms: [8, 22],
    route: ['users', 'cdn', 'users'],
    story: 'An image or JS bundle. The CDN edge already has it, so the request never leaves the user’s city.',
    topic: 'traffic-edge/cdn',
  },
  {
    id: 'hit',
    label: 'Cache hit',
    color: 'var(--green)',
    weight: 0.4,
    ms: [14, 30],
    route: ['users', 'lb', 'orders', 'cache', 'orders', 'lb', 'users'],
    story: 'Reading an order. The API checks Redis first and finds it: one network hop to memory, no database work.',
    topic: 'data-storage/caching',
  },
  {
    id: 'miss',
    label: 'Cache miss',
    color: 'var(--yellow)',
    weight: 0.18,
    ms: [45, 120],
    route: ['users', 'lb', 'orders', 'cache', 'orders', 'db', 'orders', 'lb', 'users'],
    miss: 'cache',
    story: 'Not in Redis. The API falls back to Postgres, then writes the row into the cache so the next read is a hit.',
    topic: 'data-storage/caching',
  },
  {
    id: 'write',
    label: 'Write + async',
    color: 'var(--accent)',
    weight: 0.14,
    ms: [60, 160],
    route: ['users', 'lb', 'feed', 'db', 'feed', 'queue', 'worker', 'db'],
    story: 'Posting to the feed. The row is committed, an event goes to Kafka, and workers fan it out later. The user doesn’t wait for that part.',
    topic: 'communication/message-queues',
  },
];

const POOL = 28;
const SPEED = 230; // px per second

function anchor(n, toward) {
  const dx = toward.x - n.x;
  const dy = toward.y - n.y;
  if (Math.abs(dx) >= Math.abs(dy) * 0.8) return { x: n.x + Math.sign(dx) * (NW / 2), y: n.y, h: true };
  return { x: n.x, y: n.y + Math.sign(dy) * (NH / 2), h: false };
}

function geometry(a, b) {
  const A = NODES[a];
  const B = NODES[b];
  const p0 = anchor(A, B);
  const p3 = anchor(B, A);
  const k = 0.55;
  const p1 = p0.h ? { x: p0.x + (p3.x - p0.x) * k, y: p0.y } : { x: p0.x, y: p0.y + (p3.y - p0.y) * k };
  const p2 = p3.h ? { x: p3.x - (p3.x - p0.x) * k, y: p3.y } : { x: p3.x, y: p3.y - (p3.y - p0.y) * k };
  const len = Math.hypot(p3.x - p0.x, p3.y - p0.y) * 1.12;
  return { p: [p0, p1, p2, p3], len, d: `M${p0.x} ${p0.y} C${p1.x} ${p1.y} ${p2.x} ${p2.y} ${p3.x} ${p3.y}` };
}

const GEO = Object.fromEntries(EDGES.map(([a, b]) => [`${a}-${b}`, geometry(a, b)]));

function bez([p0, p1, p2, p3], t) {
  const u = 1 - t;
  return [
    u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  ];
}

function segment(a, b) {
  if (GEO[`${a}-${b}`]) return { g: GEO[`${a}-${b}`], rev: false };
  return { g: GEO[`${b}-${a}`], rev: true };
}

const glide = (t) => t * 0.85 + (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2) * 0.15;
const topicExists = (k) => topics.some((t) => t.key === k);
const hrefFor = (k) => {
  const t = topics.find((x) => x.key === k);
  return t ? topicHref(t) : '/';
};

export default function HeroDiagram() {
  const [scenario, setScenario] = useState('all');
  const [hover, setHover] = useState(null);
  const [playing, setPlaying] = useState(true);
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const packetRefs = useRef([]);
  const nodeRefs = useRef({});
  const hudRefs = useRef({});
  const logRef = useRef(null);
  const stageRef = useRef(null);
  const scenarioRef = useRef(scenario);
  scenarioRef.current = scenario;
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const active = SCENARIOS.find((s) => s.id === scenario);
  const activeEdges = useMemo(() => {
    if (!active) return null;
    const set = new Set();
    for (let i = 0; i < active.route.length - 1; i++) {
      const a = active.route[i];
      const b = active.route[i + 1];
      set.add(GEO[`${a}-${b}`] ? `${a}-${b}` : `${b}-${a}`);
    }
    return set;
  }, [active]);
  const activeNodes = useMemo(() => (active ? new Set(active.route) : null), [active]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const packets = Array.from({ length: POOL }, () => ({ live: false }));
    const stats = { total: 0, reads: 0, hits: 0, lat: [] };
    const load = Object.fromEntries(Object.keys(NODES).map((k) => [k, 0]));
    const loadEma = Object.fromEntries(Object.keys(NODES).map((k) => [k, 0]));
    const spark = Array.from({ length: 36 }, () => 2400);
    let logAcc = 0;
    let incidentAt = 14;
    let incident = 0;
    let clock = 0;
    let raf = 0;
    let last = performance.now();
    let spawnAcc = 0;
    let hudAcc = 0;
    let visible = true;
    let warmup = 0;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (rootRef.current) io.observe(rootRef.current);

    const pick = () => {
      const sel = scenarioRef.current;
      if (sel !== 'all') return SCENARIOS.find((s) => s.id === sel);
      let r = Math.random();
      for (const s of SCENARIOS) {
        r -= s.weight;
        if (r <= 0) return s;
      }
      return SCENARIOS[0];
    };

    const flash = (id, cls = 'is-hot', color) => {
      const el = nodeRefs.current[id];
      if (!el) return;
      load[id]++;
      el.classList.remove(cls);
      requestAnimationFrame(() => el.classList.add(cls));
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove(cls), 380);
      // ripple ring in the colour of the request that just arrived
      const ring = el.querySelector('.lm-ripple');
      if (ring && !ring._busy) {
        ring._busy = true;
        ring.style.setProperty('--rc', color || 'var(--kc)');
        ring.classList.remove('is-go');
        void ring.getBoundingClientRect();
        ring.classList.add('is-go');
        setTimeout(() => (ring._busy = false), 260);
      }
    };

    const log = (html) => {
      const box = logRef.current;
      if (!box) return;
      const row = document.createElement('div');
      row.className = 'lm-log-row';
      row.innerHTML = html;
      box.prepend(row);
      while (box.children.length > 3) box.lastChild.remove();
    };

    const setIncident = (on) => {
      const el = nodeRefs.current.orders;
      if (!el) return;
      el.classList.toggle('is-degraded', on);
      const meta = el.querySelector('.lm-meta');
      if (meta) meta.textContent = on ? '1 pod restarting · ×5' : NODES.orders.meta;
      log(on
        ? '<i style="--lc:var(--red)"></i><b>orders-api-3</b> failed health check · LB drained it'
        : '<i style="--lc:var(--green)"></i><b>orders-api-3</b> back in rotation · ×6 healthy');
    };

    const spawn = () => {
      const p = packets.find((x) => !x.live);
      if (!p) return;
      const s = pick();
      Object.assign(p, { live: true, s, hop: 0, t: 0, ...segment(s.route[0], s.route[1]) });
      stats.total++;
      if (s.id !== 'write') stats.reads++;
      if (s.id === 'static' || s.id === 'hit') stats.hits++;
      stats.lat.push(s.ms[0] + Math.random() * (s.ms[1] - s.ms[0]));
      if (stats.lat.length > 200) stats.lat.shift();
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || !playingRef.current || reduce) return;
      // let the map assemble before traffic starts
      if (!document.documentElement.classList.contains('app-ready')) return;
      if (!warmup) warmup = now + 1250;
      if (now < warmup) return;

      spawnAcc += dt;
      const every = scenarioRef.current === 'all' ? 0.2 : 0.62;
      while (spawnAcc > every) {
        spawnAcc -= every;
        spawn();
      }

      packets.forEach((p, i) => {
        const el = packetRefs.current[i];
        if (!el) return;
        if (!p.live) {
          el.style.opacity = 0;
          return;
        }
        p.t += (dt * SPEED) / p.g.len;
        if (p.t >= 1) {
          const arrived = p.s.route[p.hop + 1];
          const missed = p.s.miss === arrived && p.hop < 4;
          flash(arrived, missed ? 'is-miss' : 'is-hot', missed ? 'var(--yellow)' : p.s.color);
          p.hop++;
          if (p.hop >= p.s.route.length - 1) {
            p.live = false;
            el.style.opacity = 0;
            return;
          }
          p.t = 0;
          Object.assign(p, segment(p.s.route[p.hop], p.s.route[p.hop + 1]));
        }
        // near-constant speed so dots travel in single file instead of bunching at the ports,
        // and fade where they slip under a box
        const tt = glide(Math.min(1, p.t));
        const [x, y] = bez(p.g.p, p.rev ? 1 - tt : tt);
        el.setAttribute('transform', `translate(${x} ${y})`);
        el.style.opacity = Math.min(1, tt / 0.07, (1 - tt) / 0.07);
        el.style.setProperty('--pc', p.s.color);
        // Comet trail: sample a few points behind along the same curve.
        const trail = el._trail || (el._trail = el.querySelectorAll('.lm-trail'));
        trail.forEach((c, k) => {
          const back = 0.035 * (k + 1);
          const [tx, ty] = bez(p.g.p, p.rev ? Math.min(1, 1 - tt + back) : Math.max(0, tt - back));
          c.setAttribute('cx', tx - x);
          c.setAttribute('cy', ty - y);
        });
      });

      clock += dt;
      if (scenarioRef.current === 'all') {
        if (!incident && clock > incidentAt) {
          incident = clock;
          setIncident(true);
        } else if (incident && clock - incident > 4.5) {
          incident = 0;
          incidentAt = clock + 18 + Math.random() * 10;
          setIncident(false);
        }
      } else if (incident) {
        incident = 0;
        setIncident(false);
      }

      logAcc += dt;
      if (logAcc > 1.6) {
        logAcc = 0;
        const s = pick();
        const ms = Math.round(s.ms[0] + Math.random() * (s.ms[1] - s.ms[0]));
        const lines = {
          static: `GET /assets/app.js · <b>CDN hit</b> · ${ms} ms`,
          hit: `GET /orders/${1000 + Math.floor(Math.random() * 9000)} · <b>Redis hit</b> · ${ms} ms`,
          miss: `GET /orders/${1000 + Math.floor(Math.random() * 9000)} · <b>miss → Postgres</b> · ${ms} ms`,
          write: `POST /feed · <b>committed + event queued</b> · ${ms} ms`,
        };
        log(`<i style="--lc:${s.color}"></i>${lines[s.id]}`);
      }

      hudAcc += dt;
      if (hudAcc > 0.5) {
        hudAcc = 0;
        // per-node load meters, smoothed
        const peak = Math.max(1, ...Object.values(load));
        for (const id of Object.keys(NODES)) {
          loadEma[id] = loadEma[id] * 0.6 + (load[id] / peak) * 0.4;
          load[id] = 0;
          const bar = nodeRefs.current[id]?.querySelector('.lm-load-fill');
          if (bar) bar.setAttribute('width', Math.max(2, loadEma[id] * (NW - 60)));
        }
        const sorted = [...stats.lat].sort((a, b) => a - b);
        const p99 = sorted.length ? sorted[Math.floor(sorted.length * 0.99) - 0 || 0] : 0;
        const h = hudRefs.current;
        const rps = (scenarioRef.current === 'all' ? 2400 + Math.round(Math.random() * 180) : 900 + Math.round(Math.random() * 80)) - (incident ? 140 : 0);
        if (h.rps) h.rps.textContent = rps.toLocaleString('en-US');
        spark.push(rps);
        spark.shift();
        if (h.spark) {
          const lo = Math.min(...spark) - 40;
          const hi = Math.max(...spark) + 40;
          h.spark.setAttribute('points', spark.map((v, k) => `${(k / (spark.length - 1)) * 72} ${18 - ((v - lo) / (hi - lo)) * 16}`).join(' '));
        }
        if (h.hit) h.hit.textContent = stats.reads ? `${Math.round((stats.hits / stats.reads) * 100)}%` : '—';
        if (h.p99) h.p99.textContent = `${Math.round(p99)} ms`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const info = hover ? NODES[hover] : null;

  return (
    <div className="hero-map" ref={rootRef}>
      <div className="lm-head">
        <span className="lm-live">
          <i /> Live system
        </span>
        <div className="lm-hud">
          <svg className="lm-spark" width="72" height="20" viewBox="0 0 72 20" aria-hidden="true">
            <polyline ref={(el) => (hudRefs.current.spark = el)} points="0 10 72 10" />
          </svg>
          <span>
            <b ref={(el) => (hudRefs.current.rps = el)}>2,400</b> req/s
          </span>
          <span>
            hit <b ref={(el) => (hudRefs.current.hit = el)}>—</b>
          </span>
          <span>
            p99 <b ref={(el) => (hudRefs.current.p99 = el)}>—</b>
          </span>
        </div>
        <button className="lm-pause" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause traffic' : 'Play traffic'} title={playing ? 'Pause' : 'Play'}>
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="2" y="1.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
              <rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>

      <div className="lm-stage" ref={stageRef}>
        <svg viewBox={`0 0 ${W} ${H}`} className={`lm-svg ${active ? 'is-focused' : ''}`} role="img" aria-label="Animated map of requests flowing through a web architecture">
          <defs>
            <filter id="lm-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          <g className="lm-zones">
            <rect x="200" y="40" width="180" height="268" rx="16" />
            <text x="216" y="62">Edge</text>
            <rect x="392" y="40" width="458" height="340" rx="16" />
            <text x="408" y="62">Region · eu-west-1</text>
            <rect x="392" y="400" width="458" height="120" rx="16" className="lm-zone-async" />
            <text x="408" y="422">Async</text>
          </g>

          {EDGES.map(([a, b]) => {
            const k = `${a}-${b}`;
            const on = activeEdges?.has(k);
            return (
              <g key={k} className={`lm-edge ${activeEdges ? (on ? 'is-on' : 'is-dim') : ''}`} style={on ? { '--ec': active.color } : undefined}>
                <path d={GEO[k].d} className="lm-edge-base" pathLength="1" style={{ '--i': EDGES.findIndex(([x, y]) => `${x}-${y}` === k) }} />
                <path d={GEO[k].d} className="lm-edge-flow" />
              </g>
            );
          })}

          {Array.from({ length: POOL }, (_, i) => (
            <g key={i} ref={(el) => (packetRefs.current[i] = el)} className="lm-packet" style={{ opacity: 0 }}>
              <circle r="3.4" className="lm-trail" style={{ opacity: 0.5 }} />
              <circle r="2.6" className="lm-trail" style={{ opacity: 0.32 }} />
              <circle r="1.9" className="lm-trail" style={{ opacity: 0.18 }} />
              <circle r="9" className="lm-halo" filter="url(#lm-soft)" />
              <circle r="4.5" className="lm-dot" />
            </g>
          ))}

          {Object.entries(NODES).map(([id, n]) => {
            const dim = activeNodes && !activeNodes.has(id);
            const left = n.x - NW / 2;
            const top = n.y - NH / 2;
            return (
              <g
                key={id}
                ref={(el) => (nodeRefs.current[id] = el)}
                className={`lm-node ${dim ? 'is-dim' : ''} ${hover === id ? 'is-hover' : ''}`}
                style={{ '--kc': n.c, '--i': Object.keys(NODES).indexOf(id), '--ox': `${n.x}px`, '--oy': `${n.y}px` }}
                onMouseEnter={() => setHover(id)}
                onMouseLeave={() => setHover((h) => (h === id ? null : h))}
                onFocus={() => setHover(id)}
                onBlur={() => setHover(null)}
                onClick={() => topicExists(n.topic) && navigate(hrefFor(n.topic))}
                onKeyDown={(e) => e.key === 'Enter' && topicExists(n.topic) && navigate(hrefFor(n.topic))}
                tabIndex={0}
                role="link"
                aria-label={`${n.label}: ${n.what}`}
              >
                <rect x={left} y={top} width={NW} height={NH} rx="12" className="lm-ripple" style={{ transformOrigin: `${n.x}px ${n.y}px` }} />
                <rect x={left} y={top} width={NW} height={NH} rx="12" className="lm-box" />
                <rect x={left + 8} y={top + 9} width="32" height="32" rx="9" className="lm-tile" />
                <g transform={`translate(${left + 14} ${top + 15}) scale(0.833)`}>
                  <path d={NODE_GLYPHS[n.kind]} className="lm-glyph" />
                </g>
                <text x={left + 48} y={n.y - 4} className="lm-label">
                  {n.label}
                </text>
                <text x={left + 48} y={n.y + 12} className="lm-meta">
                  {n.meta}
                </text>
                <rect x={left + 48} y={top + NH - 7} width={NW - 60} height="2.5" rx="1.25" className="lm-load" />
                <rect x={left + 48} y={top + NH - 7} width="2" height="2.5" rx="1.25" className="lm-load-fill" />
              </g>
            );
          })}
        </svg>

        <div className="lm-log" ref={logRef} aria-hidden="true" />

        {info && <NodeTip key={hover} node={info} stageRef={stageRef} />}
      </div>

      <div className="lm-scenarios" role="radiogroup" aria-label="Traffic scenario">
        <button role="radio" aria-checked={scenario === 'all'} className={scenario === 'all' ? 'is-on' : ''} onClick={() => setScenario('all')}>
          <i className="lm-swatch all" /> All traffic
        </button>
        {SCENARIOS.map((s) => (
          <button key={s.id} role="radio" aria-checked={scenario === s.id} className={scenario === s.id ? 'is-on' : ''} onClick={() => setScenario(s.id)} style={{ '--sc': s.color }}>
            <i className="lm-swatch" /> {s.label}
          </button>
        ))}
      </div>

      <div className="lm-story" key={scenario}>
        {active ? (
          <>
            <ol className="lm-route">
              {active.route.map((id, i) => (
                <li key={i} className={active.miss === id && i < 4 ? 'is-miss' : ''} style={{ '--kc': NODES[id].c }}>
                  <span className="lm-hop">
                    {NODES[id].label}
                    {active.miss === id && i < 4 && <small>miss</small>}
                  </span>
                </li>
              ))}
            </ol>
            <p>
              {active.story}{' '}
              {topicExists(active.topic) && (
                <Link to={hrefFor(active.topic)} className="lm-more">
                  Learn it
                </Link>
              )}
            </p>
          </>
        ) : (
          <p>
            Every dot is a request, coloured by what happens to it. Pick a scenario to follow one path hop by hop, or hover a box to see what it does.
          </p>
        )}
      </div>
    </div>
  );
}

// Hover card that always stays inside the map: it opens below the node, flips above
// when there is no room, and slides sideways near the left and right edges.
function NodeTip({ node, stageRef }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const tip = ref.current;
    const stage = stageRef.current;
    if (!tip || !stage) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    const k = sw / W;
    const cx = node.x * k;
    const below = (node.y + NH / 2) * k + 10;
    const above = (node.y - NH / 2) * k - 10;
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    const pad = 10;
    const flip = below + th > sh - pad && above - th > pad;
    const left = Math.max(pad, Math.min(cx - tw / 2, sw - tw - pad));
    const top = flip ? above - th : Math.min(below, sh - th - pad);
    setPos({ left, top, arrow: Math.max(14, Math.min(cx - left, tw - 14)), flip });
  }, [node, stageRef]);
  return (
    <div
      ref={ref}
      className={`lm-tip ${pos?.flip ? 'is-above' : ''}`}
      style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? 'visible' : 'hidden', '--kc': node.c, '--arrow': `${pos?.arrow ?? 20}px` }}
    >
      <b>{node.label}</b>
      <span>{node.what}</span>
      {topicExists(node.topic) && <em>Click to open the topic →</em>}
    </div>
  );
}
