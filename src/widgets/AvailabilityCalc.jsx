import { useState } from 'react';
import { WidgetFrame } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const LEVELS = [99, 99.5, 99.9, 99.95, 99.99, 99.999];
const START = [
  { name: 'Load balancer', a: 99.99, n: 1 },
  { name: 'API servers', a: 99.9, n: 1 },
  { name: 'Cache', a: 99.9, n: 1 },
  { name: 'Database', a: 99.95, n: 1 },
];
const YEAR_MIN = 365.25 * 24 * 60;

const fmtDown = (min) => {
  if (min >= 1440) return `${(min / 1440).toFixed(1)} days`;
  if (min >= 60) return `${(min / 60).toFixed(1)} h`;
  if (min >= 1) return `${min.toFixed(1)} min`;
  return `${(min * 60).toFixed(0)} s`;
};
const nines = (a) => (a >= 1 ? '∞' : (-Math.log10(1 - a)).toFixed(1));
const pct = (a) => `${(a * 100).toFixed(a > 0.9999 ? 4 : 3)}%`;

export default function AvailabilityCalc() {
  const [rows, setRows] = useState(START);

  const set = (idx, patch) => setRows((rs) => rs.map((r, k) => (k === idx ? { ...r, ...patch } : r)));
  const eff = rows.map((r) => 1 - (1 - r.a / 100) ** r.n);
  const total = eff.reduce((p, a) => p * a, 1);
  const worst = eff.indexOf(Math.min(...eff));
  const downYear = (1 - total) * YEAR_MIN;

  return (
    <WidgetFrame
      title="Availability calculator"
      hint="Components in a request path multiply (serial). Redundant copies of a component combine in parallel: 1 − (1 − a)ⁿ. Add replicas to the weakest link and watch the total."
      controls={
        <button className="btn btn-sm btn-ghost" onClick={() => setRows(START)} aria-label="Reset">
          <ResetIcon width={14} height={14} />
        </button>
      }
    >
      <div className="av-chain">
        {rows.map((r, k) => (
          <div key={k} className={`av-row ${k === worst && rows.length > 1 ? 'is-weak' : ''}`}>
            <input className="av-name" value={r.name} onChange={(e) => set(k, { name: e.target.value })} aria-label="Component name" />
            <select value={r.a} onChange={(e) => set(k, { a: +e.target.value })} aria-label="Availability of one copy">
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}%
                </option>
              ))}
            </select>
            <div className="av-reps" aria-label="Copies">
              <button className="btn btn-sm" onClick={() => set(k, { n: Math.max(1, r.n - 1) })} disabled={r.n <= 1} aria-label="Fewer copies">
                −
              </button>
              <span className="mono">×{r.n}</span>
              <button className="btn btn-sm" onClick={() => set(k, { n: Math.min(5, r.n + 1) })} disabled={r.n >= 5} aria-label="More copies">
                +
              </button>
            </div>
            <div className="av-bar" title={pct(eff[k])}>
              <span style={{ width: `${Math.min(100, (+nines(eff[k]) / 6) * 100)}%` }} />
            </div>
            <span className="av-eff mono">{pct(eff[k])}</span>
            <button className="av-del" onClick={() => setRows((rs) => rs.filter((_, j) => j !== k))} disabled={rows.length <= 1} aria-label="Remove">
              ×
            </button>
          </div>
        ))}
      </div>
      <button className="btn btn-sm btn-ghost av-add" onClick={() => setRows((rs) => [...rs, { name: 'New component', a: 99.9, n: 1 }])} disabled={rows.length >= 7}>
        + Add component
      </button>

      <div className="av-total">
        <div>
          <span className="av-k">End-to-end</span>
          <b className="av-big">{pct(total)}</b>
          <span className="av-k">{nines(total)} nines</span>
        </div>
        <div>
          <span className="av-k">Downtime / year</span>
          <b>{fmtDown(downYear)}</b>
        </div>
        <div>
          <span className="av-k">Downtime / month</span>
          <b>{fmtDown(downYear / 12)}</b>
        </div>
        <div>
          <span className="av-k">Weakest link</span>
          <b>{rows[worst]?.name}</b>
        </div>
      </div>
    </WidgetFrame>
  );
}
