import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marked } from 'marked';
import { domains, loadAllRaw, topicHref } from '../lib/catalog.js';
import { useDrillState, useReviewSchedule } from '../lib/store.js';
import { isReviewDue, scheduleReview, selectDueReviews } from '../lib/review.js';
import { parseCards, slugify } from '../lib/text.js';
import { ShuffleIcon } from '../components/Icons.jsx';
import DeckPicker from '../components/DeckPicker.jsx';
import { DomainIcon, domainColor } from '../components/glyphs.jsx';
import ProgressRing from '../components/ProgressRing.jsx';

// Answers are MDX; drop JSX tags and keep the markdown.
const renderAnswer = (md) => marked.parse(md.replace(/<\/?[A-Z][^>]*>/g, ''));

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const STATUS = [
  { value: 'due', label: 'Due & new' },
  { value: 'all', label: 'All' },
  { value: 'review', label: 'To review' },
  { value: 'known', label: 'Mastered' },
];

export default function Drill() {
  const [params, setParams] = useSearchParams();
  const [all, setAll] = useState(null);
  const [state, setState] = useDrillState();
  const [reviews, setReviews] = useReviewSchedule();
  const [clock, setClock] = useState(Date.now);
  const [queueVersion, setQueueVersion] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [grading, setGrading] = useState(false);
  const gradingRef = useRef(false);
  const [order, setOrder] = useState(null);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [status, setStatus] = useState(() => STATUS.some((option) => option.value === params.get('status')) ? params.get('status') : 'all');
  const [session, setSession] = useState({ known: 0, again: 0 });
  const requestedStatus = params.get('status');
  const scheduledOnly = params.get('scheduled') === '1';
  const queueLimit = Number(params.get('limit'));

  useEffect(() => {
    if (STATUS.some((option) => option.value === requestedStatus)) setStatus(requestedStatus);
  }, [requestedStatus]);

  useEffect(() => {
    loadAllRaw().then((raws) => setAll(raws.flatMap(({ topic, raw }) => parseCards(topic, raw))));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setClock(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const value = params.get('topic') || (params.get('domain') ? `domain:${params.get('domain')}` : 'all');

  const groups = useMemo(() => {
    if (!all) return [];
    const count = (cards) => ({ total: cards.length, mastered: cards.filter((c) => state[c.id] === 'known').length });
    return domains
      .map((d) => {
        const dc = all.filter((c) => c.topic.domain === d.id);
        return {
          id: d.id,
          title: d.title,
          number: d.number,
          ...count(dc),
          topics: d.topics.map((t) => ({ key: t.key, title: t.title, ...count(dc.filter((c) => c.topic.key === t.key)) })).filter((t) => t.total),
        };
      })
      .filter((g) => g.total);
  }, [all, state]);

  const scoped = useMemo(() => {
    if (!all) return [];
    if (params.get('topic')) return all.filter((c) => c.topic.key === params.get('topic'));
    if (params.get('domain')) return all.filter((c) => c.topic.domain === params.get('domain'));
    return all;
  }, [all, params]);

  const deck = useMemo(() => {
    if (status === 'due') return selectDueReviews(scoped, reviews, { scheduledOnly, limit: queueLimit });
    if (status === 'review') return scoped.filter((c) => state[c.id] !== 'known');
    if (status === 'known') return scoped.filter((c) => state[c.id] === 'known');
    return scoped;
  }, [scoped, status, queueVersion]); // eslint-disable-line react-hooks/exhaustive-deps
  // `state` is left out on purpose: grading a card shouldn't reshuffle the deck mid-session.

  useEffect(() => {
    setOrder(deck.map((_, i) => i));
    setPos(0);
    setRevealed(false);
    setSession({ known: 0, again: 0 });
    setFeedback('');
  }, [deck]);

  const card = order && deck[order[pos]];
  const scopedKnown = scoped.filter((c) => state[c.id] === 'known').length;
  const newCount = scoped.filter((c) => !reviews[c.id]).length;
  const dueCount = scoped.filter((c) => reviews[c.id] && isReviewDue(reviews[c.id], clock)).length;
  const nextDue = scoped.reduce((next, c) => {
    const due = Date.parse(reviews[c.id]?.dueAt);
    return due > clock && due < next ? due : next;
  }, Infinity);
  const reviewTime = (date) => new Date(date).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

  const mark = useCallback(
    async (verdict) => {
      if (!card || gradingRef.current) return;
      gradingRef.current = true;
      setGrading(true);
      try {
        const review = await scheduleReview(reviews[card.id], verdict);
        setReviews((s) => ({ ...s, [card.id]: review }));
        setState((s) => ({ ...s, [card.id]: verdict }));
        setSession((s) => ({ ...s, [verdict]: s[verdict] + 1 }));
        setFeedback(`${verdict === 'known' ? 'Got it' : 'Review again'} recorded. Next review: ${new Date(review.dueAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}.`);
        setRevealed(false);
        setPos((p) => Math.min(p + 1, deck.length));
        setClock(Date.now());
      } catch {
        setFeedback('The review could not be scheduled. Please try again.');
      } finally {
        gradingRef.current = false;
        setGrading(false);
      }
    },
    [card, deck.length, reviews, setReviews, setState]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (gradingRef.current) return;
      if (/input|textarea|select/i.test(e.target.tagName) || e.target.closest?.('.deck-picker')) return;
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button, a, [role="radio"]')) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (!card) return;
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && e.key === '1') mark('again');
      else if (revealed && e.key === '2') mark('known');
      else if (e.key === 'ArrowRight') {
        setRevealed(false);
        setPos((p) => Math.min(p + 1, deck.length));
      } else if (e.key === 'ArrowLeft') {
        setRevealed(false);
        setPos((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, revealed, mark, deck.length]);

  const setFilter = (v) => {
    if (v === 'all') setParams({});
    else if (v.startsWith('domain:')) setParams({ domain: v.slice(7) });
    else setParams({ topic: v });
  };

  const color = card ? domainColor(card.topic.domain) : 'var(--accent)';

  return (
    <div className="page drill">
      <header className="drill-head">
        <div>
          <span className="eyebrow mono">Interview drill</span>
          <h1>Say it out loud, then check.</h1>
          <p className="lede">Answer each question as you would in the room, reveal, then grade yourself honestly. Progress and review dates stay in this browser.</p>
        </div>
        {all && (
          <div className="drill-score">
            <ProgressRing value={scoped.length ? scopedKnown / scoped.length : 0} size={76} stroke={6} color="var(--green)">
              <span className="mono">{scoped.length ? Math.round((scopedKnown / scoped.length) * 100) : 0}%</span>
            </ProgressRing>
            <div>
              <b>{scopedKnown}</b> of {scoped.length}
              <span>mastered in this deck</span>
            </div>
          </div>
        )}
      </header>

      {all && (
        <div className="drill-review-summary">
          <span><b>{dueCount}</b> scheduled reviews due</span>
          <span><b>{newCount}</b> unscheduled cards</span>
          {Number.isFinite(nextDue) && <span className="muted">Next scheduled: {reviewTime(nextDue)}</span>}
          {scheduledOnly && status === 'due' && <span>Scheduled-only session{Number.isInteger(queueLimit) && queueLimit > 0 ? ` / up to ${Math.min(queueLimit, 50)} cards` : ''} <button className="btn btn-sm" onClick={() => { setParams({}); setStatus('all'); }}>Open full drill</button></span>}
        </div>
      )}

      <div className="drill-bar">
        {all ? (
          <DeckPicker value={value} onChange={setFilter} groups={groups} allTotal={all.length} allMastered={Object.values(state).filter((v) => v === 'known').length} />
        ) : (
          <div className="deck-trigger is-loading">Loading questions…</div>
        )}
        <div className="segmented status-seg" role="radiogroup" aria-label="Card status">
          {STATUS.map((s) => (
            <button key={s.value} role="radio" aria-checked={status === s.value} className={status === s.value ? 'is-on' : ''} disabled={grading} onClick={() => { setStatus(s.value); setQueueVersion((version) => version + 1); }}>
              {s.value === 'due' && scheduledOnly ? 'Due only' : s.label}
            </button>
          ))}
        </div>
        <button
          className="btn"
          onClick={() => {
            setOrder(shuffle(deck.map((_, i) => i)));
            setPos(0);
            setRevealed(false);
          }}
          disabled={!deck.length || grading}
        >
          <ShuffleIcon width={15} height={15} /> Shuffle
        </button>
      </div>

      <p className="drill-review-feedback muted small" role="status">{feedback}</p>

      {all && deck.length === 0 && (
        <div className="drill-empty">
          <h3>{status === 'due' ? 'No reviews due right now.' : status === 'review' ? 'Everything here is mastered.' : status === 'known' ? 'Nothing mastered yet in this deck.' : 'No questions for this deck.'}</h3>
          <p className="muted">{status === 'due' ? Number.isFinite(nextDue) ? `Next scheduled review: ${reviewTime(nextDue)}.` : 'Pick another deck or switch to All.' : status === 'review' ? 'Switch to All to go through them again.' : 'Pick another deck or status.'}</p>
          {status === 'due' && <button className="btn" onClick={() => { setClock(Date.now()); setQueueVersion((version) => version + 1); }}>Check due reviews</button>}
        </div>
      )}

      {all && deck.length > 0 && (
        <>
          <div className="drill-progress">
            <span className="mono">
              Card {Math.min(pos + 1, deck.length)} / {deck.length}
            </span>
            <span className="drill-segs" aria-hidden="true">
              <i className="seg-known" style={{ width: `${(session.known / deck.length) * 100}%` }} />
              <i className="seg-again" style={{ width: `${(session.again / deck.length) * 100}%` }} />
            </span>
            <span className="mono session-tally">
              <b className="good">{session.known}</b> got · <b className="bad">{session.again}</b> again
            </span>
          </div>

          {card ? (
            <div className="deck-stack" style={{ '--dc': color }}>
              <span className="deck-shadow s2" aria-hidden="true" />
              <span className="deck-shadow s1" aria-hidden="true" />
              <article className={`flashcard ${revealed ? 'is-revealed' : ''}`} key={card.id}>
                <div className="flashcard-top">
                  <Link to={`${topicHref(card.topic)}?s=${encodeURIComponent(slugify(card.q))}`} className="fc-topic">
                    <span className="fc-topic-icon">
                      <DomainIcon id={card.topic.domain} size={14} />
                    </span>
                    {card.topic.title}
                  </Link>
                  {state[card.id] && <span className={`verdict verdict-${state[card.id]}`}>{state[card.id] === 'known' ? 'mastered' : 'reviewing'}</span>}
                </div>
                <h2 className="flashcard-q">{card.q}</h2>
                {revealed ? (
                  <>
                    <div className="prose flashcard-a" dangerouslySetInnerHTML={{ __html: renderAnswer(card.a) }} />
                    <div className="flashcard-actions grade">
                      <button className="btn btn-lg btn-again" disabled={grading} onClick={() => mark('again')}>
                        Review again <kbd>1</kbd>
                      </button>
                      <button className="btn btn-lg btn-got" disabled={grading} onClick={() => mark('known')}>
                        Got it <kbd>2</kbd>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flashcard-actions">
                    <button className="btn btn-primary btn-lg" onClick={() => setRevealed(true)}>
                      Reveal answer <kbd>space</kbd>
                    </button>
                    <button className="btn btn-lg btn-ghost" onClick={() => setPos((p) => Math.min(p + 1, deck.length))}>
                      Skip
                    </button>
                  </div>
                )}
              </article>
            </div>
          ) : (
            <div className="drill-empty done">
              <ProgressRing value={deck.length ? session.known / deck.length : 0} size={96} stroke={7} color="var(--green)">
                <span className="mono">{session.known}</span>
              </ProgressRing>
              <h3>Deck finished</h3>
              <p className="muted">
                {session.known} got it · {session.again} to review again
              </p>
              <div className="flashcard-actions" style={{ justifyContent: 'center' }}>
                {status === 'due' && <button className="btn btn-primary" onClick={() => { setClock(Date.now()); setQueueVersion((version) => version + 1); }}>Check due reviews</button>}
                {session.again > 0 && (
                  <button className="btn btn-primary" onClick={() => setStatus('review')}>
                    Review the ones I missed
                  </button>
                )}
                <button
                  className="btn"
                  onClick={() => {
                    setOrder(shuffle(deck.map((_, i) => i)));
                    setPos(0);
                    setSession({ known: 0, again: 0 });
                  }}
                >
                  Go again, shuffled
                </button>
              </div>
            </div>
          )}
          <p className="muted small drill-keys">
            <kbd>space</kbd> reveal · <kbd>1</kbd> review again · <kbd>2</kbd> got it · <kbd>←</kbd> <kbd>→</kbd> move
          </p>
        </>
      )}
    </div>
  );
}
