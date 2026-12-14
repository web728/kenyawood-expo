/**
 * Single source of truth for verified KenyaWood facts.
 *
 * Sources (audited December 2026):
 * - Official 2027 brochure ("4th KENYA WOOD BROCHURE 2027.pdf"): dates, venue,
 *   organisers, KNCCI support, co-location with Kenya Buildcon, contacts,
 *   exhibitor and visitor profiles.
 * - Current KenyaWood logo files (2026): "4th Edition" mark.
 * - Live kenyawoodexpo.com contact page: ETSIPL and China booking contacts.
 * - Citizen Digital, 3 June 2026: 2026 edition dates, co-located shows, free entry.
 *
 * Items marked `confirmed: false` must be confirmed by the organisers before
 * they are published more prominently. Update here only — every page reads this file.
 */
import type { Contact, NavGroup, Organiser } from '@/types';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kenyawoodexpo.com').replace(/\/$/, '');

export const SITE_NAME = 'Kenya Wood International Expo';
export const SITE_SHORT_NAME = 'Kenya Wood Expo';

/** Date of the last content review; used for sitemap lastModified. */
export const CONTENT_UPDATED = '2026-12-07';

export const event = {
  name: 'Kenya Wood International Expo',
  shortName: 'Kenya Wood Expo',
  year: 2027,
  edition: '4th',
  editionNumber: 4,
  /** Logo + brochure cover say 4th; brochure body text still says 3rd. Confirm. */
  editionConfirmed: false,
  startDate: '2027-06-09',
  endDate: '2027-06-11',
  datesLabel: '9–11 June 2027',
  datesShort: '9–11 Jun 2027',
  weekdays: 'Wednesday to Friday',
  days: 3,
  /** Opening hours have not been published. */
  hoursLabel: 'Show timings will be announced by the organisers',
  timezoneOffset: '+03:00',
  countdownTarget: '2027-06-09T10:00:00+03:00',
  venue: {
    name: 'Sarit Expo Centre',
    area: 'Westlands',
    city: 'Nairobi',
    country: 'Kenya',
    countryCode: 'KE',
    full: 'Sarit Expo Centre, Nairobi, Kenya',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sarit+Expo+Centre+Nairobi',
    embedUrl: 'https://www.google.com/maps?q=Sarit+Expo+Centre,+Nairobi,+Kenya&output=embed',
  },
  coLocated: {
    name: 'Kenya Buildcon International Expo 2027',
    note: 'Held alongside Kenya Wood International Expo at the Sarit Expo Centre.',
  },
  previousEdition: {
    dates: '11–13 June 2026',
    venue: 'Sarit Expo Centre, Nairobi',
    coLocated: 'Kenya Buildcon and Kenya SEPL',
    source: {
      label: 'Citizen Digital, 3 June 2026',
      url: 'https://citizen.digital/article/kenya-to-host-major-construction-wood-and-renewable-energy-expo-n383901',
    },
  },
  /** Brochure objective, quoted as an objective rather than a result. */
  countriesTarget: 'visitors from over 7 countries',
} as const;

export const organisers: Organiser[] = [
  {
    id: 'futurex',
    name: 'Futurex Trade Fair & Events Pvt. Ltd.',
    short: 'Futurex',
    role: 'Organiser',
    logo: '/logos/futurex.png',
    logoReverse: '/logos/futurex-reverse.png',
    logoWidth: 520,
    logoHeight: 108,
    url: 'https://www.futurextrade.com',
    location: 'New Delhi, India',
    summary:
      'An international exhibition and corporate-event organiser headquartered in Delhi, with branch offices in Mumbai, Colombo, Kathmandu and Dhaka. Futurex reports more than 220 international trade exhibitions and conferences across wood and woodworking, building and infrastructure, agriculture, garments, electrical, power, lighting and education.',
  },
  {
    id: 'etsipl',
    name: 'Exhibitions & Trade Services India Pvt. Ltd. (ETSIPL)',
    short: 'ETSIPL',
    role: 'Organiser',
    logo: '/logos/etsipl-reverse.png',
    logoReverse: '/logos/etsipl-reverse.png',
    logoWidth: 189,
    logoHeight: 220,
    url: null,
    location: 'Navi Mumbai, India',
    summary:
      'An ISO 9001:2015 certified exhibition services company based in Navi Mumbai, promoting and organising trade exhibitions worldwide through a network of local partners. Its stated goal for Kenya Wood is to open up the potential of Kenya and the wider East Africa region.',
  },
];

