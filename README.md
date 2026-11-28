# Dustine Lee A. Dequito — Portfolio

A recruiter-facing portfolio and CV for a Senior Frontend Engineer / UI Tech Lead, built as a
data-driven Angular 17 single-page application.

**Live:** https://dustled0.github.io/portfolio/

## What's inside

- **Editorial "engineering dossier" design** — warm paper, ink, one signal accent. Fraunces for
  display, IBM Plex Sans for body, JetBrains Mono for metadata. Light and dark themes, both
  first-class.
- **Content is data, not markup** — every claim, metric, role and skill lives in
  `src/app/data/resume-data.ts`. Update the résumé there and the whole page follows.
- **Only verifiable claims** — metrics come from the CV (14+ years, 4 engineers led, 40% manual
  QA removed, 1,100+ automated tests). No invented testimonials, certifications or statistics.
- **Print-friendly** — `Ctrl/Cmd + P` produces a clean, ink-light version of the page.
- **Performance** — ~273 kB raw / ~73 kB transfer for the initial bundle; no UI kit beyond
  Angular itself, Font Awesome for icons.
- **Accessibility** — semantic landmarks, skip link, visible focus states,
  `prefers-reduced-motion` and `prefers-color-scheme` support, 44px+ touch targets.

## Sections

| # | Section | Component |
|---|---------|-----------|
| 01 | Selected work with metrics | `components/work` |
| 02 | Work history timeline | `components/experience` |
| 03 | Capabilities matrix | `components/skills` |
| 04 | About, principles, education | `components/about` |
| 05 | Contact + footer | `components/contact` |

## Development

```bash
npm install
npm start          # dev server on http://localhost:4200
npm run build      # production build to dist/dustine-portfolio
npm test           # Karma unit tests
```

Generate a new section:

```bash
ng generate component components/name --standalone --style=scss
```

## Editing content

All copy, metrics and history live in `src/app/data/resume-data.ts` as typed objects
(`WorkItem`, `Job`, `SkillGroup`, `Principle`, …). The PDF behind every "Download résumé" button is
`src/assets/dustine-lee-dequito-resume.pdf`.

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main` and publishes to GitHub Pages with
`--base-href /portfolio/`.
