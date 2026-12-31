import { useState } from 'react';
import { WidgetFrame } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const PRESETS = [
  { label: 'Dynamo default', n: 3, w: 2, r: 2 },
  { label: 'Fast reads', n: 3, w: 3, r: 1 },
  { label: 'Fast writes', n: 3, w: 1, r: 3 },
  { label: 'Eventual', n: 3, w: 1, r: 1 },
  { label: 'Raft (5 nodes)', n: 5, w: 3, r: 3 },
];

export default function QuorumCalc() {
  const [n, setN] = useState(3);
  const [w, setW] = useState(2);
  const [r, setR] = useState(2);
  const [down, setDown] = useState([]);

  const setSize = (v) => {
    setN(v);
    setW((x) => Math.min(x, v));
    setR((x) => Math.min(x, v));
    setDown((d) => d.filter((k) => k < v));
  };
  const toggle = (k) => setDown((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  const reset = () => {
    setN(3);
    setW(2);
    setR(2);
    setDown([]);
  };

  // writes land on the left-most live replicas, reads on the right-most: the worst case for overlap
  const live = Array.from({ length: n }, (_, k) => k).filter((k) => !down.includes(k));
  const writeSet = new Set(live.slice(0, w));
  const readSet = new Set(live.slice(-r));
  const overlap = [...readSet].filter((k) => writeSet.has(k)).length;
  const canWrite = live.length >= w;
  const canRead = live.length >= r;
  const strong = r + w > n;
  const noSplitBrain = 2 * w > n;

  const verdicts = [
    {
      ok: strong,
      title: strong ? 'Reads see the latest write' : 'Stale reads possible',
      text: strong
        ? `R + W = ${r + w} > N = ${n}: every read set overlaps every write set by at least ${r + w - n} replica.`
        : `R + W = ${r + w} ≤ N = ${n}: a read can hit only replicas that missed the last write.`,
    },
    {
      ok: noSplitBrain,
      title: noSplitBrain ? 'No conflicting writes' : 'Concurrent writes can conflict',
      text: noSplitBrain
        ? `W = ${w} > N/2: two sides of a partition can never both reach a write quorum.`
        : `W = ${w} ≤ N/2: both sides of a partition can accept writes; you need conflict resolution.`,
    },
    {
      ok: canWrite && canRead,
      title: `Tolerates ${n - Math.max(w, r)} failure${n - Math.max(w, r) === 1 ? '' : 's'}`,
      text: `Writes survive ${n - w} down replica${n - w === 1 ? '' : 's'}, reads survive ${n - r}. Now ${down.length} down: writes ${canWrite ? 'OK' : 'FAIL'}, reads ${canRead ? 'OK' : 'FAIL'}.`,
    },
  ];

  return (
    <WidgetFrame
      title="Quorum calculator (N, R, W)"
      hint="Pick a replication factor and quorum sizes. Click a replica to crash it and see which operations still succeed."
      controls={
        <button className="btn btn-sm btn-ghost" onClick={reset} aria-label="Reset">
          <ResetIcon width={14} height={14} />
        </button>
      }
    >
      <div className="qc-presets">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            className={`chip-btn ${p.n === n && p.w === w && p.r === r ? 'is-on' : ''}`}
            onClick={() => {
              setSize(p.n);
              setW(p.w);
              setR(p.r);
              setDown([]);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="qc-sliders">
        <label className="slider wide">
          <span>
            Replicas <b>N = {n}</b>
          </span>
          <input type="range" min="1" max="9" value={n} onChange={(e) => setSize(+e.target.value)} />
        </label>
        <label className="slider wide">
          <span>
            Write quorum <b>W = {w}</b>
          </span>
          <input type="range" min="1" max={n} value={w} onChange={(e) => setW(+e.target.value)} />
        </label>
        <label className="slider wide">
          <span>
            Read quorum <b>R = {r}</b>
          </span>
          <input type="range" min="1" max={n} value={r} onChange={(e) => setR(+e.target.value)} />
        </label>
      </div>

      <div className="qc-ring" role="group" aria-label="Replicas">
        {Array.from({ length: n }, (_, k) => {
          const isDown = down.includes(k);
          const inW = writeSet.has(k);
          const inR = readSet.has(k);
          return (
            <button
              key={k}
              className={`qc-node ${isDown ? 'is-down' : ''} ${inW ? 'in-w' : ''} ${inR ? 'in-r' : ''}`}
              onClick={() => toggle(k)}
              aria-pressed={isDown}
              title={isDown ? 'Crashed: click to recover' : 'Click to crash'}
            >
              <span className="qc-id">R{k + 1}</span>
              <span className="qc-tags">
                {isDown ? 'down' : (
                  <>
                    {inW && <i className="qc-w">W</i>}
                    {inR && <i className="qc-r">R</i>}
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <p className="qc-legend">
        <i className="qc-w">W</i> acknowledged the write · <i className="qc-r">R</i> answered the read · overlap: <b>{overlap}</b>
      </p>

      <div className="qc-verdicts">
        {verdicts.map((v) => (
          <div key={v.title} className={`qc-verdict ${v.ok ? 'is-ok' : 'is-bad'}`}>
            <b>{v.title}</b>
            <span>{v.text}</span>
          </div>
        ))}
      </div>
    </WidgetFrame>
  );
}
