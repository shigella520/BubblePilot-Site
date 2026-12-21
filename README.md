# BubblePilot Site

Official landing page and user documentation for [BubblePilot](https://github.com/shigella520/BubblePilot), built with **VitePress (Vue 3 + Vite)** and **Tailwind CSS v4**.

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build

```bash
pnpm build
pnpm preview
```

## Maintaining the bilingual site

- Chinese pages live in `docs/`, with matching English routes under `docs/en/`. Keep filenames in sync so the language menu can switch to the same page.
- Shared components use `useLocale()` for short strings and links. Longer chat examples and setup prompts live in paired files in `docs/.vitepress/theme/data/`.
- When [BubblePilot publishes a release](https://github.com/shigella520/BubblePilot/releases), update `docs/changelog.md` and `docs/en/changelog.md` together. Move the latest badge and include the release date, tag link and upgrade notes.
- Share cards are 1200 × 630 JPEGs at `docs/public/share-zh.jpg` and `docs/public/share-en.jpg`. The VitePress build adds canonical, language, Open Graph and Twitter Card metadata to each page.

## Deployment

Pushing to `main` triggers the Cloudflare build and a separate GitHub Actions verification. Cloudflare serves `docs/.vitepress/dist` using `wrangler.jsonc`. Check the [Chinese](https://bubblepilot-doc.jianyutan.com/) and [English](https://bubblepilot-doc.jianyutan.com/en/) pages after publishing. For a subdirectory preview, set `SITE_BASE=/BubblePilot-Site/` before building.
