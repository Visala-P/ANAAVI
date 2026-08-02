# ANAAVI — Marketing Website

A production-ready marketing website for **ANAAVI**, an AI software company. Built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Deploying

### GitHub

The repository already points at `origin`. If you want GitHub Pages hosting, the repo now includes a Pages workflow that builds with the correct base path for `ANNAVI`:

- Push to `main`
- Enable GitHub Pages in the repository settings if prompted
- The workflow will publish the built `dist` folder

If you just want to push source control changes to GitHub, commit and push to `main`:

```bash
git add .
git commit -m "Prepare deployment"
git push origin main
```

### Vercel

Import the GitHub repository into Vercel with these settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` keeps React Router routes such as `/about` and `/connect` working on refresh.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** for build tooling
- **Tailwind CSS** (CSS-variable based design tokens, light/dark theming)
- **Framer Motion** for animation
- **React Router 7** for routing
- **shadcn/ui**-style primitives (Button, Card, Input, Textarea, Badge — built with `class-variance-authority` + `tailwind-merge`)
- **Lucide React** icons
- **Context API** + **LocalStorage** for theme persistence

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

The app runs at `http://localhost:5173` by default.

## Project structure

```
src/
├── assets/                 # Static assets (logo placeholder, etc.)
├── components/
│   ├── layout/              # Header, Footer, MobileMenu, Layout
│   ├── shared/               # Logo, SEO
│   ├── ui/                    # shadcn/ui-style primitives
│   ├── home/                  # Hero, particles, neural illustration, CTA
│   ├── about/                 # Story, Timeline, ValueCards
│   ├── features/               # FeatureCard
│   ├── download/                # DownloadCard
│   └── contact/                  # ContactForm, MapPlaceholder, SocialLinks
├── context/                 # ThemeContext (light/dark + system detection)
├── hooks/                    # useTheme, useScrollToTop
├── lib/
│   ├── data/                  # Content data (features, about, download, pricing)
│   ├── constants.ts            # Nav items, social links, site metadata
│   └── utils.ts                 # cn() class merge helper
├── pages/                    # Route-level pages
├── types/                     # Shared TypeScript types
├── App.tsx                   # Route definitions
├── main.tsx                   # App entry point
└── index.css                  # Design tokens + Tailwind layers
```

## Branding

- Replace `src/assets/logo-placeholder.svg` (and the copy in `public/`) with your final logo artwork — it's used in both the header and footer via the shared `Logo` component.
- Update the color tokens in `src/index.css` (`:root` and `.dark`) to adjust the palette; all colors are wired through CSS variables and consumed by Tailwind (`tailwind.config.ts`).

## Pages

- **Home** — hero with animated gradient, floating particles, and an SVG neural-constellation illustration
- **About** — story, mission, vision, timeline, stats, and value cards
- **Features** — all 8 platform capabilities
- **Download** — platform cards (Windows, macOS, Linux, Android, iOS) with system requirements
- **Pricing** — plan comparison cards
- **Contact** — contact form, map placeholder, social links
- **Privacy** / **Terms** — legal pages
- **404** — not found page

## Accessibility & SEO

- Semantic landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, visible focus states, `aria-*` attributes on interactive elements, and `prefers-reduced-motion` support.
- Per-page `<title>` and meta description via `react-helmet-async` (`Seo` component).
