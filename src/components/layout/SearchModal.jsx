import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { domains, loadAllRaw, topicHref, topics } from '../../lib/catalog.js';
import { sections } from '../../lib/text.js';
import { read, useStored, useTheme } from '../../lib/store.js';
import { FONTS, cycleFont, fontById, patchReading, preloadFonts, stepSize, useReading, DEFAULT_READING } from '../../lib/reading.js';
import { PATHS } from '../../content/paths.js';
import { DomainIcon, GlyphIcon, domainColor } from '../glyphs.jsx';
import { THEMES } from './ReadingMenu.jsx';
import { SearchIcon } from '../Icons.jsx';

let indexPromise;
function getIndex() {
  if (!indexPromise) indexPromise = loadAllRaw().then((all) => all.flatMap(({ topic, raw }) => sections(topic, raw)));
  return indexPromise;
}

const I = {
  home: 'M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5',
  cards: 'M3 7h13v13H3zM7 3h14v14',
  path: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6',
  bigger: 'M4 19 9 5l5 14M5.8 14h6.4M17 8v8M13 12h8',
  smaller: 'M4 19 9 5l5 14M5.8 14h6.4M13 12h8',
  reset: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4',
  font: 'M5 20 11 4h2l6 16M7.5 14h9',
  focus: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 12h6',
  theme: 'M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z',
  spacing: 'M8 6h12M8 12h12M8 18h12M4 4v16M2.5 6 4 4l1.5 2M2.5 18 4 20l1.5-2',
  resume: 'M7 4.5v15l12-7.5z',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  section: 'M5 6h14M5 12h14M5 18h9',
  q: 'M9.2 9a3 3 0 1 1 4.3 2.7c-.9.5-1.5 1.2-1.5 2.3M12 18h.01',
};

const SCOPES = [
  { id: 'all', label: 'All' },
  { id: 'topics', label: 'Topics' },
  { id: 'qa', label: 'Q&A' },
  { id: 'actions', label: 'Actions' },
];

function snippet(text, terms) {
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    at = lower.indexOf(t);
    if (at !== -1) break;
  }
  if (at === -1) return text.slice(0, 120);
  const start = Math.max(0, at - 40);
  return (start > 0 ? '…' : '') + text.slice(start, start + 140) + '…';
}

