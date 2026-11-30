# Michael's Page

Michael's website — a Next.js App Router site exported as a fully static bundle.

## Getting Started

```
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Script              | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Next dev server                                    |
| `npm run build`     | Static export into `out/`                          |
| `npm run preview`   | Serves the built `out/` directory, as Render would |
| `npm test`          | Jest suite                                         |
| `npm run typecheck` | `tsc --noEmit`                                     |
| `npm run check`     | Prettier, ESLint and typecheck                     |
| `npm run preflight` | `check` plus the test suite — what CI runs         |

## Deploying to Render

The site builds to static HTML, so it deploys as a Render **Static Site**.
`render.yaml` holds the configuration:

- Build command: `npm ci && npm run build`
- Publish directory: `out`
- `NEXT_PUBLIC_SITE_ENV=production` selects the production Firebase project
- `404.html` is served for unmatched paths

Routes are exported with `trailingSlash: true`, so each page lands at
`out/<route>/index.html` and any static host resolves it without rewrite rules.

## Articles

Article content lives in the separate
[michaels-articles](https://github.com/miketabb33/michaels-articles) repo and is
fetched at **build time**: `generateStaticParams` reads `manifest.json` and
pre-renders one HTML file per article, each with its own title, description and
social image. Publishing a new article therefore needs a redeploy — wire a
Render deploy hook into the articles repo to automate it.

A build with no network access to GitHub will fail rather than quietly ship a
site with no articles.

## Theming

Light and dark palettes are defined in `src/styles/ThemeColor.ts` and emitted as
CSS custom properties. Components read them through the styled-components theme
exactly as before, but because the values are `var(--color-*)` references, the
rendered CSS is theme-independent: the active palette is chosen by the
`data-theme` attribute on `<html>`, which a small inline script applies before
first paint so there is no flash on load.
