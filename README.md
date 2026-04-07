# pretext-try-lab

> An experimental lab implementing Cheng Lou's `@chenglou/pretext` for a zero-reflow editorial magazine using Astro.
> 
> **🌐 Live Demo:** [https://pretext-magazine-e9765269374d.herokuapp.com](https://pretext-magazine-e9765269374d.herokuapp.com/)


This project is a personal proof-of-concept that explores what becomes possible when you hand off typography and layout to a deterministic text library — instead of relying on the browser's layout engine and expensive DOM measurements.

The medium chosen is a magazine-style editorial site, built with **Astro 4 + TypeScript (strict)**, which serves as the ideal canvas for stress-testing advanced text rendering scenarios at real-world scale.

---

## What is Pretext?

[`@chenglou/pretext`](https://github.com/chenglou/pretext) is a library by **Cheng Lou** that lets you measure and lay out text imperatively using the browser's Canvas 2D API — fully outside the DOM layout pipeline.

The core insight is:
- `prepare(text, font)` → pre-processes text once, expensively
- `layout(prepared, width, lineHeight)` → is cheap and re-callable infinitely
- No `getBoundingClientRect()`, no reflow, no layout thrashing

This makes it uniquely powerful for scenarios where you need to know text dimensions *before* rendering — or need to recalculate them on every resize without performance penalty.

---

## Why an Editorial Magazine?

A magazine is a stress test. It demands:
- **Masonry grids** where card heights must be known before DOM insertion
- **Text wrapping around images** with per-line width control
- **Pull-quote bubbles** that shrink-wrap precisely around their content
- **Virtual scrolling** for long-form articles with thousands of lines

All of these are traditionally solved with messy DOM hacks or pure CSS approximations. This lab implements them cleanly via Pretext.

---

## Tech Stack

| Technology | Role |
|---|---|
| [Astro 4](https://astro.build) | Static site framework, Island Architecture |
| [`@chenglou/pretext`](https://github.com/chenglou/pretext) | Text measurement engine |
| TypeScript (strict) | Type safety, no `any` |
| Vanilla CSS | Design system, fluid type scale, editorial layout |

---

## Features Implemented (Lab Experiments)

### 🧱 Masonry Grid (`MasonryGrid.astro`)
Card heights are calculated via `layout()` before any DOM read. Columns are assembled purely from arithmetic — no `getBoundingClientRect()` call in sight.

### 💬 Shrink-Wrap Bubble (`ShrinkBubble.astro`)
Pull-quote bubbles that find the minimum width needed via **binary search** on `walkLineRanges()`. The bubble hugs the text exactly, with zero wasted whitespace.

### 🖼️ Text Flow Around Image (`FloatArticle.astro`)
Per-line layout using `layoutNextLine()` with dynamic width: narrower when next to the image, full-width below it. Pixel-perfect, language-agnostic, works cleanly with long Indonesian text.

### 📖 Virtual Reader (`VirtualReader.astro`)
Off-screen paragraphs are replaced with exact-height placeholder `<div>`s. Heights are pre-calculated from Pretext — no reflow on scroll, no layout shift, zero CLS.

---

## Project Structure

```text
pretext-magazine/
├── src/
│   ├── components/
│   │   ├── MasonryGrid.astro       # Pretext-driven masonry layout
│   │   ├── FloatArticle.astro      # Per-line text flow around images
│   │   ├── VirtualReader.astro     # Virtual scroll with exact heights
│   │   ├── ShrinkBubble.astro      # Binary-search shrink-wrap quotes
│   │   └── PretextIsland.ts        # Shared Pretext bootstrap + cache
│   ├── layouts/
│   │   └── MagazineLayout.astro    # Global shell: font, color, grid
│   ├── pages/
│   │   ├── index.astro             # Landing: hero + masonry grid
│   │   └── artikel/[slug].astro   # Dynamic article routes
│   └── content/
│       └── articles/               # Markdown articles
├── public/
│   └── fonts/                      # Self-hosted woff2 fonts
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Design System

The design references editorial publications like *Wired* and *The Verge*, with an Indonesian-language-first focus.

```css
--font-display: 'Editorial New', 'Playfair Display', Georgia, serif;
--font-body: 'Söhne', 'DM Sans', sans-serif;
--ink: #0A0A0A;
--paper: #F5F2ED;
--accent: #C8370A;  /* brick red */
```

Fluid type scale via `clamp()`, 8-column CSS Grid, zero layout shift by design.

---

## Getting Started

```sh
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs at `http://localhost:4321`.

---

## Key Rules Learned (Pretext Gotchas)

- **`prepare()` is expensive** — call it once, cache the result. Never inside a resize loop.
- **`layout()` is cheap** — call it freely on every resize or column-width change.
- **Font string format** must match `ctx.font` exactly: `"18px 'DM Sans'"`.
- **All Pretext ops must run client-side** — Canvas API is not available in SSR/Node.
- **Use `clearCache()`** on navigation (hooked into `astro:before-swap` for View Transitions).
- **Test with long Indonesian text** — Pretext handles multi-script line breaking well.

---

## Acknowledgements

This project is a personal exploration inspired by the work of **[Cheng Lou](https://github.com/chenglou)**, specifically the `@chenglou/pretext` library and the ideas around deterministic text layout outside the browser's layout engine.

The editorial format was chosen as a deliberate challenge: no domain stresses text layout more than long-form editorial publishing.

---

*Built as a learning experiment. Not a production product — a lab.*
