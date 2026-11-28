# CLAUDE.md

Guidance for agents working in this repository.

## Project overview

Angular 17 standalone-component portfolio/CV for Dustine Lee A. Dequito (Senior Frontend Engineer,
UI Tech Lead, Cebu PH). Single page, SCSS, Font Awesome icons, no UI kit. Design intent: an
editorial "engineering dossier" — warm paper background, ink text, one vermilion accent, hairline
rules and a visible column grid instead of cards and gradients.

## Commands

```bash
npm start                                     # dev server at http://localhost:4200
npm run build                                 # production build -> dist/dustine-portfolio
npx ng build --configuration development      # fast build, no budgets/minification
npm test                                      # Karma + Jasmine
ng generate component components/name --standalone --style=scss
```

## Architecture

- **Data-driven**: all content lives in `src/app/data/resume-data.ts` (`RESUME_DATA`), typed by the
  interfaces at the top of that file. Components only read from it — never hard-code copy or
  numbers in templates.
- **Standalone components only** (no NgModule), bootstrapped from `src/main.ts`.
- **Sections**: `header` (sticky nav, theme toggle, mobile sheet), `hero`, `work`, `experience`,
  `skills`, `about`, `contact`.
- **Shared**: `src/app/shared/reveal.directive.ts` — IntersectionObserver scroll reveal
  (`appReveal="120"`, value = stagger delay in ms).
- **Styling**: design tokens are CSS custom properties in `src/styles.scss` (`:root` and
  `.theme-dark`). Component SCSS must use those variables rather than raw hex values so both
  themes keep working. Keep each component stylesheet under 8 kB (Angular build budget warning).

## Conventions

- Theme is a class on `<html>` (`theme-dark`), persisted in `localStorage.theme` and initialised in
  `HeaderComponent`.
- Fonts: Fraunces (display), IBM Plex Sans (body), JetBrains Mono (labels), loaded from Google
  Fonts in `src/index.html`.
- Do not add fabricated content: no invented testimonials, certifications, client names or
  metrics. Every number in the UI must trace back to the CV in `src/assets/`.
- Angular template syntax uses `@if` / `@for` blocks; escape a literal `@` as `&#64;`.

## Deployment

GitHub Pages via `.github/workflows/deploy.yml`; pushes to `main` build with
`--base-href /portfolio/` and deploy automatically.
