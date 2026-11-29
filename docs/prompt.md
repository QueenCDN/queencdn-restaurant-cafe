# Project Brief — Olive & Ember

> Restaurant & café website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** menu, dishes, events and texts live in data files (`src/content/` or `src/data/`), not hardcoded in components
- **Forms:** front-end only (demo). Fields are validated in the browser, then the form shows a success state. Nothing is sent anywhere (decision of 29.11.2026)
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English only (no RU / TR, decision of 29.11.2026)
- No backend in this version

## 2. Hosting

- **GitHub Pages** (decision of 29.11.2026: the free Netlify limit is used up), deployed by GitHub Actions on every push to `main`
- Address: `https://queencdn.github.io/queencdn-restaurant-cafe/`, so Astro needs `site` + `base`, and every internal link and asset path goes through the base
- No Netlify features: no Netlify Forms, no `netlify.toml` headers or redirects

## 3. Concept & Vision

**Idea:** a Mediterranean restaurant with a wood-fired kitchen. The site should feel warm, slow and tasty: evening light, fire, olive oil, wine. It must make people hungry and get them to book a table.

**Audience:** couples, friends and tourists looking for a dinner place; locals for weekend brunch.

**Personality:** warm, atmospheric, honest, a bit rustic.

**Key message:** "Fire, olive oil and long evenings."

**What makes it stand out:** a beautiful, fast menu that works as a QR menu at the table, and table booking in a few taps.

## 4. Pages

### Home
- Hero: atmospheric photo, name, short line, "Book a table" and "See the menu" buttons
- About in short: the fire, the olive oil, the bread (no chef or staff, decision of 29.11.2026)
- Signature dishes (3–5) with photos
- Opening hours and location
- The week: a program for every day of the week (live acoustic music, jazz, karaoke, wine tasting, brunch) with "Book this night"
- Special dates (upcoming events)
- Reviews
- Booking call to action

### Menu
- Categories: Starters, From the Fire, Pasta, Desserts, Drinks
- Dish: name, short description, price, tags (vegetarian, spicy, allergens), and the full list of ingredients on tap
- Sticky category navigation

### QR Menu (`/menu/qr`)
- Lightweight mobile-only version of the menu for tables, no header clutter

### Reservation
- Form: name, phone, date, time, number of guests, comment. The date picker shows what happens on each evening (music, karaoke, tasting), so guests can book a specific night
- Success state after submit

### About
- Story of the place, the fire, the olive oil and the producers, interior photos. No chef or staff names and portraits

### Events
- The weekly program (a different evening every day) and special dates: live music, wine tastings, set menus

### Contacts
- Address, map, hours, phone, delivery links

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation and "Book a table" button
- Footer with hours, address and social links
- Dish item, menu category nav, event card, review card
- Reservation form (demo: validation + success state, no sending)

## 6. Content & Assets

- Fictional but realistic content: 30+ dishes with ingredients and prices in EUR, a weekly program, 3–4 special dates, the story of the place (no chef bio, decision of 29.11.2026)
- Photos from Unsplash / Pexels: food, fire, interior, evening atmosphere
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] QR menu loads fast on mobile
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms validate and show a success state (demo, nothing is sent)
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
