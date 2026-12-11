"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { categories, projects } from "@/content/work";
import type { ProjectCategory } from "@/content/types";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { SampleBadge } from "@/components/ui/Bits";

const spans = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-5", "md:col-span-7 md:mt-10", "md:col-span-6", "md:col-span-6 md:mt-16"];
const ratios = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/3]", "aspect-[16/11]", "aspect-[16/11]"];

export function WorkGrid({ locale, dict, limit }: { locale: Locale; dict: Dictionary; limit?: number }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const list = projects.filter((p) => filter === "all" || p.categories.includes(filter)).slice(0, limit);
  const catLabel = (id: ProjectCategory) => categories.find((c) => c.id === id)?.label[locale] ?? id;

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {categories.map((c) => {
          const on = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors ${on ? "border-red text-white" : "border-line text-white/60 hover:border-white/40 hover:text-white"}`}
            >
              {on && <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-red" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative">{c.label[locale]}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12" role="list">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={filter === "all" ? spans[i % spans.length] : "md:col-span-6"}
            >
              <Link href={`/${locale}/work/${p.slug}`} data-cursor={dict.work.view} className="group block">
                <div className={`relative overflow-hidden rounded-2xl border border-line ${filter === "all" ? ratios[i % ratios.length] : "aspect-[4/3]"}`}>
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]">
                    <ProjectCover project={p} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute start-4 top-4 flex flex-wrap gap-2">
                    {p.categories.map((c) => (
                      <span key={c} className="rounded-full bg-black/60 px-3 py-1 text-[11px] text-white/80 backdrop-blur">{catLabel(c)}</span>
                    ))}
                  </div>
                  <SampleBadge show={p.placeholder} dict={dict} className="absolute end-4 top-4" />
                  <div className="absolute inset-x-5 bottom-5 flex translate-y-3 items-end justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-sm font-semibold text-white">{dict.work.view}</span>
                    <span className="h-px flex-1 mx-4 bg-white/40" />
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold md:text-2xl">{p.title[locale]}</h3>
                  <span className="font-mono text-xs text-white/40">{p.year}</span>
                </div>
                <p className="mt-1 text-sm text-white/50">{p.industry[locale]} — {p.summary[locale]}</p>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-12 text-white/50">{dict.work.empty}</p>}
    </div>
  );
}
