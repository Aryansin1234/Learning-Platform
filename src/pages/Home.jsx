import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { marked } from 'marked';
import { domains, loadAllRaw, topicHref, topics } from '../lib/catalog.js';
import { useDrillState, useProgress, useStored } from '../lib/store.js';
import { parseCards } from '../lib/text.js';
import { PATHS, SIMULATORS } from '../content/paths.js';
import HeroDiagram from '../components/HeroDiagram.jsx';
import Walkthrough from '../components/mdx/Walkthrough.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';

const LoadBalancerSim = lazy(() => import('../widgets/LoadBalancerSim.jsx'));
import { DomainIcon, GlyphIcon, NODE_GLYPHS, domainColor } from '../components/glyphs.jsx';
import { ArrowRight, BookmarkIcon } from '../components/Icons.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import { FONTS, fontById, useReading } from '../lib/reading.js';
import { SizeStepper } from '../components/layout/ReadingMenu.jsx';

const NO_SAVED = {};
const CARD_LIMIT = 6;
const byKey = Object.fromEntries(topics.map((t) => [t.key, t]));

function useLibraryStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    loadAllRaw().then((all) => {
      const cards = all.flatMap(({ topic, raw }) => parseCards(topic, raw));
      setStats({
        cards,
        walkthroughs: all.reduce((n, { raw }) => n + (raw.match(/<Walkthrough\b/g) || []).length, 0),
        diagrams: all.reduce((n, { raw }) => n + (raw.match(/```mermaid/g) || []).length, 0),
      });
    });
  }, []);
  return stats;
}

// Counts up once, after the boot screen has gone, so the numbers feel live.
function CountUp({ value, ms = 1100 }) {
  const [n, setN] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? value : 0));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
    let raf = 0;
    let t0 = 0;
    const run = (now) => {
      if (!document.documentElement.classList.contains('app-ready')) {
        raf = requestAnimationFrame(run);
        return;
      }
      t0 ||= now + 650;
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      setN(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return n;
}

const NUM_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen'];

export default function Home() {
  const { isDone } = useProgress();
  const [drill] = useDrillState();
  const [last] = useStored('last', null);
  const [saved] = useStored('saved', NO_SAVED);
  const stats = useLibraryStats();

  const doneCount = topics.filter((t) => isDone(t.key)).length;
  const mastered = Object.values(drill).filter((v) => v === 'known').length;
  const lastTopic = byKey[last];
  const resume = lastTopic && !isDone(lastTopic.key) ? lastTopic : null;
  const savedTopics = topics.filter((t) => saved[t.key]).sort((a, b) => saved[b.key] - saved[a.key]);
  const plannedTotal = domains.reduce((n, d) => n + d.planned.length, 0);

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">
            <i /> Free notebook for system design, AI agents, HLD and LLD
          </span>
          <h1 aria-label="Learn system design by watching it run">
            {'Learn system design by watching it run'.split(' ').map((w, i) => (
              <span key={i} className="hw" style={{ '--i': i }} aria-hidden="true">
                {w}{' '}
              </span>
            ))}
          </h1>
          <p className="lede">
            Every topic comes with a request you can follow hop by hop, a simulator you can break, and the follow-up questions interviewers actually ask. No account, works
            offline.
          </p>
          <div className="hero-actions">
            {resume ? (
              <Link to={topicHref(resume)} className="btn btn-accent btn-lg btn-resume" style={{ '--dc': domainColor(resume.domain) }}>
                <span className="btn-resume-text">
                  <small>Pick up where you left off</small>
                  {resume.title}
                </span>
                <ArrowRight width={16} height={16} />
              </Link>
            ) : (
              <Link to={topicHref(topics[0])} className="btn btn-accent btn-lg">
                Start with {topics[0].title} <ArrowRight width={16} height={16} />
              </Link>
            )}
            <button className="btn btn-lg" onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}>
              See how it works
            </button>
          </div>
          <dl className="hero-proof">
            <div>
              <dt>Topics</dt>
              <dd><CountUp value={topics.length} /></dd>
            </div>
            <div>
              <dt>Walkthroughs</dt>
              <dd>{stats ? <CountUp value={stats.walkthroughs} /> : '…'}</dd>
            </div>
            <div>
              <dt>Diagrams</dt>
              <dd>{stats ? <CountUp value={stats.diagrams} /> : '…'}</dd>
            </div>
            <div>
              <dt>Questions</dt>
              <dd>{stats ? <CountUp value={stats.cards.length} /> : '…'}</dd>
            </div>
          </dl>
        </div>
        <div className="hero-art">
          <HeroDiagram />
        </div>
      </section>

      <TopicTicker />

      <Story stats={stats} drill={drill} doneCount={doneCount} mastered={mastered} />

      {savedTopics.length > 0 && (
        <section>
          <SectionHead title="Saved for later" />
          <div className="saved-row">
            {savedTopics.map((t) => (
              <Link key={t.key} to={topicHref(t)} className="saved-card">
                <BookmarkIcon width={14} height={14} filled />
                <span className="saved-title">{t.title}</span>
                <span className="saved-domain">{domains.find((d) => d.id === t.domain)?.short}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionHead kicker="04 · Pick a route" title="Follow a path, not a pile of links" note="Curated sequences across domains. Progress counts topics you mark complete." />
        <div className="path-grid">
          {PATHS.map((p) => {
            const steps = p.steps.map((k) => byKey[k]).filter(Boolean);
            const done = steps.filter((t) => isDone(t.key)).length;
            const next = steps.find((t) => !isDone(t.key)) || steps[0];
            return (
              <article key={p.id} className="path-card">
                <div className="path-top">
                  <ProgressRing value={steps.length ? done / steps.length : 0} size={48}>
                    <span >{Math.round((done / Math.max(1, steps.length)) * 100)}%</span>
                  </ProgressRing>
                  <div>
                    <h3>
                      <Link to={`/path/${p.id}`}>{p.title}</Link>
                    </h3>
                    <span className="path-meta">{p.duration}</span>
                  </div>
                </div>
                <p>{p.tagline}</p>
                <ol className="path-steps" aria-label="Steps">
                  {steps.map((t) => (
                    <li key={t.key} className={isDone(t.key) ? 'is-done' : t === next ? 'is-next' : ''} title={t.title} style={{ '--dc': domainColor(t.domain) }} />
                  ))}
                </ol>
                <div className="path-foot">
                  {next && (
                    <Link to={topicHref(next)} className="path-next">
                      {done ? 'Next' : 'Start'}: <b>{next.title}</b>
                      <ArrowRight width={14} height={14} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHead kicker="The whole map" title={`${NUM_WORDS[domains.length] || domains.length} domains, one notebook`} note="From the vocabulary to full case studies, AI agents and the interview itself." />
        <div className="domain-grid">
          {domains.map((d) => {
            const done = d.topics.filter((t) => isDone(t.key)).length;
            const color = domainColor(d.id);
            return (
              <article key={d.id} className="domain-card" style={{ '--dc': color }}>
                <Link to={`/${d.id}`} className="domain-card-head">
                  <span className="domain-icon">
                    <DomainIcon id={d.id} size={22} />
                  </span>
                  <span className="domain-card-titles">
                    <span className="domain-card-num">{d.number}</span>
                    <h3>{d.title}</h3>
                  </span>
                  <ProgressRing value={d.topics.length ? done / d.topics.length : 0} size={38} stroke={3.5} color={color}>
                    <span className="small">{done}</span>
                  </ProgressRing>
                </Link>
                <p className="domain-card-blurb">{d.blurb}</p>
                <ul className="domain-card-topics">
                  {d.topics.slice(0, CARD_LIMIT).map((t) => (
                    <li key={t.key}>
                      <Link to={topicHref(t)} className={isDone(t.key) ? 'is-done' : ''}>
                        <i className={`dot ${isDone(t.key) ? 'done' : ''}`} />
                        {t.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to={`/${d.id}`} className="domain-card-foot">
                  <span>
                    {d.topics.length} topics
                    {d.topics.length > CARD_LIMIT ? ` · ${d.topics.length - CARD_LIMIT} more` : ''}
                  </span>
                  <ArrowRight width={14} height={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHead kicker="More things to break" title="Six simulators" note="Hands-on models of the ideas that are hardest to picture." />
        <div className="sim-grid">
          {SIMULATORS.map((s) => {
            const t = byKey[s.topic];
            if (!t) return null;
            return (
              <Link key={s.name} to={topicHref(t)} className="sim-card" style={{ '--dc': domainColor(t.domain) }}>
                <span className="sim-icon">
                  <GlyphIcon d={NODE_GLYPHS[s.kind]} size={20} />
                </span>
                <span className="sim-name">{s.name}</span>
                <span className="sim-blurb">{s.blurb}</span>
                <span className="sim-topic">in {t.title}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <ReadYourWay />

      <section className="home-bottom">
        <div className="tip-strip">
          <h2 className="section-label">How to answer</h2>
          <p>
            Interviewers aren’t grading memorised facts. They want <b>trade-offs</b> (latency vs consistency, cost vs performance), <b>when</b> you’d pick each design
            (SQL vs NoSQL, cache vs CDN, queue vs pub/sub), and how the system <b>fails and scales</b>.
          </p>
        </div>
        {plannedTotal > 0 && (
          <div className="roadmap">
            <h2 className="section-label">Coming next</h2>
            <ul className="planned-list">
              {domains.flatMap((d) => d.planned.map((p) => <li key={`${d.id}-${p}`} style={{ '--dc': domainColor(d.id) }}>{p}</li>))}
            </ul>
          </div>
        )}
      </section>

      <FinalCta />
      <SiteFooter />
    </div>
  );
}

function ReadYourWay() {
  const [r, update] = useReading();
  const openDial = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('sn:open-dial', { detail: { x: b.left + b.width / 2, y: b.top + b.height / 2 } }));
  };
  const quick = ['geist', 'literata', 'atkinson', 'opendyslexic'].map((id) => FONTS.find((f) => f.id === id)).filter(Boolean);
  return (
    <section className="read-way">
      <div className="rw-copy">
        <h2>Read it your way</h2>
        <p>
          Long technical reading is tiring. Pick the size, typeface and spacing that work for your eyes, including fonts designed for low vision and dyslexia. Your
          settings follow you to every page.
        </p>
        <ul className="rw-list">
          <li>
            <b>The dial.</b> Right-click anywhere, or press <kbd>.</kbd>, and a dial opens under your cursor. Scroll on it to resize text.
          </li>
          <li>
            <b>Reading ruler.</b> Highlights the line under your pointer and dims the rest. <kbd>⇧R</kbd>
          </li>
          <li>
            <b>Focus mode.</b> Hides the sidebar and outline so only the text is left.
          </li>
          <li>
            <b>Everything from the keyboard.</b> <kbd>⌘K</kbd> searches topics and changes any setting.
          </li>
        </ul>
      </div>
      <div className="rw-demo">
        <div className="rw-sample" style={{ fontFamily: fontById(r.font).stack, fontSize: Math.min(r.size + 2, 24) }}>
          A quorum of W + R &gt; N guarantees every read overlaps the latest write.
        </div>
        <div className="rw-controls">
          <div className="rw-row">
            <span>Text size</span>
            <SizeStepper />
          </div>
          <div className="rw-row">
            <span>Typeface</span>
            <div className="rw-fonts">
              {quick.map((f) => (
                <button key={f.id} className={r.font === f.id ? 'is-on' : ''} onClick={() => update({ font: f.id })} style={{ fontFamily: f.stack }} title={f.note}>
                  {f.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
          <div className="rw-row">
            <span>Reading ruler</span>
            <button className={`rw-switch ${r.ruler ? 'is-on' : ''}`} role="switch" aria-checked={r.ruler} onClick={() => update({ ruler: !r.ruler })}>
              <i />
            </button>
          </div>
        </div>
        <button className="btn btn-accent rw-dial" onClick={openDial}>
          Open the dial here
        </button>
      </div>
    </section>
  );
}

function SiteFooter() {
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  return (
    <footer className="site-footer">
      <div className="sf-brand">
        <span className="sf-name">
          Systems<b>Notebook</b>
        </span>
        <p>System design, HLD and LLD notes with flows you can step through. Works offline once installed.</p>
      </div>
      <nav className="sf-col" aria-label="Domains">
        <span className="sf-head">Domains</span>
        {domains.map((d) => (
          <Link key={d.id} to={`/${d.id}`}>
            {d.title}
          </Link>
        ))}
      </nav>
      <nav className="sf-col" aria-label="Study">
        <span className="sf-head">Study</span>
        {PATHS.map((p) => (
          <Link key={p.id} to={`/path/${p.id}`}>
            {p.title}
          </Link>
        ))}
        <Link to="/drill">Interview drill</Link>
      </nav>
      <div className="sf-col">
        <span className="sf-head">Shortcuts</span>
        <span>
          <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd> search and commands
        </span>
        <span>
          <kbd>.</kbd> or right-click: dial
        </span>
        <span>
          <kbd>[</kbd> collapse sidebar
        </span>
        <span>
          <kbd>+</kbd> <kbd>−</kbd> text size
        </span>
        <span>
          <kbd>⇧R</kbd> reading ruler
        </span>
      </div>
      <p className="sf-note">Progress, notes and settings stay in this browser. No account, no tracking.</p>
    </footer>
  );
}

function SectionHead({ kicker, title, note }) {
  return (
    <header className="section-head">
      {kicker && <span className="section-kicker">{kicker}</span>}
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </header>
  );
}

function DailyQuestion({ cards, drill }) {
  const day = Math.floor(Date.now() / 86400000);
  const pool = useMemo(() => {
    const open = cards.filter((c) => drill[c.id] !== 'known');
    return open.length ? open : cards;
  }, [cards]); // eslint-disable-line react-hooks/exhaustive-deps
  const [offset, setOffset] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = pool[(day + offset) % pool.length];
  const html = useMemo(() => marked.parse(card.a.replace(/<\/?[A-Z][^>]*>/g, '')), [card]);

  return (
    <article className="daily-card">
      <header>
        <span className="continue-kicker">Question of the day</span>
        <Link to={topicHref(card.topic)} className="tag">
          {card.topic.title}
        </Link>
      </header>
      <h3>{card.q}</h3>
      {revealed ? (
        <div className="prose daily-answer" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="muted">Answer it out loud first, then check.</p>
      )}
      <div className="daily-actions">
        {!revealed ? (
          <button className="btn btn-primary btn-sm" onClick={() => setRevealed(true)}>
            Reveal answer
          </button>
        ) : (
          <Link className="btn btn-primary btn-sm" to={`/drill?topic=${encodeURIComponent(card.topic.key)}`}>
            Drill this topic
          </Link>
        )}
        <button
          className="btn btn-sm btn-ghost"
          onClick={() => {
            setOffset((o) => o + 1);
            setRevealed(false);
          }}
        >
          Another one
        </button>
      </div>
    </article>
  );
}

function TopicTicker() {
  const rows = [topics.filter((_, i) => i % 2 === 0), topics.filter((_, i) => i % 2 === 1)];
  return (
    <section className="ticker" aria-label="All topics">
      {rows.map((row, r) => (
        <div key={r} className={`ticker-row ${r ? 'is-reverse' : ''}`}>
          <div className="ticker-track">
            {[...row, ...row].map((t, i) => (
              <Link key={`${t.key}-${i}`} to={topicHref(t)} className="ticker-chip" style={{ '--dc': domainColor(t.domain) }} tabIndex={i >= row.length ? -1 : 0} aria-hidden={i >= row.length}>
                <i /> {t.title}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

const LB_NODES = [
  { id: 'client', label: 'Browser', sub: 'user in Pune', x: 9, y: 50, kind: 'client' },
  { id: 'dns', label: 'DNS', sub: 'Route 53', x: 36, y: 14, kind: 'external' },
  { id: 'lb', label: 'Load balancer', sub: 'ALB · L7', x: 40, y: 62, kind: 'lb' },
  { id: 's1', label: 'App server 1', sub: '10.0.1.11', x: 84, y: 18, kind: 'service' },
  { id: 's2', label: 'App server 2', sub: '10.0.2.12', x: 84, y: 52, kind: 'service' },
  { id: 's3', label: 'App server 3', sub: 'failing /healthz', x: 84, y: 86, kind: 'service' },
];
const LB_STEPS = [
  { from: 'client', to: 'dns', label: 'resolve example.com', detail: 'The browser asks DNS for the IP of example.com. DNS returns the load balancer address, never a backend IP.' },
  { from: 'dns', to: 'client', label: 'A 203.0.113.10', detail: 'The answer is cached for its TTL. Cloud load balancers return several IPs, one per availability zone.' },
  { from: 'client', to: 'lb', label: 'TLS handshake + GET /cart', detail: 'The browser opens a TLS connection to the load balancer, which holds the certificate and decrypts the request.' },
  { from: 'lb', to: 's3', label: 'GET /healthz → timeout', tone: 'bad', detail: 'Health checks run constantly. Server 3 failed three probes in a row, so it is out of the pool.' },
  { from: 'lb', to: 'lb', label: 'pick: least connections', detail: 'Only servers 1 and 2 are eligible. Server 2 has fewer open connections, so it wins.' },
  { from: 'lb', to: 's2', label: 'GET /cart + X-Forwarded-For', detail: 'The request is forwarded over a pooled connection, with X-Forwarded-For so the app sees the real client IP.' },
  { from: 's2', to: 'lb', label: '200 OK', tone: 'ok', detail: 'Server 2 answers. It never talks to the client directly.' },
  { from: 'lb', to: 'client', label: '200 OK (encrypted)', tone: 'ok', detail: 'The response goes back on the client’s TLS session. To the user, example.com is one machine.' },
];

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: '0px 0px -25% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Chapter({ n, kicker, title, children, aside, flip }) {
  const [ref, seen] = useSeen();
  return (
    <article ref={ref} className={`chapter ${flip ? 'is-flip' : ''} ${seen ? 'is-seen' : ''}`}>
      <span className="chapter-pin" aria-hidden="true">
        {n}
      </span>
      <div className="chapter-copy">
        <span className="section-kicker">{kicker}</span>
        <h3>{title}</h3>
        {children}
      </div>
      <div className="chapter-demo">{aside}</div>
    </article>
  );
}

function Story({ stats, drill }) {
  const lb = byKey['traffic-edge/load-balancers'];
  return (
    <section className="story" id="story">
      <header className="story-head">
        <span className="section-kicker">How it works</span>
        <h2>Diagrams are frozen. Systems aren’t.</h2>
        <p>
          Most notes show you boxes and arrows and leave the movement to your imagination. Here, every idea is taught in three moves, and all three are live on this
          page. Try them.
        </p>
      </header>

      <div className="chapters">
        <Chapter
          n="01"
          kicker="Follow one request"
          title="See every hop, in order"
          aside={
            <ErrorBoundary label="Walkthrough failed to load">
              <Walkthrough title="One HTTPS request through an L7 load balancer" height={300} nodes={LB_NODES} steps={LB_STEPS} />
            </ErrorBoundary>
          }
        >
          <p>Press play, or use the arrow keys. Each step names who talks to whom, what is on the wire, and why it happens.</p>
          <ul className="chapter-points">
            <li>DNS gives you the load balancer, never a server</li>
            <li>Health checks quietly remove a broken server</li>
            <li>The load balancer picks the least busy healthy server</li>
          </ul>
          {lb && (
            <Link to={topicHref(lb)} className="loop-cta">
              Read Load Balancers <ArrowRight width={14} height={14} />
            </Link>
          )}
        </Chapter>

        <Chapter
          n="02"
          kicker="Now break it"
          title="Kill a server and watch what happens"
          flip
          aside={
            <ErrorBoundary label="Simulator failed to load">
              <Suspense fallback={<div className="chapter-loading">Loading simulator…</div>}>
                <LoadBalancerSim />
              </Suspense>
            </ErrorBoundary>
          }
        >
          <p>Simulators turn trade-offs into something you can feel. This is the real one from the Load Balancers topic.</p>
          <ul className="chapter-points">
            <li>Click a server to fail its health check</li>
            <li>Switch to IP hash and watch clients reshuffle</li>
            <li>Compare least connections with round robin under slow requests</li>
          </ul>
          <span className="chapter-note">Five more simulators: hash ring, token bucket, CAP, cache eviction and sharding.</span>
        </Chapter>

        <Chapter
          n="03"
          kicker="Explain it"
          title="Answer out loud, then check"
          aside={stats && stats.cards.length > 0 ? <DailyQuestion cards={stats.cards} drill={drill} /> : <div className="chapter-loading">Loading questions…</div>}
        >
          <p>Every topic ends with the questions interviewers ask next. Say your answer, reveal the model one, and grade yourself honestly.</p>
          <ul className="chapter-points">
            <li>{stats ? stats.cards.length : 600} questions across {domains.length} domains</li>
            <li>Shuffle by topic, domain or only the ones you missed</li>
            <li>Keyboard first: space, 1 and 2</li>
          </ul>
          <Link to="/drill" className="loop-cta">
            Open the drill <ArrowRight width={14} height={14} />
          </Link>
        </Chapter>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta">
      <div>
        <h2>Your next interview has a system design round</h2>
        <p>Begin with {topics[0].title.toLowerCase()}, the first topic, and keep going one page at a time. Every topic ends with the questions interviewers ask.</p>
      </div>
      <div className="final-actions">
        <Link to={topicHref(topics[0])} className="btn btn-accent btn-lg">
          Start the first topic <ArrowRight width={16} height={16} />
        </Link>
        <Link to="/foundations" className="btn btn-lg final-ghost">
          Browse the library
        </Link>
      </div>
    </section>
  );
}
