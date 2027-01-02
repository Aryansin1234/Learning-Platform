import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { domains, topicHref } from '../../lib/catalog.js';
import { useProgress, useStored } from '../../lib/store.js';
import { DomainIcon, domainColor } from '../glyphs.jsx';
import { PATHS } from '../../content/paths.js';

const NONE = {};
const DRAWER = '(max-width: 900px)';

function useDrawer() {
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(DRAWER).matches);
  useEffect(() => {
    const mq = window.matchMedia(DRAWER);
    const f = () => setOn(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return on;
}

function QuickNav() {
  return (
    <nav className="side-quick" aria-label="Main">
      <div className="sq-row">
        <NavLink to="/" end className="sq-link">
          Overview
        </NavLink>
        <NavLink to="/drill" className="sq-link">
          Drill
        </NavLink>
        <NavLink to="/today" className="sq-link">
          Today
        </NavLink>
      </div>
      <details className="sq-group">
        <summary className="side-head-label">Learning paths · {PATHS.length}</summary>
        <div className="sq-paths">
          {PATHS.map((p) => (
            <NavLink key={p.id} to={`/path/${p.id}`} className="sq-path">
              {p.title}
            </NavLink>
          ))}
        </div>
      </details>
    </nav>
  );
}

const CollapseIcon = ({ collapsed }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
    <path d="M9.5 4.5v15" />
    <path d={collapsed ? 'm13.5 10 2 2-2 2' : 'm16 10-2 2 2 2'} />
  </svg>
);

export default function Sidebar({ collapsed, onToggle }) {
  const { isDone } = useProgress();
  const activeDomain = useLocation().pathname.split('/')[1];
  const [openState, setOpenState] = useStored('sidebar-open', NONE);
  const isOpen = (id) => (id in openState ? openState[id] : id === activeDomain);
  const toggle = (id) => setOpenState((s) => ({ ...s, [id]: !isOpen(id) }));
  const [flyout, setFlyout] = useState(null);
  const drawer = useDrawer();

  if (collapsed && !drawer) {
    return (
      <aside className="sidebar is-rail" aria-label="Topics" onMouseLeave={() => setFlyout(null)}>
        <button className="rail-toggle" onClick={onToggle} title="Expand sidebar  ( [ )" aria-label="Expand sidebar">
          <CollapseIcon collapsed />
        </button>
        <nav className="rail-list">
          {domains.map((d) => {
            const done = d.topics.filter((t) => isDone(t.key)).length;
            return (
              <div key={d.id} className="rail-item" onMouseEnter={() => setFlyout(d.id)}>
                <NavLink to={`/${d.id}`} className={`rail-btn ${activeDomain === d.id ? 'is-active' : ''}`} style={{ '--dc': domainColor(d.id) }} aria-label={d.title}>
                  <DomainIcon id={d.id} size={22} />
                  {done > 0 && <i className="rail-dot" />}
                </NavLink>
                {flyout === d.id && <RailFlyout d={d} done={done} isDone={isDone} />}
              </div>
            );
          })}
        </nav>
      </aside>
    );
  }

  return (
    <aside className="sidebar" aria-label="Topics">
      {drawer && <QuickNav />}
      <div className="side-head">
        <span className="side-head-label">Library</span>
        {!drawer && (
          <button className="rail-toggle" onClick={onToggle} title="Collapse sidebar  ( [ )" aria-label="Collapse sidebar">
            <CollapseIcon />
          </button>
        )}
      </div>
      {domains.map((d) => {
        const done = d.topics.filter((t) => isDone(t.key)).length;
        const open = isOpen(d.id);
        return (
          <section key={d.id} className={`side-group ${activeDomain === d.id ? 'is-active' : ''} ${open ? 'is-open' : ''}`} style={{ '--dc': domainColor(d.id) }}>
            <div className="side-group-row">
              <NavLink to={`/${d.id}`} end className="side-group-title">
                <span className="side-icon">
                  <DomainIcon id={d.id} size={18} />
                </span>
                <span className="side-name">{d.title}</span>
              </NavLink>
              <button className="side-toggle" onClick={() => toggle(d.id)} aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${d.title}`}>
                <span className="side-count">
                  {done}/{d.topics.length}
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M4 2.5 7.5 6 4 9.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            {open && (
              <ul>
                {d.topics.map((t) => (
                  <li key={t.key}>
                    <NavLink to={topicHref(t)} className="side-topic">
                      <i className={`dot ${isDone(t.key) ? 'done' : ''}`} aria-hidden="true" />
                      {t.title}
                    </NavLink>
                  </li>
                ))}
                {d.planned.length > 0 && <li className="side-planned">+ {d.planned.length} on the roadmap</li>}
              </ul>
            )}
          </section>
        );
      })}
    </aside>
  );
}

// Fixed to the viewport so it can never be cut off: it opens beside its icon
// and slides up when the list would run past the bottom of the window.
function RailFlyout({ d, done, isDone }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const anchor = el?.parentElement;
    if (!el || !anchor) return;
    const place = () => {
      const r = anchor.getBoundingClientRect();
      const margin = 12;
      const top = Math.max(margin, Math.min(r.top - 6, window.innerHeight - el.offsetHeight - margin));
      setPos({ top, left: r.right + 10, arrow: r.top + r.height / 2 - top });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, []);
  return (
    <div
      ref={ref}
      className="rail-fly"
      style={{ '--dc': domainColor(d.id), top: pos?.top ?? 0, left: pos?.left ?? 0, '--arrow': `${pos?.arrow ?? 20}px`, visibility: pos ? 'visible' : 'hidden' }}
    >
      <NavLink to={`/${d.id}`} className="rail-fly-head">
        <span className="rail-fly-icon">
          <DomainIcon id={d.id} size={16} />
        </span>
        {d.title}
        <span className="side-count">
          {done}/{d.topics.length}
        </span>
      </NavLink>
      <ul>
        {d.topics.map((t) => (
          <li key={t.key}>
            <NavLink to={topicHref(t)} className="side-topic">
              <i className={`dot ${isDone(t.key) ? 'done' : ''}`} aria-hidden="true" />
              {t.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
