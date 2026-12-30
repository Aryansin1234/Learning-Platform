import { DomainIcon, domainColor } from '../components/glyphs.jsx';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { findDomain, findTopic, topicHref, topics } from '../lib/catalog.js';
import { useProgress, useStored, write } from '../lib/store.js';
import { mdxComponents } from '../components/mdx/index.jsx';
import { ArrowLeft, ArrowRight, BookmarkIcon, CardsIcon, CheckIcon, PrintIcon } from '../components/Icons.jsx';
import Toc from '../components/Toc.jsx';
import NotFound from './NotFound.jsx';

const NO_SAVED = {};

// Expand every interview answer for the printout, then restore what was open.
function printTopic() {
  const closed = [...document.querySelectorAll('.prose details:not([open])')];
  closed.forEach((d) => (d.open = true));
  const restore = () => {
    closed.forEach((d) => (d.open = false));
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);
  setTimeout(() => window.print(), 50);
}

function MetaIcon({ d }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function TopicPage() {
  const { domain, slug } = useParams();
  const [params] = useSearchParams();
  const topic = findTopic(domain, slug);
  const prose = useRef(null);
  const [toc, setToc] = useState([]);
  const [stats, setStats] = useState({ minutes: 0, questions: 0, diagrams: 0 });
  const { isDone, toggle } = useProgress();
  const [saved, setSaved] = useStored('saved', NO_SAVED);
  const toggleSaved = (key) =>
    setSaved((s) => {
      const next = { ...s };
      if (next[key]) delete next[key];
      else next[key] = Date.now();
      return next;
    });

  const [ready, setReady] = useState(0);
  useLayoutEffect(() => {
    if (!prose.current) return;
    const el = prose.current;
    setToc([...el.querySelectorAll('h2[id]')].map((h) => ({ id: h.id, text: h.textContent })));
    const words = el.textContent.split(/\s+/).length;
    setStats({
      minutes: Math.max(2, Math.round(words / 220)),
      questions: el.querySelectorAll('.qa').length,
      diagrams: el.querySelectorAll('.diagram, .widget, .walkthrough').length,
    });
  }, [topic, ready]);

  useEffect(() => {
    if (topic) {
      write('last', topic.key);
      document.title = `${topic.title} · Systems Notebook`;
    }
    return () => {
      document.title = 'Systems Notebook — System Design, HLD & LLD';
    };
  }, [topic]);

  const target = params.get('s');
  useEffect(() => {
    if (!target) return;
    const t = setTimeout(() => {
      const el = document.getElementById(target);
      if (!el) return;
      if (el.tagName === 'DETAILS') el.open = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('is-target');
      setTimeout(() => el.classList.remove('is-target'), 1600);
    }, 60);
    return () => clearTimeout(t);
  }, [target, topic, ready]);

  if (!topic) return <NotFound />;

  const d = findDomain(topic.domain);
  const idx = topics.indexOf(topic);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];
  const done = isDone(topic.key);
  const Content = topic.Component;

  return (
    <div className="topic-layout">
      <article className="topic">
        <header className="topic-head">
          <div className="crumbs" style={{ '--dc': domainColor(d.id) }}>
            <Link to={`/${d.id}`} className="crumb-domain">
              <span className="crumb-icon">
                <DomainIcon id={d.id} size={16} />
              </span>
              {d.title}
            </Link>
            <span className="crumb-sep" aria-hidden="true">/</span>
            <span className="crumb-pos">
              Topic {d.topics.indexOf(topic) + 1} of {d.topics.length}
            </span>
            <span className={`level level-${topic.level.toLowerCase()}`}>{topic.level}</span>
          </div>
          <h1>{topic.title}</h1>
          {topic.summary && <p className="topic-summary">{topic.summary}</p>}
          <div className="topic-meta">
            <span className="meta-chip">
              <MetaIcon d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2" />
              <b>{stats.minutes}</b> min read
            </span>
            <span className="meta-chip">
              <MetaIcon d="M3.5 5h7v6h-7zM13.5 13h7v6h-7zM10.5 8h3a3 3 0 0 1 3 3v2" />
              <b>{stats.diagrams}</b> visuals
            </span>
            <span className="meta-chip">
              <MetaIcon d="M4 4.5h16v11H9l-4 4v-4H4zM9.5 8.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 14h.01" />
              <b>{stats.questions}</b> interview questions
            </span>
          </div>
          <div className="topic-actions">
            <button className={`btn ${done ? 'btn-done' : 'btn-primary'}`} onClick={() => toggle(topic.key)} aria-pressed={done}>
              <CheckIcon width={18} height={18} />
              {done ? 'Completed' : 'Mark as complete'}
            </button>
            {stats.questions > 0 && (
              <Link className="btn" to={`/drill?topic=${encodeURIComponent(topic.key)}`}>
                <CardsIcon width={18} height={18} />
                Drill these questions
              </Link>
            )}
            <span className="topic-actions-spacer" />
            <button
              className={`btn btn-icon-text ${saved[topic.key] ? 'is-on' : ''}`}
              onClick={() => toggleSaved(topic.key)}
              aria-pressed={Boolean(saved[topic.key])}
              title="Keep this topic in your Saved list on the overview"
            >
              <BookmarkIcon width={18} height={18} filled={Boolean(saved[topic.key])} />
              {saved[topic.key] ? 'Saved' : 'Save'}
            </button>
            <button className="btn btn-icon-text" onClick={printTopic} title="Print or save this topic as a PDF">
              <PrintIcon width={18} height={18} />
              PDF
            </button>
          </div>
        </header>

        <div className="prose" ref={prose}>
          <Suspense fallback={<ProseSkeleton />}>
            <Content components={mdxComponents} />
            <Ready onReady={() => setReady((r) => r + 1)} topicKey={topic.key} />
          </Suspense>
        </div>

        <Notes topicKey={topic.key} />

        <nav className="pager">
          {prev ? (
            <Link to={topicHref(prev)} className="pager-link">
              <span className="pager-dir"><ArrowLeft width={14} height={14} /> Previous</span>
              <span className="pager-title">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={topicHref(next)} className="pager-link pager-next">
              <span className="pager-dir">Next <ArrowRight width={14} height={14} /></span>
              <span className="pager-title">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
      <Toc items={toc} key={topic.key} />
    </div>
  );
}

// Renders after the lazy MDX body inside the same Suspense boundary, so its
// effect runs once the content is in the DOM.
function Ready({ onReady, topicKey }) {
  useLayoutEffect(() => {
    onReady();
  }, [topicKey]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function ProseSkeleton() {
  return (
    <div className="prose-skeleton" aria-label="Loading">
      {[92, 100, 76, 0, 100, 88, 64].map((w, i) => (w ? <span key={i} style={{ width: `${w}%` }} /> : <br key={i} />))}
    </div>
  );
}

function Notes({ topicKey }) {
  const [notes, setNotes] = useStored(`notes:${topicKey}`, '');
  const [draft, setDraft] = useState(notes);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setDraft(notes);
  }, [topicKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (draft === notes) return undefined;
    setSaved(false);
    const t = setTimeout(() => {
      setNotes(draft);
      setSaved(true);
    }, 400);
    return () => clearTimeout(t);
  }, [draft]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="notes">
      <div className="notes-head">
        <h3>My notes</h3>
        <span className="muted mono">{saved ? 'saved in this browser' : 'saving…'}</span>
      </div>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Your own summary, gotchas from mock interviews, links to follow up on…"
        rows={5}
      />
    </section>
  );
}
