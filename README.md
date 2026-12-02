# SAHIB. — UI/UX Designer & Frontend Developer Portfolio

Personal portfolio website for **Mohamed Meera Sahib A**, built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

- **Resume PDF**: Stored at `public/resume.pdf`.
- **Portrait Image**: Replace `public/images/portrait-placeholder.svg` or add `public/images/portrait.jpg` and update `SITE_CONFIG.portraitImage` in `data/portfolio.ts`.
- **Social Links & Project URLs**: Update `SOCIAL_LINKS` and each project's `projectUrl` / `caseStudyUrl` inside `data/portfolio.ts`.
- **Certificates**: Optional certificate previews can be placed in `public/certificates/` and linked via `assetPath` in `data/portfolio.ts`.

## Production Build & Vercel Deployment

```bash
npm run lint
npm run build
```

Push the repository to GitHub and import it directly in Vercel — zero extra build configuration required.
