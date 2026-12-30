// Shared bits for simulators.

export function WidgetFrame({ title, hint, children, controls }) {
  return (
    <section className="widget">
      <header className="widget-head">
        <div>
          <span className="widget-kicker">Interactive</span>
          <h4 className="widget-title">{title}</h4>
        </div>
        {controls && <div className="widget-controls">{controls}</div>}
      </header>
      {hint && <p className="widget-hint">{hint}</p>}
      <div className="widget-body">{children}</div>
    </section>
  );
}

export function Segmented({ value, onChange, options }) {
  return (
    <div className="segmented" role="radiogroup">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          className={value === o.value ? 'is-on' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// FNV-1a 32-bit with a murmur-style finaliser for better spread on short keys.
export function hash32(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

export const NODE_COLORS = ['#d9541a', '#2f6db5', '#2f8f5b', '#b8860b', '#8e44ad', '#c0392b', '#16a085', '#6b675f'];
