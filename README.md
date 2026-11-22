# Brhampal Singh — Portfolio

Personal portfolio for Brhampal Singh, an aspiring Marketing & Business Development professional.

Built with Next.js (React + TypeScript), Tailwind CSS and Lucide icons, exported as a fully static site.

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
- **Certifications** — change each `status` to `"in-progress"` or `"completed"` (add `credentialUrl` when completed). Only mark a certification completed once it has been issued.
- **Academic projects** — replace the summaries and focus points with specific project details as case studies are written up.
- **Photo** — replace `public/brhampal-singh.jpg` (portrait orientation; a higher-resolution photo will look sharper).
