import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marked } from 'marked';
import { domains, loadAllRaw, topicHref } from '../lib/catalog.js';
import { useDrillState } from '../lib/store.js';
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
  { value: 'all', label: 'All' },
  { value: 'review', label: 'To review' },
  { value: 'known', label: 'Mastered' },
];

export default function Drill() {
  const [params, setParams] = useSearchParams();
  const [all, setAll] = useState(null);
  const [state, setState] = useDrillState();
  const [order, setOrder] = useState(null);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [status, setStatus] = useState('all');
  const [session, setSession] = useState({ known: 0, again: 0 });

  useEffect(() => {
    loadAllRaw().then((raws) => setAll(raws.flatMap(({ topic, raw }) => parseCards(topic, raw))));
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
    if (status === 'review') return scoped.filter((c) => state[c.id] !== 'known');
    if (status === 'known') return scoped.filter((c) => state[c.id] === 'known');
    return scoped;
  }, [scoped, status]); // eslint-disable-line react-hooks/exhaustive-deps
  // `state` is left out on purpose: grading a card shouldn't reshuffle the deck mid-session.

  useEffect(() => {
    setOrder(deck.map((_, i) => i));
    setPos(0);
    setRevealed(false);
    setSession({ known: 0, again: 0 });
  }, [deck]);

  const card = order && deck[order[pos]];
  const scopedKnown = scoped.filter((c) => state[c.id] === 'known').length;

  const mark = useCallback(
    (verdict) => {
      if (!card) return;
      setState((s) => ({ ...s, [card.id]: verdict }));
      setSession((s) => ({ ...s, [verdict]: s[verdict] + 1 }));
      setRevealed(false);
      setPos((p) => Math.min(p + 1, deck.length));
    },
    [card, deck.length, setState]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(e.target.tagName) || e.target.closest?.('.deck-picker')) return;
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
          <p className="lede">Answer each question as you would in the room, reveal, then grade yourself honestly. Progress stays in this browser.</p>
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

      <div className="drill-bar">
        {all ? (
          <DeckPicker value={value} onChange={setFilter} groups={groups} allTotal={all.length} allMastered={Object.values(state).filter((v) => v === 'known').length} />
        ) : (
          <div className="deck-trigger is-loading">Loading questions…</div>
        )}
        <div className="segmented status-seg" role="radiogroup" aria-label="Card status">
          {STATUS.map((s) => (
            <button key={s.value} role="radio" aria-checked={status === s.value} className={status === s.value ? 'is-on' : ''} onClick={() => setStatus(s.value)}>
              {s.label}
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
          disabled={!deck.length}
        >
          <ShuffleIcon width={15} height={15} /> Shuffle
        </button>
      </div>

      {all && deck.length === 0 && (
        <div className="drill-empty">
          <h3>{status === 'review' ? 'Everything here is mastered.' : status === 'known' ? 'Nothing mastered yet in this deck.' : 'No questions for this deck.'}</h3>
          <p className="muted">{status === 'review' ? 'Switch to All to go through them again.' : 'Pick another deck or status.'}</p>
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
                      <button className="btn btn-lg btn-again" onClick={() => mark('again')}>
                        Review again <kbd>1</kbd>
                      </button>
                      <button className="btn btn-lg btn-got" onClick={() => mark('known')}>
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
