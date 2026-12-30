import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { Segmented, WidgetFrame, hash32 } from './shared.jsx';
import { PauseIcon, PlayIcon, ResetIcon } from '../components/Icons.jsx';

const ALGOS = [
  { value: 'rr', label: 'Round robin' },
  { value: 'wrr', label: 'Weighted' },
  { value: 'lc', label: 'Least conn' },
  { value: 'iphash', label: 'IP hash' },
  { value: 'p2c', label: 'Power of 2' },
];

const CLIENTS = ['10.0.0.4', '10.0.0.9', '10.0.1.17', '10.0.2.33', '172.16.0.5', '172.16.4.8', '192.168.1.20', '192.168.7.41'];

const freshServers = () =>
  [
    { id: 'S1', weight: 3 },
    { id: 'S2', weight: 2 },
    { id: 'S3', weight: 1 },
    { id: 'S4', weight: 1 },
  ].map((s) => ({ ...s, active: 0, total: 0, healthy: true, cw: 0 }));

export default function LoadBalancerSim() {
  const sim = useRef({ servers: freshServers(), rr: 0, log: [], dropped: 0, clientMap: {} });
  const [algo, setAlgo] = useState('rr');
  const algoRef = useRef(algo);
  algoRef.current = algo;
  const [running, setRunning] = useState(false);
  const [flash, setFlash] = useState(null);
  const [, force] = useReducer((x) => x + 1, 0);
  const timers = useRef(new Set());

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = useCallback(() => {
    const s = sim.current;
    const healthy = s.servers.filter((x) => x.healthy);
    const ip = CLIENTS[Math.floor(Math.random() * CLIENTS.length)];
    if (!healthy.length) {
      s.dropped++;
      s.log = [{ ip, to: '503', why: 'no healthy servers' }, ...s.log].slice(0, 5);
      force();
      return;
    }
    let pick;
    let why;
    switch (algoRef.current) {
      case 'wrr': {
        const total = healthy.reduce((a, x) => a + x.weight, 0);
        healthy.forEach((x) => (x.cw += x.weight));
        pick = healthy.reduce((a, b) => (b.cw > a.cw ? b : a));
        pick.cw -= total;
        why = `weight ${pick.weight} of ${total}`;
        break;
      }
      case 'lc':
        pick = healthy.reduce((a, b) => (b.active < a.active ? b : a));
        why = `fewest active (${pick.active})`;
        break;
      case 'iphash': {
        const idx = hash32(ip) % healthy.length;
        pick = healthy[idx];
        const prev = s.clientMap[ip];
        why = prev && prev !== pick.id ? `hash % ${healthy.length} → moved from ${prev}` : `hash(ip) % ${healthy.length} = ${idx}`;
        s.clientMap[ip] = pick.id;
        break;
      }
      case 'p2c': {
        const a = healthy[Math.floor(Math.random() * healthy.length)];
        const b = healthy[Math.floor(Math.random() * healthy.length)];
        pick = b.active < a.active ? b : a;
        why = a === b ? `sampled ${a.id} twice` : `${a.id}(${a.active}) vs ${b.id}(${b.active})`;
        break;
      }
      default:
        pick = healthy[s.rr++ % healthy.length];
        why = 'next in rotation';
    }
    pick.active++;
    pick.total++;
    // Long tail of request durations so least-connections has something to react to.
    const dur = Math.random() < 0.2 ? 4000 + Math.random() * 4000 : 500 + Math.random() * 1500;
    const t = setTimeout(() => {
      pick.active = Math.max(0, pick.active - 1);
      timers.current.delete(t);
      force();
    }, dur);
    timers.current.add(t);
    s.log = [{ ip, to: pick.id, why }, ...s.log].slice(0, 5);
    setFlash(`${pick.id}-${Date.now()}`);
    force();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const i = setInterval(send, 280);
    return () => clearInterval(i);
  }, [running, send]);

  const toggleHealth = (id) => {
    const srv = sim.current.servers.find((x) => x.id === id);
    srv.healthy = !srv.healthy;
    srv.cw = 0;
    sim.current.log = [{ ip: 'health check', to: id, why: srv.healthy ? 'passing again → back in pool' : 'failing → removed from pool' }, ...sim.current.log].slice(0, 5);
    force();
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    sim.current = { servers: freshServers(), rr: 0, log: [], dropped: 0, clientMap: {} };
    force();
  };

  const { servers, log, dropped } = sim.current;
  const total = servers.reduce((a, x) => a + x.total, 0);
  const flashId = flash?.split('-')[0];

  return (
    <WidgetFrame
      title="Load balancer playground"
      hint="Press play to stream requests. Click a server to fail or restore its health check."
      controls={
        <>
          <button className="btn btn-primary btn-sm" onClick={() => setRunning((r) => !r)}>
            {running ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
            {running ? 'Pause' : 'Play'}
          </button>
          <button className="btn btn-sm" onClick={send}>Send 1</button>
          <button className="btn btn-sm btn-ghost" onClick={reset} aria-label="Reset">
            <ResetIcon width={14} height={14} />
          </button>
        </>
      }
    >
      <Segmented value={algo} onChange={setAlgo} options={ALGOS} />

      <div className="lb-stage">
        <div className="lb-node">
          <span className="lb-node-label">LB</span>
          <span className="lb-node-algo">{ALGOS.find((a) => a.value === algo).label}</span>
        </div>
        <div className="lb-servers">
          {servers.map((srv) => {
            const share = total ? Math.round((srv.total / total) * 100) : 0;
            return (
              <button
                key={srv.id}
                className={`lb-server ${srv.healthy ? '' : 'is-down'} ${flashId === srv.id ? 'is-hit' : ''}`}
                onClick={() => toggleHealth(srv.id)}
                title={srv.healthy ? 'Click to fail health check' : 'Click to restore'}
              >
                <span className="lb-server-top">
                  <b>{srv.id}</b>
                  <span className="lb-weight">w{srv.weight}</span>
                </span>
                <span className="lb-conns" aria-label={`${srv.active} active connections`}>
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} className={i < srv.active ? 'on' : ''} />
                  ))}
                  {srv.active > 8 && <em>+{srv.active - 8}</em>}
                </span>
                <span className="lb-server-foot">
                  <span>{srv.healthy ? `${srv.active} active` : 'unhealthy'}</span>
                  <span>{srv.total} · {share}%</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ol className="sim-log">
        {log.length === 0 && <li className="muted">No requests yet.</li>}
        {log.map((l, i) => (
          <li key={i}>
            <code>{l.ip}</code> → <b>{l.to}</b> <span className="muted">· {l.why}</span>
          </li>
        ))}
      </ol>
      {dropped > 0 && <p className="sim-warn">{dropped} requests failed with 503: no healthy backends.</p>}
    </WidgetFrame>
  );
}
