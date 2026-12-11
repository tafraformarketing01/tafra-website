import type { Statement, ProcessStep, Metric } from "./types";

/** WHY TAFRA — six positioning statements (pinned horizontal story) */
export const whyTafra: Statement[] = [
  {
    id: "strategy",
    kicker: { ar: "التفكير الاستراتيجي", en: "Strategic thinking" },
    title: { ar: "كل منشور له سبب.", en: "Every post has a reason." },
    body: {
      ar: "لا ننشر لمجرد النشر. كل قطعة محتوى وكل جنيه في الإعلان مرتبط بهدف تجاري واضح.",
      en: "We never post for the sake of posting. Every piece of content and every pound of spend ties back to a business goal.",
    },
  },
  {
    id: "creative",
    kicker: { ar: "تنفيذ إبداعي", en: "Creative execution" },
    title: { ar: "أفكار توقف التمرير.", en: "Ideas that stop the scroll." },
    body: {
      ar: "فريق إبداعي يحوّل الاستراتيجية إلى صور وفيديوهات ونصوص لا يمكن تجاهلها.",
      en: "A creative team that turns strategy into visuals, video and copy people can't scroll past.",
    },
  },
  {
    id: "data",
    kicker: { ar: "قرارات مبنية على البيانات", en: "Data-driven decisions" },
    title: { ar: "الأرقام تقود، لا التخمين.", en: "Numbers lead. Not guesses." },
    body: {
      ar: "نتتبع ونختبر ونقيس كل شيء، ونعيد توزيع الميزانية نحو ما يحقق النتائج فعلاً.",
      en: "We track, test and measure everything — then move budget towards what actually performs.",
    },
  },
  {
    id: "market",
    kicker: { ar: "فهم السوق المصري والعربي", en: "Egyptian & Arab market insight" },
    title: { ar: "نتكلم لغة جمهورك.", en: "We speak your audience's language." },
    body: {
      ar: "نفهم الثقافة واللهجة والمواسم وسلوك الشراء في مصر والخليج والمنطقة العربية.",
      en: "We understand the culture, dialects, seasons and buying behaviour across Egypt, the Gulf and the Arab region.",
    },
  },
  {
    id: "custom",
    kicker: { ar: "حلول مصممة لك", en: "Customised solutions" },
    title: { ar: "لا باقات جاهزة.", en: "No copy-paste packages." },
    body: {
      ar: "نبني الخطة حول نشاطك ومرحلته وميزانيته، لا حول قالب يناسب الجميع.",
      en: "Your plan is built around your business, its stage and its budget — not a one-size-fits-all template.",
    },
  },
  {
    id: "performance",
    kicker: { ar: "تحسين الأداء المستمر", en: "Performance optimisation" },
    title: { ar: "الإطلاق هو البداية فقط.", en: "Launch is only the start." },
    body: {
      ar: "مراجعات أسبوعية وتحسينات مستمرة حتى يتحول كل إنفاق إلى نمو حقيقي.",
      en: "Weekly reviews and continuous optimisation until every spend becomes real growth.",
    },
  },
];

/** OUR PROCESS — the six-stage journey */
export const processSteps: ProcessStep[] = [
  {
    id: "discovery",
    title: { ar: "الاكتشاف والبحث", en: "Discovery & Research" },
    body: {
      ar: "نتعرف على نشاطك وأهدافك وعملائك ومنافسيك، ونراجع أداءك الحالي بالأرقام.",
      en: "We learn your business, goals, customers and competitors, and audit current performance.",
    },
    outputs: [{ ar: "تقرير الاكتشاف", en: "Discovery report" }, { ar: "تدقيق الأداء", en: "Performance audit" }],
  },
  {
    id: "strategy",
    title: { ar: "الاستراتيجية والتخطيط", en: "Strategy & Planning" },
    body: {
      ar: "نحدد الرسائل والقنوات والميزانية والمؤشرات، ونضع خارطة طريق زمنية واضحة.",
      en: "We define messaging, channels, budget and KPIs, and set a clear roadmap.",
    },
    outputs: [{ ar: "خطة التسويق", en: "Marketing plan" }, { ar: "مؤشرات الأداء", en: "KPI framework" }],
  },
  {
    id: "creative",
    title: { ar: "التطوير الإبداعي", en: "Creative Development" },
    body: {
      ar: "نحوّل الخطة إلى أفكار وتصاميم وفيديوهات ونصوص جاهزة للإطلاق.",
      en: "We turn the plan into concepts, designs, videos and copy ready to launch.",
    },
    outputs: [{ ar: "الأفكار الإبداعية", en: "Creative concepts" }, { ar: "مواد الحملة", en: "Campaign assets" }],
  },
  {
    id: "execution",
    title: { ar: "تنفيذ الحملات", en: "Campaign Execution" },
    body: {
      ar: "نطلق الحملات على المنصات المناسبة مع تتبع دقيق لكل تحويل.",
      en: "We launch on the right platforms with precise tracking of every conversion.",
    },
    outputs: [{ ar: "إطلاق الحملات", en: "Campaign launch" }, { ar: "إعداد التتبع", en: "Tracking setup" }],
  },
  {
    id: "optimisation",
    title: { ar: "التحليل والتحسين", en: "Analysis & Optimisation" },
    body: {
      ar: "نقرأ البيانات يومياً، نختبر بدائل، ونعيد توجيه الميزانية لما يحقق أفضل عائد.",
      en: "We read the data daily, test alternatives and shift budget to what returns best.",
    },
    outputs: [{ ar: "اختبارات A/B", en: "A/B tests" }, { ar: "تقارير دورية", en: "Regular reports" }],
  },
  {
    id: "growth",
    title: { ar: "النمو", en: "Growth" },
    body: {
      ar: "نضاعف ما ينجح ونتوسع لقنوات وأسواق جديدة بثقة مبنية على النتائج.",
      en: "We scale what works and expand into new channels and markets with confidence.",
    },
    outputs: [{ ar: "خطة التوسع", en: "Scale plan" }, { ar: "أسواق جديدة", en: "New markets" }],
  },
];

/**
 * RESULTS & METRICS — ⚠ SAMPLE VALUES. Replace with real, verifiable numbers
 * and set `placeholder: false` on each item.
 */
export const metrics: Metric[] = [
  { id: "campaigns", value: 120, suffix: "+", label: { ar: "حملة تم إطلاقها", en: "Campaigns launched" }, placeholder: true },
  { id: "projects", value: 80, suffix: "+", label: { ar: "مشروع منجز", en: "Projects delivered" }, placeholder: true },
  { id: "clients", value: 45, suffix: "+", label: { ar: "عميل نعمل معه", en: "Clients served" }, placeholder: true },
  { id: "growth", value: 250, suffix: "%", prefix: "+", label: { ar: "متوسط نمو العملاء المحتملين", en: "Average lead growth" }, placeholder: true },
];

/** ABOUT — facts that are true by definition of the offer (safe to keep). */
export const aboutFacts: Metric[] = [
  { id: "services", value: 10, label: { ar: "خدمات متكاملة", en: "Integrated services" } },
  { id: "stages", value: 6, label: { ar: "مراحل عمل واضحة", en: "Clear process stages" } },
  { id: "languages", value: 2, label: { ar: "لغتان: عربي وإنجليزي", en: "Languages: Arabic & English" } },
  { id: "full", value: 360, suffix: "°", label: { ar: "تسويق متكامل", en: "Full-service marketing" } },
];
