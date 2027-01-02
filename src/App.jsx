import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import DomainPage from './pages/DomainPage.jsx';
import TopicPage from './pages/TopicPage.jsx';
import Drill from './pages/Drill.jsx';
import Challenge from './pages/Challenge.jsx';
import PathPage from './pages/PathPage.jsx';
import NotFound from './pages/NotFound.jsx';

const Today = lazy(() => import('./pages/Today.jsx'));

// HashRouter: GitHub Pages has no SPA fallback, so routes live after the #.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="today" element={<Suspense fallback={<div className="page"><p className="muted" role="status">Opening your study desk...</p></div>}><Today /></Suspense>} />
          <Route path="drill" element={<Drill />} />
          <Route path="challenges/url-cache-outage" element={<Challenge />} />
          <Route path="path/:id" element={<PathPage />} />
          <Route path=":domain" element={<DomainPage />} />
          <Route path=":domain/:slug" element={<TopicPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
