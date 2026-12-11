import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { categories, getProject, projects } from "@/content/work";
import { pageMeta } from "@/lib/seo";
import { asset } from "@/lib/asset";
import { site } from "@/content/site";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Arrow, SampleBadge } from "@/components/ui/Bits";

type P = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const l = locale as Locale;
  return pageMeta(l, `/work/${slug}`, p.title[l], p.summary[l]);
}

export default async function ProjectPage({ params }: P) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const project = getProject(slug);
  if (!project) notFound();
  const dict = getDictionary(locale);
  const w = dict.work;
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const catLabel = (id: string) => categories.find((c) => c.id === id)?.label[locale] ?? id;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title[locale],
    about: project.industry[locale],
    description: project.summary[locale],
    creator: { "@type": "Organization", name: site.legalName },
    inLanguage: locale,
    url: `${site.url}/${locale}/work/${slug}`,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative pb-16 pt-36 md:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Link href={`/${locale}/work`} className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <Arrow className="h-4 w-4 rotate-180" /> {w.back}
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {project.categories.map((c) => <span key={c} className="rounded-full border border-line px-3 py-1 text-xs text-white/70">{catLabel(c)}</span>)}
            <SampleBadge show={project.placeholder} dict={dict} />
          </div>
          <h1 className="font-display display-tight mt-8 max-w-5xl text-[clamp(2.6rem,7.5vw,7.5rem)] font-extrabold">
            <span className="line-mask"><span>{project.title[locale]}</span></span>
          </h1>
          <dl className="fade-up mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4" style={{ ["--d" as string]: "0.3s" }}>
            {[[w.client, project.client[locale]], [w.industry, project.industry[locale]], [w.year, project.year], [w.services, project.categories.map(catLabel).join(" · ")]].map(([k, v]) => (
              <div key={k}><dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{k}</dt><dd className="mt-2 font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-line">
          <div data-parallax="0.08" className="absolute inset-[-8%]"><ProjectCover project={project} priority sizes="100vw" /></div>
        </div>
      </div>

      <section className="mx-auto grid max-w-[1440px] gap-16 px-5 py-28 md:px-10 lg:grid-cols-12">
        <div className="space-y-20 lg:col-span-7">
          {[[w.challenge, project.challenge[locale], "01"], [w.strategy, project.strategy[locale], "02"]].map(([title, body, n]) => (
            <div key={n} data-reveal>
              <p className="font-mono text-xs text-red">{n}</p>
              <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">{title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/70">{body}</p>
            </div>
          ))}
          <div data-reveal>
            <p className="font-mono text-xs text-red">03</p>
            <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">{w.execution}</h2>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {project.execution.map((e, i) => (
                <li key={i} className="flex gap-5 py-4 text-white/80"><span className="font-mono text-sm text-white/40">{String(i + 1).padStart(2, "0")}</span>{e[locale]}</li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-line bg-ink p-8 md:p-10">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs text-red">04</p>
              <SampleBadge show={project.placeholder} dict={dict} />
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold">{w.results}</h2>
            <dl className="mt-8 space-y-6">
              {project.results.map((r) => (
                <div key={r.label.en} className="flex items-end justify-between gap-6 border-b border-line pb-5">
                  <dt className="text-white/60">{r.label[locale]}</dt>
                  <dd className="font-display text-4xl font-extrabold text-red" dir="ltr">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pb-28 md:px-10" aria-label={w.gallery}>
          <div className="grid gap-6 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-2xl border border-line ${i % 3 === 0 ? "md:col-span-2 aspect-[16/8]" : "aspect-[4/3]"}`}>
                <Image src={asset(src)} alt={`${project.title[locale]} — ${i + 1}`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      )}

      <Link href={`/${locale}/work/${next.slug}`} className="group block border-t border-line">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 py-20 md:px-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">{w.next}</p>
            <p className="font-display mt-4 text-[clamp(2rem,6vw,5.5rem)] font-extrabold leading-none transition-colors group-hover:text-red">{next.title[locale]}</p>
          </div>
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-red group-hover:bg-red"><Arrow className="h-6 w-6" /></span>
        </div>
      </Link>
    </article>
  );
}
