import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { clients } from "@/content/work";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { SectionHead } from "@/components/ui/Bits";
import { Testimonials } from "./Testimonials";

export function Clients({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const row = [...clients, ...clients];
  const anyPlaceholder = clients.some((c) => c.placeholder) && site.showPlaceholderBadges;
  return (
    <section id="clients" className="relative border-t border-line py-28 md:py-40" aria-labelledby="clients-title">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHead index={dict.clients.index} label={dict.clients.label} title={<span id="clients-title">{dict.clients.title}</span>} />
      </div>

      <div className="marquee relative mt-16 overflow-hidden border-y border-line py-10 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-6" style={{ ["--marquee-speed" as string]: "45s" }}>
          {row.map((c, i) => (
            <li key={`${c.id}-${i}`} aria-hidden={i >= clients.length} className="flex h-20 w-48 shrink-0 items-center justify-center rounded-xl border border-line bg-ink grayscale transition hover:grayscale-0">
              {c.logo ? (
                <Image src={asset(c.logo)} alt={c.name} width={140} height={48} className="max-h-10 w-auto object-contain opacity-70 transition-opacity hover:opacity-100" />
              ) : (
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/35">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
        {anyPlaceholder && (
          <p className="absolute bottom-2 end-5 font-mono text-[10px] uppercase tracking-wider text-red/80">{dict.common.sample}</p>
        )}
      </div>

      <div className="mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
        <div className="mx-auto max-w-4xl">
          <Testimonials locale={locale} dict={dict} />
        </div>
      </div>
    </section>
  );
}
