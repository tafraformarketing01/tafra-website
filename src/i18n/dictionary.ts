import type { Locale } from "./config";

const en = {
  meta: {
    title: "TAFRA — Marketing & Advertising Agency | Egypt & the Arab World",
    description:
      "TAFRA is a full-service digital marketing and advertising agency for Egypt and the Arab market: strategy, social media, paid ads, branding, content, video, web, SEO, automation and lead generation.",
  },
  nav: { home: "Home", about: "About", services: "Services", work: "Work", insights: "Insights", contact: "Contact", talk: "Let's Talk", menu: "Menu", close: "Close", switchTo: "العربية", skip: "Skip to content" },
  hero: {
    eyebrow: "Marketing & Advertising Agency — Egypt & the Arab World",
    line1: "We don't just market.",
    line2: "We create",
    accent: "impact.",
    value:
      "Strategy, creativity and data working as one system — built to turn attention into measurable business growth across Egypt and the Arab market.",
    ctaPrimary: "Start Your Project",
    ctaSecondary: "Explore Our Work",
    scroll: "Scroll",
  },
  about: {
    index: "01",
    label: "About TAFRA",
    title: "A growth partner, not a posting service.",
    lead:
      "TAFRA — Arabic for a leap — exists to move businesses forward in a meaningful way. We combine strategic thinking, bold creativity and hard data so that every campaign has a purpose and every result can be measured.",
    pillars: [
      { title: "Vision", body: "To be the agency Arab businesses trust to turn marketing into real, measurable growth." },
      { title: "Philosophy", body: "Clarity before creativity. Creativity before noise. Results before everything." },
      { title: "Approach", body: "One integrated team owning strategy, content, media and optimisation end to end." },
      { title: "Commitment", body: "Transparent reporting, honest advice and long-term partnerships over quick wins." },
    ],
  },
  services: { index: "02", label: "Services", title: "Everything your brand needs to grow — under one roof.", cta: "Discuss this service", deliverables: "What you get" },
  why: { index: "03", label: "Why TAFRA", title: "Six reasons brands choose to leap with us." },
  work: {
    index: "04", label: "Selected Work", title: "Work that moves numbers.", all: "View all projects", view: "View case study",
    pageTitle: "Our Work", pageLead: "Campaigns, identities and digital experiences built for brands across Egypt and the Arab region.",
    empty: "No projects in this category yet.",
    challenge: "The Challenge", strategy: "The Strategy", execution: "Execution", results: "Results", industry: "Industry", client: "Client", year: "Year", services: "Services",
    back: "All work", next: "Next project", gallery: "Gallery",
  },
  process: { index: "05", label: "Our Process", title: "From first call to compound growth.", outputs: "Outputs" },
  metrics: { index: "06", label: "Results", title: "Measured, reported, improved." },
  clients: { index: "07", label: "Clients & Testimonials", title: "Brands that trusted the leap.", prev: "Previous testimonial", next: "Next testimonial" },
  contact: {
    index: "08", label: "Contact", title: "Ready to make your leap?", lead: "Tell us about your business and goals. A strategist will reply within one working day.",
    whatsapp: "Chat on WhatsApp", email: "Email us", follow: "Follow TAFRA",
    form: {
      name: "Full name", company: "Company", email: "Email", phone: "Phone / WhatsApp", service: "Service required", budget: "Monthly budget",
      market: "Target market", message: "Project description", choose: "Select…", submit: "Send inquiry", sending: "Sending…",
      successTitle: "Thank you — your inquiry is in.", successBody: "Our team will get back to you shortly. For anything urgent, message us on WhatsApp.",
      again: "Send another inquiry", error: "Something went wrong. Please try again or contact us on WhatsApp.",
      consent: "By sending this form you agree that TAFRA may contact you about your inquiry.",
    },
    budgets: ["Under $1,000", "$1,000 – $3,000", "$3,000 – $10,000", "$10,000+", "Not sure yet"],
    markets: ["Egypt", "Saudi Arabia", "UAE", "Kuwait", "Qatar", "Other GCC", "Wider MENA", "Global"],
    errors: {
      name: "Please enter your name.", email: "Please enter a valid email.", phone: "Please enter a valid phone / WhatsApp number.",
      service: "Please choose a service.", budget: "Please choose a budget range.", market: "Please choose a market.", message: "Please describe your project (at least 20 characters).",
    },
  },
  insights: { title: "Insights", lead: "Articles, playbooks and market notes from the TAFRA team are on their way.", soon: "Coming soon", cta: "Talk to a strategist meanwhile" },
  footer: { tagline: "Marketing that leaps.", nav: "Navigate", contact: "Contact", social: "Social", rights: "All rights reserved.", top: "Back to top" },
  common: { sample: "Sample data", placeholder: "Placeholder" },
  notFound: { title: "This page took a different leap.", back: "Back home" },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  meta: {
    title: "طفرة — وكالة تسويق وإعلان | مصر والوطن العربي",
    description:
      "طفرة وكالة تسويق رقمي وإعلان متكاملة لمصر والسوق العربي: استراتيجية، سوشيال ميديا، إعلانات مدفوعة، هوية بصرية، محتوى، فيديو، مواقع، SEO، أتمتة وتوليد عملاء.",
  },
  nav: { home: "الرئيسية", about: "من نحن", services: "خدماتنا", work: "أعمالنا", insights: "رؤى", contact: "تواصل", talk: "لنتحدث", menu: "القائمة", close: "إغلاق", switchTo: "English", skip: "انتقل إلى المحتوى" },
  hero: {
    eyebrow: "وكالة تسويق وإعلان — مصر والوطن العربي",
    line1: "لا نسوّق فقط.",
    line2: "نحن نصنع",
    accent: "الأثر.",
    value: "استراتيجية وإبداع وبيانات تعمل كنظام واحد — لتحويل الانتباه إلى نمو حقيقي قابل للقياس في مصر والسوق العربي.",
    ctaPrimary: "ابدأ مشروعك",
    ctaSecondary: "استكشف أعمالنا",
    scroll: "مرّر",
  },
  about: {
    index: "01",
    label: "عن طفرة",
    title: "شريك نمو، لا مجرد خدمة نشر.",
    lead: "وُجدت طفرة لتنقل الأعمال خطوة كبيرة إلى الأمام. نجمع بين التفكير الاستراتيجي والإبداع الجريء والبيانات الدقيقة، ليكون لكل حملة هدف ولكل نتيجة رقم يُقاس.",
    pillars: [
      { title: "الرؤية", body: "أن نكون الوكالة التي تثق بها الشركات العربية لتحويل التسويق إلى نمو حقيقي وقابل للقياس." },
      { title: "الفلسفة", body: "الوضوح قبل الإبداع. الإبداع قبل الضجيج. والنتائج قبل كل شيء." },
      { title: "المنهج", body: "فريق واحد متكامل يتولى الاستراتيجية والمحتوى والإعلانات والتحسين من البداية للنهاية." },
      { title: "الالتزام", body: "تقارير شفافة ونصيحة صادقة وشراكات طويلة المدى بدلاً من المكاسب السريعة." },
    ],
  },
  services: { index: "02", label: "خدماتنا", title: "كل ما تحتاجه علامتك لتنمو — تحت سقف واحد.", cta: "ناقشنا في هذه الخدمة", deliverables: "ماذا تحصل" },
  why: { index: "03", label: "لماذا طفرة", title: "ستة أسباب تجعل العلامات تقفز معنا." },
  work: {
    index: "04", label: "أعمال مختارة", title: "أعمال تحرّك الأرقام.", all: "كل المشاريع", view: "عرض دراسة الحالة",
    pageTitle: "أعمالنا", pageLead: "حملات وهويات وتجارب رقمية صنعناها لعلامات في مصر والمنطقة العربية.",
    empty: "لا توجد مشاريع في هذا التصنيف بعد.",
    challenge: "التحدي", strategy: "الاستراتيجية", execution: "التنفيذ", results: "النتائج", industry: "القطاع", client: "العميل", year: "السنة", services: "الخدمات",
    back: "كل الأعمال", next: "المشروع التالي", gallery: "معرض الصور",
  },
  process: { index: "05", label: "طريقة عملنا", title: "من أول مكالمة إلى نمو متراكم.", outputs: "المخرجات" },
  metrics: { index: "06", label: "النتائج", title: "نقيس، نُبلغ، ونحسّن." },
  clients: { index: "07", label: "العملاء والآراء", title: "علامات وثقت في القفزة.", prev: "الرأي السابق", next: "الرأي التالي" },
  contact: {
    index: "08", label: "تواصل معنا", title: "جاهز لقفزتك القادمة؟", lead: "أخبرنا عن نشاطك وأهدافك، وسيرد عليك أحد خبراء الاستراتيجية خلال يوم عمل واحد.",
    whatsapp: "تحدث معنا على واتساب", email: "راسلنا بالبريد", follow: "تابع طفرة",
    form: {
      name: "الاسم بالكامل", company: "الشركة", email: "البريد الإلكتروني", phone: "الهاتف / واتساب", service: "الخدمة المطلوبة", budget: "الميزانية الشهرية",
      market: "السوق المستهدف", message: "وصف المشروع", choose: "اختر…", submit: "أرسل الطلب", sending: "جارٍ الإرسال…",
      successTitle: "شكراً لك — وصلنا طلبك.", successBody: "سيتواصل معك فريقنا قريباً. للأمور العاجلة راسلنا على واتساب.",
      again: "إرسال طلب آخر", error: "حدث خطأ ما. حاول مرة أخرى أو تواصل معنا على واتساب.",
      consent: "بإرسال هذا النموذج توافق على أن تتواصل معك طفرة بخصوص طلبك.",
    },
    budgets: ["أقل من 1,000$", "1,000$ – 3,000$", "3,000$ – 10,000$", "أكثر من 10,000$", "لم أحدد بعد"],
    markets: ["مصر", "السعودية", "الإمارات", "الكويت", "قطر", "باقي الخليج", "الشرق الأوسط وشمال أفريقيا", "عالمي"],
    errors: {
      name: "من فضلك اكتب اسمك.", email: "من فضلك اكتب بريداً إلكترونياً صحيحاً.", phone: "من فضلك اكتب رقم هاتف / واتساب صحيحاً.",
      service: "من فضلك اختر الخدمة.", budget: "من فضلك اختر الميزانية.", market: "من فضلك اختر السوق.", message: "من فضلك صف مشروعك (20 حرفاً على الأقل).",
    },
  },
  insights: { title: "رؤى", lead: "مقالات وأدلة عملية وقراءات للسوق من فريق طفرة — قريباً.", soon: "قريباً", cta: "تحدث مع خبير استراتيجية الآن" },
  footer: { tagline: "تسويق يصنع القفزة.", nav: "روابط", contact: "تواصل", social: "تابعنا", rights: "جميع الحقوق محفوظة.", top: "للأعلى" },
  common: { sample: "بيانات تجريبية", placeholder: "مكان مؤقت" },
  notFound: { title: "هذه الصفحة قفزت لمكان آخر.", back: "العودة للرئيسية" },
};

const dictionaries: Record<Locale, Dictionary> = { ar, en };
export const getDictionary = (locale: Locale) => dictionaries[locale];
