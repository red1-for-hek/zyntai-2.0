# Zyntai 2.0 — AI-Powered Business Operations Platform

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)
![Status](https://img.shields.io/badge/Status-Design_System_Phase-blue)

> The **active codebase** for Zyntai — an AI-driven business operations platform concept with a strict, documented design system. Project home & vision: [`red1-for-hek/zyntai`](https://github.com/red1-for-hek/zyntai).

## What's inside

- A premium **landing page**: frosted-glass surfaces, ambient fluid shader in the hero, ember particles, cursor glow, scroll-driven storytelling
- A **token-based design system** — [`DESIGN.md`](DESIGN.md) is the single source of truth; all tokens live in `src/index.css` (`@theme` + light-mode overrides), so any new page inherits the look automatically
- **Light-first theming** with a full dark re-skin driven purely by token inversion — components never branch on theme
- **Amber is sacred** — the amber accent (`amber-300 → amber-500`) is byte-identical in both modes and reserved for CTAs, live indicators and key highlights only
- **Supabase client wired** and ready for the upcoming data layer

## Tech stack

| Layer | Tech |
|---|---|
| UI | React 18 + TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (tokens via `@theme`) |
| Motion | Framer Motion + Lenis smooth scrolling |
| Charts | Recharts |
| Drag & drop | dnd-kit |
| Data layer (planned) | Supabase |

## Getting started

```bash
git clone https://github.com/red1-for-hek/zyntai-2.0.git
cd zyntai-2.0
npm install
npm run dev        # development server on port 3000
```

Other scripts:

```bash
npm run typecheck  # tsc --noEmit
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Design system rules (short version)

Full spec in [`DESIGN.md`](DESIGN.md). The essentials:

- Typography: **Space Grotesk** for display, **Instrument Sans** for body, **Instrument Serif italic** in amber for the signature half-bold/half-italic voice
- Surfaces: `.glass` (blur + hairline border) for static content, `.surface-solid` for anything under scroll-driven 3D transforms (backdrop-filter on transformed nodes janks)
- Motion: slow-out easing `[0.22, 1, 0.36, 1]`, compositor-only transforms on scroll-driven nodes, everything ambient disabled under `prefers-reduced-motion`

## Status

Landing page + design-system phase. No product backend yet.

## Contributing

High-value contribution areas right now:

1. Accessibility pass (keyboard navigation, focus states, ARIA on shader/particle layers)
2. Mobile performance (Lighthouse on a mid-tier profile, fix scroll-driven jank)
3. Test setup (Vitest + smoke tests around design-system components)
4. SEO/meta + OG share images

Open an issue to claim one — PRs are reviewed fast.

## Deployment

Vercel deploys this repo with default Vite settings: build command `npm run build`, output directory `dist`.

---

Built by [Redoyanul Haque](https://github.com/red1-for-hek) — solo developer from Bangladesh.

**Suggested topics:** `design-system` `saas` `landing-page` `react` `typescript` `tailwindcss` `vite` `framer-motion` `glassmorphism` `ai-startup`
