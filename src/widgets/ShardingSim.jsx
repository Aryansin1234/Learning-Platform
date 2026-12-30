import { useMemo, useState } from 'react';
import { Segmented, WidgetFrame, hash32 } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const SHARDS = 4;
const SPACE = 1000;
const RANGE = SPACE / SHARDS;

const shardOf = (id, mode) => (mode === 'hash' ? hash32(`user:${id}`) % SHARDS : Math.min(SHARDS - 1, Math.floor(id / RANGE)));

export default function ShardingSim() {
  const [mode, setMode] = useState('hash');
  const [ids, setIds] = useState([]);
  const [seq, setSeq] = useState(0);
  const [batch, setBatch] = useState([]);
  const [query, setQuery] = useState(null);

  const insert = (newIds) => {
    setIds((cur) => [...cur, ...newIds]);
    setBatch(newIds);
    setQuery(null);
  };

  const insertSequential = () => {
    const n = Array.from({ length: 40 }, (_, i) => (seq + i) % SPACE);
    setSeq((s) => s + 40);
    insert(n);
  };
  const insertRandom = () => insert(Array.from({ length: 40 }, () => Math.floor(Math.random() * SPACE)));

  const runRange = () => {
    const lo = 100;
    const hi = 180;
    const hits = ids.filter((id) => id >= lo && id <= hi);
    const touched = mode === 'range' ? new Set(hits.map((id) => shardOf(id, 'range'))) : new Set([0, 1, 2, 3]);
    if (mode === 'range' && touched.size === 0) touched.add(shardOf(lo, 'range'));
    setQuery({ lo, hi, rows: hits.length, touched });
    setBatch([]);
  };

  const reset = () => {
    setIds([]);
    setSeq(0);
    setBatch([]);
    setQuery(null);
  };

  const stats = useMemo(() => {
    const total = Array(SHARDS).fill(0);
    const recent = Array(SHARDS).fill(0);
    ids.forEach((id) => total[shardOf(id, mode)]++);
    batch.forEach((id) => recent[shardOf(id, mode)]++);
    return { total, recent };
  }, [ids, batch, mode]);

  const max = Math.max(1, ...stats.total);
  const hottest = batch.length ? Math.max(...stats.recent) / batch.length : 0;

  return (
    <WidgetFrame
      title="Shard key playground"
      hint="Insert users with auto-increment IDs (new signups) or random IDs, then run a range query. Switch strategies to see hot shards and scatter-gather."
      controls={
        <button className="btn btn-sm btn-ghost" onClick={reset} aria-label="Reset">
          <ResetIcon width={14} height={14} />
        </button>
      }
    >
      <Segmented
        value={mode}
        onChange={setMode}
        options={[
          { value: 'hash', label: 'Hash · hash(id) % 4' },
          { value: 'range', label: 'Range · 250 IDs per shard' },
        ]}
      />
      <div className="sh-actions">
        <button className="btn btn-sm btn-primary" onClick={insertSequential}>+40 new signups</button>
        <button className="btn btn-sm" onClick={insertRandom}>+40 random IDs</button>
        <button className="btn btn-sm" onClick={runRange} disabled={!ids.length}>Query IDs 100–180</button>
      </div>

      <div className="sh-shards">
        {stats.total.map((n, i) => {
          const touched = query?.touched.has(i);
          return (
            <div key={i} className={`sh-shard ${stats.recent[i] ? 'is-hot' : ''} ${touched ? 'is-touched' : ''}`}>
              <div className="sh-shard-head">
                <b>Shard {i}</b>
                <span>{mode === 'range' ? `${i * RANGE}–${(i + 1) * RANGE - 1}` : `bucket ${i}`}</span>
              </div>
              <div className="sh-col">
                <i style={{ height: `${(n / max) * 100}%` }} />
              </div>
              <div className="sh-shard-foot">
                <span>{n} rows</span>
                {stats.recent[i] > 0 && <span className="sh-recent">+{stats.recent[i]} writes</span>}
                {touched && <span className="sh-recent">queried</span>}
              </div>
            </div>
          );
        })}
      </div>

      <p className="sh-verdict" aria-live="polite">
        {query
          ? mode === 'range'
            ? `Range query touched ${query.touched.size} shard: IDs are contiguous, so one shard answers (${query.rows} rows).`
            : `Range query had to scatter to all ${SHARDS} shards and gather results (${query.rows} rows): hashing destroys ordering.`
          : batch.length
            ? hottest > 0.6
              ? `Hot shard: ${Math.round(hottest * 100)}% of the last batch landed on one shard. Sequential keys plus range sharding concentrate new writes.`
              : `Writes spread evenly: the busiest shard took ${Math.round(hottest * 100)}% of the last batch.`
            : 'Insert some rows to begin.'}
      </p>
    </WidgetFrame>
  );
}
