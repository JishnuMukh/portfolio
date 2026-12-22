# Portfolio (IS117)

My career portfolio for IS117, Intro to Website Development, at NJIT.

**Status:** Final. The redesigned site is the home page. The two class layouts, A and B, stay live at their own links. Checks that are still open are labeled on the site.

## Live versions

- **Home page:** https://jishnumukh.github.io/portfolio/
- **IS117 articles:** [T-shirt store](https://jishnumukh.github.io/portfolio/#tshirt), [group project](https://jishnumukh.github.io/portfolio/#group), [this portfolio](https://jishnumukh.github.io/portfolio/#portfolio)
- **Résumé:** https://jishnumukh.github.io/portfolio/resume/ (web page, with a PDF download)
- **Earlier Layout A, projects first:** https://jishnumukh.github.io/portfolio/layout-a/
- **Earlier Layout B, About first:** https://jishnumukh.github.io/portfolio/layout-b/

## Records and related repositories

- [Portfolio plan and Build A/B record](portfolio-plan.md)
- [T-shirt store repository](https://github.com/JishnuMukh/IS117-brand-studio)
- [Group business repository](https://github.com/JishnuMukh/IS117-group-business)

## Setup

1. Clone this repository and run `npm install`.
2. Run `npm run build` to export the site to `out/`.
3. Run `npm run serve` and open http://127.0.0.1:4173/portfolio/ (the site lives under `/portfolio/`, as on GitHub Pages).
4. Run `npm run check` to build and run the browser tests on the home page and both layouts.
5. Publishing: Settings, Pages, Source "GitHub Actions". The "Check and publish" workflow runs the checks and publishes `out/` on each push to `main`.

## Where things are

- `src/data/content.ts`: the three IS117 articles and the web résumé, shared by the home page and both layouts.
- `src/data/portfolio.ts`: the rest of the home page and the other project case studies.
- `src/app/(site)/`: the home page, `/work/...` case studies and `/resume/`.
- `src/app/(archive)/` and `src/components/Portfolio.tsx`: the earlier Layout A and Layout B.
- `src/components/`: the parts of the new design. `src/lib/`: the moving background.
- `public/`: the résumé PDF and project screenshots.
- `tests/home.spec.ts` checks the home page; `tests/portfolio.spec.ts` checks both layouts and the résumé page.

The `#tshirt`, `#group` and `#portfolio` links are used in course submissions, so keep those ids.

## Privacy

No home address, phone number, student ID or private reflection is on the site or in this repository.
