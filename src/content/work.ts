import type { Project, Testimonial, ClientLogo, ProjectCategory } from "./types";
import type { L } from "@/i18n/config";

/**
 * PORTFOLIO — ⚠ ALL PROJECTS BELOW ARE PLACEHOLDERS.
 * Replace title/client/results with real case studies (no invented results),
 * drop images in /public/work/<slug>/ and set `cover`/`gallery`, then set
 * `placeholder: false`.
 */
export const categories: { id: ProjectCategory | "all"; label: L }[] = [
  { id: "all", label: { ar: "الكل", en: "All" } },
  { id: "branding", label: { ar: "هوية", en: "Branding" } },
  { id: "social", label: { ar: "سوشيال ميديا", en: "Social" } },
  { id: "ads", label: { ar: "إعلانات", en: "Paid Ads" } },
  { id: "video", label: { ar: "فيديو", en: "Video" } },
  { id: "web", label: { ar: "مواقع", en: "Web" } },
  { id: "strategy", label: { ar: "استراتيجية", en: "Strategy" } },
];

const tbd: L = { ar: "اسم العميل", en: "Client name" };
const res = (ar: string, en: string) => ({ label: { ar, en }, value: "—" });

export const projects: Project[] = [
  {
    slug: "real-estate-launch",
    title: { ar: "إطلاق مشروع عقاري", en: "Real Estate Launch" },
    client: tbd,
    industry: { ar: "العقارات", en: "Real Estate" },
    year: "2026",
    categories: ["ads", "strategy", "video"],
    summary: {
      ar: "مكان لدراسة حالة: حملة إطلاق متكاملة لمشروع سكني.",
      en: "Case-study slot: an integrated launch campaign for a residential project.",
    },
    challenge: {
      ar: "اكتب هنا التحدي الحقيقي الذي واجهه العميل — مثلاً المنافسة في السوق أو ارتفاع تكلفة العميل المحتمل.",
      en: "Describe the client's real challenge here — e.g. a crowded market or a high cost per lead.",
    },
    strategy: {
      ar: "اكتب هنا الاستراتيجية التي اتبعتها طفرة: الجمهور، الرسالة، القنوات، والميزانية.",
      en: "Describe the strategy TAFRA used: audience, message, channels and budget split.",
    },
    execution: [
      { ar: "خطوة تنفيذ 1", en: "Execution step 1" },
      { ar: "خطوة تنفيذ 2", en: "Execution step 2" },
      { ar: "خطوة تنفيذ 3", en: "Execution step 3" },
    ],
    results: [res("تكلفة العميل المحتمل", "Cost per lead"), res("عدد العملاء المحتملين", "Qualified leads"), res("العائد على الإنفاق", "Return on ad spend")],
    pattern: "grid",
    placeholder: true,
  },
  {
    slug: "fnb-brand-identity",
    title: { ar: "هوية علامة مطاعم", en: "F&B Brand Identity" },
    client: tbd,
    industry: { ar: "المطاعم والأغذية", en: "Food & Beverage" },
    year: "2026",
    categories: ["branding", "social"],
    summary: { ar: "مكان لدراسة حالة: هوية بصرية وإطلاق على السوشيال.", en: "Case-study slot: visual identity and social launch." },
    challenge: { ar: "اكتب التحدي الحقيقي هنا.", en: "Describe the real challenge here." },
    strategy: { ar: "اكتب الاستراتيجية هنا.", en: "Describe the strategy here." },
    execution: [{ ar: "خطوة تنفيذ 1", en: "Execution step 1" }, { ar: "خطوة تنفيذ 2", en: "Execution step 2" }],
    results: [res("الوصول", "Reach"), res("نمو المتابعين", "Follower growth"), res("الطلبات", "Orders")],
    pattern: "rings",
    placeholder: true,
  },
  {
    slug: "ecommerce-performance",
    title: { ar: "نمو متجر إلكتروني", en: "E-commerce Growth" },
    client: tbd,
    industry: { ar: "التجارة الإلكترونية", en: "E-commerce" },
    year: "2026",
    categories: ["ads", "web"],
    summary: { ar: "مكان لدراسة حالة: إعلانات أداء وتحسين معدل التحويل.", en: "Case-study slot: performance ads and CRO." },
    challenge: { ar: "اكتب التحدي الحقيقي هنا.", en: "Describe the real challenge here." },
    strategy: { ar: "اكتب الاستراتيجية هنا.", en: "Describe the strategy here." },
    execution: [{ ar: "خطوة تنفيذ 1", en: "Execution step 1" }, { ar: "خطوة تنفيذ 2", en: "Execution step 2" }],
    results: [res("المبيعات", "Revenue"), res("معدل التحويل", "Conversion rate"), res("العائد على الإنفاق", "ROAS")],
    pattern: "bars",
    placeholder: true,
  },
  {
    slug: "healthcare-awareness",
    title: { ar: "حملة توعية طبية", en: "Healthcare Awareness" },
    client: tbd,
    industry: { ar: "الرعاية الصحية", en: "Healthcare" },
    year: "2026",
    categories: ["video", "social"],
    summary: { ar: "مكان لدراسة حالة: سلسلة فيديوهات قصيرة.", en: "Case-study slot: a short-form video series." },
    challenge: { ar: "اكتب التحدي الحقيقي هنا.", en: "Describe the real challenge here." },
    strategy: { ar: "اكتب الاستراتيجية هنا.", en: "Describe the strategy here." },
    execution: [{ ar: "خطوة تنفيذ 1", en: "Execution step 1" }, { ar: "خطوة تنفيذ 2", en: "Execution step 2" }],
    results: [res("المشاهدات", "Views"), res("معدل المشاهدة الكاملة", "Completion rate"), res("الحجوزات", "Bookings")],
    pattern: "orbit",
    placeholder: true,
  },
  {
    slug: "education-leads",
    title: { ar: "توليد عملاء لمؤسسة تعليمية", en: "Education Lead Engine" },
    client: tbd,
    industry: { ar: "التعليم", en: "Education" },
    year: "2026",
    categories: ["strategy", "ads"],
    summary: { ar: "مكان لدراسة حالة: قمع تسجيل مؤتمت.", en: "Case-study slot: an automated enrolment funnel." },
    challenge: { ar: "اكتب التحدي الحقيقي هنا.", en: "Describe the real challenge here." },
    strategy: { ar: "اكتب الاستراتيجية هنا.", en: "Describe the strategy here." },
    execution: [{ ar: "خطوة تنفيذ 1", en: "Execution step 1" }, { ar: "خطوة تنفيذ 2", en: "Execution step 2" }],
    results: [res("طلبات التسجيل", "Applications"), res("تكلفة الطلب", "Cost per application"), res("معدل الإغلاق", "Close rate")],
    pattern: "wave",
    placeholder: true,
  },
  {
    slug: "automotive-website",
    title: { ar: "موقع وكالة سيارات", en: "Automotive Website" },
    client: tbd,
    industry: { ar: "السيارات", en: "Automotive" },
    year: "2026",
    categories: ["web", "branding"],
    summary: { ar: "مكان لدراسة حالة: موقع وتجربة حجز.", en: "Case-study slot: website and booking experience." },
    challenge: { ar: "اكتب التحدي الحقيقي هنا.", en: "Describe the real challenge here." },
    strategy: { ar: "اكتب الاستراتيجية هنا.", en: "Describe the strategy here." },
    execution: [{ ar: "خطوة تنفيذ 1", en: "Execution step 1" }, { ar: "خطوة تنفيذ 2", en: "Execution step 2" }],
    results: [res("حجوزات التجربة", "Test-drive bookings"), res("سرعة الموقع", "Page speed"), res("الزيارات", "Traffic")],
    pattern: "shards",
    placeholder: true,
  },
];

/** TESTIMONIALS — ⚠ placeholders. Use only real, approved client quotes. */
export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  id: `t${n}`,
  quote: {
    ar: "ضع هنا رأي عميل حقيقي بعد موافقته — جملتان أو ثلاث عن تجربته مع طفرة والنتيجة التي لمسها.",
    en: "Place a real, approved client quote here — two or three sentences about their experience with TAFRA and the result they saw.",
  },
  name: { ar: `اسم العميل ${n}`, en: `Client Name ${n}` },
  role: { ar: "المنصب، الشركة", en: "Position, Company" },
  placeholder: true,
}));

/** CLIENT LOGOS — ⚠ placeholders. Add SVG/PNG files to /public/clients and set `logo`. */
export const clients: ClientLogo[] = Array.from({ length: 8 }, (_, i) => ({
  id: `c${i + 1}`,
  name: `Client ${String(i + 1).padStart(2, "0")}`,
  placeholder: true,
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
