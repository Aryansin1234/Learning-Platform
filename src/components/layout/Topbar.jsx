import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CheckIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon } from '../Icons.jsx';
import BrandMark from '../BrandMark.jsx';
import OfflineMenu from './OfflineMenu.jsx';
import ReadingMenu, { THEMES } from './ReadingMenu.jsx';
import { useProgress, useTheme } from '../../lib/store.js';
import { domains, topicHref, topics } from '../../lib/catalog.js';
import ProgressRing from '../ProgressRing.jsx';
import { PATHS } from '../../content/paths.js';
import { DomainIcon, domainColor } from '../glyphs.jsx';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

const HINTS = ['Search', 'consistent hashing', '> larger text', 'why does Kafka need partitions', '> dyslexia font', 'cache stampede', '> dark theme', 'saga vs 2PC', '> reading ruler'];

function useRotatingHint() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HINTS.length), 3600);
    return () => clearInterval(t);
  }, []);
  return HINTS[i];
}

// Tracks the topic being read, the section in view and how far along the reader is.
function useReadingContext() {
  const location = useLocation();
  const topic = topics.find((t) => topicHref(t) === location.pathname) || null;
  const [ctx, setCtx] = useState({ scrolled: false, section: null, sections: [], progress: 0 });

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const hs = [...document.querySelectorAll('.prose h2[id]')];
      let section = null;
      for (const h of hs) if (h.getBoundingClientRect().top < 150) section = h;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setCtx((prev) => {
        const next = {
          scrolled: window.scrollY > 220,
          section: section ? { id: section.id, text: section.textContent } : null,
          sections: hs.length === prev.sections.length ? prev.sections : hs.map((h) => ({ id: h.id, text: h.textContent })),
          progress: max > 0 ? Math.min(1, window.scrollY / max) : 0,
        };
        const same = next.scrolled === prev.scrolled && next.section?.id === prev.section?.id && next.sections === prev.sections && Math.abs(next.progress - prev.progress) < 0.01;
        return same ? prev : next;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const late = setTimeout(measure, 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(late);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  return { topic, ...ctx };
}

function ContextBar({ topic, section, sections, progress }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  const d = domains.find((x) => x.id === topic.domain);
  const idx = section ? sections.findIndex((x) => x.id === section.id) : -1;

  return (
    <div className="context-bar" ref={ref} style={{ '--dc': domainColor(topic.domain) }}>
      <ProgressRing value={progress} size={34} stroke={3.5} color="var(--dc)">
        <span className="cb-pct">{Math.round(progress * 100)}</span>
      </ProgressRing>
      <button className="cb-main" onClick={() => setOpen((o) => !o)} aria-expanded={open} title="Jump to a section">
        <span className="cb-topic">
          <DomainIcon id={d.id} size={15} /> {topic.title}
        </span>
        <span className="cb-section">
          {idx >= 0 && <span className="mono">{String(idx + 1).padStart(2, '0')}</span>}
          {section ? section.text : 'Introduction'}
        </span>
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className="cb-chev">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="cb-pop">
          <span className="cb-pop-head">
            On this page · <b className="mono">{Math.round(progress * 100)}%</b> read
          </span>
          <ol>
            {sections.map((x, i) => (
              <li key={x.id}>
                <button
                  className={x.id === section?.id ? 'is-on' : i < idx ? 'is-past' : ''}
                  onClick={() => {
                    document.getElementById(x.id)?.scrollIntoView({ behavior: 'smooth' });
                    setOpen(false);
                  }}
                >
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {x.text}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

function DomainsMenu({ icon }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();
  const { isDone } = useProgress();
  const timer = useRef();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const active = domains.some((d) => location.pathname.startsWith(`/${d.id}`)) || location.pathname.startsWith('/path/');
  // Hover opens with a short delay so passing the cursor over doesn't flash the menu.
  const enter = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 120);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 220);
  };

  return (
    <div className="nav-menu" ref={ref} onMouseEnter={enter} onMouseLeave={leave}>
      <button className={`tab ${active ? 'active' : ''} ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true">
        {icon}
        <span>Library</span>
        <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="mega" role="menu">
          <div className="mega-domains">
            {domains.map((d) => {
              const done = d.topics.filter((t) => isDone(t.key)).length;
              return (
                <Link key={d.id} to={`/${d.id}`} className="mega-domain" role="menuitem" style={{ '--dc': domainColor(d.id) }}>
                  <span className="mega-icon">
                    <DomainIcon id={d.id} size={18} />
                  </span>
                  <span className="mega-text">
                    <span className="mega-title">{d.title}</span>
                    <span className="mega-sub mono">
                      {d.topics.length} topics{done ? ` · ${done} done` : ''}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mega-paths">
            <span className="mega-head">Learning paths</span>
            {PATHS.map((p) => (
              <Link key={p.id} to={`/path/${p.id}`} className="mega-path" role="menuitem">
                <b>{p.title}</b>
                <span>{p.duration}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const NI = {
  overview: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z',
  library: 'M3.5 4.5h4v15h-4zM9.5 4.5h4v15h-4zM15.6 5.6l3.5-.9 3.2 14.1-3.5.9z',
  drill: 'M3 8.5h13v11.5H3zM7.5 4h13.5v12M6.5 14.2h6',
  reading: 'M3 18.5 8 5.5l5 13M4.8 14h6.4M15.5 18.5v-6a2.75 2.75 0 0 1 5.5 0v6M15.5 15h5.5',
  dial: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 12V6.8M12 12l3.2 2',
};

function Glyph({ d, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// A tiny version of the real dial: six slices around a knob, one lit.
function DialGlyph({ size = 22 }) {
  const slices = Array.from({ length: 6 }, (_, k) => {
    const a0 = (k / 6) * Math.PI * 2 - Math.PI / 6 + 0.16;
    const a1 = ((k + 1) / 6) * Math.PI * 2 - Math.PI / 6 - 0.16;
    const p = (r, a) => `${12 + Math.sin(a) * r} ${12 - Math.cos(a) * r}`;
    return `M${p(10, a0)} A10 10 0 0 1 ${p(10, a1)} L${p(5.6, a1)} A5.6 5.6 0 0 0 ${p(5.6, a0)} Z`;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {slices.map((d, k) => (
        <path key={k} d={d} fill={k === 0 ? 'var(--accent)' : 'none'} stroke={k === 0 ? 'var(--accent)' : 'currentColor'} strokeWidth="1.5" strokeLinejoin="round" />
      ))}
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}

const THEME_ICON = { light: SunIcon, sepia: () => <SepiaIcon />, dark: MoonIcon };

export default function Topbar({ onMenu, onSearch, isHome }) {
  const [theme, setTheme] = useTheme();
  const next = THEMES[(THEMES.findIndex((t) => t.value === theme) + 1) % THEMES.length];
  const current = THEMES.find((t) => t.value === theme) || THEMES[0];
  const ctx = useReadingContext();
  const hint = useRotatingHint();
  const contextual = ctx.topic && ctx.scrolled;
  const ThemeGlyph = THEME_ICON[theme] || SunIcon;

  const openDial = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('sn:open-dial', { detail: { x: b.left + b.width / 2, y: b.bottom + 190 } }));
  };

  return (
    <header className={`topbar island ${ctx.scrolled ? 'is-scrolled' : ''} ${contextual ? 'is-contextual' : ''} ${isHome ? 'is-home' : ''}`}>
      <div className="tb-left">
        <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Toggle navigation">
          <MenuIcon />
        </button>
        <Link to="/" className="brand">
          <BrandMark size={30} />
          <span className="brand-name">
            Systems<b>Notebook</b>
          </span>
        </Link>
        <span className="tb-divider" aria-hidden="true" />
        {contextual ? (
          <ContextBar key={ctx.topic.key} {...ctx} />
        ) : (
          <nav className="tabs" aria-label="Main">
          <NavLink to="/" end className="tab">
            <Glyph d={NI.overview} />
            <span>Overview</span>
          </NavLink>
          <DomainsMenu icon={<Glyph d={NI.library} />} />
          <NavLink to="/drill" className="tab">
            <Glyph d={NI.drill} />
            <span>Drill</span>
          </NavLink>
          <NavLink to="/today" className="tab" aria-label="Today" title="Today's study plan">
            <CheckIcon />
            <span>Today</span>
          </NavLink>
        </nav>
        )}
      </div>

      <div className="tb-center">
        {(
          <button className="search-field" onClick={onSearch} aria-label="Search and commands">
            <SearchIcon width={18} height={18} />
            <span className="sf-text">
              <span className="sf-hint" key={hint}>
                {hint === 'Search' ? 'Search topics, questions or settings' : hint}
              </span>
            </span>
            <span className="sf-keys">
              <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd>K</kbd>
            </span>
          </button>
        )}
      </div>

      <div className="tray" role="toolbar" aria-label="Tools">
        <ReadingMenu trigger={(props) => (
          <button className={`tool ${props.open ? 'is-open' : ''}`} {...props.buttonProps} title="Reading settings: font, size, spacing">
            <Glyph d={NI.reading} size={22} />
            <span className="tool-label">Reading</span>
          </button>
        )} />
        <button className="tool" onClick={openDial} aria-label="Open the quick dial" title="Quick dial (right-click anywhere, or press .)">
          <DialGlyph />
          <span className="tool-label">Dial</span>
        </button>
        <button className="tool" onClick={() => setTheme(next.value)} aria-label={`Theme is ${current.label}. Switch to ${next.label}`} title={`Switch to ${next.label}`}>
          <ThemeGlyph width={22} height={22} />
          <span className="tool-label">{current.label}</span>
        </button>
        <OfflineMenu />
      </div>
    </header>
  );
}

const SepiaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z" />
    <path d="M5 16.5a3 3 0 0 1 3-3h11M9 8h6" />
  </svg>
);
