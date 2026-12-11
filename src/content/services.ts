import type { Service } from "./types";

/** The 10 core services. Order here = order on the site. */
export const services: Service[] = [
  {
    id: "strategy",
    icon: "strategy",
    title: { ar: "استراتيجية التسويق الرقمي", en: "Digital Marketing Strategy" },
    summary: {
      ar: "نحلل السوق والمنافسين والجمهور، ثم نبني خطة نمو واضحة بأهداف قابلة للقياس وميزانية موزعة بذكاء.",
      en: "Market, competitor and audience analysis turned into a clear growth plan with measurable goals and a smart budget split.",
    },
    deliverables: [
      { ar: "تحليل السوق والمنافسين", en: "Market & competitor analysis" },
      { ar: "شخصيات الجمهور ورحلة العميل", en: "Personas & customer journey" },
      { ar: "خطة قنوات ومؤشرات أداء", en: "Channel plan & KPIs" },
    ],
  },
  {
    id: "social",
    icon: "social",
    title: { ar: "إدارة السوشيال ميديا", en: "Social Media Management" },
    summary: {
      ar: "حضور يومي متسق يبني مجتمعاً حول علامتك: خطط محتوى، نشر، إدارة تفاعل، وتقارير شهرية.",
      en: "Consistent daily presence that builds a community: content calendars, publishing, community management and monthly reports.",
    },
    deliverables: [
      { ar: "خطة محتوى شهرية", en: "Monthly content calendar" },
      { ar: "إدارة التفاعل والرسائل", en: "Community & inbox management" },
      { ar: "تقارير أداء", en: "Performance reporting" },
    ],
  },
  {
    id: "ads",
    icon: "ads",
    title: { ar: "الإعلانات المدفوعة", en: "Paid Advertising" },
    summary: {
      ar: "حملات مبنية على البيانات عبر ميتا وجوجل وتيك توك وسناب شات، مع اختبار مستمر وتحسين لتكلفة النتيجة.",
      en: "Data-led campaigns across Meta, Google, TikTok and Snapchat, with continuous testing and cost-per-result optimisation.",
    },
    deliverables: [
      { ar: "هيكلة الحملات والاستهداف", en: "Campaign structure & targeting" },
      { ar: "اختبارات A/B للإعلانات", en: "Creative A/B testing" },
      { ar: "تتبع التحويلات والبكسل", en: "Conversion & pixel tracking" },
    ],
    tags: ["Meta", "Google", "TikTok", "Snapchat"],
  },
  {
    id: "branding",
    icon: "brand",
    title: { ar: "الهوية البصرية وبناء العلامة", en: "Branding & Visual Identity" },
    summary: {
      ar: "هوية تُرى وتُتذكر: من الاسم والرسالة إلى الشعار والألوان والدليل الكامل لاستخدام العلامة.",
      en: "Identities that get noticed and remembered — from naming and messaging to logo, colour and a complete brand guideline.",
    },
    deliverables: [
      { ar: "استراتيجية العلامة والرسائل", en: "Brand strategy & messaging" },
      { ar: "الشعار والنظام البصري", en: "Logo & visual system" },
      { ar: "دليل الهوية", en: "Brand guidelines" },
    ],
  },
  {
    id: "content",
    icon: "content",
    title: { ar: "صناعة المحتوى وكتابة الإعلانات", en: "Content Creation & Copywriting" },
    summary: {
      ar: "محتوى عربي وإنجليزي بلغة جمهورك: نصوص إعلانية، تصاميم، ومقالات تقنع وتحوّل.",
      en: "Arabic and English content in your audience's language — ad copy, design and articles that persuade and convert.",
    },
    deliverables: [
      { ar: "كتابة إعلانية ثنائية اللغة", en: "Bilingual copywriting" },
      { ar: "تصاميم للمنصات", en: "Platform-ready design" },
      { ar: "مقالات ومحتوى للموقع", en: "Web & blog content" },
    ],
  },
  {
    id: "video",
    icon: "video",
    title: { ar: "إنتاج الفيديو والموشن جرافيك", en: "Video Production & Motion Graphics" },
    summary: {
      ar: "من الفكرة والسيناريو إلى التصوير والمونتاج والموشن: فيديوهات قصيرة وإعلانات تخطف الانتباه من الثانية الأولى.",
      en: "Concept, script, shoot, edit and motion — short-form videos and ads that hold attention from the first second.",
    },
    deliverables: [
      { ar: "سيناريو وستوري بورد", en: "Script & storyboard" },
      { ar: "تصوير ومونتاج", en: "Shooting & editing" },
      { ar: "موشن جرافيك وريلز", en: "Motion graphics & reels" },
    ],
  },
  {
    id: "web",
    icon: "web",
    title: { ar: "تصميم وتطوير المواقع", en: "Website Design & Development" },
    summary: {
      ar: "مواقع وصفحات هبوط سريعة ومتجاوبة، مصممة لتحويل الزائر إلى عميل ومجهزة للتتبع والتحليلات.",
      en: "Fast, responsive websites and landing pages designed to convert, with tracking and analytics built in.",
    },
    deliverables: [
      { ar: "تجربة المستخدم والواجهات", en: "UX & UI design" },
      { ar: "تطوير وصفحات هبوط", en: "Development & landing pages" },
      { ar: "ربط التحليلات والـ CRM", en: "Analytics & CRM integration" },
    ],
  },
  {
    id: "seo",
    icon: "seo",
    title: { ar: "تحسين محركات البحث SEO", en: "Search Engine Optimisation" },
    summary: {
      ar: "ظهور مستدام في نتائج البحث بالعربية والإنجليزية: تحسين تقني، كلمات مفتاحية، ومحتوى يجلب زيارات مؤهلة.",
      en: "Sustainable visibility in Arabic and English search: technical SEO, keyword strategy and content that brings qualified traffic.",
    },
    deliverables: [
      { ar: "تدقيق تقني", en: "Technical audit" },
      { ar: "بحث الكلمات المفتاحية", en: "Keyword research" },
      { ar: "تحسين المحتوى والروابط", en: "On-page & link strategy" },
    ],
  },
  {
    id: "automation",
    icon: "automation",
    title: { ar: "أتمتة التسويق وحلول الذكاء الاصطناعي", en: "Marketing Automation & AI Solutions" },
    summary: {
      ar: "رسائل ومتابعات تلقائية، شات بوت، وتدفقات عمل ذكية توفر الوقت وترفع معدل التحويل.",
      en: "Automated messaging and follow-ups, chatbots and smart workflows that save time and lift conversion.",
    },
    deliverables: [
      { ar: "رحلات بريد وواتساب تلقائية", en: "Email & WhatsApp journeys" },
      { ar: "شات بوت ومساعدات ذكية", en: "Chatbots & AI assistants" },
      { ar: "ربط الأنظمة", en: "System integrations" },
    ],
  },
  {
    id: "leads",
    icon: "leads",
    title: { ar: "توليد العملاء وتحسين المبيعات", en: "Lead Generation & Sales Optimisation" },
    summary: {
      ar: "قمع مبيعات كامل من الإعلان حتى الإغلاق: جذب عملاء محتملين مؤهلين وتحسين كل مرحلة في رحلة البيع.",
      en: "A complete funnel from ad to close — qualified leads and optimisation of every stage of the sales journey.",
    },
    deliverables: [
      { ar: "تصميم قمع المبيعات", en: "Funnel design" },
      { ar: "تأهيل العملاء المحتملين", en: "Lead qualification" },
      { ar: "تحسين معدل التحويل", en: "Conversion-rate optimisation" },
    ],
  },
];
