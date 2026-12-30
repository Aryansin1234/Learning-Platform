import { useEffect, useRef, useState } from 'react';
import { Segmented, WidgetFrame } from './shared.jsx';
import { PauseIcon, PlayIcon, ResetIcon } from '../components/Icons.jsx';

const KEYS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// Skewed popularity: a few hot keys, a long tail. Real traffic looks like this.
const WEIGHTS = [30, 20, 12, 10, 8, 8, 6, 6];
const SUM = WEIGHTS.reduce((a, b) => a + b, 0);

function pickKey() {
  let r = Math.random() * SUM;
  for (let i = 0; i < KEYS.length; i++) {
    r -= WEIGHTS[i];
    if (r <= 0) return KEYS[i];
  }
  return KEYS[0];
}

const empty = () => ({ entries: [], hits: 0, misses: 0, tick: 0, last: null });

function victim(entries, policy) {
  if (policy === 'LRU') return entries.reduce((a, b) => (b.lastUsed < a.lastUsed ? b : a));
  if (policy === 'LFU') return entries.reduce((a, b) => (b.freq < a.freq || (b.freq === a.freq && b.lastUsed < a.lastUsed) ? b : a));
  return entries.reduce((a, b) => (b.insertedAt < a.insertedAt ? b : a));
}

export default function CacheEviction() {
  const [policy, setPolicy] = useState('LRU');
  const [capacity, setCapacity] = useState(4);
  const [st, setSt] = useState(empty);
  const [auto, setAuto] = useState(false);
  const policyRef = useRef(policy);
  policyRef.current = policy;
  const capRef = useRef(capacity);
  capRef.current = capacity;

  const request = (key) =>
    setSt((s) => {
      const tick = s.tick + 1;
      const found = s.entries.find((e) => e.key === key);
      if (found) {
        return {
          ...s,
          tick,
          hits: s.hits + 1,
          entries: s.entries.map((e) => (e.key === key ? { ...e, freq: e.freq + 1, lastUsed: tick } : e)),
          last: { key, hit: true },
        };
      }
      let entries = s.entries;
      let evicted = null;
      if (entries.length >= capRef.current) {
        evicted = victim(entries, policyRef.current);
        entries = entries.filter((e) => e !== evicted);
      }
      return {
        ...s,
        tick,
        misses: s.misses + 1,
        entries: [...entries, { key, freq: 1, lastUsed: tick, insertedAt: tick }],
        last: { key, hit: false, evicted: evicted?.key },
      };
    });

  useEffect(() => {
    if (!auto) return undefined;
    const i = setInterval(() => request(pickKey()), 450);
    return () => clearInterval(i);
  }, [auto]);

  const reset = (cap = capacity) => {
    setSt(empty());
    setCapacity(cap);
  };

  const total = st.hits + st.misses;
  const ratio = total ? Math.round((st.hits / total) * 100) : 0;
  const slots = Array.from({ length: capacity }, (_, i) => st.entries[i]);
  const nextVictim = st.entries.length >= capacity ? victim(st.entries, policy)?.key : null;

  return (
    <WidgetFrame
      title="Cache eviction"
      hint="Request keys by hand or start skewed traffic (A and B are hot). When the cache is full, the policy picks who gets evicted."
      controls={
        <>
          <button className="btn btn-primary btn-sm" onClick={() => setAuto((a) => !a)}>
            {auto ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
            {auto ? 'Pause' : 'Auto traffic'}
          </button>
          <button className="btn btn-sm btn-ghost" onClick={() => reset()} aria-label="Reset">
            <ResetIcon width={14} height={14} />
          </button>
        </>
      }
    >
      <div className="ce-top">
        <Segmented
          value={policy}
          onChange={setPolicy}
          options={[
            { value: 'LRU', label: 'LRU' },
            { value: 'LFU', label: 'LFU' },
            { value: 'FIFO', label: 'FIFO' },
          ]}
        />
        <label className="slider">
          <span>capacity {capacity}</span>
          <input type="range" min="2" max="6" value={capacity} onChange={(e) => reset(Number(e.target.value))} />
        </label>
      </div>

      <div className="ce-keys">
        {KEYS.map((k, i) => (
          <button key={k} className="ce-key" onClick={() => request(k)}>
            {k}
            <small>{Math.round((WEIGHTS[i] / SUM) * 100)}%</small>
          </button>
        ))}
      </div>

      <div className="ce-slots">
        {slots.map((e, i) => (
          <div
            key={e ? e.key : `empty-${i}`}
            className={`ce-slot ${e ? '' : 'is-empty'} ${e && st.last?.key === e.key ? (st.last.hit ? 'is-hit' : 'is-new') : ''} ${e && nextVictim === e.key ? 'is-victim' : ''}`}
          >
            {e ? (
              <>
                <b>{e.key}</b>
                <span>freq {e.freq}</span>
                <span>used t{e.lastUsed}</span>
                <span>in t{e.insertedAt}</span>
              </>
            ) : (
              <span className="muted">empty</span>
            )}
          </div>
        ))}
      </div>

      <div className="ce-foot">
        <div className="ce-ratio">
          <span className="ce-ratio-bar">
            <i style={{ width: `${ratio}%` }} />
          </span>
          <span>
            Hit ratio <b>{ratio}%</b> · {st.hits} hits · {st.misses} misses
          </span>
        </div>
        <div className="ce-last" aria-live="polite">
          {st.last
            ? st.last.hit
              ? `${st.last.key}: hit`
              : `${st.last.key}: miss → loaded from DB${st.last.evicted ? `, evicted ${st.last.evicted} (${policy})` : ''}`
            : 'Next victim is outlined once the cache is full.'}
        </div>
      </div>
    </WidgetFrame>
  );
}
