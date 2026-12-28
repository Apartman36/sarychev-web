# sarychev-web

Bilingual (EN / RU) engineering portfolio and casebook for Antonii Sarychev, Senior Applied AI & Systems Engineer.

Built as a static Astro 5 site with a dark-first Technical Editorial visual system, light theme toggle, CSS-only benchmark visualizations, and zero heavy client-side JS frameworks.

## Live URL

```text
https://apartman36.github.io/sarychev-web/
```

## Stack

- Astro 5 (static output, Content Collections, MDX, Sitemap)
- TypeScript (strict)
- Tailwind CSS v4 + CSS custom properties (Dark / Light themes)
- Inter + JetBrains Mono typography with Cyrillic support
- SHA-pinned GitHub Actions workflow deploying to GitHub Pages

## Local Development

```bash
npm ci
npm run dev
```

## Build and Type Check

```bash
npm run build
npm run preview
```

## Content Structure

- `src/data/profile.ts`: localized EN/RU career, telemetry, credentials, stack, and contact data
- `src/data/benchmarks.ts`: reproducible Windows 11 Head-to-Head MCP and RTX 5060 Ti local VLM benchmarks for `SkyDesk` (formerly `win-ssh-gui`)
- `src/content/work/en` and `src/content/work/ru`: paired EN/RU MDX case studies with matching `canonicalSlug`

## Deployment

GitHub Pages deployment is configured in `.github/workflows/deploy.yml` for:

```js
site: "https://apartman36.github.io"
base: "/sarychev-web/"
```
