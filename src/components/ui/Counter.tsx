"use client";
import { useEffect, useRef, useState } from "react";

/** Counts up to `value` when scrolled into view. Renders the final value on the server (SEO / no-JS). */
export function Counter({ value, prefix = "", suffix = "", locale }: { value: number; prefix?: string; suffix?: string; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  const fmt = new Intl.NumberFormat("en-US"); void locale;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1800;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return <span ref={ref} dir="ltr" className="tabular-nums">{prefix}{fmt.format(n)}{suffix}</span>;
}
