# Felix Plaza — Paris Lights & Christmas Nights 2026

Official event landing page for **Paris Lights & Christmas Nights 2026** at **Felix Plaza, Sector 82A, Gurugram** (12th – 31st December 2026).

Designed and Marketed by **Creative Monk**.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations**: `motion` (`motion/react`) with full `prefers-reduced-motion` support
- **Icons**: `lucide-react`
- **Fonts**: `next/font/google` (`Cinzel Decorative`, `Cormorant Garamond`, `DM Sans`, `Dosis`)
- **Deployment Target**: Vercel

---

## Key Features

- **Christmas Hero Banner**: Felix Plaza branding, Paris Lights & Christmas Nights campaign lockup, festive gift-label headline, stacked event dates (`12TH – 31ST DEC’ 2026`), swaying golden ornaments, and snowy hillside horizon.
- **Complimentary Entry Pass Registration**:
  - Client-side & server-side validation (`lib/validation.ts`), including Indian 10-digit mobile normalization (`+91` / `0` prefix handling).
  - WhatsApp "Same as mobile number" live sync, custom keyboard-accessible Guest Count selector, and privacy notice disclosure.
  - Server-side API route (`/api/registrations`) with anti-spam honeypot validation, per-IP rate limiting, duplicate submission deduplication, idempotency key support, and strict public HTTPS webhook validation.
  - Never fabricates pass confirmations when `REGISTRATION_API_URL` is unset (returns HTTP `503 BACKEND_NOT_CONFIGURED`).
- **Featured Experience & Festive Highlights**: Scalloped holiday-framed Santa & Santarina portrait alongside a 2×2 equal-height highlights grid.
- **Christmas Experiences Carousel**: 7 interactive holiday experience cards with touch swipe, keyboard arrow navigation, hover/focus pause, and accessible quick-view detail modal.
- **The Christmas Flea Market**: Two-column sticky photograph + 4-weekend December 2026 schedule (`4th–6th`, `11th–13th`, `18th–20th`, `25th–27th`) with live `Asia/Kolkata` timezone status (`Upcoming`, `Happening Now`, `Completed`) computed client-side to prevent hydration mismatches.
- **Closing Market Panorama, Footer & Back-to-Top Control**: Snowy market panorama merged into the deep burgundy footer, lightweight viewport snowfall effect (auto-pauses on hidden tabs & disables under reduced motion), and circular scroll-progress back-to-top button.
- **SEO & Security**: Dynamic `robots.txt` & `sitemap.xml`, `1200×630` OpenGraph / Twitter Card preview image, Schema.org `Event` JSON-LD, branded favicon & Apple Touch Icon, and production HTTP security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Folder Structure

```text
├── app/
│   ├── api/registrations/route.ts   # Server-side registration API & webhook proxy
│   ├── apple-icon.png               # 180×180 Apple Touch Icon
│   ├── globals.css                  # Theme tokens, velvet texture & snowfall keyframes
│   ├── icon.png                     # 64×64 Browser Favicon
│   ├── layout.tsx                   # Root layout, Google Fonts, Metadata & Event JSON-LD
│   ├── page.tsx                     # Main campaign landing page composition
│   ├── robots.ts                    # Dynamic robots.txt route
│   └── sitemap.ts                   # Dynamic sitemap.xml route
├── components/
│   ├── BackToTopButton.tsx          # Circular scroll-progress back-to-top control
│   ├── ChristmasHero.tsx            # Campaign hero banner
│   ├── ClosingSection.tsx           # Closing snowy Christmas market panorama
│   ├── ExperiencesCarousel.tsx      # 7-card interactive carousel & quick-view modal
│   ├── FeaturedExperienceCard.tsx   # Featured Santa & Santarina framed card
│   ├── FestiveHighlights.tsx        # 2×2 festive highlights grid
│   ├── FleaMarketSection.tsx        # Sticky Flea Market photo & IST live weekend schedule
│   ├── Footer.tsx                   # Campaign footer with Creative Monk credit
│   ├── RegistrationCard.tsx         # Entry pass registration form & feedback states
│   └── SnowfallEffect.tsx           # Viewport snowfall overlay (tab- & motion-aware)
├── lib/
│   ├── campaign-data.ts             # Campaign highlights, experiences & flea market dates
│   ├── site-url.ts                  # Canonical site URL resolver for Vercel / custom domain
│   └── validation.ts                # Shared form validation & Indian mobile normalization
├── public/assets/campaign/          # Optimized transparent PNGs, WebP textures & OG image
├── src/assets/images/               # Statically imported high-res photography & brand logo
├── .env.example                     # Environment variable template
├── next.config.ts                   # Next.js, image optimization & security headers config
└── package.json                     # Project scripts & dependencies
```

---

## Local Development

### Prerequisites

- Node.js `>= 20.0.0`
- npm or Bun

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start development server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Run ESLint, TypeScript checks, and create the production build |
| `npm run start` | Run the production server locally |
| `npm run lint` | Run ESLint across the entire repository |
| `npm run typecheck` | Run strict TypeScript checking (`tsc --noEmit`) |

---

## Environment Variables

Configure these in `.env.local` locally and in **Vercel Project Settings → Environment Variables** for production:

| Variable | Required | Scope | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public | Canonical production origin (e.g. `https://christmas.felixplaza.in`). Falls back to `VERCEL_PROJECT_PRODUCTION_URL` on Vercel. |
| `REGISTRATION_API_URL` | Required for live passes | Server-only | Public `https://` CRM or webhook endpoint that stores registrations and returns confirmation JSON. |
| `REGISTRATION_API_TOKEN` | Optional | Server-only | Bearer token sent in the `Authorization` header to `REGISTRATION_API_URL`. Never prefix with `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL` | Optional | Public | Contact email displayed inside the registration privacy notice (defaults to `info.desk@felixrealty.com`). |

### Registration Webhook Contract (`REGISTRATION_API_URL`)

When a visitor submits a valid form, `POST /api/registrations` forwards a JSON POST request to `REGISTRATION_API_URL`:

```json
{
  "campaign": "Felix Plaza – Paris Lights & Christmas Nights 2026",
  "venue": "Felix Plaza, Sector 82A, Gurugram",
  "submittedAt": "2026-12-12T12:30:00.000Z",
  "idempotencyKey": "550e8400-e29b-41d4-a716-446655440000",
  "attendee": {
    "fullName": "Aarav Sharma",
    "mobile": "9876543210",
    "email": "aarav@example.com",
    "guests": "4",
    "city": "Gurugram",
    "whatsapp": "9876543210",
    "sameAsMobile": true
  }
}
```

Any `2xx` response marks the registration as verified. Returning `{ "referenceId": "FP26-00142" }` (or `{ "id": "..." }`) displays that exact pass reference to the visitor.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel** — Next.js is auto-detected.
3. Keep default build settings:
   - **Framework Preset**: `Next.js`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` (default)
   - **Node.js Version**: `20.x` or `22.x`
4. Add `NEXT_PUBLIC_SITE_URL`, `REGISTRATION_API_URL`, `REGISTRATION_API_TOKEN` (if needed), and `NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL` under **Environment Variables**.
5. Deploy and attach your custom domain (e.g. `christmas.felixplaza.in`).

---

## Asset & Content Maintenance

- **Campaign Dates, Highlights, Experiences & Flea Market Weekends**: Update `lib/campaign-data.ts`.
- **Experience Photography**: Stored in `src/assets/images/` and statically imported so Next.js serves responsive AVIF/WebP variants automatically.
- **Transparent Decorative Frames & Textures**: Stored in `public/assets/campaign/` with immutable 1-year browser caching headers.
