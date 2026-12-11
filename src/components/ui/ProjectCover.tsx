import Image from "next/image";
import type { Project } from "@/content/types";
import { asset } from "@/lib/asset";

/**
 * Renders the real cover when `project.cover` is set; otherwise a generated
 * brand-palette artwork so the layout never shows a broken image.
 */
export function ProjectCover({ project, className = "", priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { project: Project; className?: string; priority?: boolean; sizes?: string }) {
  if (project.cover) {
    return <Image src={asset(project.cover)} alt={project.title.en} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />;
  }
  const r = "var(--color-red)";
  const w = "rgb(255 255 255 / .16)";
  const art: Record<Project["pattern"], React.ReactNode> = {
    grid: (<>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 50} 0 V400 M0 ${i * 50} H400`} stroke={w} />)}<rect x="150" y="100" width="100" height="200" fill={r} /><rect x="250" y="150" width="50" height="150" fill="none" stroke="#fff" strokeOpacity=".6" /></>),
    rings: (<>{[40, 80, 120, 160, 200].map((rr) => <circle key={rr} cx="200" cy="200" r={rr} fill="none" stroke={w} />)}<circle cx="200" cy="200" r="60" fill={r} /><circle cx="290" cy="130" r="14" fill="#fff" /></>),
    bars: (<>{[60, 120, 90, 180, 150, 260].map((h, i) => <rect key={i} x={50 + i * 52} y={340 - h} width="32" height={h} fill={i === 5 ? r : w} />)}<path d="M50 290 L130 230 L200 250 L330 90" stroke="#fff" strokeWidth="2" fill="none" /></>),
    orbit: (<><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke={w} transform="rotate(-20 200 200)" /><ellipse cx="200" cy="200" rx="170" ry="60" fill="none" stroke={w} transform="rotate(40 200 200)" /><circle cx="200" cy="200" r="46" fill={r} /><circle cx="345" cy="148" r="8" fill="#fff" /></>),
    wave: (<>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${120 + i * 18} C 100 ${60 + i * 18}, 300 ${220 + i * 18}, 400 ${120 + i * 18}`} stroke={i === 4 ? r : w} strokeWidth={i === 4 ? 4 : 1} fill="none" />)}</>),
    shards: (<><path d="M40 360 L200 40 L240 120 L120 360 Z" fill={w} /><path d="M160 360 L280 120 L360 360 Z" fill={r} /><path d="M250 40 L370 40 L300 180 Z" fill="none" stroke="#fff" strokeOpacity=".5" /></>),
  };
  return (
    <div className={`absolute inset-0 bg-gradient-to-br from-coal via-ink to-black ${className}`}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
        {art[project.pattern]}
      </svg>
    </div>
  );
}
