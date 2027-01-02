import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CACHE_SCENARIO, MITIGATIONS, incidentReport, simulateCacheScenario } from '../lib/challenge.js';
import { useStored } from '../lib/store.js';
import { ArrowRight, ResetIcon } from '../components/Icons.jsx';
import { GlyphIcon, NODE_GLYPHS } from '../components/glyphs.jsx';
import { WidgetFrame } from '../widgets/shared.jsx';

const EMPTY_HISTORY = [];
const PREDICTIONS = [
  { id: 'database', title: 'Database read capacity' },
  { id: 'application', title: 'Application worker capacity' },
  { id: 'analytics', title: 'Asynchronous analytics pipeline' },
];
const RUBRIC = [
  { id: 'demand', label: 'I explained database demand versus capacity.' },
  { id: 'correctness', label: 'I addressed freshness, expiry, and rejected requests.' },
  { id: 'recovery', label: 'I described safe recovery and bounded retries.' },
];
const number = (value) => value.toLocaleString();
const percentage = (value) => `${(value * 100).toFixed(1)}%`;
const recordedAt = (value) => new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

function exportReport(attempt) {
  const url = URL.createObjectURL(new Blob([incidentReport(attempt)], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `systems-notebook-cache-incident-${new Date(attempt.createdAt).toISOString().replace(/[:.]/g, '-')}.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Challenge() {
  const [history, setHistory] = useStored('challenge:url-cache-outage', EMPTY_HISTORY);
  const [traffic, setTraffic] = useState(CACHE_SCENARIO.defaultTraffic);
  const [phase, setPhase] = useState('healthy');
  const [prediction, setPrediction] = useState('');
  const [mitigation, setMitigation] = useState('');
  const [reasoning, setReasoning] = useState('');
  const [checks, setChecks] = useState({});
  const [saved, setSaved] = useState(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const previous = document.title;
    document.title = 'Break the System: Cache Outage | Systems Notebook';
    return () => { document.title = previous; };
  }, []);

  const baseline = simulateCacheScenario(traffic);
  const outage = simulateCacheScenario(traffic, 'outage');
  const outcome = phase === 'result' ? simulateCacheScenario(traffic, 'outage', mitigation) : outage;
  const visible = phase === 'healthy' || phase === 'predict' ? baseline : outcome;
  const choice = MITIGATIONS.find((option) => option.id === mitigation);
  const cacheDown = phase !== 'healthy';
  const edgeActive = phase === 'result' && mitigation === 'edge-cache';
  const status = phase === 'predict' ? 'Prediction pending' : visible.overloaded ? 'Database overloaded' : visible.rejected ? 'Protected, with rejections' : 'Within modeled capacity';
  const nodes = [
    { glyph: 'client', title: 'Clients', detail: `${number(traffic)} redirects/s` },
    { glyph: 'edge', title: 'Edge', detail: edgeActive ? `${number(outcome.cacheServed)} cached/s` : 'Pass-through' },
    { glyph: 'service', title: 'URL service', detail: phase === 'result' && mitigation === 'scale-app' ? '2x workers' : 'Spare worker capacity' },
    { glyph: 'cache', title: 'Redis', detail: cacheDown ? 'Unavailable' : '90% hit rate', down: cacheDown },
    { glyph: 'db', title: 'Database', detail: phase === 'predict' ? 'Demand unrevealed' : `${number(visible.databaseDemand)} reads/s`, down: phase !== 'predict' && visible.overloaded },
  ];

  const reset = (nextTraffic = CACHE_SCENARIO.defaultTraffic) => {
    setTraffic(nextTraffic);
    setPhase('healthy');
    setPrediction('');
    setMitigation('');
    setReasoning('');
    setChecks({});
    setSaved(null);
    setFeedback('');
  };

  const save = () => {
    if (reasoning.trim().length < 40) {
      setFeedback('Add at least 40 characters of reasoning before saving your attempt.');
      return;
    }
    const attempt = { id: crypto.randomUUID(), createdAt: Date.now(), traffic, prediction, mitigation, reasoning: reasoning.trim(), checks };
    setHistory((attempts) => [attempt, ...attempts].slice(0, 20));
    setSaved(attempt);
    setFeedback('Attempt saved in this browser. The latest 20 attempts are kept.');
  };

  return (
    <div className="page challenge-page">
      <header className="challenge-head">
        <div>
          <span className="eyebrow mono">Failure challenge / 01</span>
          <h1>Break the System</h1>
          <p className="lede">A URL shortener is healthy. Then its redirect cache goes offline.</p>
        </div>
        <button className="btn" aria-label="Reset scenario" title="Reset scenario" onClick={() => reset()}><ResetIcon /></button>
      </header>

      <nav className="challenge-related" aria-label="Related learning">
        <Link to="/hld-case-studies/url-shortener">URL-shortener case study <ArrowRight width={14} height={14} /></Link>
        <Link to="/path/interview-sprint">Interview sprint <ArrowRight width={14} height={14} /></Link>
      </nav>

      <div className="challenge-load">
        <label htmlFor="challenge-traffic">Incoming redirects <output htmlFor="challenge-traffic" className="mono">{number(traffic)}/s</output></label>
        <input id="challenge-traffic" type="range" min="4000" max="20000" step="1000" value={traffic} disabled={phase !== 'healthy'} onChange={(event) => setTraffic(Number(event.target.value))} />
        <span className="muted small">Database capacity: {number(CACHE_SCENARIO.databaseCapacity)} reads/s</span>
      </div>

      <WidgetFrame title="Redirect request path" controls={<div className="challenge-controls">{phase === 'healthy' && <button className="btn btn-sm btn-primary" onClick={() => setPhase('predict')}>Inject cache outage</button>}<span className={`challenge-status ${visible.overloaded && phase !== 'predict' ? 'is-danger' : ''}`}>{status}</span></div>}>
        <div className="challenge-flow">
          {nodes.map((node, index) => (
            <div className={`challenge-node ${node.down ? 'is-down' : ''}`} key={node.title}>
              <span className="challenge-node-step mono">0{index + 1}</span>
              <GlyphIcon d={NODE_GLYPHS[node.glyph]} size={28} />
              <b>{node.title}</b>
              <span>{node.detail}</span>
              {index < nodes.length - 1 && <ArrowRight className="challenge-connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <dl className="challenge-metrics" aria-label="Modeled system metrics">
          <div><dt>Database demand</dt><dd>{phase === 'predict' ? '...' : number(visible.databaseDemand)}<small>reads/s</small></dd></div>
          <div><dt>Successful redirects</dt><dd>{phase === 'predict' ? '...' : percentage(visible.availability)}<small>includes cached responses</small></dd></div>
          <div><dt>Controlled rejections</dt><dd>{phase === 'predict' ? '...' : number(visible.rejected)}<small>requests/s</small></dd></div>
          <div><dt>Over-capacity failures</dt><dd>{phase === 'predict' ? '...' : number(visible.failed)}<small>requests/s</small></dd></div>
        </dl>
      </WidgetFrame>

      <section className="challenge-work" aria-label="Challenge decisions" key={phase}>
        {phase === 'healthy' && (
          <>
            <h2>The cache is carrying the load</h2>
            <p>Redis serves 90% of redirects. Each miss makes one database read; the application tier has spare capacity.</p>
          </>
        )}
        {phase === 'predict' && (
          <>
            <h2>What becomes the bottleneck?</h2>
            <p>Redis is completely unavailable. Traffic is unchanged; click analytics remain asynchronous.</p>
            <fieldset className="challenge-options"><legend>Predict the first overloaded dependency</legend>
              {PREDICTIONS.map((option) => <label key={option.id}><input type="radio" name="prediction" value={option.id} checked={prediction === option.id} onChange={() => setPrediction(option.id)} /><b>{option.title}</b></label>)}
            </fieldset>
            <button className="btn btn-primary" disabled={!prediction} onClick={() => setPhase('mitigate')}>Reveal failure</button>
          </>
        )}
        {(phase === 'mitigate' || phase === 'result') && (
          <p className={`challenge-prediction ${prediction === 'database' ? 'is-correct' : ''}`} role="status">
            {prediction === 'database' ? 'Correct prediction.' : 'Revisit your prediction.'} The database receives {number(outage.databaseDemand)} reads/s against {number(CACHE_SCENARIO.databaseCapacity)} capacity. More application workers do not remove those reads.
          </p>
        )}
        {phase === 'mitigate' && (
          <>
            <h2>Choose a mitigation</h2>
            <fieldset className="challenge-options"><legend>Response to the cache outage</legend>
              {MITIGATIONS.map((option) => <label key={option.id}><input type="radio" name="mitigation" value={option.id} checked={mitigation === option.id} onChange={() => setMitigation(option.id)} /><span><b>{option.title}</b><small>{option.detail}</small></span></label>)}
            </fieldset>
            <button className="btn btn-primary" disabled={!mitigation} onClick={() => setPhase('result')}>Apply mitigation</button>
          </>
        )}
        {phase === 'result' && (
          <>
            <h2>{choice.title}</h2>
            <div className="challenge-table-wrap"><table className="challenge-table"><caption>Modeled outcome at {number(traffic)} redirects/s</caption><thead><tr><th scope="col">Metric</th><th scope="col">Healthy</th><th scope="col">Outage</th><th scope="col">Mitigated</th></tr></thead><tbody>
              <tr><th scope="row">Database reads/s</th><td>{number(baseline.databaseDemand)}</td><td>{number(outage.databaseDemand)}</td><td>{number(outcome.databaseDemand)}</td></tr>
              <tr><th scope="row">Successful redirects</th><td>{percentage(baseline.availability)}</td><td>{percentage(outage.availability)}</td><td>{percentage(outcome.availability)}</td></tr>
              <tr><th scope="row">Rejected requests/s</th><td>0</td><td>0</td><td>{number(outcome.rejected)}</td></tr>
              <tr><th scope="row">Potentially stale/s</th><td>0</td><td>0</td><td>{number(outcome.potentiallyStale)}</td></tr>
            </tbody></table></div>
            <p className="challenge-tradeoff"><b>Trade-off:</b> {choice.tradeoff}</p>
            <label className="challenge-reasoning" htmlFor="challenge-reasoning">Your reasoning and recovery plan<textarea id="challenge-reasoning" rows="4" maxLength="4000" value={reasoning} disabled={Boolean(saved)} onChange={(event) => setReasoning(event.target.value)} /></label>
            <fieldset className="challenge-rubric"><legend>Self-reported reasoning checklist</legend>{RUBRIC.map((item) => <label key={item.id}><input type="checkbox" checked={Boolean(checks[item.id])} disabled={Boolean(saved)} onChange={(event) => setChecks((current) => ({ ...current, [item.id]: event.target.checked }))} />{item.label}</label>)}</fieldset>
            <div className="challenge-actions">
              <button className="btn btn-primary" disabled={Boolean(saved)} onClick={save}>{saved ? 'Attempt saved' : 'Save attempt'}</button>
              {saved && <button className="btn" onClick={() => { exportReport(saved); setFeedback('Report download started. It includes your private reasoning.'); }}>Export incident report</button>}
              <button className="btn" onClick={() => { setPhase('mitigate'); setMitigation(''); setReasoning(''); setChecks({}); setSaved(null); setFeedback(''); }}>Try another mitigation</button>
            </div>
            <p className="muted small">Reasoning stays in this browser and is included in exported reports and progress backups.</p>
          </>
        )}
      </section>

      <p className="challenge-feedback small" role="status">{feedback}</p>

      <details className="challenge-assumptions">
        <summary>Model assumptions and reasoning rubric</summary>
        <p>These are illustrative capacity calculations, not measured production performance. One cache miss makes one database read; the database serves at most 2,500 reads/s. No queueing, latency, retry amplification, or database scaling is modeled. Excess reads fail immediately.</p>
        <p>The edge option assumes an already-warm cache with 80% eligible hits, not instant warming after an outage. Mutable, expired, deleted, or unsafe links may require bypass or invalidation. Cached success does not imply fresh or safe data.</p>
        <p>A strong explanation identifies demand versus capacity, weighs user-visible errors against freshness, and describes recovery: restore and gradually warm Redis, bound fallback concurrency, use backoff and jitter, and monitor database load. Prediction feedback is model-based; the reasoning checklist is self-reported, not an interview score.</p>
      </details>

      <section className="challenge-history" aria-label="Saved challenge attempts">
        <h2>Saved attempts <span className="muted mono">{history.length}/20</span></h2>
        {!history.length && <p className="muted">No saved attempts yet.</p>}
        <ul>{history.map((attempt) => <li key={attempt.id}>
          <div><b>{MITIGATIONS.find((option) => option.id === attempt.mitigation)?.title}</b><span className="muted small">{recordedAt(attempt.createdAt)} / {number(attempt.traffic)} redirects/s</span></div>
          <div className="challenge-actions"><button className="btn btn-sm" onClick={() => reset(attempt.traffic)}>Replay</button><button className="btn btn-sm" onClick={() => { exportReport(attempt); setFeedback('Report download started. It includes your private reasoning.'); }}>Export report</button><button className="btn btn-sm" onClick={() => { setHistory((attempts) => attempts.filter((entry) => entry.id !== attempt.id)); if (saved?.id === attempt.id) setSaved(null); setFeedback('Saved attempt removed.'); }}>Remove</button></div>
        </li>)}</ul>
      </section>
    </div>
  );
}