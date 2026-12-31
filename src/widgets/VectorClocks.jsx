import { useState } from 'react';
import { WidgetFrame } from './shared.jsx';
import { ResetIcon } from '../components/Icons.jsx';

const P = ['A', 'B', 'C'];
const fresh = () => ({ clocks: P.map(() => ({ l: 0, v: [0, 0, 0] })), events: [], flight: [], seq: 0 });
const vstr = (v) => `[${v.join(',')}]`;

function relation(a, b) {
  const le = a.v.every((x, k) => x <= b.v[k]);
  const ge = a.v.every((x, k) => x >= b.v[k]);
  if (le && !ge) return 'before';
  if (ge && !le) return 'after';
  return 'concurrent';
}

export default function VectorClocks() {
  const [s, setS] = useState(fresh);
  const [pick, setPick] = useState([]);

  const record = (st, p, kind, text) => {
    const { l, v } = st.clocks[p];
    const ev = { id: st.seq, p, kind, text, l, v: [...v] };
    return { ...st, seq: st.seq + 1, events: [...st.events, ev] };
  };
  const tick = (st, p, recvL, recvV) => {
    const clocks = st.clocks.map((c, k) => {
      if (k !== p) return c;
      const v = recvV ? c.v.map((x, j) => Math.max(x, recvV[j])) : [...c.v];
      v[p] += 1;
      return { l: Math.max(c.l, recvL ?? 0) + 1, v };
    });
    return { ...st, clocks };
  };

  const local = (p) => setS((st) => record(tick(st, p), p, 'local', 'event'));
  const send = (p, to) =>
    setS((st) => {
      const t = tick(st, p);
      const r = record(t, p, 'send', `send → ${P[to]}`);
      const { l, v } = r.clocks[p];
      return { ...r, flight: [...r.flight, { id: r.seq, from: p, to, l, v: [...v] }] };
    });
  const deliver = (m) =>
    setS((st) => {
      const t = tick({ ...st, flight: st.flight.filter((x) => x.id !== m.id) }, m.to, m.l, m.v);
      return record(t, m.to, 'recv', `recv ← ${P[m.from]}`);
    });

  const choose = (id) => setPick((pk) => (pk.includes(id) ? pk.filter((x) => x !== id) : [...pk, id].slice(-2)));
  const [e1, e2] = pick.map((id) => s.events.find((e) => e.id === id));
  const rel = e1 && e2 ? relation(e1, e2) : null;

  return (
    <WidgetFrame
      title="Lamport vs vector clocks"
      hint="Create events and send messages between three processes. Deliver messages in any order, then click two events to compare them."
      controls={
        <button
          className="btn btn-sm btn-ghost"
          onClick={() => {
            setS(fresh());
            setPick([]);
          }}
          aria-label="Reset"
        >
          <ResetIcon width={14} height={14} />
        </button>
      }
    >
      <div className="vc-lanes">
        {P.map((name, p) => (
          <div key={name} className="vc-lane">
            <div className="vc-proc">
              <b>{name}</b>
              <span className="mono">
                L={s.clocks[p].l} {vstr(s.clocks[p].v)}
              </span>
              <div className="vc-actions">
                <button className="btn btn-sm" onClick={() => local(p)}>
                  Event
                </button>
                {P.map((_, to) =>
                  to === p ? null : (
                    <button key={to} className="btn btn-sm" onClick={() => send(p, to)}>
                      → {P[to]}
                    </button>
                  )
                )}
              </div>
            </div>
            <div className="vc-events">
              {s.events
                .filter((e) => e.p === p)
                .map((e) => (
                  <button key={e.id} className={`vc-ev is-${e.kind} ${pick.includes(e.id) ? 'is-picked' : ''}`} onClick={() => choose(e.id)}>
                    <small>{e.text}</small>
                    <span className="mono">
                      L{e.l} {vstr(e.v)}
                    </span>
                  </button>
                ))}
              {!s.events.some((e) => e.p === p) && <span className="muted vc-empty">no events yet</span>}
            </div>
          </div>
        ))}
      </div>

      {s.flight.length > 0 && (
        <div className="vc-flight">
          <span className="av-k">In flight · click to deliver</span>
          {s.flight.map((m) => (
            <button key={m.id} className="chip-btn" onClick={() => deliver(m)}>
              {P[m.from]} → {P[m.to]} <span className="mono">L{m.l} {vstr(m.v)}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`vc-verdict ${rel ? `is-${rel}` : ''}`}>
        {!rel && 'Pick two events to compare them.'}
        {rel && (
          <>
            <b>
              {rel === 'concurrent'
                ? 'Concurrent: neither happened before the other.'
                : `${rel === 'before' ? 'First' : 'Second'} event happened before the ${rel === 'before' ? 'second' : 'first'}.`}
            </b>{' '}
            {rel === 'concurrent'
              ? `Lamport still orders them (L${e1.l} vs L${e2.l}), but that order is arbitrary. Only vector clocks reveal the concurrency.`
              : 'Both clocks agree: vector clocks prove causality, Lamport timestamps are consistent with it.'}
          </>
        )}
      </div>
    </WidgetFrame>
  );
}
