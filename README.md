# ScientiaMed — Sahil Kumar Karna

An interactive portfolio and science education platform built for Sahil Kumar Karna, a SUNY Brockport BSN 2026 candidate and pediatric oncology researcher. The platform bridges healthcare knowledge gaps for Nepal's NEB students and aspiring medical professionals worldwide.

## Features

- **Animated hero** with floating SVG anime character and starfield canvas background
- **Children's Wing** — animated science legends (Einstein, Hawking, Newton) with fun facts and tap-to-reveal quiz cards
- **Student Wing** — searchable NEB knowledge vault with categories, difficulty ratings, and a medical vibe collection
- **Quiz Matrix** — multi-difficulty quiz engine (Kid / Student / Scholar) with Serious and Comedy modes
- **Research Lab** — academic portfolio with published research DOI, ORCID, timeline, and focus areas
- **MAXX assistant** — floating AI science companion with rotating tips
- **Greeting overlay** — animated entry sequence on each page transition

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Router | TanStack Router v1 (file-based) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Custom CSS (dark space theme) + Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict) |
| Deployment | Netlify |

## Getting Started

```bash
npm install
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Production build
npm run preview  # Preview production build
```

The Netlify CLI dev server (port 8888) is recommended for local development with full Netlify feature emulation:

```bash
netlify dev
```

## Routes

| Path | Page |
|---|---|
| `/` | Home — hero, stats, journey timeline |
| `/children` | Children's Wing — science legends, fun facts, kid quiz |
| `/student` | Student Wing — NEB reference table, knowledge vault |
| `/quiz` | Quiz Matrix — interactive multi-mode quiz engine |
| `/research` | Research Lab — academic portfolio and publications |
