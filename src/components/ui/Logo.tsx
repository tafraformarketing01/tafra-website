/**
 * TAFRA wordmark (placeholder drawn in code).
 * To use the official logo: put it at /public/brand/tafra-logo.svg and
 * replace the <svg> below with <img src="/brand/tafra-logo.svg" alt="TAFRA" className={className} />.
 */
export function Logo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 168 36" className={className} role="img" aria-label="TAFRA" direction="ltr" style={{ direction: "ltr" }}>
      <path d="M0 34 L14 2 H24 L10 34 Z" fill="var(--color-red)" />
      <text x="30" y="29" fill="currentColor" style={{ font: "800 29px var(--font-unbounded), sans-serif", letterSpacing: "-1px" }}>TAFRA</text>
    </svg>
  );
}
