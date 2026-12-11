import type { L } from "@/i18n/config";

export type ServiceIcon =
  | "strategy" | "social" | "ads" | "brand" | "content"
  | "video" | "web" | "seo" | "automation" | "leads";

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: L;
  summary: L;
  deliverables: L[];
  /** Ad platforms etc. shown as small tags */
  tags?: string[];
}

export interface Statement { id: string; kicker: L; title: L; body: L }

export interface ProcessStep { id: string; title: L; body: L; outputs: L[] }

export interface Metric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: L;
  /** true = sample value that must be replaced with real data */
  placeholder?: boolean;
}

export type ProjectCategory = "branding" | "social" | "ads" | "video" | "web" | "strategy";

export interface ProjectResult { label: L; value: string }

export interface Project {
  slug: string;
  title: L;
  client: L;
  industry: L;
  year: string;
  categories: ProjectCategory[];
  summary: L;
  challenge: L;
  strategy: L;
  execution: L[];
  results: ProjectResult[];
  /** Optional real media. When empty, a generated brand cover is rendered. */
  cover?: string;
  gallery?: string[];
  /** Seed for the generated cover art (0-360 hue shift is NOT used: brand palette only) */
  pattern: "grid" | "rings" | "bars" | "orbit" | "wave" | "shards";
  placeholder?: boolean;
}

export interface Testimonial { id: string; quote: L; name: L; role: L; placeholder?: boolean }
export interface ClientLogo { id: string; name: string; logo?: string; placeholder?: boolean }
