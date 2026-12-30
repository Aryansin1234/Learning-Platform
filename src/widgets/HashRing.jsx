import { useMemo, useState } from 'react';
import { NODE_COLORS, WidgetFrame, hash32 } from './shared.jsx';

const NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const KEYS = Array.from({ length: 60 }, (_, i) => `user:${1000 + i * 37}`);
const MAX = 2 ** 32;
const SIZE = 300;
const C = SIZE / 2;
const R = 118;

function buildRing(nodes, vnodes) {
  const ring = [];
  nodes.forEach((n) => {
    for (let v = 0; v < vnodes; v++) ring.push({ pos: hash32(`${n}#vn${v}`), node: n });
  });
  return ring.sort((a, b) => a.pos - b.pos);
}

function ownerOf(ring, h) {
  let lo = 0;
  let hi = ring.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ring[mid].pos < h) lo = mid + 1;
    else hi = mid;
  }
  return ring[lo === ring.length ? 0 : lo].node;
}

const assign = (nodes, vnodes) => {
  const ring = buildRing(nodes, vnodes);
  return KEYS.map((k) => ownerOf(ring, hash32(k)));
};
const assignMod = (nodes) => KEYS.map((k) => nodes[hash32(k) % nodes.length]);

const point = (h, r) => {
  const a = (h / MAX) * Math.PI * 2 - Math.PI / 2;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};

export default function HashRing() {
  const [nodes, setNodes] = useState(['A', 'B', 'C', 'D']);
  const [vnodes, setVnodes] = useState(1);
  const [last, setLast] = useState(null);

  const ring = useMemo(() => buildRing(nodes, vnodes), [nodes, vnodes]);
  const owners = useMemo(() => KEYS.map((k) => ownerOf(ring, hash32(k))), [ring]);
  const color = (n) => NODE_COLORS[NAMES.indexOf(n)];

  const change = (next, label) => {
    const before = assign(nodes, vnodes);
    const after = assign(next, vnodes);
    const moved = new Set(KEYS.filter((_, i) => before[i] !== after[i]));
    const mb = assignMod(nodes);
    const ma = assignMod(next);
    const modMoved = KEYS.filter((_, i) => mb[i] !== ma[i]).length;
    setLast({ label, moved, modMoved });
    setNodes(next);
  };

  const addNode = () => {
    const name = NAMES.find((n) => !nodes.includes(n));
    if (name) change([...nodes, name], `Added node ${name}`);
  };
  const removeNode = (n) => {
    if (nodes.length > 1) change(nodes.filter((x) => x !== n), `Removed node ${n}`);
  };

  const counts = nodes.map((n) => owners.filter((o) => o === n).length);
  const avg = KEYS.length / nodes.length;
  const maxLoad = Math.max(...counts);

  return (
    <WidgetFrame
      title="Hash ring"
      hint="Add or remove nodes and compare how many keys move. Raise virtual nodes to even out the load."
      controls={
        <>
          <button className="btn btn-primary btn-sm" onClick={addNode} disabled={nodes.length >= NAMES.length}>
            Add node
          </button>
          <label className="slider">
            <span>vnodes {vnodes}</span>
            <input
              type="range"
              min="1"
              max="64"
              value={vnodes}
              onChange={(e) => {
                setVnodes(Number(e.target.value));
                setLast(null);
              }}
            />
          </label>
        </>
      }
    >
      <div className="ring-layout">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="ring-svg" role="img" aria-label="Consistent hash ring">
          <circle cx={C} cy={C} r={R} className="ring-track" />
          {[0, 0.25, 0.5, 0.75].map((f) => {
            const [x, y] = point(f * MAX, R + 16);
            return (
              <text key={f} x={x} y={y} className="ring-tick" textAnchor="middle" dominantBaseline="middle">
                {f === 0 ? '0' : f === 0.25 ? '2³⁰' : f === 0.5 ? '2³¹' : '3·2³⁰'}
              </text>
            );
          })}
          {KEYS.map((k, i) => {
            const [x, y] = point(hash32(k), R - 20);
            const moved = last?.moved.has(k);
            return (
              <circle key={k} cx={x} cy={y} r={moved ? 5 : 3.2} fill={color(owners[i])} className={moved ? 'ring-key moved' : 'ring-key'}>
                <title>{`${k} → node ${owners[i]}`}</title>
              </circle>
            );
          })}
          {ring.map((p, i) => {
            const [x, y] = point(p.pos, R);
            return vnodes === 1 ? (
              <g key={i}>
                <rect x={x - 9} y={y - 9} width="18" height="18" rx="4" fill={color(p.node)} />
                <text x={x} y={y + 0.5} className="ring-node-label" textAnchor="middle" dominantBaseline="middle">
                  {p.node}
                </text>
              </g>
            ) : (
              <rect key={i} x={x - 3} y={y - 3} width="6" height="6" rx="1.5" fill={color(p.node)} />
            );
          })}
          <text x={C} y={C - 6} textAnchor="middle" className="ring-center-big">{KEYS.length}</text>
          <text x={C} y={C + 14} textAnchor="middle" className="ring-center-small">keys · {ring.length} ring points</text>
        </svg>

        <div className="ring-side">
          <div className="ring-result" aria-live="polite">
            {last ? (
              <>
                <div className="ring-result-label">{last.label}</div>
                <div className="ring-compare">
                  <div>
                    <b className="good">{last.moved.size}</b>
                    <span>keys moved with consistent hashing</span>
                  </div>
                  <div>
                    <b className="bad">{last.modMoved}</b>
                    <span>would move with <code>hash % N</code></span>
                  </div>
                </div>
              </>
            ) : (
              <div className="muted">Change the node set to see how many keys get remapped.</div>
            )}
          </div>

          <div className="ring-loads">
            {nodes.map((n, i) => (
              <div className="ring-load" key={n}>
                <span className="ring-swatch" style={{ background: color(n) }} />
                <span className="ring-load-name">{n}</span>
                <span className="ring-bar">
                  <i style={{ width: `${maxLoad ? (counts[i] / maxLoad) * 100 : 0}%`, background: color(n) }} />
                </span>
                <span className="ring-load-num">{counts[i]}</span>
                <button className="ring-remove" onClick={() => removeNode(n)} disabled={nodes.length <= 1} aria-label={`Remove node ${n}`}>
                  ×
                </button>
              </div>
            ))}
          </div>
          <p className="ring-balance">
            Busiest node holds <b>{(maxLoad / avg).toFixed(2)}×</b> the average load.
            {vnodes === 1 && nodes.length > 1 && ' Try more virtual nodes.'}
          </p>
        </div>
      </div>
    </WidgetFrame>
  );
}
