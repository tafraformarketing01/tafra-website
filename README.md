# TAFRA — موقع وكالة طفرة للتسويق والإعلان

Bilingual (Arabic RTL default / English LTR) agency website built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Three.js · Framer Motion · Lenis · Zod**.

## التشغيل / Run

```bash
npm install
cp .env.example .env.local   # fill the values you need
npm run dev                  # http://localhost:3000  → redirects to /ar
npm run build && npm start   # production
```

Static version (single `index.html` entry, no server): `npm run build:static` → upload the `out/` folder to any static host.
**GitHub Pages:** every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`). Set optional repository *variables* (Settings → Secrets and variables → Actions → Variables): `NEXT_PUBLIC_LEAD_ENDPOINT`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. On static hosting the contact form posts to `NEXT_PUBLIC_LEAD_ENDPOINT` (e.g. Formspree / Make webhook) or, if empty, opens WhatsApp with the inquiry pre-filled.

Docker: `docker build -t tafra-web . && docker run -p 3000:3000 --env-file .env.local tafra-web`
Health check: `GET /api/health`.

## تعديل المحتوى / Editing content (no code knowledge needed)

All editable content lives in **`src/content/`** — each text has an `ar` and `en` version:

| File | What it controls |
|---|---|
| `site.ts` | Email, WhatsApp, phone, city, social links, optional hero video, `showPlaceholderBadges` |
| `services.ts` | The 10 services (title, description, deliverables, tags) |
| `positioning.ts` | Why TAFRA statements, the 6 process steps, **results metrics**, About facts |
| `work.ts` | Portfolio projects / case studies, filter categories, testimonials, client logos |

UI labels (buttons, headings, form messages) are in `src/i18n/dictionary.ts`.

### ⚠ Placeholders that must be replaced before launch
- **Contact details** in `site.ts` (email, WhatsApp number, phone, social URLs, domain) — all marked `// REPLACE`.
- **Projects, testimonials, client logos and results metrics** are *sample data* (`placeholder: true`) and show a red "Sample data / بيانات تجريبية" badge. Replace with real, approved data, set `placeholder: false`, then set `showPlaceholderBadges: false` in `site.ts`. Never publish invented results or quotes.
- **Logo**: the header/footer wordmark is drawn in code (`src/components/ui/Logo.tsx`). Put the official file at `public/brand/tafra-logo.svg` and follow the comment in that file. Brand red is one variable: `--color-red` in `src/app/globals.css`.
- Project images: `public/work/<slug>/…` then set `cover` / `gallery` in `work.ts`. Client logos: `public/clients/…` then set `logo`.
- Hero video (optional): `public/media/hero.mp4` + poster, then set `heroVideo` in `site.ts` (replaces the 3D scene).

Moving to a headless CMS later (Sanity, Strapi, Payload…) only means replacing the exports in `src/content/*` with fetches — the components already consume these typed objects.

## الاستمارة والعملاء المحتملين / Lead form
`POST /api/contact` — server-side Zod validation (same schema as the client), honeypot + timing bot check, per-IP rate limit, attribution (UTM, gclid, fbclid, page).
Leads are delivered to **every configured channel**:
- `LEAD_WEBHOOK_URL` → JSON POST (Zapier / Make / n8n / HubSpot / Zoho / Odoo / Supabase function / TAFRA OS). Optional HMAC header `x-tafra-signature` with `LEAD_WEBHOOK_SECRET`.
- `RESEND_API_KEY` + `LEAD_EMAIL_TO` → email notification.

In production, if no channel is configured the API returns 503 so leads are never silently lost. The in-memory rate limiter is per instance; for serverless/multi-instance use Upstash Redis.

## Analytics & tags
Set `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. Events fired: `generate_lead` (→ Meta `Lead`) on successful form submission, `contact_whatsapp` (→ Meta `Contact`) on WhatsApp clicks — see `src/lib/analytics.ts`.

## SEO
Per-page metadata with canonical + hreflang (`ar-EG`, `en`, `x-default`), Open Graph image (`/opengraph-image`), `sitemap.xml`, `robots.txt`, JSON-LD (`MarketingAgency`, `CreativeWork` on case studies), semantic HTML, all pages statically generated.

## Performance & accessibility
- 3D hero is lazy-loaded client-side, caps pixel ratio, uses fewer particles on mobile, pauses when off-screen or the tab is hidden, and falls back to a static SVG when WebGL is unavailable or the user prefers reduced motion.
- `prefers-reduced-motion` disables smooth scroll, pinning, counters and reveal animations.
- Self-hosted variable fonts (Alexandria for Arabic, Unbounded + Manrope for Latin). No letter-spacing is ever applied to Arabic text.
- Skip link, visible focus states, labelled form fields with inline errors, keyboard-operable services list, carousel and filters; custom cursor only on fine pointers.

## Structure
```
src/
  app/[locale]/        pages: home, work, work/[slug], insights, 404
  app/api/             contact, health
  components/sections  Hero, About, Services, Why, WorkGrid, Process, Metrics, Clients, Contact
  components/fx        HeroScene (Three.js), SmoothScroll, Cursor, Magnetic
  content/             ← editable content layer
  i18n/                locales + UI dictionary
  server/              lead delivery service, rate limit
  lib/                 validation (Zod), SEO, analytics, fonts
```
