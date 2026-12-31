import { useState } from 'react';
import { Segmented, WidgetFrame } from './shared.jsx';

const PRESETS = {
  url: { label: 'URL shortener', dau: 100, writes: 1, ratio: 10, kb: 0.5, years: 5, peak: 2 },
  social: { label: 'Social feed', dau: 300, writes: 2, ratio: 50, kb: 1, years: 5, peak: 3 },
  photos: { label: 'Photo sharing', dau: 50, writes: 0.5, ratio: 30, kb: 2000, years: 10, peak: 2.5 },
  chat: { label: 'Chat', dau: 200, writes: 40, ratio: 1, kb: 0.2, years: 3, peak: 4 },
};

const DAY = 86400;
const fmtNum = (v) => {
  if (v >= 1e9) return `${+(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `${+(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${+(v / 1e3).toFixed(1)}K`;
  return `${+v.toFixed(v < 10 ? 1 : 0)}`;
};
const fmtBytes = (b) => {
  const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
  let k = 0;
  while (b >= 1000 && k < u.length - 1) {
    b /= 1000;
    k++;
  }
  return `${+b.toFixed(b < 10 ? 1 : 0)} ${u[k]}`;
};

function Field({ label, unit, value, onChange, step = 'any' }) {
  return (
    <label className="est-field">
      <span>{label}</span>
      <span className="est-input">
        <input type="number" min="0" step={step} value={value} onChange={(e) => onChange(Math.max(0, +e.target.value || 0))} />
        <em>{unit}</em>
      </span>
    </label>
  );
}

export default function EstimationCalc() {
  const [preset, setPreset] = useState('url');
  const [v, setV] = useState(PRESETS.url);
  const set = (k) => (x) => {
    setPreset(null);
    setV((s) => ({ ...s, [k]: x }));
  };

  const writesDay = v.dau * 1e6 * v.writes;
  const wqps = writesDay / DAY;
  const rqps = wqps * v.ratio;
  const bytesDay = writesDay * v.kb * 1000;
  const total = bytesDay * 365 * v.years;
  const servers = Math.max(1, Math.ceil(((rqps + wqps) * v.peak) / 5000));

  const out = [
    { k: 'Write QPS', v: fmtNum(wqps), s: `peak ${fmtNum(wqps * v.peak)}` },
    { k: 'Read QPS', v: fmtNum(rqps), s: `peak ${fmtNum(rqps * v.peak)}` },
    { k: 'New data / day', v: fmtBytes(bytesDay), s: `${fmtNum(writesDay)} objects` },
    { k: `Storage · ${v.years} yr`, v: fmtBytes(total), s: `${fmtBytes(total * 3)} with 3× replication` },
    { k: 'Ingress', v: `${fmtBytes(bytesDay / DAY)}/s`, s: 'average write bandwidth' },
    { k: 'Egress', v: `${fmtBytes((bytesDay / DAY) * v.ratio)}/s`, s: 'average read bandwidth' },
    { k: 'App servers', v: servers, s: 'at ~5K req/s each, peak load' },
  ];

  return (
    <WidgetFrame title="Back-of-the-envelope calculator" hint="Change any input; every number below is derived the way you would do it on a whiteboard (1 day ≈ 86,400 s ≈ 10⁵ s).">
      <Segmented
        value={preset}
        onChange={(p) => {
          setPreset(p);
          setV(PRESETS[p]);
        }}
        options={Object.entries(PRESETS).map(([value, p]) => ({ value, label: p.label }))}
      />
      <div className="est-grid">
        <Field label="Daily active users" unit="M" value={v.dau} onChange={set('dau')} />
        <Field label="Writes per user / day" unit="ops" value={v.writes} onChange={set('writes')} />
        <Field label="Read : write ratio" unit=": 1" value={v.ratio} onChange={set('ratio')} />
        <Field label="Size per write" unit="KB" value={v.kb} onChange={set('kb')} />
        <Field label="Retention" unit="years" value={v.years} onChange={set('years')} step="1" />
        <Field label="Peak / average" unit="×" value={v.peak} onChange={set('peak')} />
      </div>
      <div className="est-out">
        {out.map((o) => (
          <div key={o.k}>
            <span className="av-k">{o.k}</span>
            <b>{o.v}</b>
            <small>{o.s}</small>
          </div>
        ))}
      </div>
      <p className="est-math mono">
        {fmtNum(v.dau * 1e6)} users × {v.writes} writes ÷ 86,400 s = {fmtNum(wqps)} writes/s · × {v.ratio} = {fmtNum(rqps)} reads/s
      </p>
    </WidgetFrame>
  );
}
