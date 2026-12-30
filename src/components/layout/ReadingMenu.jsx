import { useEffect, useRef, useState } from 'react';
import { FONTS, FONT_GROUPS, SIZE_MAX, SIZE_MIN, fontById, preloadFonts, useReading } from '../../lib/reading.js';
import { useTheme } from '../../lib/store.js';
import { Segmented } from '../../widgets/shared.jsx';

export const THEMES = [
  { value: 'light', label: 'Paper', swatch: ['#f6f4ef', '#1c1b19'] },
  { value: 'sepia', label: 'Sepia', swatch: ['#f3ead8', '#2b2118'] },
  { value: 'dark', label: 'Night', swatch: ['#161512', '#ece8df'] },
];

function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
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
  return [open, setOpen, ref];
}

// Always-visible A− / size / A+ stepper in the top bar.
export function SizeStepper() {
  const [r, update] = useReading();
  const setSize = (s) => update({ size: Math.min(SIZE_MAX, Math.max(SIZE_MIN, s)) });
  return (
    <div className="size-stepper" role="group" aria-label="Text size">
      <button onClick={() => setSize(r.size - 1)} disabled={r.size <= SIZE_MIN} aria-label="Smaller text" title="Smaller text  ( − )">
        <span className="ss-a sm">A</span>
      </button>
      <button className="ss-value mono" onClick={() => setSize(17)} title="Reset to 17px  ( 0 )">
        {r.size}
      </button>
      <button onClick={() => setSize(r.size + 1)} disabled={r.size >= SIZE_MAX} aria-label="Larger text" title="Larger text  ( + )">
        <span className="ss-a lg">A</span>
      </button>
    </div>
  );
}

export default function ReadingMenu({ trigger }) {
  const [open, setOpen, ref] = usePopover();
  const [r, update, reset] = useReading();
  const [theme, setTheme] = useTheme();
  const font = fontById(r.font);

  useEffect(() => {
    if (open) preloadFonts();
  }, [open]);

  return (
    <div className="popover-anchor" ref={ref}>
      {trigger ? (
        trigger({
          open,
          buttonProps: { onClick: () => setOpen((o) => !o), onMouseEnter: preloadFonts, 'aria-expanded': open, 'aria-haspopup': 'dialog', 'aria-label': 'Reading settings' },
        })
      ) : (
        <button className={`font-trigger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} onMouseEnter={preloadFonts} aria-expanded={open} aria-haspopup="dialog" title="Reading settings">
          <span className="ft-aa" style={{ fontFamily: font.stack }}>
            Aa
          </span>
        </button>
      )}

      {open && (
        <div className="popover reading-panel" role="dialog" aria-label="Reading settings">
          <div className="rp-preview" style={{ fontFamily: font.stack, fontSize: Math.min(r.size, 21) }}>
            <span className="rp-preview-kicker mono">Preview · {r.size}px</span>
            <p>Consistent hashing moves only about K/N keys when a node joins, instead of reshuffling everything.</p>
          </div>

          <div className="rp-block">
            <div className="rp-label">
              Text size
              <button className="link-btn" onClick={reset}>
                Reset all
              </button>
            </div>
            <div className="rp-size">
              <span style={{ fontSize: 12 }}>A</span>
              <input type="range" min={SIZE_MIN} max={SIZE_MAX} value={r.size} onChange={(e) => update({ size: Number(e.target.value) })} aria-label="Text size" />
              <span style={{ fontSize: 20 }}>A</span>
            </div>
            <div className="rp-ticks mono" aria-hidden="true">
              {[14, 16, 17, 18, 20, 22, 24].map((s) => (
                <button key={s} className={r.size === s ? 'is-on' : ''} onClick={() => update({ size: s })}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="rp-block">
            <div className="rp-label">Font</div>
            {FONT_GROUPS.map((g) => (
              <div key={g} className="rp-font-group">
                <span className="rp-group-name">{g}</span>
                <div className="rp-fonts" role="radiogroup" aria-label={`${g} fonts`}>
                  {FONTS.filter((f) => f.group === g).map((f) => (
                    <button key={f.id} role="radio" aria-checked={r.font === f.id} className={`rp-font ${r.font === f.id ? 'is-on' : ''}`} onClick={() => update({ font: f.id })} title={f.note}>
                      <span className="rp-font-sample" style={{ fontFamily: f.stack }}>
                        Ag
                      </span>
                      <span className="rp-font-name">{f.label}</span>
                      <span className="rp-font-note">{f.note}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <label className="rp-toggle compact">
              <input type="checkbox" checked={r.everywhere} onChange={(e) => update({ everywhere: e.target.checked })} />
              <span>
                <b>Use this font everywhere</b>
                <small>Menus and cards too, not just articles</small>
              </span>
            </label>
          </div>

          <div className="rp-block rp-row">
            <div className="rp-label">Line spacing</div>
            <Segmented
              value={r.leading}
              onChange={(v) => update({ leading: v })}
              options={[
                { value: 'compact', label: 'Tight' },
                { value: 'comfortable', label: 'Normal' },
                { value: 'airy', label: 'Airy' },
              ]}
            />
          </div>

          <div className="rp-block rp-row">
            <div className="rp-label">Line length</div>
            <Segmented
              value={r.width}
              onChange={(v) => update({ width: v })}
              options={[
                { value: 'narrow', label: 'Narrow' },
                { value: 'standard', label: 'Normal' },
                { value: 'wide', label: 'Wide' },
              ]}
            />
          </div>

          <div className="rp-block">
            <div className="rp-label">Theme</div>
            <div className="rp-themes" role="radiogroup" aria-label="Theme">
              {THEMES.map((t) => (
                <button key={t.value} role="radio" aria-checked={theme === t.value} className={`rp-theme ${theme === t.value ? 'is-on' : ''}`} onClick={() => setTheme(t.value)}>
                  <span className="rp-swatch" style={{ background: t.swatch[0], color: t.swatch[1] }}>
                    Aa
                  </span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <label className="rp-toggle">
            <input type="checkbox" checked={r.ruler} onChange={(e) => update({ ruler: e.target.checked })} />
            <span>
              <b>Reading ruler</b>
              <small>Highlights the line under your pointer and dims the rest</small>
            </span>
          </label>
          <label className="rp-toggle">
            <input type="checkbox" checked={r.dialClick} onChange={(e) => update({ dialClick: e.target.checked })} />
            <span>
              <b>Right-click opens the dial</b>
              <small>Off keeps the browser menu. The dial still opens with the . key or the dial button</small>
            </span>
          </label>
          <label className="rp-toggle">
            <input type="checkbox" checked={r.cursor} onChange={(e) => update({ cursor: e.target.checked })} />
            <span>
              <b>Smart cursor</b>
              <small>A halo that wraps controls and shows hints like how to zoom</small>
            </span>
          </label>
          <label className="rp-toggle">
            <input type="checkbox" checked={r.focus} onChange={(e) => update({ focus: e.target.checked })} />
            <span>
              <b>Focus mode</b>
              <small>Hide the sidebar and outline while reading</small>
            </span>
          </label>

          <p className="rp-keys muted">
            Shortcuts: <kbd>+</kbd> <kbd>−</kbd> size · <kbd>0</kbd> reset · <kbd>⇧F</kbd> next font · <kbd>⇧R</kbd> ruler · <kbd>.</kbd> or right-click for the dial
          </p>
        </div>
      )}
    </div>
  );
}
