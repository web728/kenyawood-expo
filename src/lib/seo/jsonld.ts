import { event, organisers, SITE_NAME, SITE_URL, supporters } from '@/config/site';
import type { Faq } from '@/types';
import { absoluteUrl } from './metadata';

/**
 * JSON-LD builders. Every value mirrors content that is visible on the page;
 * nothing here (ratings, offers, attendance) is invented.
 */
const id = (fragment: string) => `${SITE_URL}/#${fragment}`;

export function organiserNodes() {
  return organisers.map((o) => ({
    '@type': 'Organization',
    '@id': id(o.id),
    name: o.name,
    ...(o.url ? { url: o.url } : {}),
    address: { '@type': 'PostalAddress', addressLocality: o.location.split(',')[0], addressCountry: 'IN' },
  }));
}

/** The expo brand itself, used as WebSite publisher. */
export function brandNode() {
  return {
    '@type': 'Organization',
    '@id': id('organization'),
    name: SITE_NAME,
    alternateName: event.shortName,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logos/kenya-wood-expo-logo.png`, width: 720, height: 340 },
    parentOrganization: organisers.map((o) => ({ '@id': id(o.id) })),
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': id('website'),
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: event.shortName,
    inLanguage: 'en',
    publisher: { '@id': id('organization') },
  };
}

export function placeNode() {
  return {
    '@type': 'Place',
    name: event.venue.name,
    address: {
      '@type': 'PostalAddress',
      addressLocality: event.venue.city,
      addressRegion: event.venue.area,
      addressCountry: event.venue.countryCode,
    },
  };
}

export function eventNode() {
  return {
    '@type': 'ExhibitionEvent',
    '@id': id('event-2027'),
    name: `${SITE_NAME} ${event.year}`,
    description: `The ${event.edition} edition of ${SITE_NAME}, a B2B exhibition for woodworking machinery, panels, plywood, laminates, timber, adhesives, finishes, furniture hardware and wood products, held alongside ${event.coLocated.name}.`,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: placeNode(),
    image: [`${SITE_URL}/og/og-default.jpg`],
    organizer: organisers.map((o) => ({ '@id': id(o.id) })),
    sponsor: supporters.map((s) => ({ '@type': 'Organization', name: s.name })),
    url: `${SITE_URL}/`,
    inLanguage: 'en',
  };
}

export function breadcrumbNode(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}

export function faqNode(items: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
