# Restoration Diversion Services (RDS) Website

Official website for **Restoration Diversion Services (RDS)** — a nonprofit organization in Compton, California (`208 N. Long Beach Blvd, Compton, CA 90221`) dedicated to helping victims and survivors of human trafficking rebuild lives of safety, dignity, sisterhood, and independence.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (`@theme` design tokens in `src/app/globals.css`)
- **Typography:** `Plus Jakarta Sans` (body) & `Playfair Display` (editorial headings) via `next/font/google`

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production application
- `npm run start` — Serve the production build locally
- `npm run lint` — Run ESLint across the repository

## Project Structure

- `src/app/` — App Router routes (`/`, `/program`, `/about`, `/events`, `/stories`, `/get-help`, `/contact`, `/donate`, `/gallery`, `/resources/*`), global layout, and Tailwind v4 theme styles (`globals.css`)
- `src/components/` — Shared layout, interactive reader, carousel, accessibility utilities, and modal components
- `src/data/content.ts` — Centralized copy, navigation links, program details, survivor stories, newsletters, and photo gallery metadata
- `public/` — Optimized static images (`images/`, `gallery/`, `newsletters/`, `logo/`) and brand icons
