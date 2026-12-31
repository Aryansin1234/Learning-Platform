// 24×24 stroke glyphs shared by walkthroughs, the hero diagram and domain cards.
export const NODE_GLYPHS = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21c.6-3.9 3.6-6.5 7.5-6.5s6.9 2.6 7.5 6.5',
  client: 'M3.5 5h17v11h-17zM8 20h8M12 16v4',
  edge: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18',
  lb: 'M3 12h6l3-6h8M9 12l3 6h8M17 3l3 3-3 3M17 15l3 3-3 3',
  service: 'M4 4.5h16v6H4zM4 13.5h16v6H4zM8 7.5h.01M8 16.5h.01',
  worker: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
  cache: 'M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5z',
  db: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  queue: 'M3 6.5h18v11H3zM8 6.5v11M13 6.5v11',
  external: 'M7 18.5a4.5 4.5 0 0 1-.9-8.9A6 6 0 0 1 17.7 8.5 4.5 4.5 0 0 1 17 18.5Z',
};

export const DOMAIN_STYLE = {
  foundations: { color: '#d9541a', glyph: 'M12 2.5 2.5 7.5l9.5 5 9.5-5zM2.5 12l9.5 5 9.5-5M2.5 16.5l9.5 5 9.5-5' },
  'traffic-edge': { color: '#2f6db5', glyph: NODE_GLYPHS.lb },
  'data-storage': { color: '#2f8f5b', glyph: NODE_GLYPHS.db },
  communication: { color: '#b8860b', glyph: 'M3.5 4.5h12v8.5H9l-3.5 3v-3h-2zM18.5 8.5h2v8.5h-2v3l-3.5-3h-5v-2' },
  'architecture-ops': { color: '#7d4cb3', glyph: 'M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z' },
  security: { color: '#c0392b', glyph: 'M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6zM9 12l2 2 4-4' },
  'low-level-design': { color: '#13897a', glyph: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
  'hld-case-studies': { color: '#55627f', glyph: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15' },
  delivery: { color: '#0e7c9e', glyph: 'M12 3c3.5 2 5.5 5.5 5.5 10l-2.5 3h-6L6.5 13C6.5 8.5 8.5 5 12 3ZM12 9.5h.01M9 16l-2 4.5 3-1.5M15 16l2 4.5-3-1.5' },
  'ai-llm': { color: '#c2477a', glyph: 'M12 3l1.8 4.9L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8-4.7-1.7 4.7-1.6zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 15.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z' },
  'agentic-ai': { color: '#4b5fd1', glyph: 'M8 7.5h8a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3ZM12 7.5V4.5M12 4.5h.01M9.5 12.5v1M14.5 12.5v1M2.5 12v2.5M21.5 12v2.5' },
  'forward-deployed': { color: '#2e7d6b', glyph: 'M5 21V4M5 4.5h11l-2 3.5 2 3.5H5M14 17.5h6M17 14.5v6' },
  'interview-prep': { color: '#a0522d', glyph: 'M4 5.5h16v10H10l-4 3.5v-3.5H4zM8 9.5h8M8 12.5h5' },
  'cs-fundamentals': { color: '#6b7d1a', glyph: 'M7 7h10v10H7zM10 10h4v4h-4zM9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5' },
  'frontend-mobile': { color: '#e76f51', glyph: 'M2.5 4.5h12v9h-12zM2.5 7.5h12M5.5 17.5h6M16.5 8.5h5v12h-5zM19 18h.01' },
  'data-ml-platforms': { color: '#a23ca8', glyph: 'M3.5 4.5h5v5h-5zM15.5 4.5h5v5h-5zM9.5 15h5v5h-5zM8.5 7h7M6 9.5V12h12V9.5M12 12v3' },
};

export function GlyphIcon({ d, size = 20, stroke = 1.7, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function DomainIcon({ id, size = 20 }) {
  const s = DOMAIN_STYLE[id] || DOMAIN_STYLE.foundations;
  return <GlyphIcon d={s.glyph} size={size} />;
}

export const domainColor = (id) => (DOMAIN_STYLE[id] || DOMAIN_STYLE.foundations).color;
