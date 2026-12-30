import { Link, useParams } from 'react-router-dom';
import { findDomain, topicHref } from '../lib/catalog.js';
import { useProgress } from '../lib/store.js';
import { CheckIcon } from '../components/Icons.jsx';
import NotFound from './NotFound.jsx';

export default function DomainPage() {
  const { domain } = useParams();
  const d = findDomain(domain);
  const { isDone } = useProgress();
  if (!d) return <NotFound />;

  const done = d.topics.filter((t) => isDone(t.key)).length;

  return (
    <div className="page">
      <header className="domain-head">
        <span className="domain-num mono">{d.number}</span>
        <div>
          <h1>{d.title}</h1>
          <p className="lede">{d.blurb}</p>
          <div className="progress-line">
            <span className="bar">
              <i style={{ width: `${d.topics.length ? (done / d.topics.length) * 100 : 0}%` }} />
            </span>
            <span className="mono">
              {done}/{d.topics.length} complete
            </span>
          </div>
        </div>
      </header>

      <ol className="topic-list">
        {d.topics.map((t, i) => (
          <li key={t.key}>
            <Link to={topicHref(t)} className={`topic-row ${isDone(t.key) ? 'is-done' : ''}`}>
              <span className="topic-row-num mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="topic-row-main">
                <span className="topic-row-title">{t.title}</span>
                <span className="topic-row-summary">{t.summary}</span>
                <span className="topic-row-tags">
                  {t.tags.slice(0, 5).map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </span>
              </span>
              <span className={`level level-${t.level.toLowerCase()}`}>{t.level}</span>
              <span className="topic-row-check" aria-label={isDone(t.key) ? 'Completed' : 'Not completed'}>
                {isDone(t.key) && <CheckIcon width={14} height={14} />}
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {d.planned.length > 0 && (
        <section className="planned-block">
          <h2 className="section-label">On the roadmap</h2>
          <ul className="planned-list">
            {d.planned.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="muted small">
            Add one by creating <code>src/content/{d.id}/your-topic.mdx</code>. See <code>CONTENT_GUIDE.md</code>.
          </p>
        </section>
      )}
    </div>
  );
}
