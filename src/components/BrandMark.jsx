// Same artwork as public/favicon.svg, drawn with theme colours.
export default function BrandMark({ size = 28 }) {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="var(--ink)" />
      <path d="M22.5 32 40 19.5M22.5 32 40 44.5" stroke="var(--bg)" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="19" cy="32" r="8.5" fill="var(--accent)" />
      <circle cx="19" cy="32" r="3" fill="var(--ink)" />
      <rect x="37.5" y="11.5" width="17" height="15" rx="4" fill="var(--bg)" />
      <rect x="37.5" y="37.5" width="17" height="15" rx="4" fill="var(--bg)" />
      <path d="M42 17h8M42 21h5M42 43h8M42 47h5" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
