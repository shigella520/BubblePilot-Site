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

## Deployment

- **Cloudflare Pages**: Connect this repository, set build command `pnpm build` and build output directory `docs/.vitepress/dist`.
- **GitHub Pages**: Enable GitHub Pages (Source: GitHub Actions) in repository settings; `.github/workflows/deploy.yml` builds and deploys automatically on push to `main`. If serving under `https://<user>.github.io/BubblePilot-Site/` without a custom domain, set repository variable `SITE_BASE=/BubblePilot-Site/`.
