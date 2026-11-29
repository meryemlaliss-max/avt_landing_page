# Technology in AVT: From Generative AI to Cloud Editors

A presentation-style study guide to Chapter 4, "Technology" (pp. 181-212), of Bolaños García-Escribano (2025), with a 2026 industry update. Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Requirements

- Windows 10/11, macOS or Linux
- Node.js 20 or newer (22 LTS recommended): https://nodejs.org
- An internet connection for the first install (npm packages) and the first build (the Fraunces, Inter and JetBrains Mono web fonts are downloaded by `next/font` at build time)

## Install and run

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

`npm ci` installs the exact dependency versions recorded in `package-lock.json`. If you prefer `npm install`, the lock file is kept and respected.

## Production build

```bash
npm run build
npm start
```

Then open http://localhost:3000. The page is fully static, so it can also be deployed to any host that serves a Next.js app (or exported to static files).

## Project structure

```
app/            layout, global styles, page composition, icon
components/     one file per section, plus UI primitives and editor mockups
  visuals/      CSS/SVG recreations of the four subtitle editors
content/        typed content: chapter notes and quiz (3 questions)
```

There is no `public/` folder: every visual on the page (film still, editor mockups, rythmo band, waveform) is drawn with CSS and inline SVG, so no image files need to ship.

All page text and quiz answers live in `content/*.ts`, so copy can be edited without touching components.

## Presentation mode

From 1024px wide, each main section aims to fit a single laptop or desktop screen, with text and visual side by side. The editors section and the 2025/2026 comparison use fluid `clamp()` sizing and scale their mockups down on short screens. Below 1024px the columns stack and the page scrolls normally.

## Notes

- Light and dark themes are available from the header toggle; the choice is stored in `localStorage`.
- Smooth scrolling is provided by Lenis and is disabled when the visitor asks for reduced motion.
- No environment variables, API keys or backend services are required.