export const supporters = [
  {
    id: 'kncci',
    name: 'Kenya National Chamber of Commerce and Industry (KNCCI)',
    short: 'KNCCI',
    logo: '/logos/kncci.png',
    logoWidth: 346,
    logoHeight: 105,
  },
] as const;

export const contacts: Contact[] = [
  {
    name: 'Mr. Namit Gupta',
    organisation: 'Futurex Trade Fair & Events',
    role: 'Exhibitor and sponsorship enquiries',
    phone: '+91 98108 55697',
    email: 'namit@futurextrade.com',
  },
  {
    name: 'Ms. Jagriti Pandey',
    organisation: 'Futurex Trade Fair & Events',
    role: 'Exhibitor and visitor enquiries',
    phone: '+91 88512 28446',
    email: 'jagriti@futurextrade.com',
  },
  {
    name: 'Mr. Vijayanka Brighuvanshi',
    organisation: 'ETSIPL',
    role: 'Exhibitor enquiries',
    phone: '+91 93242 32529',
    email: 'vijayanka@etsipl.in',
  },
  {
    name: 'Ms. Summer Fang',
    organisation: 'TOPE Exhibition (China)',
    role: 'Stand bookings from China',
    phone: '+86 139 1629 1266',
    email: 'topechina@163.com',
  },
];

/** WhatsApp line used by the floating chat button (Futurex, Namit Gupta). Confirm before launch. */
export const whatsappNumber = '919810855697';

export const brochure = {
  file: '/brochure/kenya-wood-international-expo-2027-brochure.pdf',
  label: 'Kenya Wood International Expo 2027 brochure',
  size: '1.9 MB',
  pages: 6,
};

export const nav: NavGroup[] = [
  {
    label: 'About',
    items: [
      { label: 'About the Expo', href: '/about-show', desc: 'What the expo covers and who it serves' },
      { label: 'Organisers', href: '/about-organizers', desc: 'Futurex and ETSIPL, supported by KNCCI' },
      { label: 'Plan Your Visit', href: '/venue', desc: 'Sarit Expo Centre, Nairobi' },
      { label: 'FAQs', href: '/faq', desc: 'Dates, venue, registration and more' },
    ],
  },
  {
    label: 'Exhibit',
    items: [
      { label: 'Why Exhibit', href: '/why-exhibit', desc: 'Reach East Africa’s wood and furniture buyers' },
      { label: 'Exhibitor Profile', href: '/exhibitor-profile', desc: 'Product categories and zones' },
      { label: 'Book a Stand', href: '/exhibitor-registration', desc: 'Enquire about exhibition space' },
    ],
  },
  {
    label: 'Visit',
    items: [
      { label: 'Why Visit', href: '/why-visit', desc: 'Source machinery, materials and partners' },
      { label: 'Visitor Profile', href: '/visitor-profile', desc: 'Industries and professionals who attend' },
      { label: 'Visitor Registration', href: '/visitor-registration', desc: 'Register as a trade visitor' },
    ],
  },
  {
    label: 'Media',
    items: [
      { label: 'Gallery', href: '/gallery', desc: 'Photographs from previous editions' },
      { label: 'Event Brochure', href: '/downloads/event-brochure', desc: 'Download the 2027 brochure' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const waHref = (text = `Hello, I would like to know more about ${SITE_NAME} ${event.year}.`) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
