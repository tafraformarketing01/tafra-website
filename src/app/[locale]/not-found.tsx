"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const ar = !usePathname()?.startsWith("/en");
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-end px-5 pb-24 pt-40 md:px-10">
      <p className="font-display text-outline-red text-[clamp(6rem,22vw,20rem)] font-black leading-none">404</p>
      <h1 className="font-display mt-6 text-3xl font-bold md:text-5xl">{ar ? "هذه الصفحة قفزت لمكان آخر." : "This page took a different leap."}</h1>
      <Link href={ar ? "/ar" : "/en"} className="mt-8 rounded-full bg-red px-7 py-4 font-semibold">{ar ? "العودة للرئيسية" : "Back home"}</Link>
    </section>
  );
}
