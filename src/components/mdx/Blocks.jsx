import { useState } from 'react';
import { slugify } from '../../lib/text.js';

const LABELS = {
  note: 'Note',
  tip: 'Tip',
  warning: 'Watch out',
  trend: 'What’s new (2025–26)',
  analogy: 'Analogy',
  tldr: 'In one breath',
  interview: 'Interview angle',
  example: 'In the real world',
  key: 'Key takeaway',
};

const CALLOUT_ICONS = {
  note: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5M12 8h.01',
  tip: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3Z',
  warning: 'M12 3.5 2.5 20h19zM12 10v4.5M12 17.5h.01',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  analogy: 'M4 6.5h7a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4zM20 6.5h-5a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h5z',
  tldr: 'M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5z',
  interview: 'M4 5.5h16v10H10l-4 3.5v-3.5H4zM8 9.5h8M8 12.5h5',
  example: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18',
};

export function Callout({ type = 'note', title, children }) {
  const icon = CALLOUT_ICONS[type];
  return (
    <aside className={`callout callout-${type}`}>
      <div className="callout-title">
        {icon && (
          <svg className="callout-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={icon} />
          </svg>
        )}
        {title || LABELS[type] || type}
      </div>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

// Renders `inline code` inside plain string props.
function inline(text) {
  return String(text)
    .split(/(`[^`]+`)/)
    .map((part, i) => (part.startsWith('`') && part.endsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part));
}

// Animated <details>: clicks slide the answer open and closed; anything that sets
// `open` directly (print, deep links, search) still works because open = fully shown.
const QA_MS = 320;
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function toggleQa(e) {
  const d = e.currentTarget.parentElement;
  if (reduceMotion()) return;
  e.preventDefault();
  clearTimeout(d._qaT);
  if (!d.open || d.classList.contains('is-closing')) {
    d.classList.remove('is-closing');
    d.classList.add('is-pre');
    d.open = true;
    void d.offsetHeight;
    d.classList.remove('is-pre');
  } else {
    d.classList.add('is-closing');
    d._qaT = setTimeout(() => {
      d.open = false;
      d.classList.remove('is-closing');
    }, QA_MS);
  }
}

export function QA({ q, children }) {
  return (
    <details className="qa" id={slugify(q)}>
      <summary onClick={toggleQa}>
        <span className="qa-num" aria-hidden="true" />
        <span className="qa-q">{inline(q)}</span>
        <span className="qa-toggle" aria-hidden="true" />
      </summary>
      <div className="qa-wrap">
        <div className="qa-clip">
          <div className="qa-body">{children}</div>
        </div>
      </div>
    </details>
  );
}

export function Quiz({ q, options = [], answer = 0, explain }) {
  const [picked, setPicked] = useState(null);
  const done = picked !== null;
  return (
    <div className={`quiz ${done ? (picked === answer ? 'is-right' : 'is-wrong') : ''}`}>
      <div className="quiz-head">
        <span className="quiz-kicker">Check yourself</span>
        {done && (
          <button className="quiz-retry" onClick={() => setPicked(null)}>
            Try again
          </button>
        )}
      </div>
      <p className="quiz-q">{inline(q)}</p>
      <div className="quiz-options" role="radiogroup">
        {options.map((o, i) => {
          const state = !done ? '' : i === answer ? 'is-answer' : i === picked ? 'is-picked' : 'is-dim';
          return (
            <button key={i} role="radio" aria-checked={picked === i} className={state} disabled={done} onClick={() => setPicked(i)}>
              <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
              <span>{inline(o)}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <p className="quiz-explain" aria-live="polite">
          <b>{picked === answer ? 'Correct. ' : 'Not quite. '}</b>
          {explain && inline(explain)}
        </p>
      )}
    </div>
  );
}

export function ProsCons({ pros = [], cons = [], prosTitle = 'Advantages', consTitle = 'Trade-offs' }) {
  return (
    <div className="proscons">
      <div className="pc pc-pros">
        <h4>{prosTitle}</h4>
        <ul>
          {pros.map((p, i) => (
            <li key={i}>{inline(p)}</li>
          ))}
        </ul>
      </div>
      <div className="pc pc-cons">
        <h4>{consTitle}</h4>
        <ul>
          {cons.map((c, i) => (
            <li key={i}>{inline(c)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Side-by-side comparison cards: <Compare items={[{ title, points: [] }]} />
export function Compare({ items = [] }) {
  return (
    <div className="compare" style={{ '--cols': items.length }}>
      {items.map((it, i) => (
        <div className="compare-card" key={i}>
          <h4>{it.title}</h4>
          {it.tagline && <p className="compare-tag">{inline(it.tagline)}</p>}
          <ul>
            {(it.points || []).map((p, j) => (
              <li key={j}>{inline(p)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Compact list of numbers or facts worth memorising: <KeyNumbers items={[{ value, label }]} />
export function KeyNumbers({ items = [] }) {
  return (
    <div className="key-numbers">
      {items.map((it, i) => (
        <div className="key-number" key={i}>
          <span className="kn-value">{it.value}</span>
          <span className="kn-label">{inline(it.label)}</span>
        </div>
      ))}
    </div>
  );
}

// Numbered process: <Steps items={[{ title, detail }]} />
export function Steps({ items = [] }) {
  return (
    <ol className="steps">
      {items.map((it, i) => (
        <li className="step" key={i}>
          <span className="step-num" aria-hidden="true">{i + 1}</span>
          <div className="step-text">
            <b>{inline(it.title)}</b>
            {it.detail && <p>{inline(it.detail)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Stacked architecture layers, top of the stack first: <Layers items={[{ title, detail, tags: [] }]} />
export function Layers({ title, items = [] }) {
  return (
    <figure className="layers" style={{ '--n': items.length }}>
      {title && <figcaption className="layers-title">{title}</figcaption>}
      {items.map((it, i) => (
        <div className="layer" key={i} style={{ '--i': i }}>
          <div className="layer-main">
            <b>{inline(it.title)}</b>
            {it.detail && <span>{inline(it.detail)}</span>}
          </div>
          {it.tags && (
            <div className="layer-tags">
              {it.tags.map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </figure>
  );
}

// History or rollout sequence: <Timeline items={[{ when, title, detail }]} />
export function Timeline({ items = [] }) {
  return (
    <ol className="timeline">
      {items.map((it, i) => (
        <li key={i}>
          <span className="tl-when">{it.when}</span>
          <div className="tl-body">
            <b>{inline(it.title)}</b>
            {it.detail && <p>{inline(it.detail)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

// Glossary grid: <Terms items={[{ term, def }]} />
export function Terms({ items = [] }) {
  return (
    <dl className="terms">
      {items.map((it, i) => (
        <div className="term" key={i}>
          <dt>{inline(it.term)}</dt>
          <dd>{inline(it.def)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Table(props) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}
