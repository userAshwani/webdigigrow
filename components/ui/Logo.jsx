// WebDigiGrow logo: the original red and blue "W" with circuit nodes and a
// grey growth arrow, plus the serif wordmark and tagline. The artwork lives in
// public/brand/*.svg as cached image files, so it is not repeated in every
// page's HTML. The gaps in the mark are transparent, so it sits on any
// background; use tone="light" on dark backgrounds.

// Horizontal lockup: viewBox 3819 x 670.
const LOCKUP_RATIO = 3819 / 670;

export default function Logo({ tone = "dark", height = 46, priority = false }) {
  return (
    <img
      className={`logo logo--${tone}`}
      src={`/brand/webdigigrow-logo-${tone}.svg`}
      alt="WebDigiGrow"
      width={Math.round(height * LOCKUP_RATIO)}
      height={height}
      // The SVG has no intrinsic size, so the height is set here (CSS may
      // override it per breakpoint) and the width follows its aspect ratio.
      style={{ "--logo-h": `${height}px` }}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
