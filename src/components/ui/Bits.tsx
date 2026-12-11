import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import { site } from "@/content/site";

/** Splits text into word spans for the scroll "reading" effect (word-level keeps Arabic shaping intact). */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span data-words className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i}><span className="word">{w}</span>{" "}</span>
      ))}
    </span>
  );
}

export function SectionHead({ index, label, title, className = "" }: { index: string; label: string; title?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p data-reveal className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-mist">
        <span className="text-red">{index}</span>
        <span className="h-px w-10 bg-white/25" />
        <span>{label}</span>
      </p>
      {title && (
        <h2 data-reveal style={{ ["--d" as string]: "0.1s" }} className="font-display display-tight mt-6 max-w-4xl text-[clamp(2rem,5vw,4.5rem)] font-bold">
          {title}
        </h2>
      )}
    </div>
  );
}

export function SampleBadge({ show, dict, className = "" }: { show?: boolean; dict: Dictionary; className?: string }) {
  if (!show || !site.showPlaceholderBadges) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-red/60 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-red backdrop-blur ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-red" />
      {dict.common.sample}
    </span>
  );
}

export function Marquee({ items, speed = 40, className = "" }: { items: string[]; speed?: number; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden ${className}`} aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10" style={{ ["--marquee-speed" as string]: `${speed}s` }}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {t}
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-red" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} rtl:-scale-x-100`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
