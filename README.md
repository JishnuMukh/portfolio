# Portfolio (IS117)

My career portfolio for IS117, Intro to Website Development, at NJIT.

**Status:** Improve. Both layouts are built and published on GitHub Pages, and Layout A is the home page. The group project's two versions are live; the checks still open are labeled on the site.

## Live versions

- **Layout A, projects first** (home page): https://jishnumukh.github.io/portfolio/
- **Layout A, direct link:** https://jishnumukh.github.io/portfolio/layout-a/
- **Layout B, About first:** https://jishnumukh.github.io/portfolio/layout-b/
- **Résumé (web draft):** https://jishnumukh.github.io/portfolio/resume/

## Records and related repositories

- [Portfolio plan and Build A/B record](portfolio-plan.md)
- [T-shirt store repository](https://github.com/JishnuMukh/IS117-brand-studio)
- [Group business repository](https://github.com/JishnuMukh/IS117-group-business)

## Setup

1. Clone this repository and run `npm install`.
2. Run `npm run build` to export the site to `out/`.
3. Run `npm run serve` and open http://127.0.0.1:4173/portfolio/ (the site lives under `/portfolio/`, as on GitHub Pages).
4. Run `npm run check` to build and run the browser tests against both layouts.
5. Publishing: Settings, Pages, Source "GitHub Actions". The "Check and publish" workflow runs the checks and publishes `out/` on each push to `main`.

## Where things are

- `src/data/content.ts`: all words and links, shared by both layouts.
- `src/components/Portfolio.tsx`: the sections and the order of each layout.
- `src/app/`: the pages (`/`, `/layout-a/`, `/layout-b/`, `/resume/`) and the styles.
- `tests/portfolio.spec.ts`: the same checks run against both layouts.

## Privacy

No home address, phone number, student ID or private reflection is on the site or in this repository.
