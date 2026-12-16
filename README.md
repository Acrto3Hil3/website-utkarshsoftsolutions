# Utkarsh Soft Solutions — Enterprise Website

Company website for Utkarsh Soft Solutions. React 19 + TypeScript + Vite + Tailwind CSS 3, with a portable Node.js/Express backend and a working contact-form email pipeline. Deployable to any Node host, Docker, or Vercel.

The site was originally a 1:1 conversion of a Google Stitch design export and has since been rebuilt. See [Design rules](#design-rules) before changing the UI.

## Quick start

```bash
npm install
npm run dev:api    # terminal 1: Express API on http://localhost:3000
npm run dev        # terminal 2: Vite dev server at http://localhost:5173 (proxies /api → :3000)
```

Copy `.env.example` to `.env` and set `RESEND_API_KEY` (from https://resend.com/api-keys) to make the contact form send email. That is the only required setting.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server (frontend; proxies `/api` to :3000) |
| `npm run dev:api` | Express API server with auto-reload (tsx watch) |
| `npm run build` | Typecheck + build frontend to `dist/` + bundle server to `dist-server/` |
| `npm run build:server` | Bundle only the server (esbuild → `dist-server/index.js`) |
| `npm run start` | Run the production server (`node dist-server/index.js`) — serves `dist/` + API |
| `npm run lint` | Lint with oxlint |

## Deploying

Any Node 20+ host: `npm ci && npm run build && npm run start` (serves `dist/` and the API on `PORT`, default 3000).

- **Vercel:** import the repo; `vercel.json` and `api/` are picked up automatically. Add `RESEND_API_KEY` and `CONTACT_TO` under Project → Settings → Environment Variables.
- **VPS / Docker:** `docker compose up -d --build`, with `nginx.conf` as the reverse proxy. Put the same variables in a `.env` on the server.
- **Google Search Console:** the verification file is `public/google96a9f74141b6f3ee.html`, served at the site root.

## Before going live

1. **Email:** the site lives on `utkarshsoftsolutions.vercel.app`, which can't be verified in Resend (Vercel owns that domain). Mail is sent from `onboarding@resend.dev`, which Resend only delivers to the Resend account's own address: enquiries reach you, but the automatic reply to clients does not. To fix it, buy a domain, verify it in Resend and set `CONTACT_FROM=Utkarsh Soft Solutions <noreply@your-domain>`.
2. **Links & contact data:** `src/config/company.ts`; copy in `src/config/content.ts`; project links in `src/config/projects.ts`.
3. **Pricing:** confirm the engagement price bands in `src/config/content.ts` (marked `TODO(pricing)`).
4. **Domain:** the site URL is `https://utkarshsoftsolutions.vercel.app`. If you move to a custom domain, update `src/config/company.ts`, `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## How the email pipeline works

Form (react-hook-form + zod, `src/lib/contact-schema.ts`) → `POST /api/contact` → server-side validation → **classification** (AI if enabled, otherwise rule-based — `server/core/classify.ts`: service dropdown first, then message keywords → categories like ERP Development, AI Development, Cloud Services, Support, Job Application, Partnership…) → internal notification to `CONTACT_TO` with an auto-generated subject (e.g. *"New AI Development Inquiry from ABC Pvt Ltd"*) → **category-specific acknowledgement** to the client (`server/core/emails.ts`).

## AI classification (optional)

Inquiry classification is feature-flagged: set `ANTHROPIC_API_KEY` **or** `OPENAI_API_KEY` in the environment and inquiries are categorized by an AI model (`server/core/ai-classify.ts`); optional `ANTHROPIC_MODEL` / `OPENAI_MODEL` override the defaults. With no key set — or on **any** error, timeout, or unparseable output — it falls back automatically to the free, deterministic rule-based classifier, so the site works identically with zero AI spend and can never break because of the AI.

## Architecture

```
src/
  components/
    layout/Navbar.tsx          # fixed header, scrollspy, Radix dialog mobile menu
    sections/                  # one component per page section
    common/Icon.tsx            # named Lucide icon set
    common/BrandIcons.tsx      # inlined social marks (Lucide dropped brand logos)
  pages/                       # /privacy and /terms
  hooks/
    useActiveSection.ts        # scrollspy for the nav
    useHashLanding.ts          # deep-link scroll that waits for lazy sections
  config/
    company.ts                 # company, contact, hours, social, SEO, nav
    content.ts                 # ALL page copy: services, projects, sectors, process
    projects.ts                # live project URLs
  lib/
    site-config.ts             # combines config/company.ts + config/projects.ts
    assets.ts                  # image manifest (real photography only)
    contact-schema.ts          # zod schema shared with the API
  styles/globals.css           # theme tokens, surfaces, buttons, links
server/                        # portable Node/Express backend (any host)
  index.ts                     # serves dist/ + POST /api/contact + GET /api/health
  core/                        # framework-agnostic contact pipeline
    contact.ts                 # validate, classify, send via Resend
    classify.ts                # deterministic inquiry categorization
    ai-classify.ts             # optional AI classification (feature-flagged)
    emails.ts                  # internal + acknowledgement templates
api/
  contact.ts                   # thin Vercel serverless adapter over server/core
```

The Express server (`server/index.ts`) is the deployment target everywhere except Vercel; `api/contact.ts` exists only so Vercel can run the same `server/core` logic as a serverless function. There are no other vendor-specific features.

All page copy lives in `src/config/content.ts`. Edit it there, not in the components.

## Design rules

The site is built to specific constraints. Please keep to them when changing the UI.

**Do not add:**

- Purple gradients, or gradients generally. The palette is two flat surfaces plus one accent.
- Pill-shaped (`rounded-full`) buttons. `.btn` uses a 5px radius. `rounded-full` is for avatars only.
- Invented testimonials, review scores, client counts, or uptime figures. Only facts that can be verified.
- Vague hero copy. The headline names the products and the customers.
- Emoji as icons. Use `src/components/common/Icon.tsx`.
- Em dashes in user-facing copy.
- Scroll-jacking or smooth-scroll libraries. Native scrolling only. A Lenis integration was tried here and removed.
- Cursor-following effects.
- AI-generated imagery. `src/lib/assets.ts` holds real photography only, and section graphics are drawn in CSS or SVG.

**Keep:**

- A favicon, a privacy policy page, and a terms page. No builder badge of any kind in the markup.
- One easing curve (`--ease-ui`) and one duration (`--dur`) for every hover and state change.
- Shared classes for repeated controls: `.btn`, `.card`, `.link`, `.tag`, `.field`, `.section`, `.shell`, `.annotated`, `.annotation`, `.two-tone`. Do not re-specify a button or card inline.
- `.annotated` must never also carry the section's vertical padding. The margin label is absolutely positioned against the padding box, so it would ride up under the header. Padding goes on the outer `.shell`.
- Component classes inside `@layer components` in `globals.css`, so Tailwind utilities can still override them at call sites.

**The page is a specification sheet, lit.** It is laid out like an engineering drawing: a faint column grid runs down the whole page (`.gridlines`), each section carries a number and label in the left margin (`.annotated` + `.annotation`), and metadata is set in monospace. The hero sits over a canvas animation. Keep both, they are what make the site hard to mistake for a template.

**One theme.** Near-black throughout, raised surfaces a shade lighter, one warm light source. Do not introduce light sections. An earlier version alternated dark and light bands and read as two sites joined together.

**The hero animation** (`src/components/common/SystemField.tsx`) is a ring of satellite nodes sending packets into a single warm core: separate systems converging into one, which is what an ERP is. It is drawn on a canvas rather than shipped as a video, so it costs no bandwidth and stays sharp at any size. It idles when the tab is hidden or the hero scrolls out of view, and renders one still frame under `prefers-reduced-motion`. If you change it, keep all three of those.

**Carousels** (`src/components/common/Carousel.tsx`) use CSS scroll-snap, not a slider library. Swipe, trackpad and keyboard come from the platform. Only the arrows and progress bar need script. Do not swap this for a carousel dependency.

**The hero is a sentence you configure.** "We build [what] for [who]" uses real `<select>` elements; the selection filters the case studies and the hero reports the match count. Where a combination has not been shipped, the Work section says so and shows everything, rather than going empty or ignoring the control. Keep that honest. The device is adapted from Pentagram's homepage.

**Two-tone headings.** `.two-tone` with an `<em>` around the second clause sets the continuation in a muted tone, creating hierarchy inside one sentence instead of adding elements. Adapted from Stripe.

**Vary structure, not background.** Sections are told apart by rules, spacing and layout. Services is an uneven grid, Projects is a ruled list, Sectors is a two-column list, Process is a numbered grid. The original repeated one centred header plus one card grid ten times, which is the main reason it read as generated.

