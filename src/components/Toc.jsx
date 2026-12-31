import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function Toc({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef(null);
  const [ind, setInd] = useState(null);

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

  // Slide the highlight to the active row and keep it in view inside the scrolling list.
  useLayoutEffect(() => {
    const list = listRef.current;
    const btn = list?.querySelector('button.is-active');
    if (!btn) return;
    // measure the <li> (positioned) relative to the list, not the button relative to its <li>
    const row = btn.parentElement;
    setInd({ top: row.offsetTop, height: row.offsetHeight });
    const box = list.closest('.toc');
    const y = row.offsetTop + list.offsetTop;
    if (box && (y < box.scrollTop + 40 || y + row.offsetHeight > box.scrollTop + box.clientHeight - 40)) {
      box.scrollTo({ top: y - box.clientHeight / 3, behavior: 'smooth' });
    }
  }, [active, items]);

  if (!items.length) return <aside className="toc" />;
  const activeIndex = items.findIndex((it) => it.id === active);

  return (
    <aside className="toc" aria-label="On this page">
      <div className="toc-title">
        On this page
        <span className="toc-count mono">
          {activeIndex + 1}/{items.length}
        </span>
      </div>
      <ol ref={listRef}>
        <span className="toc-fill" style={ind ? { height: ind.top + ind.height } : undefined} aria-hidden="true" />
        {ind && <span className="toc-ind" style={{ transform: `translateY(${ind.top}px)`, height: ind.height }} aria-hidden="true" />}
        {items.map((it, i) => (
          <li key={it.id}>
            <button
              className={`${active === it.id ? 'is-active' : ''} ${i < activeIndex ? 'is-read' : ''}`}
              aria-current={active === it.id ? 'location' : undefined}
              onClick={() => document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="toc-text">{it.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}
