# JG University — Modern Landing Page

A modern, animated, fully responsive university landing page built with **Next.js 14** and **Tailwind CSS**, inspired by [jguni.in](https://jguni.in/).

## ✨ Features

- **Hero Section** — Animated hero with floating cards, video modal, live stats
- **Stats Counter** — Animated number count-up on scroll
- **About Section** — Vision, leadership quotes, pillars, salient features
- **Programs Section** — Tabbed UG / PG / Doctoral / Certificate program browser
- **Strengths Section** — 4-pillar feature cards with icon animations
- **Campus Section** — Photo mosaic grid + facility cards
- **Partners Marquee** — Infinite scroll partner logos with pause on hover
- **Testimonials** — Auto-playing carousel with manual navigation
- **Leaders Section** — Leadership profiles + faculty grid
- **CTA / Contact** — Working enquiry form with success state
- **Footer** — Newsletter signup, links, social icons

## Tech Stack

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS 3.4 |
| Icons | Lucide React |
| Language | TypeScript |
| Animations | CSS keyframes + Intersection Observer |

## Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev
# → http://localhost:3000

# Production build
npm run build && npm start
```

## Deploy

### Vercel (recommended)
```bash
npx vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind + custom CSS, animations
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page — imports all sections
└── components/
    ├── sections/
    │   ├── Navbar.tsx       # Sticky navbar + mobile menu + dropdown
    │   ├── Hero.tsx         # Hero with video modal + floating cards
    │   ├── Stats.tsx        # Animated count-up statistics
    │   ├── About.tsx        # Vision, pillars, salient features
    │   ├── Programs.tsx     # Tabbed programme browser
    │   ├── Strengths.tsx    # Why choose JG — 4 pillar cards
    │   ├── Campus.tsx       # Photo mosaic + facility cards
    │   ├── Partners.tsx     # Infinite marquee of partners
    │   ├── Testimonials.tsx # Auto-play carousel with controls
    │   ├── Leaders.tsx      # Leadership + faculty grid
    │   ├── CTA.tsx          # Enquiry form + contact info
    │   └── Footer.tsx       # Full footer with newsletter
    └── ui/
        └── ScrollReveal.tsx # Intersection Observer animations
```

## Customisation

- **Colors** — Edit `brand` and `navy` in `tailwind.config.js`
- **Content** — Update data arrays in each section component
- **Fonts** — Change Google Fonts import in `globals.css`
- **Animations** — Tweak keyframes in `tailwind.config.js`
