import { useEffect, useReducer, useRef, useState } from 'react';
import { WidgetFrame } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const HISTORY = 48;

export default function TokenBucket() {
  const [capacity, setCapacity] = useState(10);
  const [rate, setRate] = useState(2);
  const [steady, setSteady] = useState(false);
  const s = useRef({ tokens: 10, ok: 0, limited: 0, history: [], last: performance.now() });
  const [, force] = useReducer((x) => x + 1, 0);
  const cfg = useRef({ capacity, rate });
  cfg.current = { capacity, rate };

  useEffect(() => {
    const i = setInterval(() => {
      const now = performance.now();
      const dt = (now - s.current.last) / 1000;
      s.current.last = now;
      s.current.tokens = Math.min(cfg.current.capacity, s.current.tokens + dt * cfg.current.rate);
      force();
    }, 100);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    s.current.tokens = Math.min(s.current.tokens, capacity);
  }, [capacity]);

  const hit = () => {
    const st = s.current;
    const allowed = st.tokens >= 1;
    if (allowed) {
      st.tokens -= 1;
      st.ok++;
    } else st.limited++;
    st.history = [...st.history, allowed].slice(-HISTORY);
    force();
  };

  const burst = (n) => {
    for (let i = 0; i < n; i++) hit();
  };

  useEffect(() => {
    if (!steady) return undefined;
    const i = setInterval(hit, 200);
    return () => clearInterval(i);
  }, [steady]);

  const reset = () => {
    s.current = { tokens: capacity, ok: 0, limited: 0, history: [], last: performance.now() };
    force();
  };

  const { tokens, ok, limited, history } = s.current;
  const whole = Math.floor(tokens);
  const total = ok + limited;

  return (
    <WidgetFrame
      title="Token bucket"
      hint="Each request spends one token. Tokens drip back at the refill rate, up to the bucket size. Fire a burst, then watch it recover."
      controls={
        <>
          <button className="btn btn-primary btn-sm" onClick={hit}>Send request</button>
          <button className="btn btn-sm" onClick={() => burst(15)}>Burst ×15</button>
          <button className={`btn btn-sm ${steady ? 'is-on' : ''}`} onClick={() => setSteady((v) => !v)} aria-pressed={steady}>
            {steady ? 'Stop 5 rps' : 'Steady 5 rps'}
          </button>
          <button className="btn btn-sm btn-ghost" onClick={reset} aria-label="Reset">
            <ResetIcon width={14} height={14} />
          </button>
        </>
      }
    >
      <div className="tb-layout">
        <div className="tb-bucket" aria-label={`${whole} of ${capacity} tokens`}>
          <div className="tb-fill" style={{ height: `${(tokens / capacity) * 100}%` }} />
          <div className="tb-tokens">
            {Array.from({ length: capacity }, (_, i) => (
              <i key={i} className={i < whole ? 'on' : ''} />
            ))}
          </div>
          <div className="tb-readout">
            {tokens.toFixed(1)}
            <small>/ {capacity}</small>
          </div>
        </div>

        <div className="tb-side">
          <label className="slider wide">
            <span>Bucket size <b>{capacity}</b> <em>max burst</em></span>
            <input type="range" min="1" max="20" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
          </label>
          <label className="slider wide">
            <span>Refill rate <b>{rate}/s</b> <em>sustained average</em></span>
            <input type="range" min="1" max="10" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </label>

          <div className="tb-stats">
            <div>
              <b className="good">{ok}</b>
              <span>200 OK</span>
            </div>
            <div>
              <b className="bad">{limited}</b>
              <span>429 Too Many Requests</span>
            </div>
            <div>
              <b>{total ? Math.round((ok / total) * 100) : 100}%</b>
              <span>accepted</span>
            </div>
          </div>

          <div className="tb-history" aria-label="Recent requests">
            {Array.from({ length: HISTORY }, (_, i) => {
              const v = history[i - (HISTORY - history.length)];
              return <i key={i} className={v === undefined ? '' : v ? 'ok' : 'no'} />;
            })}
          </div>
          {steady && rate < 5 && (
            <p className="sim-warn">Traffic (5 rps) is above the refill rate ({rate}/s): the bucket drains, then about {Math.round((1 - rate / 5) * 100)}% of requests get 429.</p>
          )}
        </div>
      </div>
    </WidgetFrame>
  );
}