function Highlight({ text, terms }) {
  if (!terms.length || !text) return text || null;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function SearchModal({ onClose }) {
  const [raw, setQ] = useState('');
  const [scope, setScope] = useState('all');
  const [index, setIndex] = useState(null);
  const [active, setActive] = useState(0);
  const [reading] = useReading();
  const [theme, setTheme] = useTheme();
  const [last] = useStored('last', null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
    getIndex().then(setIndex);
    preloadFonts();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const actionOnly = raw.startsWith('>');
  const q = actionOnly ? raw.slice(1) : raw;
  const effScope = actionOnly ? 'actions' : scope;
  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);

  const commands = useMemo(() => {
    const go = (to) => () => navigate(to);
    const lastTopic = topics.find((t) => t.key === (last || read('last', null)));
    const list = [];
    if (lastTopic) list.push({ id: 'resume', group: 'Continue', icon: I.resume, title: `Resume ${lastTopic.title}`, sub: 'Where you left off', run: go(topicHref(lastTopic)) });
    list.push(
      { id: 'home', group: 'Go to', icon: I.home, title: 'Overview', keywords: 'home start dashboard', run: go('/') },
      { id: 'drill', group: 'Go to', icon: I.cards, title: 'Interview drill', keywords: 'flashcards practice questions', run: go('/drill') }
    );
    list.push(
      { id: 'size+', group: 'Reading', icon: I.bigger, title: 'Larger text', sub: `${reading.size}px now`, keywords: 'font size increase zoom bigger', hint: '+', stay: true, run: () => stepSize(1) },
      { id: 'size-', group: 'Reading', icon: I.smaller, title: 'Smaller text', sub: `${reading.size}px now`, keywords: 'font size decrease smaller', hint: '−', stay: true, run: () => stepSize(-1) },
      { id: 'size0', group: 'Reading', icon: I.reset, title: 'Reset text size', sub: '17px', keywords: 'font size default', hint: '0', stay: true, run: () => patchReading({ size: DEFAULT_READING.size }) },
      { id: 'fontnext', group: 'Reading', icon: I.font, title: 'Next font', sub: `Now ${fontById(reading.font).label}`, keywords: 'typeface cycle', hint: '⇧F', stay: true, run: () => cycleFont(1) },
      ...FONTS.map((f) => ({
        id: `font-${f.id}`,
        group: 'Reading',
        icon: I.font,
        title: `Font: ${f.label}`,
        sub: f.note,
        keywords: `typeface ${f.group} ${f.id === 'opendyslexic' || f.id === 'atkinson' || f.id === 'lexend' ? 'dyslexia accessible low vision' : ''}`,
        fontStack: f.stack,
        checked: reading.font === f.id,
        stay: true,
        run: () => patchReading({ font: f.id }),
      })),
      { id: 'everywhere', group: 'Reading', icon: I.font, title: 'Use reading font everywhere', keywords: 'menus ui font', checked: reading.everywhere, stay: true, run: () => patchReading({ everywhere: !reading.everywhere }) },
      ...['compact', 'comfortable', 'airy'].map((l) => ({
        id: `lead-${l}`,
        group: 'Reading',
        icon: I.spacing,
        title: `Line spacing: ${{ compact: 'Tight', comfortable: 'Normal', airy: 'Airy' }[l]}`,
        keywords: 'leading line height',
        checked: reading.leading === l,
        stay: true,
        run: () => patchReading({ leading: l }),
      })),
      ...['narrow', 'standard', 'wide'].map((w) => ({
        id: `width-${w}`,
        group: 'Reading',
        icon: I.spacing,
        title: `Line length: ${{ narrow: 'Narrow', standard: 'Normal', wide: 'Wide' }[w]}`,
        keywords: 'width measure column',
        checked: reading.width === w,
        stay: true,
        run: () => patchReading({ width: w }),
      })),
      { id: 'ruler', group: 'Reading', icon: I.spacing, title: reading.ruler ? 'Turn off reading ruler' : 'Reading ruler', sub: 'Highlight the line under the pointer', keywords: 'dyslexia focus line guide accessibility', hint: '⇧R', checked: reading.ruler, stay: true, run: () => patchReading({ ruler: !reading.ruler }) },
      { id: 'cursor', group: 'Reading', icon: I.focus, title: reading.cursor ? 'Turn off smart cursor' : 'Smart cursor', sub: 'Halo and hints that follow the pointer', keywords: 'pointer mouse', checked: reading.cursor, stay: true, run: () => patchReading({ cursor: !reading.cursor }) },
      { id: 'dialclick', group: 'Reading', icon: I.focus, title: reading.dialClick ? 'Right-click: keep browser menu' : 'Right-click: open the dial', sub: reading.dialClick ? 'Right-click currently opens the dial' : 'Right-click currently shows the browser menu', keywords: 'context menu dial mouse trackpad two finger', checked: !reading.dialClick, stay: true, run: () => patchReading({ dialClick: !reading.dialClick }) },
      { id: 'focus', group: 'Reading', icon: I.focus, title: reading.focus ? 'Exit focus mode' : 'Focus mode', sub: 'Hide sidebar and outline', keywords: 'zen distraction', checked: reading.focus, run: () => patchReading({ focus: !reading.focus }) },
      ...THEMES.map((t) => ({ id: `theme-${t.value}`, group: 'Theme', icon: I.theme, title: `Theme: ${t.label}`, keywords: 'dark light sepia mode color', checked: theme === t.value, stay: true, run: () => setTheme(t.value) }))
    );
    domains.forEach((d) =>
      list.push({ id: `d-${d.id}`, group: 'Domains', domain: d.id, title: d.title, sub: `${d.topics.length} topics`, keywords: 'domain section', run: go(`/${d.id}`) })
    );
    PATHS.forEach((p) => list.push({ id: `p-${p.id}`, group: 'Learning paths', icon: I.path, title: p.title, sub: p.duration, keywords: 'path track course', run: go(`/path/${p.id}`) }));
    return list;
  }, [reading, theme, last, navigate, setTheme]);

  const results = useMemo(() => {
    const out = [];
    const match = (hay) => terms.every((t) => hay.includes(t));
    if (!terms.length) {
      if (effScope === 'all' || effScope === 'actions') out.push(...commands);
      if (effScope === 'topics') topics.forEach((t) => out.push(topicItem(t)));
      return out;
    }
    if (effScope === 'all' || effScope === 'actions') {
      const hits = commands.filter((c) => match(`${c.title} ${c.sub || ''} ${c.keywords || ''} ${c.group}`.toLowerCase()));
      out.push(...(effScope === 'all' ? hits.slice(0, 6) : hits).map((c) => ({ ...c, group: effScope === 'all' ? 'Actions' : c.group })));
    }
    if (effScope === 'actions' || !index) return out;
    const scored = [];
    for (const s of index) {
      if (effScope === 'topics' && s.kind === 'question') continue;
      if (effScope === 'qa' && s.kind !== 'question') continue;
      const hay = `${s.topic.title} ${s.heading} ${s.text}`.toLowerCase();
      if (!match(hay)) continue;
      let score = 1;
      for (const t of terms) {
        if (s.topic.title.toLowerCase().includes(t)) score += 6;
        if (s.heading.toLowerCase().includes(t)) score += 4;
      }
      if (s.kind === 'topic') score += 4;
      scored.push({ s, score });
    }
    scored.sort((a, b) => b.score - a.score);
    for (const { s } of scored.slice(0, 40)) {
      if (s.kind === 'topic') out.push({ ...topicItem(s.topic), group: 'Topics' });
      else
        out.push({
          id: `${s.topic.key}-${s.kind}-${s.id}`,
          group: s.kind === 'question' ? 'Interview questions' : 'Sections',
          icon: s.kind === 'question' ? I.q : I.section,
          title: s.heading,
          sub: s.topic.title,
          text: s.text && snippet(s.text, terms),
          color: domainColor(s.topic.domain),
          run: () => navigate(topicHref(s.topic) + (s.id ? `?s=${encodeURIComponent(s.id)}` : '')),
        });
    }
    // Stable group order so headers don't interleave.
    const order = ['Actions', 'Continue', 'Go to', 'Reading', 'Theme', 'Domains', 'Learning paths', 'Topics', 'Sections', 'Interview questions'];
    return out.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));

    function topicItem(t) {
      return { id: `t-${t.key}`, group: 'Topics', icon: I.doc, title: t.title, sub: domains.find((d) => d.id === t.domain)?.title, color: domainColor(t.domain), run: () => navigate(topicHref(t)) };
    }
  }, [terms, effScope, commands, index, navigate]);

  useEffect(() => setActive(0), [raw, scope]);
  useEffect(() => {
    listRef.current?.querySelector('.is-active')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (item) => {
    if (!item) return;
    item.run();
    if (!item.stay) onClose();
  };

  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const i = SCOPES.findIndex((s) => s.id === scope);
      setScope(SCOPES[(i + (e.shiftKey ? -1 : 1) + SCOPES.length) % SCOPES.length].id);
    }
  };

  let lastGroup = null;
  const font = fontById(reading.font);

  return (
    <div className="search-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-panel palette" role="dialog" aria-label="Search and commands" onKeyDown={onKey}>
        <div className="search-input-row">
          <SearchIcon />
          <input
            ref={inputRef}
            value={raw}
            onChange={(e) => setQ(e.target.value)}
            placeholder={effScope === 'actions' ? 'Type a command: “larger”, “dark”, “dyslexia”…' : 'Search topics and questions, or type > for commands'}
            aria-label="Search"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `pi-${active}` : undefined}
          />
          <kbd>esc</kbd>
        </div>
        <div className="palette-scopes" role="tablist">
          {SCOPES.map((s) => (
            <button key={s.id} role="tab" aria-selected={effScope === s.id} className={effScope === s.id ? 'is-on' : ''} onClick={() => setScope(s.id)} onMouseDown={(e) => e.preventDefault()}>
              {s.label}
            </button>
          ))}
          <span className="palette-now mono" title="Current reading settings">
            <span style={{ fontFamily: font.stack }}>Aa</span> {font.label} · {reading.size}px · {THEMES.find((t) => t.value === theme)?.label}
          </span>
        </div>

        <div className="search-results" ref={listRef} id="palette-list" role="listbox">
          {effScope !== 'actions' && terms.length > 0 && !index && <p className="search-empty">Building index…</p>}
          {terms.length > 0 && index && results.length === 0 && <p className="search-empty">Nothing matches “{q}”.</p>}
          {results.map((r, i) => {
            const header = r.group !== lastGroup ? r.group : null;
            lastGroup = r.group;
            return (
              <div key={r.id} role="none">
                {header && <div className="palette-group">{header}</div>}
                <button
                  id={`pi-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`search-hit palette-item ${i === active ? 'is-active' : ''}`}
                  onMouseMove={() => i !== active && setActive(i)}
                  onClick={() => run(r)}
                >
                  <span className="pi-icon" style={{ '--dc': r.domain ? domainColor(r.domain) : r.color || 'var(--ink-2)' }}>
                    {r.domain ? <DomainIcon id={r.domain} size={16} /> : <GlyphIcon d={r.icon} size={16} />}
                  </span>
                  <span className="pi-main">
                    <span className="hit-title" style={r.fontStack ? { fontFamily: r.fontStack } : undefined}>
                      <Highlight text={r.title} terms={terms} />
                    </span>
                    {(r.sub || r.text) && (
                      <span className="hit-text">
                        {r.sub && <span className="pi-sub">{r.sub}</span>}
                        {r.text && (
                          <>
                            {r.sub && ' · '}
                            <Highlight text={r.text} terms={terms} />
                          </>
                        )}
                      </span>
                    )}
                  </span>
                  <span className="pi-end">
                    {r.checked && <span className="pi-check" aria-label="current">✓</span>}
                    {r.hint && <kbd>{r.hint}</kbd>}
                    {i === active && <span className="pi-enter mono">{r.stay ? 'apply ↵' : '↵'}</span>}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <div className="palette-foot muted">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> move
          </span>
          <span>
            <kbd>↵</kbd> open / apply
          </span>
          <span>
            <kbd>tab</kbd> switch filter
          </span>
          <span>
            <kbd>&gt;</kbd> commands only
          </span>
        </div>
      </div>
    </div>
  );
}
