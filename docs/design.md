# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

> Mockup: `docs/mockup/olive-home.html` (kept locally, not committed).

### Mood / References

- **"One evening by the fire."** A dark, warm site that feels like sitting at the pass of a wood-fired kitchen at 21:00: charred wood, embers, candlelight, olive oil on bread, a glass of red. Photos look like film: warm, a bit grainy, deep shadows.
- The site is built around two things guests choose a restaurant by: **what is on the plate** and **what happens tonight**. No chef or staff portraits or names (Roman's decision, v2).
- Home structure (v2): a live "Tonight" board in the hero with booking, the week program (a different evening every day), a dish explorer with ingredients, a short "why fire" band, special dates as tickets, guest quotes, visit info.
- Location: Barcelona, El Born, Carrer del Rec 42. Prices in EUR, phone +34.
- The difference from the other portfolio sites: the only dark site of the set, built around fire and time of day, with film grain, ember glow and handwritten-style menu details instead of cards.

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Char | #16110D |
| Surface (cards, menu panels) | Smoke | #2A211A |
| Text | Ash (warm cream) | #F1E6D6 |
| Secondary (tags, vegetarian, details) | Olive | #9AA35C |
| Muted text | Embered grey | #A89886 |
| Accent | Ember | #E8613A |

- Ember is the only bright colour: "Book a table" buttons, prices of today's specials, the live "Open tonight" dot, one italic word in headlines.
- Contrast on Char: Ash 15.2:1, Ember 5.5:1, Olive 6.9:1, muted 6.7:1 (all pass WCAG AA). Ember text on Smoke is 4.66:1, so on Smoke it is used only at 18px+.
- Buttons: Ember background with Char text (5.5:1).

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings, dish names, prices | Playfair Display (Fontsource variable) | 400–700, italic |
| Body, labels, menu details | Inter Tight (Fontsource variable) | 400, 500, 600 |

- Big serif headlines (56–120px), one italic Ember word.
- Menu: dish names in Playfair 22–26px, descriptions in Inter Tight 14–15px, prices aligned right with dotted leaders.
- Labels: Inter Tight 12px uppercase, tracking 0.16em, in Olive.

### Spacing & Radius

- 8px scale, sections 80–96px apart on desktop, 56–64px on mobile (v2: tighter, Roman found v1 gaps too big).
- Soft radius 14px on photos and panels (like a worn plate), pills (999px) for tags and time chips, arch top on the oven photo (like the oven mouth).
- Thin 1px lines in Ash at 12% opacity.

### Photo Style

- Warm, low light, film look: a subtle grain overlay and a warm vignette on every photo.
- Food close-ups straight from the fire (charred edges, smoke, olive oil), candlelit tables, musicians' instruments in warm light. No staff portraits, no bright white studio shots.

### Components Notes

- **Hero "Tonight":** fire photo with the headline "Fire, olive oil and *long evenings*." on the left; on the right a "Tonight" board: weekday, tonight's event with time, kitchen hours, tables left, and a booking bar (guests + time chips) that goes to Reservation with the choice filled in.
- **The week:** seven day tabs (Mon–Sun). Each day has its own evening: photo, name, time, what to expect, cover charge, a matching dish or drink, "Book this night". Monday: closed, the fire rests. Today's tab is open by default.
- **Open the menu (dish explorer):** category tabs; a list of dishes with dotted price leaders; the chosen dish opens in a panel with a big photo, ingredients as chips, allergens with icons, minutes on the fire, a wine pairing and price. Links to the full menu and the QR menu.
- **Why fire:** a short band with three photos (oak oven, sourdough, olive oil) and three numbers. No people.
- **Special dates:** ticket-like cards with a torn date stub: date, title, price per person, seats left, "Book a seat".
- **Guests say:** compact quotes with the dish the guest ordered and the Google rating.
- **Visit:** hours with tonight highlighted, address, map, delivery links (Glovo, Uber Eats), final booking bar.
- **QR menu:** separate light page, menu only, sticky category tabs, big tap targets, no header and footer.
- **Decor layer:** film grain overlay, ember particles near fire photos, a thin olive branch line drawing, dotted price leaders. No section numbers.
- **Forms:** demo only (validation + success state). Reservation: a date strip that shows the evening's event on each day, guests and time as chips, live "Your table" summary.
- **Motion:** slow fade-ups, a gentle ember flicker on the hero, image zoom 1.03 on hover. No carousels.
