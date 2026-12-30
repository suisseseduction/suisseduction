# AGENT.md: Suisse Seduction Website

This document explains the **concept, business model, and technical architecture** of this repository so AI agents and contributors can work on it effectively.

## What this website is

**Suisse Seduction** (`suisseduction.ch`) is the marketing website for a **private seduction and dating coaching business** based in **Suisse Romande** (French-speaking Switzerland), primarily serving **Lausanne** and **Geneva**.

The site is a **single-page brochure** (plus a legal page): it presents the coaching process, services and prices, answers common questions, and provides a contact form. It does **not** run a backend, user accounts, payments, or booking logic. All coaching happens offline or via direct contact after a lead submits the form.

**Live URL:** https://www.suisseduction.ch/
**Custom domain:** `public/CNAME` → `www.suisseduction.ch`
**Hosting:** GitHub Pages, deployed by GitHub Actions (see [Deployment](#deployment))

---

## Business concept

### Value proposition

The coach offers **personalized, in-person and online coaching** to help men improve their dating life. The approach combines:

- A proprietary step-by-step seduction method (delivered as a written guide)
- Practical field training (approaching women in real settings)
- Profile and image optimization for dating apps
- Ongoing feedback on conversations, body language, and messaging

The tone is direct, results-oriented, motivational, and respectful. The site sells **transformation through practice**, not passive content.

### Target audience

Men in Switzerland (especially Lausanne and Geneva) who want help with:

- Approaching women in public (**daygame**) or nightlife (**nightgame**)
- Dating apps (**Tinder**, **Bumble**, **Hinge**): profile photos, bios, and conversation strategy
- **Text game**: analyzing and improving message exchanges
- Confidence, style, body language, and overcoming fear of rejection

### Coaching process (site narrative)

The `#about` section is a five-step stepper:

1. **My approach**: 13 years of study and practice, coaching clients for several years
2. **Intro call**: free, confidential 20-minute video call with no commitment
3. **Personalized program**: tailored plan that builds on the coach's written method
4. **Practice**: real-world sessions in Lausanne or Geneva (day or night)
5. **Review and next steps**: debrief after each session; iterative improvement

### Services offered

| Service | Summary |
|--------|---------|
| **Simplified theory** | Guidebook with the coach's method |
| **Increase your value** | Style, body language, voice, online presence |
| **Motivation** | Overcoming rejection fear; accountability |
| **Dating apps** | Photos, bio and opening messages |
| **Nightgame & Daygame** | In-person outings with demonstration and feedback |
| **Text game** | Review and optimization of message conversations |

### Pricing (CHF)

Source of truth: `prices` in `src/i18n/fr.ts` and `src/i18n/en.ts`.

| Offering | Price |
|----------|-------|
| Intro call (20 min video) + seduction guide PDF (sent with the first reply) | Free |
| Online coaching (video call) | 90 CHF/hour |
| Nightgame (pub/club, Lausanne or Geneva, Fri/Sat evening) | 130 CHF/hour or 490 CHF/full evening |
| Daygame (Lausanne or Geneva, Saturday) | 150 CHF/hour |
| Dating app photoshoot + style coaching (5 retouched photos) | 600 CHF |
| Immersion trip (Fri evening to Sun evening, money-back guarantee if the client does not obtain results) | 2400 CHF |

The contact form is the primary conversion path. Every "book" button on the page links to `#contact`. Leads also see `info@suisseduction.ch` in the footer.

---

## Technical architecture

### Stack

| Layer | Technology |
|-------|------------|
| Framework | [Astro](https://astro.build) 5, static output (`dist/`), no client framework |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite`, plus component classes in `src/styles/global.css` |
| Fonts | Self-hosted via `@fontsource` (Montserrat for headings, Inter for body). No Google Fonts requests |
| Icons | `lucide-static`, inlined as SVG at build time by `src/components/Icon.astro` |
| Images | `astro:assets` (`<Picture>`/`<Image>`) generates AVIF/WebP at build time from `src/assets/` |
| SEO | `@astrojs/sitemap` (with hreflang), Open Graph, JSON-LD `ProfessionalService` |
| JS | A few small vanilla scripts inside components (menu, navbar shadow, scroll reveal, stepper rotation). No jQuery |
| Forms | Formspree (`https://formspree.io/f/xqaawzdl`) |
| Package manager | pnpm (version pinned in `package.json` → `packageManager`) |

There is no server, database, analytics, or cookie. Keep it that way unless the user explicitly asks otherwise.

### Bilingual structure

French is the default locale at `/`, English is at `/en/` (Astro i18n, `prefixDefaultLocale: false`).

**All copy lives in two dictionary files with the same shape:**

| File | Role |
|------|------|
| `src/i18n/types.ts` | The `Dictionary` type. Adding a field here makes TypeScript require it in both languages |
| `src/i18n/fr.ts` | French text (default) |
| `src/i18n/en.ts` | English text |

Components never contain hard-coded user-facing text; they read from the dictionary passed as `t`. Some strings contain inline HTML (`<strong>`, `<a>`) and are rendered with `set:html`, as noted in `types.ts`.

The legal pages are the exception: their prose is written directly in `src/pages/mentions-legales.astro` (FR) and `src/pages/en/legal-notice.astro` (EN). Keep both in sync.

The old English URL `/indexen.html` redirects to `/en/` via `public/indexen.html`.

### Pages and sections

| URL | Source |
|-----|--------|
| `/` | `src/pages/index.astro` → `HomePage.astro` with `fr` |
| `/en/` | `src/pages/en/index.astro` → `HomePage.astro` with `en` |
| `/mentions-legales/` | `src/pages/mentions-legales.astro` |
| `/en/legal-notice/` | `src/pages/en/legal-notice.astro` |

Home page sections, in order (`src/components/`):

| Component | Anchor | Purpose |
|-----------|--------|---------|
| `Hero.astro` | | Headline, lead, CTA to the free call, secondary CTA to prices |
| `Process.astro` | `#about` | Five-step stepper (CSS radio tabs on desktop, stacked cards on phones) |
| `CtaBand.astro` | | Mid-page call to action |
| `Services.astro` | `#services` | Six service cards with Lucide icons |
| `Guide.astro` | `#guide` | The free guide: cover, topics and link to the form. The PDF itself is not published on the site |
| `Pricing.astro` | `#prices` | Free first call card, four offer cards, immersion trip card |
| `Faq.astro` | `#faq` | Native `<details>` accordion |
| `Contact.astro` | `#contact` | Formspree form |

`Layout.astro` provides `<head>` (meta, canonical, hreflang, Open Graph, favicons, JSON-LD), `Nav.astro`, `Footer.astro` and the shared scripts.

### Contact form

`src/components/Contact.astro` posts to Formspree:

```html
<form action="https://formspree.io/f/xqaawzdl" method="POST">
```

Fields: name, email, phone, message (all `required`, native browser validation). The privacy note above the form and the field set were deliberately left unchanged in the 2026 redesign; do not change them without the user's explicit request.

A small script in the component sends the form with `fetch`, so visitors stay on the site and see a confirmation or error in their language (`contact.success` / `contact.error` in the dictionaries). If Formspree refuses the background request (403, for example when its captcha is enabled), or if JS is unavailable, the form posts normally and Formspree shows its own page. The hidden `_language` field sets the language of that page.

The address that receives submissions is set in the Formspree dashboard, not in this repo. Changing the endpoint or field names also requires updating the Formspree dashboard.

### SEO and discovery

- Per-locale `<title>` and `<meta description>` in the dictionaries (`meta`)
- `<link rel="canonical">` and `hreflang` alternates (`fr-CH`, `en-CH`, `x-default` → French) on every page
- Open Graph / Twitter tags; preview images in `public/og/og-fr.jpg` and `og-en.jpg` (1200×630)
- JSON-LD `ProfessionalService` on the home pages (`Layout.astro`, `structuredData` prop)
- `sitemap-index.xml` generated at build time; referenced by `public/robots.txt`
- Bing verification: `public/BingSiteAuth.xml` and the `msvalidate.01` meta tag

If the hero headline changes, regenerate the Open Graph images so link previews match.

---

## Repository layout

```
suisseduction/
├── astro.config.mjs        # Site URL, i18n, sitemap, Tailwind
├── package.json            # Scripts: dev, build, preview
├── pnpm-lock.yaml
├── pnpm-workspace.yaml     # Allows esbuild/sharp install scripts
├── .github/workflows/
│   └── deploy.yml          # Build and deploy to GitHub Pages
├── public/                 # Copied as-is to the site root
│   ├── CNAME
│   ├── robots.txt
│   ├── BingSiteAuth.xml
│   ├── indexen.html        # Redirect from the old English URL
│   ├── icons/              # Favicon and app icons
│   └── og/                 # Link preview images
├── src/
│   ├── assets/             # Images processed by Astro (hero, logo mark)
│   ├── components/         # Nav, Footer, sections, Icon, LegalPage
│   ├── i18n/               # types.ts, fr.ts, en.ts (all copy)
│   ├── layouts/Layout.astro
│   ├── pages/              # Routes (see table above)
│   └── styles/global.css   # Tailwind import, theme tokens, component styles
├── video-generation/       # Local tooling, not part of the website
└── AGENT.md
```

Only `public/` and what `src/` builds are published. Anything else in the repo is not served.

---

## Local development

Requires Node 22+ and pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321 with live reload
pnpm build     # Production build to dist/
pnpm preview   # Serve dist/ locally
```

Do not commit `dist/`, `node_modules/` or `.astro/` (gitignored).

### Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with pnpm and publishes `dist/` to GitHub Pages.

The repository's **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**. With the old "Deploy from a branch" setting, Pages would serve the raw repository, which no longer contains a built site.

---

## Guidelines for agents

### Scope and constraints

- **Keep it static.** Do not add backends, databases, analytics, cookies or client-side frameworks (React, Vue, etc.) unless the user explicitly requests it. Astro components with small inline scripts are the norm.
- **Preserve bilingual parity.** Text changes go in **both** `src/i18n/fr.ts` and `src/i18n/en.ts` (and both legal pages when relevant). Run `pnpm build` to confirm both still compile.
- **Respect the business context.** Content is professional coaching for adults in Switzerland; maintain the existing tone and CHF pricing unless asked to change it.
  - **Protect identity privacy.** The coach wants to keep their identity private, and clients' identities must also remain private. Do not add or recommend publishing identifying names, faces, contact details, client images, testimonials, or case details without explicit permission. Build credibility through clear descriptions of the coaching process, the FAQ and accurate, non-identifying information instead.
  - **Communicate coaching confidentiality accurately.** The coach considers privacy and confidentiality a priority in coaching conversations. You may state this commitment, but do not imply that Formspree or another third party guarantees confidentiality, restricted access, secure storage, or deletion unless its current handling and configuration confirm it.
  - **Keep privacy promises accurate.** Do not claim that enquiries are confidential, stored securely, deleted on request, or accessible only to particular people unless that is confirmed by the actual contact-form provider and its configuration. The legal page describes only what is known: GitHub Pages hosting, Formspree processing, no cookies or analytics. Update it if any of that changes (for example, adding analytics or a new form provider).
  - **Do not invent claims or policies.** No new statistics, guarantees, refund terms or payment details unless the user provides them.
  - **No em dashes or colons in website copy.** Use commas or separate sentences instead. Write the way the coach would talk to a client (first person, short plain sentences, "on" rather than "nous" in French) and keep bold to one phrase per paragraph at most.
- **Formspree is external.** Changing the form endpoint or fields requires updating the Formspree dashboard configuration as well as `Contact.astro`.
- **Custom domain.** Do not remove or rename `public/CNAME` without coordinating DNS and GitHub Pages settings.

### Common tasks

| Task | Where to work |
|------|----------------|
| Update any copy | `src/i18n/fr.ts` and `src/i18n/en.ts` |
| Change prices or services | `prices` / `services` in both dictionaries |
| Add or edit an FAQ entry | `faq.items` in both dictionaries |
| Change a section's layout | The matching component in `src/components/` |
| Global styles, colors, fonts | `src/styles/global.css` (`@theme` tokens at the top) |
| Navigation and language switch | `src/components/Nav.astro` |
| SEO meta, Open Graph, JSON-LD | `meta` in the dictionaries; `src/layouts/Layout.astro` |
| Legal notice / privacy | `src/pages/mentions-legales.astro`, `src/pages/en/legal-notice.astro` |
| Add a new page | New file in `src/pages/` and `src/pages/en/`, using `Layout.astro`; link it from Nav or Footer |
| Add an icon | Use any Lucide name with `<Icon name="..." />`; for service cards, add it to `IconName` in `types.ts` |

### What not to do

- Do not commit `node_modules/`, `dist/` or `.astro/`.
- Do not store secrets in the repo (the Formspree form ID is public by design).
- Do not add Google Fonts, CDNs or third-party scripts: they send visitor data to third parties and would make the legal page inaccurate.
- Do not reintroduce jQuery, Bootstrap or Font Awesome.

### Open items for the owner

- **Impressum details.** The legal page names "Suisse Seduction" and the contact email only. Swiss law may require the name and postal address of the person or company behind a commercial website. Confirm with the owner (and ideally a legal advisor) before adding anything identifying.
- **FAQ review.** The "respect and consent" and "guarantee" answers were written in the 2026 redesign and should be confirmed by the coach.

---

## Summary

**Suisse Seduction** is a **static, bilingual Astro site** for a **private dating and seduction coach** in Lausanne and Geneva. All copy lives in `src/i18n/`, sections are Astro components, and leads come in through a **Formspree contact form**. It is built and deployed to **GitHub Pages** at **www.suisseduction.ch** by a GitHub Actions workflow.
