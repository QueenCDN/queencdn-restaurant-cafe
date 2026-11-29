/**
 * schema.org (JSON-LD) builders.
 * Business data comes from src/config/site.ts.
 * Test the output: https://validator.schema.org and Google Rich Results Test.
 */
import { site } from '../config/site';
import { absUrl } from './url';

type Json = Record<string, unknown>;

const sameAs = () => Object.values(site.social).filter(Boolean);

/** Main business entity. Type is set in site.business.type (Dentist, Restaurant, Hotel...) */
export function businessSchema(): Json {
  const b = site.business;
  const schema: Json = {
    '@context': 'https://schema.org',
    '@type': b.type,
    '@id': `${site.url}/#business`,
    name: site.name,
    legalName: b.legalName,
    url: absUrl('/'),
    image: absUrl(site.ogImage),
    logo: absUrl('/favicon.svg'),
    description: site.description,
    telephone: b.phone,
    email: b.email,
    sameAs: sameAs(),
  };

  if (b.type !== 'Organization' && b.type !== 'SoftwareApplication') {
    Object.assign(schema, {
      priceRange: b.priceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address.street,
        addressLocality: b.address.city,
        addressRegion: b.address.region,
        postalCode: b.address.postalCode,
        addressCountry: b.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: b.geo.lat,
        longitude: b.geo.lng,
      },
      openingHours: b.openingHours,
      servesCuisine: b.servesCuisine,
      acceptsReservations: true,
      hasMenu: absUrl('/menu'),
    });
  }

  return schema;
}

/** WebSite entity, added on every page */
export function websiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: absUrl('/'),
    inLanguage: site.lang,
    publisher: { '@id': `${site.url}/#business` },
  };
}

/** Breadcrumbs (Home is added automatically): [{ name: 'Services', path: '/services' }] */
export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

/** FAQ block: [{ question: '...', answer: '...' }] */
export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** A single service or product with a price */
export function serviceSchema(service: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: { '@id': `${site.url}/#business` },
    ...(service.price !== undefined && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: service.currency ?? 'EUR',
      },
    }),
  };
}

/** A master of the salon */
/** `image` is a built asset src (already includes the base path) */
export function personSchema(p: { name: string; role: string; image: string; path: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    image: site.origin + p.image,
    url: absUrl(p.path),
    worksFor: { '@id': `${site.url}/#business` },
  };
}

/** A list of services with prices (OfferCatalog) */
export function catalogSchema(name: string, items: { name: string; description: string; price: number }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name,
    provider: { '@id': `${site.url}/#business` },
    itemListElement: items.map((s) => ({
      '@type': 'Offer',
      price: s.price,
      priceCurrency: 'EUR',
      itemOffered: { '@type': 'Service', name: s.name, description: s.description },
    })),
  };
}
