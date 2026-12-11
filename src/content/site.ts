/**
 * ─────────────────────────────────────────────────────────────
 *  TAFRA — global site settings (edit freely)
 *  Values marked  // REPLACE  are placeholders.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "TAFRA",
  legalName: "TAFRA – Marketing & Advertising Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tafra.agency", // REPLACE with the real domain

  contact: {
    email: "hello@tafra.agency", // REPLACE
    /** International format, digits only — used for wa.me links */
    whatsapp: "201000000000", // REPLACE
    phoneDisplay: "+20 100 000 0000", // REPLACE
    city: { ar: "القاهرة، مصر", en: "Cairo, Egypt" }, // REPLACE if different
  },

  /** Leave a URL empty ("") to hide that network everywhere. */
  social: {
    instagram: "https://instagram.com/", // REPLACE
    facebook: "https://facebook.com/", // REPLACE
    linkedin: "https://linkedin.com/", // REPLACE
    tiktok: "https://tiktok.com/", // REPLACE
    x: "",
    youtube: "",
    behance: "",
  } as Record<string, string>,

  /**
   * Optional cinematic hero video (place files in /public/media).
   * When empty, the interactive 3D scene is used.
   */
  heroVideo: { src: "", poster: "" },

  /**
   * While true, every item flagged `placeholder: true` (sample metrics,
   * projects, testimonials, logos) shows a small "Sample data" badge.
   * Set to false only once real data has been entered.
   */
  showPlaceholderBadges: true,
};

export type SocialKey = keyof typeof site.social;
