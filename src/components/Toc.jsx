import { useEffect, useState } from 'react';

export default function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (!items.length) return undefined;
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return <aside className="toc" />;

  return (
    <aside className="toc" aria-label="On this page">
      <div className="toc-title">On this page</div>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <button
              className={active === it.id ? 'is-active' : ''}
              onClick={() => document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {it.text}
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}
