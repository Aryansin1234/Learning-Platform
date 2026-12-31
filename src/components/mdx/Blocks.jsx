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

export function Callout({ type = 'note', title, children }) {
  return (
    <aside className={`callout callout-${type}`}>
      <div className="callout-title">{title || LABELS[type] || type}</div>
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

export function Table(props) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}
