import { useState } from 'react';
import { Segmented, WidgetFrame } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const initial = { a: 1, b: 1, log: [], stale: false };

export default function CapExplorer() {
  const [mode, setMode] = useState('CP');
  const [partitioned, setPartitioned] = useState(false);
  const [st, setSt] = useState(initial);
  const [flash, setFlash] = useState(null);

  const push = (entry, patch = {}) =>
    setSt((s) => ({ ...s, ...patch, log: [{ ...entry, id: Date.now() + Math.random() }, ...s.log].slice(0, 6) }));

  const write = () => {
    const v = Math.max(st.a, st.b) + 1;
    if (!partitioned) {
      push({ tone: 'ok', text: `write x=${v} → A, replicated to B. Both nodes agree.` }, { a: v, b: v, stale: false });
      setFlash('both');
    } else if (mode === 'CP') {
      push({ tone: 'bad', text: `write x=${v} rejected: A cannot reach B to replicate. Consistency kept, availability lost.` });
      setFlash('a-err');
    } else {
      push({ tone: 'warn', text: `write x=${v} accepted by A only. B still has x=${st.b}.` }, { a: v, stale: true });
      setFlash('a');
    }
  };

  const read = () => {
    if (!partitioned || !st.stale) {
      if (partitioned && mode === 'CP') {
        push({ tone: 'bad', text: 'read from B refused: B cannot confirm it has the latest value (no quorum).' });
        setFlash('b-err');
        return;
      }
      push({ tone: 'ok', text: `read from B → x=${st.b} (latest).` });
      setFlash('b');
      return;
    }
    if (mode === 'CP') {
      push({ tone: 'bad', text: 'read from B refused: B cannot confirm it has the latest value (no quorum).' });
      setFlash('b-err');
    } else {
      push({ tone: 'warn', text: `read from B → x=${st.b}. Stale! A already has x=${st.a}.` });
      setFlash('b');
    }
  };

  const togglePartition = () => {
    if (partitioned) {
      setPartitioned(false);
      if (st.stale) push({ tone: 'ok', text: `partition healed: anti-entropy syncs B → x=${st.a}. Replicas converge.` }, { b: st.a, stale: false });
      else push({ tone: 'ok', text: 'partition healed: link restored.' });
    } else {
      setPartitioned(true);
      push({ tone: 'warn', text: 'network partition: A and B can no longer talk.' });
    }
  };

  const reset = () => {
    setSt(initial);
    setPartitioned(false);
    setFlash(null);
  };

  const cls = (node) => {
    if (flash === `${node}-err`) return 'is-err';
    if (flash === node || flash === 'both') return 'is-hit';
    return '';
  };

  return (
    <WidgetFrame
      title="CAP under a partition"
      hint="Two replicas of the value x. Cut the network, then write to A and read from B. Compare what CP and AP systems do."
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
          { value: 'CP', label: 'CP · refuse when unsure' },
          { value: 'AP', label: 'AP · always answer' },
        ]}
      />

      <div className="cap-stage">
        <div className={`cap-node ${cls('a')}`} key={`a-${st.log[0]?.id}`}>
          <span className="cap-region">Node A · us-east</span>
          <span className="cap-value">x = {st.a}</span>
          <button className="btn btn-sm btn-primary" onClick={write}>Write x+1</button>
        </div>

        <button className={`cap-link ${partitioned ? 'is-cut' : ''}`} onClick={togglePartition} aria-pressed={partitioned}>
          <span className="cap-wire" />
          <span className="cap-link-label">{partitioned ? 'Partitioned · click to heal' : 'Connected · click to cut'}</span>
        </button>

        <div className={`cap-node ${cls('b')} ${st.stale ? 'is-stale' : ''}`} key={`b-${st.log[0]?.id}`}>
          <span className="cap-region">Node B · eu-west</span>
          <span className="cap-value">x = {st.b}</span>
          <button className="btn btn-sm" onClick={read}>Read x</button>
        </div>
      </div>

      <ol className="sim-log">
        {st.log.length === 0 && <li className="muted">Try: cut the link → write on A → read on B, in both modes.</li>}
        {st.log.map((l) => (
          <li key={l.id} className={`tone-${l.tone}`}>{l.text}</li>
        ))}
      </ol>
    </WidgetFrame>
  );
}
