"use client";
import dynamic from "next/dynamic";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function HeroVisual({ rtl }: { rtl: boolean }) {
  if (site.heroVideo.src) {
    return (
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        src={asset(site.heroVideo.src)}
        poster={site.heroVideo.poster ? asset(site.heroVideo.poster) : undefined}
        autoPlay muted loop playsInline preload="metadata" aria-hidden
      />
    );
  }
  return <HeroScene rtl={rtl} />;
}
