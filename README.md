# Olive & Ember — Wood-Fired Restaurant Website

A dark, warm website for a wood-fired Mediterranean restaurant in El Born, Barcelona. It is built around the two things guests choose a restaurant by: what is on the plate and what happens tonight. Every evening of the week has its own program (acoustic guitar, jazz, karaoke, wine, brunch), every dish shows its ingredients and allergens, and a table can be booked for a specific night in a few taps.

> Portfolio project by **queencdn**. "Olive & Ember" is a fictional brand created for demonstration purposes. Photos: Unsplash (see `docs/photos.md`).

**Live site:** https://queencdn.github.io/queencdn-restaurant-cafe/ · [QR menu](https://queencdn.github.io/queencdn-restaurant-cafe/menu/qr/)

## Design

"One evening by the fire": charred black, warm cream text, olive details and one ember accent. Playfair Display for headlines and dish names, Inter Tight for text. Photos with a warm film look (grain, vignette), an arched oven photo, ticket-style event cards with a torn stub, dotted price leaders and rising embers in the hero. No staff portraits: the focus is on food, fire and evenings.

## Pages

| Page | Description |
|------|-------------|
| Home | Hero with a live "Tonight" board (today's event, tables left, quick booking), the week program as tabs, a dish explorer with ingredients and allergens, why fire, special dates, guest quotes, visit info with map and delivery |
| Menu | 34 dishes in 5 categories with sticky category chips and filters (vegetarian, vegan, gluten-free, no nuts, no milk); every dish opens to show ingredients, allergens, time on the fire and a pairing |
| QR menu | A light, fast phone menu for the tables, without header, footer or photos (`/menu/qr`) |
| Reservation | 21 days ahead, each showing that evening's event; guests and time as chips, seatings per weekday, live "Your table" summary; pre-filled from links (`?date=`, `?day=`, `?guests=`, `?time=`) |
| Events | The weekly program, the week at a glance, special dates as tickets with price and seats left, private dinners at the long table |
| About | The fire, the olive oil and bread, the room, producers and interior photos |
| Contacts | Address, OpenStreetMap map, hours with today highlighted, phone, delivery, how to get here |
| 404 | "This page went up in smoke" |

## Key Features

- **Tonight first:** the hero board, the week tabs and the hours all follow today's day in the restaurant's time zone (Europe/Madrid)
- **Know what's on your plate:** ingredients and EU allergens for every dish, filters on the menu page
- **Book a night, not just a table:** the reservation calendar shows the event of every evening
- Forms are front-end demos: browser validation and a success state, nothing is sent
- Accessible tabs and filters, reduced-motion friendly animations, no layout shift from fonts
- Lighthouse 92–98 on mobile and 98–100 on desktop

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Content in data files (`src/data/`): menu, weekly program, special events, texts
- **Lucide** icons, fonts self-hosted via **Fontsource** (Playfair Display, Inter Tight) with `font-display: optional` and preload
- **GitHub Pages**, deployed by GitHub Actions on every push to `main` (`.github/workflows/deploy.yml`)
- SEO: unique titles and descriptions, canonical URLs, Open Graph image, sitemap, robots.txt, schema.org (Restaurant with menu and cuisine, WebSite, BreadcrumbList, OfferCatalog, Event)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321/queencdn-restaurant-cafe/
npm run build     # type check + production build to dist/
npm run preview   # preview the build
```

The site lives under `/queencdn-restaurant-cafe/` on GitHub Pages, so internal links go through `url()` from `src/lib/url.ts`.

## Author

**queencdn** — turnkey web development
