# Vraj Maheshwari — Portfolio ("Your Friendly Neighborhood Engineer")

Comic-style, spider-inspired single-page portfolio. Built with React, TanStack Start (Vite), Tailwind CSS v4, GSAP + ScrollTrigger and Lucide icons. All artwork is original and spider-inspired (no Marvel assets).

## Run locally

```bash
bun install   # or npm install
bun run dev   # or npm run dev → http://localhost:8080
```

## Edit content

Everything (profile, skills, experience, education, projects, certificates, achievements, socials) lives in **`src/data/content.ts`**. Edit text there; components never need touching.

## Replace photos, resume, certificates

Put files in `public/assets/`:

| File                                  | Used for                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------- |
| `vraj.jpg`                            | Hero reveal photo (portrait, ~800×1000)                                   |
| `vraj-bw.jpg`                         | About section circular photo (square, ≥ 520px)                            |
| `Vraj_Maheshwari_Resume.pdf`          | Resume button                                                             |
| `og-image.png`                        | 1200×630 share image (then add `og:image` in `src/routes/index.tsx` head) |
| `certificates/img1.webp … img15.webp` | Certificate thumbnails (order = list in content.ts)                       |
| `projects/*.webp`                     | Project screenshots (names in content.ts)                                 |
| `spidey/*.svg`                        | Exported original artwork (source: `src/components/spidey/Svgs.tsx`)      |

Missing images show a labelled placeholder automatically.

## Contact form

- **Formspree**: create a form at formspree.io, then set `VITE_FORMSPREE_ID=<your form id>` (e.g. in `.env`).
- Without it, the form opens the visitor's email app (mailto fallback) prefilled with their message.
- A hidden honeypot field drops bot submissions.

## Easter egg

Type `spidey` anywhere, or tap the logo 5 times.

## Deploy

- **Lovable**: press Publish — this is the primary hosting for this project.
- **Vercel / GitHub Pages**: this project uses TanStack Start (server rendering), not a plain static Vite build. Deploying elsewhere requires configuring TanStack Start for static prerendering (`tanstack start` prerender option) and, for GitHub Pages, a `/portfolio/` base path. See PLACEHOLDERS.md "Deviations".
