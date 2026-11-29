/**
 * Site configuration — brand, URL, SEO defaults, business info, socials.
 * The site lives on GitHub Pages under a sub-path, so every internal link goes through url() from src/lib/url.ts.
 */

export type BusinessType = 'Organization' | 'LocalBusiness' | 'Restaurant' | 'BeautySalon' | 'Hotel' | 'SoftwareApplication';

export const site = {
  name: 'Olive & Ember',
  /** Host of the production site (no trailing slash) */
  origin: 'https://queencdn.github.io',
  /** Sub-path on GitHub Pages (no trailing slash). Must match `base` in astro.config.mjs */
  base: '/queencdn-restaurant-cafe',
  get url() {
    return this.origin + this.base;
  },
  titleTemplate: '%s · Olive & Ember Barcelona',
  defaultTitle: 'Olive & Ember — Wood-Fired Mediterranean Restaurant in Barcelona',
  description:
    'Wood-fired Mediterranean kitchen in El Born, Barcelona: dishes from the oak fire, live music most nights, wine tastings and Sunday brunch. Book a table online.',
  lang: 'en',
  locale: 'en_US',
  ogImage: '/og-default.png',
  themeColor: '#16110D',
  /** Paths (without base) that get noindex and are excluded from the sitemap */
  noindexPaths: ['/404', '/menu/qr'],

  business: {
    type: 'Restaurant' as BusinessType,
    legalName: 'Olive & Ember S.L.',
    phone: '+34 931 58 27 40',
    email: 'hola@oliveandember.es',
    priceRange: '€€',
    servesCuisine: ['Mediterranean', 'Catalan', 'Wood-fired'],
    address: {
      street: 'Carrer del Rec 42',
      city: 'Barcelona',
      region: 'Catalonia',
      postalCode: '08003',
      country: 'ES',
    },
    geo: { lat: 41.38472, lng: 2.18263 },
    openingHours: ['Tu-Th 18:00-23:30', 'Fr-Sa 13:00-01:00', 'Su 11:00-17:00'],
    timeZone: 'Europe/Madrid',
    /** 0 = Sunday … 6 = Saturday; null = closed. Kitchen hours. */
    week: [['11:00', '17:00'], null, ['18:00', '23:30'], ['18:00', '23:30'], ['18:00', '23:30'], ['13:00', '01:00'], ['13:00', '01:00']] as (
      | [string, string]
      | null
    )[],
  },

  social: {
    instagram: 'https://www.instagram.com/oliveandember.bcn',
    whatsapp: 'https://wa.me/34931582740',
    telegram: 'https://t.me/oliveandemberbcn',
    facebook: 'https://www.facebook.com/oliveandember.bcn',
  },
  instagramHandle: '@oliveandember.bcn',
  delivery: [
    { name: 'Glovo', href: 'https://glovoapp.com/' },
    { name: 'Uber Eats', href: 'https://www.ubereats.com/' },
  ],
};

export type Site = typeof site;
