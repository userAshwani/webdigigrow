// WebDigiGrow logo: a "W" whose last stroke rises into a growth arrow, in the
// brand red and blue, followed by the wordmark. `tone="light"` is for dark
// backgrounds.
export function LogoMark({ size = 40, className }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <path d="M5 11 14.5 37 24 17" fill="none" stroke="#E5383B" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 17 33.5 37 41.6 13" fill="none" stroke="#1E5EFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44.6 3.6 47 13.4 37.6 10.2z" fill="#1E5EFF" stroke="#1E5EFF" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="24" cy="17" r="2.6" fill="#fff" stroke="#0B1220" strokeWidth="1.6" />
    </svg>
  );
}

export default function Logo({ tone = "dark", size = 40, tagline = false }) {
  return (
    <span className={`logo logo--${tone}`}>
      <LogoMark size={size} className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">
          WebDigi<em>Grow</em>
        </span>
        {tagline ? <span className="logo__tagline">Build Fast. Grow Smart.</span> : null}
      </span>
    </span>
  );
}
