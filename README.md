# Momen Salman Portfolio

A responsive personal portfolio website for a Flutter & Mobile App Developer, built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion. The site uses a warm editorial light design system (`Literata`, `Nunito Sans`, `JetBrains Mono`) with dedicated mobile UX (bottom tab bar and horizontal snap carousels) and desktop Bento layouts.

## Live Site

https://www.momen.info/

## Features

- Fully responsive layout with dedicated desktop Bento grids and mobile bottom navigation
- Instant first-paint rendering with `MotionConfig` (`reducedMotion="user"`)
- Centralized portfolio data layer (`src/data/portfolioData.ts`)
- Interactive certifications showcase with modal details view and mobile swipe carousel
- Projects 2x2 showcase grid (desktop) and swipe carousel (mobile)
- Contact form powered by Formspree with `sonner` toast feedback
- Schema.org JSON-LD graph, Open Graph metadata, sitemap, and GitHub Pages build pipeline (`docs/`)

## Tech Stack

- React 19 & TypeScript
- Vite 7
- Tailwind CSS 3
- Framer Motion 12
- Lucide React icons & Sonner toasts

## Project Structure

```text
src/
├── App.tsx                    # Main composition wrapped in MotionConfig
├── main.tsx                   # React entry point
├── index.css                  # Design tokens, utilities, and reduced-motion rules
├── data/
│   └── portfolioData.ts       # Centralized portfolio content and links
├── components/
│   ├── ShareButton.tsx        # Native Web Share API + clipboard fallback
│   └── WhatsAppIcon.tsx       # WhatsApp SVG icon
└── sections/
    ├── Navigation.tsx         # Desktop floating pill nav, mobile drawer & bottom tabs
    ├── Hero.tsx               # Intro, organic portrait rings, metrics & CTAs
    ├── About.tsx              # Developer journey, workspace portrait & 4 craft pillars
    ├── Skills.tsx             # 6 production skill categories with animated bars
    ├── Experience.tsx         # Vertical traineeship & engineering timeline
    ├── Certifications.tsx     # Credentials grid/carousel + interactive details modal
    ├── Education.tsx          # Computer Engineering degree mosaic & focus areas
    ├── Projects.tsx           # Featured mobile apps + GitHub open-source card
    ├── Contact.tsx            # Direct contact channels & Formspree inquiry form
    └── Footer.tsx             # Multi-column footer & back-to-top navigation
```

## Getting Started

```bash
npm install
npm run dev
```

### Verification & Build

```bash
npm run lint
npm run build
npm run preview
```
