import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Topbar from './Topbar.jsx';
import Sidebar from './Sidebar.jsx';
import SearchModal from './SearchModal.jsx';
import { useStored, useTheme } from '../../lib/store.js';
import Dial from '../Dial.jsx';
import ErrorBoundary from '../ErrorBoundary.jsx';
import { DEFAULT_READING, currentReading, cycleFont, patchReading, stepSize, useApplyReading } from '../../lib/reading.js';
import SmartCursor from '../SmartCursor.jsx';

export default function Layout() {
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme] = useTheme();
  const location = useLocation();
  const [collapsed, setCollapsed] = useStored('sidebar-collapsed', false);
  const isHome = location.pathname === '/';
  useApplyReading();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    setNavOpen(false);
    if (!new URLSearchParams(location.search).get('s')) window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.search-modal, .zoom-overlay')) return;
      if (e.key === '+' || e.key === '=') stepSize(1);
      else if (e.key === '-' || e.key === '_') stepSize(-1);
      else if (e.key === '0') patchReading({ size: DEFAULT_READING.size });
      else if (e.key === 'F' && e.shiftKey) cycleFont(1);
      else if (e.key === 'R' && e.shiftKey) patchReading({ ruler: !currentReading().ruler });
      else if (e.key === '[') setCollapsed((c) => !c);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setCollapsed]);

  return (
    <>
      <ReadProgress />
      <Topbar onMenu={() => setNavOpen((v) => !v)} onSearch={() => setSearchOpen(true)} isHome={isHome} />
      <div className={`layout ${navOpen ? 'nav-open' : ''} ${isHome ? 'is-full' : ''} ${collapsed ? 'is-collapsed' : ''}`}>
        {!isHome && <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />}
        {!isHome && <div className="scrim" onClick={() => setNavOpen(false)} />}
        <main className="main">
          <ErrorBoundary resetKey={location.pathname} label="This page failed to render">
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      <SmartCursor />
      <Dial onSearch={() => setSearchOpen(true)} />
    </>
  );
}

function ReadProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div className="read-progress" style={{ transform: `scaleX(${pct / 100})` }} />;
}
