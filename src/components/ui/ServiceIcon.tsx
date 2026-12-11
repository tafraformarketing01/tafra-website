import type { ServiceIcon as Kind } from "@/content/types";

/**
 * Line icons drawn in code. They animate (stroke draw + red accent motion) when
 * an ancestor with the `group` class is hovered / active.
 */
export function ServiceIcon({ kind, className = "h-12 w-12" }: { kind: Kind; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const accent = "text-red transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]";
  const icons: Record<Kind, React.ReactNode> = {
    strategy: (<><circle cx="24" cy="24" r="17" {...s} /><circle cx="24" cy="24" r="10" {...s} /><g className={`${accent} origin-center group-hover:rotate-[135deg]`}><path d="M24 24 L37 11" {...s} stroke="currentColor" strokeWidth={2.2} /><circle cx="24" cy="24" r="2.5" fill="currentColor" /></g></>),
    social: (<><circle cx="12" cy="24" r="4" {...s} /><circle cx="36" cy="12" r="4" {...s} /><circle cx="36" cy="36" r="4" {...s} /><path d="M15.5 22 L32.5 14 M15.5 26 L32.5 34" {...s} /><circle cx="36" cy="12" r="2" className={`${accent} group-hover:scale-150 origin-[36px_12px]`} fill="currentColor" /></>),
    ads: (<><path d="M8 30 V18 L30 8 V40 L8 30 Z" {...s} /><path d="M14 32 L17 42 H22 L20 34" {...s} /><g className={`${accent} group-hover:translate-x-1`}><path d="M36 16 L42 12 M37 24 H44 M36 32 L42 36" {...s} stroke="currentColor" strokeWidth={2} /></g></>),
    brand: (<><path d="M24 6 L42 24 L24 42 L6 24 Z" {...s} /><path d="M24 15 L33 24 L24 33 L15 24 Z" className={`${accent} origin-center group-hover:rotate-45`} {...s} stroke="currentColor" strokeWidth={2} /></>),
    content: (<><rect x="9" y="6" width="26" height="36" rx="2" {...s} /><path d="M15 15 H29 M15 21 H29 M15 27 H23" {...s} /><path d="M30 38 L42 26 L45 29 L33 41 L29 42 Z" className={`${accent} group-hover:-translate-y-1`} {...s} stroke="currentColor" strokeWidth={2} /></>),
    video: (<><rect x="5" y="11" width="38" height="26" rx="3" {...s} /><path d="M20 18 L30 24 L20 30 Z" className={`${accent} origin-center group-hover:scale-125`} fill="currentColor" /></>),
    web: (<><rect x="5" y="8" width="38" height="30" rx="3" {...s} /><path d="M5 15 H43" {...s} /><circle cx="10" cy="11.5" r="1" fill="currentColor" /><path d="M18 24 L13 28 L18 32 M30 24 L35 28 L30 32" className={`${accent} group-hover:scale-x-110 origin-center`} {...s} stroke="currentColor" strokeWidth={2} /></>),
    seo: (<><circle cx="20" cy="20" r="12" {...s} /><path d="M29 29 L42 42" {...s} strokeWidth={2.5} /><path d="M14 24 L18 19 L22 22 L27 15" className={`${accent} group-hover:-translate-y-0.5`} {...s} stroke="currentColor" strokeWidth={2} /></>),
    automation: (<><circle cx="24" cy="24" r="7" {...s} /><g className={`${accent} origin-center group-hover:rotate-180`}><path d="M24 6 V12 M24 36 V42 M6 24 H12 M36 24 H42 M11.3 11.3 L15.5 15.5 M32.5 32.5 L36.7 36.7 M11.3 36.7 L15.5 32.5 M32.5 15.5 L36.7 11.3" {...s} stroke="currentColor" strokeWidth={2} /></g></>),
    leads: (<><path d="M6 8 H42 L29 24 V38 L19 42 V24 Z" {...s} /><circle cx="24" cy="15" r="2.5" className={`${accent} group-hover:translate-y-5`} fill="currentColor" /></>),
  };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {icons[kind]}
    </svg>
  );
}
