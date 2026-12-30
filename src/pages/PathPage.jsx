import { Link, useParams } from 'react-router-dom';
import { PATHS } from '../content/paths.js';
import { domains, topicHref, topics } from '../lib/catalog.js';
import { useProgress } from '../lib/store.js';
import { DomainIcon, domainColor } from '../components/glyphs.jsx';
import { ArrowRight, CheckIcon } from '../components/Icons.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import NotFound from './NotFound.jsx';

const byKey = Object.fromEntries(topics.map((t) => [t.key, t]));

export default function PathPage() {
  const { id } = useParams();
  const path = PATHS.find((p) => p.id === id);
  const { isDone } = useProgress();
  if (!path) return <NotFound />;

  const steps = path.steps.map((k) => byKey[k]).filter(Boolean);
  const done = steps.filter((t) => isDone(t.key)).length;
  const next = steps.find((t) => !isDone(t.key));

  return (
    <div className="page path-page">
      <header className="path-head">
        <ProgressRing value={steps.length ? done / steps.length : 0} size={84} stroke={6}>
          <span className="mono">
            {done}/{steps.length}
          </span>
        </ProgressRing>
        <div>
          <span className="eyebrow mono">Learning path · {path.duration}</span>
          <h1>{path.title}</h1>
          <p className="lede">{path.tagline}</p>
          {next && (
            <Link to={topicHref(next)} className="btn btn-primary" style={{ marginTop: 20 }}>
              {done ? 'Continue' : 'Start'} with {next.title} <ArrowRight width={16} height={16} />
            </Link>
          )}
        </div>
      </header>

      <ol className="path-timeline">
        {steps.map((t, i) => {
          const d = domains.find((x) => x.id === t.domain);
          const state = isDone(t.key) ? 'done' : t === next ? 'next' : 'todo';
          return (
            <li key={t.key} className={`is-${state}`} style={{ '--dc': domainColor(t.domain) }}>
              <span className="pt-marker">{state === 'done' ? <CheckIcon width={14} height={14} /> : <span className="mono">{i + 1}</span>}</span>
              <Link to={topicHref(t)} className="pt-card">
                <span className="pt-domain">
                  <DomainIcon id={d.id} size={14} /> {d.title}
                  <span className={`level level-${t.level.toLowerCase()}`}>{t.level}</span>
                </span>
                <span className="pt-title">{t.title}</span>
                <span className="pt-summary">{t.summary}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
