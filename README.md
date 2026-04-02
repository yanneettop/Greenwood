# Greenwood Food & Wine

Website for [Greenwood Food & Wine](https://www.instagram.com/greenwoodfoodandwine) — a local coffee, grocery, and wine shop on Greenwood Road, Dalston, London E8 1AB.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/)
- [Tailwind CSS v3](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — scroll reveals, hover effects, spring animations
- [GSAP](https://gsap.com/) — hero parallax
- [shadcn/ui](https://ui.shadcn.com/) component primitives
- [Lucide React](https://lucide.dev/) icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  App.tsx        # Single-page app — all sections
  App.css        # Component-scoped styles, button/card classes
  index.css      # Global styles, CSS variables, typography
  main.tsx       # React entry point
public/
  *.webp         # Optimised images (WebP, used in production)
  *.jpg          # Original JPEGs (fallback reference)
```

## Deployment

Build with `npm run build`. The `dist/` folder is ready to deploy to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

> Update the canonical URL and OG image URLs in `index.html` before going live.
