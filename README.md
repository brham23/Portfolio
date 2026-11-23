# Brhampal Singh — Portfolio

Personal portfolio for Brhampal Singh, an aspiring Marketing & Business Development professional.

Built with Next.js (React + TypeScript), Tailwind CSS, Framer Motion and Lucide icons, exported as a fully static site.
Includes a home page and a case-study page for each academic project (`/projects/<slug>/`).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static site is written to `out/` and can be hosted anywhere (Vercel, Netlify, GitHub Pages, any web server).
Optional build-time variables:

- `NEXT_PUBLIC_SITE_URL` — the public URL, used for SEO metadata (e.g. `https://brhampalsingh.com`).
- `NEXT_PUBLIC_BASE_PATH` — only for sub-path hosting, e.g. `/portfolio` for a GitHub Pages project site.

## Editing content

All text lives in [`src/content/profile.ts`](src/content/profile.ts):

- **LinkedIn** — set `contact.linkedin` to the full profile URL. Until then the site shows "Profile link coming soon".
- **Resume download** — put the PDF in `public/` and set `contact.resume` (e.g. `"/Brhampal-Singh-Resume.pdf"`). The button appears only once this is set.
- **Certifications** — change each `status` from `"planned"` to `"learning"` or `"completed"` (add `credentialUrl` when completed). Only mark a certification completed once it has been issued.
- **Academic projects** — fill in each project's `caseStudy.context`, `approach` and `learnings`. Until a field is filled, its case-study page shows a clearly labelled "to be added" note.
- **About highlights** — wrap words in `[[double brackets]]` inside `about.paragraphs` to give them the animated highlight.
- **Photo** — replace `public/brhampal-singh.jpg` and update `person.photoSize`. A higher-resolution portrait (at least 1000px tall) will look noticeably sharper in the hero.

## Motion and accessibility

Animations respect the visitor's "reduce motion" setting. The custom cursor only appears with a mouse or trackpad,
and the short intro loader plays once per browser session (never for reduced-motion visitors or without JavaScript).
