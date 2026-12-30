import { useEffect, useMemo, useRef, useState } from 'react';
import { DomainIcon, domainColor } from './glyphs.jsx';
import { SearchIcon } from './Icons.jsx';

/*
  Searchable, grouped dropdown for choosing a question deck.
  value: 'all' | 'domain:<id>' | '<topic key>'
  groups: [{ id, title, number, total, mastered, topics: [{ key, title, total, mastered }] }]
*/
export default function DeckPicker({ value, onChange, groups, allTotal, allMastered }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const options = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = [];
    if (!needle) out.push({ value: 'all', label: 'All topics', total: allTotal, mastered: allMastered, kind: 'all' });
    for (const g of groups) {
      const topics = g.topics.filter((t) => !needle || t.title.toLowerCase().includes(needle) || g.title.toLowerCase().includes(needle));
      if (!topics.length) continue;
      out.push({ value: `domain:${g.id}`, label: `All of ${g.title}`, total: g.total, mastered: g.mastered, kind: 'domain', group: g });
      topics.forEach((t) => out.push({ value: t.key, label: t.title, total: t.total, mastered: t.mastered, kind: 'topic', group: g }));
    }
    return out;
  }, [groups, q, allTotal, allMastered]);

  const current = useMemo(() => {
    if (value === 'all') return { label: 'All topics', sub: `${allTotal} questions`, domain: null };
    if (value.startsWith('domain:')) {
      const g = groups.find((x) => x.id === value.slice(7));
      return g ? { label: g.title, sub: `${g.total} questions · whole domain`, domain: g.id } : { label: 'All topics', sub: '' };
    }
    for (const g of groups) {
      const t = g.topics.find((x) => x.key === value);
      if (t) return { label: t.title, sub: `${t.total} questions · ${g.title}`, domain: g.id };
    }
    return { label: 'All topics', sub: '' };
  }, [value, groups, allTotal]);

  useEffect(() => {
    if (!open) return undefined;
    setQ('');
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setTimeout(() => inputRef.current?.focus(), 0);
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const pick = (o) => {
    if (!o) return;
    onChange(o.value);
    setOpen(false);
  };

  const onKey = (e) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(options.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pick(options[active]);
    }
  };

  return (
    <div className="deck-picker" ref={ref}>
      <button
        className={`deck-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{ '--dc': current.domain ? domainColor(current.domain) : 'var(--ink)' }}
      >
        <span className="deck-icon">
          {current.domain ? (
            <DomainIcon id={current.domain} size={18} />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="6" width="14" height="14" rx="2" />
              <path d="M7 3h12a2 2 0 0 1 2 2v12" />
            </svg>
          )}
        </span>
        <span className="deck-text">
          <span className="deck-label">{current.label}</span>
          <span className="deck-sub">{current.sub}</span>
        </span>
        <svg className="deck-chevron" width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="deck-pop" role="dialog" aria-label="Choose a deck" onKeyDown={onKey}>
          <div className="deck-search">
            <SearchIcon width={16} height={16} />
            <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a topic or domain…" aria-label="Filter decks" />
          </div>
          <ul className="deck-list" role="listbox" ref={listRef}>
            {options.length === 0 && <li className="deck-empty">No topic matches “{q}”.</li>}
            {options.map((o, i) => {
              const pct = o.total ? o.mastered / o.total : 0;
              const showHeader = o.kind === 'domain';
              return (
                <li key={o.value} role="none">
                  {showHeader && (
                    <div className="deck-group" style={{ '--dc': domainColor(o.group.id) }}>
                      <span className="deck-group-icon">
                        <DomainIcon id={o.group.id} size={14} />
                      </span>
                      <span className="mono">{o.group.number}</span> {o.group.title}
                    </div>
                  )}
                  <button
                    role="option"
                    aria-selected={value === o.value}
                    className={`deck-option kind-${o.kind} ${i === active ? 'is-active' : ''} ${value === o.value ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(o)}
                    style={o.group ? { '--dc': domainColor(o.group.id) } : undefined}
                  >
                    <span className="deck-option-label">{o.label}</span>
                    <span className="deck-meter" aria-label={`${o.mastered} of ${o.total} mastered`}>
                      <i style={{ width: `${pct * 100}%` }} />
                    </span>
                    <span className="deck-count mono">
                      {o.mastered > 0 ? `${o.mastered}/` : ''}
                      {o.total}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="deck-foot muted">
            <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>enter</kbd> to pick
          </div>
        </div>
      )}
    </div>
  );
}
