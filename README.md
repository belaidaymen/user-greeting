# User Greeting

A Next.js (App Router) port of the original **Vite + React** single-page landing
app — visually and structurally identical, converted 1:1 from the original
production bundle.

## What this project is

The original repository only contained the **built** output of a Vite/React app
(`index.html` + hashed `assets/` bundle + compiled Tailwind CSS). There was no
source code. This conversion reconstructed the full application from that
bundle:

- **`components/landing/landing-page.jsx`** — the complete page, decompiled
  from the minified `jsx`/`jsxs` call tree of the original bundle. All 1,375
  elements, attributes and text nodes were programmatically verified to be
  identical to the original (tag-by-tag, attribute-by-attribute, character
  by character). The page is a fixed 1360px × 7441px layout (header, hero
  slider, article sections, footer, slide-in panel and chat widget) styled
  with Tailwind utility classes.
- **`app/globals.css`** — the original compiled Tailwind CSS v4 output,
  byte-for-byte (plus the tiny inline `<style>` block from the original
  `index.html`). Tailwind v4 is pinned in `devDependencies`; the file is kept
  as the original build so the rendering is pixel-identical.
- **`public/user-greeting/assets/*.png`** — the original image assets,
  unchanged (same filenames, same URLs `/user-greeting/assets/…`).
- **`app/layout.jsx`** — the original page metadata: title *User greeting*,
  description, `noindex, nofollow`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & deploy

The project uses static export (`output: "export"` in `next.config.mjs`),
which reproduces the original GitHub Pages deployment layout:

```bash
npm run build    # outputs to out/
```

Push the **contents** of `out/` to the `gh-pages` branch root
(`index.html` + `user-greeting/assets/…`) and the site works exactly like the
original, at the same `/user-greeting/` path.

## Scripts

| Script          | Action                          |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the Next.js dev server    |
| `npm run build` | Static-export the site to `out` |
| `npm run lint`  | Lint (ESLint via Next)          |
