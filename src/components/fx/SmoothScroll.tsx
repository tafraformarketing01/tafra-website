"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getGsap, prefersReducedMotion } from "@/lib/motion";

declare global { interface Window { __lenis?: Lenis } }

/** Lenis smooth scrolling synced with GSAP ScrollTrigger + global [data-reveal] / [data-words] animations. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.querySelector(url.hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -70 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Re-bind reveal animations on each route
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    document.documentElement.classList.add("js");
    window.__lenis?.scrollTo(0, { immediate: true });
    const reduced = prefersReducedMotion();

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => (reduced ? el.classList.add("is-in") : io.observe(el)));

    const ctx = gsap.context(() => {
      if (reduced) return;
      // Word-by-word scrubbed reading effect (word level keeps Arabic ligatures intact)
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        const words = el.querySelectorAll(".word");
        gsap.fromTo(words, { opacity: 0.14 }, {
          opacity: 1, stagger: 0.08, ease: "none",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.2);
        gsap.to(el, { yPercent: -100 * speed, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, scrub: true } });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(t); io.disconnect(); ctx.revert(); };
  }, [pathname]);

  return null;
}
