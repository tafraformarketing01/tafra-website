"use client";
import { useEffect, useRef } from "react";

/** Custom cursor: red dot + trailing ring that grows over interactive elements. Disabled on touch & reduced motion. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, visible = false;

    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!visible) { visible = true; dot.current!.style.opacity = "1"; ring.current!.style.opacity = "1"; }
      const target = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, select, textarea, label");
      const text = target?.dataset.cursor ?? "";
      const big = !!target && !["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName);
      ring.current!.dataset.state = text ? "label" : big ? "hover" : "idle";
      label.current!.textContent = text;
    };
    const leave = () => { visible = false; dot.current!.style.opacity = "0"; ring.current!.style.opacity = "0"; };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      dot.current!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.current!.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-red opacity-0 transition-opacity" />
      <div
        ref={ring}
        data-state="idle"
        className="group absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 opacity-0 transition-[width,height,margin,background-color,border-color,opacity] duration-300 ease-out
        data-[state=hover]:-left-8 data-[state=hover]:-top-8 data-[state=hover]:h-16 data-[state=hover]:w-16 data-[state=hover]:border-red data-[state=hover]:bg-red/10
        data-[state=label]:-left-12 data-[state=label]:-top-12 data-[state=label]:h-24 data-[state=label]:w-24 data-[state=label]:border-red data-[state=label]:bg-red"
      >
        <span ref={label} className="px-2 text-center text-[11px] font-semibold uppercase leading-tight text-white opacity-0 group-data-[state=label]:opacity-100" />
      </div>
    </div>
  );
}
