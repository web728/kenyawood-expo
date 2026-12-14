import { event, SITE_NAME } from '@/config/site';
import type { Faq } from '@/types';

/**
 * Answers are written to be quotable on their own (answer-first), and every
 * fact comes from src/config/site.ts so dates and venue never drift.
 */
export const faqs: Faq[] = [
  {
    q: `What is ${SITE_NAME}?`,
    a: `${SITE_NAME} is a business-to-business trade exhibition in Nairobi for the wood and furniture industry. It brings together suppliers of woodworking machinery, plywood, panels, laminates, timber, adhesives, finishes, furniture hardware and wood products with manufacturers, traders, architects and interior professionals from Kenya and East Africa.`,
    link: { href: '/about-show', label: 'About the expo' },
  },
  {
    q: `When is ${SITE_NAME} ${event.year}?`,
    a: `The ${event.edition} edition takes place from ${event.datesLabel} (${event.weekdays}). Daily opening hours have not yet been published; they will be announced by the organisers.`,
  },
  {
    q: 'Where is the exhibition held?',
    a: `At the ${event.venue.name} in ${event.venue.area}, ${event.venue.city}, ${event.venue.country}. The 2026 edition was held at the same venue.`,
    link: { href: '/venue', label: 'Plan your visit' },
  },
  {
    q: 'Who organises the expo?',
    a: 'The expo is jointly organised by Futurex Trade Fair & Events Pvt. Ltd. (New Delhi) and Exhibitions & Trade Services India Pvt. Ltd. (ETSIPL, Navi Mumbai), and is supported by the Kenya National Chamber of Commerce and Industry (KNCCI).',
    link: { href: '/about-organizers', label: 'About the organisers' },
  },
  {
    q: 'Which product categories are covered?',
    a: 'Six zones: woodworking machinery and CNC; panels, plywood and laminates; timber, raw materials and wood processing; adhesives, finishing and coatings; furniture hardware, fittings and tools; and wood products, flooring and interiors.',
    link: { href: '/exhibitor-profile', label: 'See the exhibitor profile' },
  },
  {
    q: 'Who should exhibit?',
    a: 'Manufacturers, distributors and importers of woodworking machinery, tools, panels, plywood, laminates, veneer, timber, adhesives, coatings, furniture fittings and finished wood products who want to sell to Kenyan and East African buyers.',
    link: { href: '/why-exhibit', label: 'Why exhibit' },
  },
  {
    q: 'Who should visit?',
    a: 'Furniture, kitchen and cabinet manufacturers; plywood, particle board and laminate producers and traders; saw millers and timber merchants; importers, exporters and procurement managers; hardware and fittings dealers; architects, builders, interior decorators and carpenters; and industry bodies.',
    link: { href: '/visitor-profile', label: 'Visitor profile' },
  },
  {
    q: 'How do I book a stand?',
    a: 'Send a stand enquiry through the Book a Stand form with your company details and the products you want to show. The organisers reply with available space, stand options and pricing. You can also contact the team directly by phone or email.',
    link: { href: '/exhibitor-registration', label: 'Book a stand' },
  },
  {
    q: 'How can I register as a visitor?',
    a: 'Complete the visitor registration form on this website; registration here is free. Entry terms for 2027 will be confirmed by the organisers. Entry was free for visitors at the 2026 edition.',
    link: { href: '/visitor-registration', label: 'Register as a visitor' },
  },
  {
    q: 'How can I download the brochure?',
    a: 'Fill in the short form on the Event Brochure page. The download link appears immediately after you submit, and the brochure covers the show profile, exhibitor and visitor profiles, and organiser contacts.',
    link: { href: '/downloads/event-brochure', label: 'Download the brochure' },
  },
  {
    q: 'Is another exhibition held at the same time?',
    a: `Yes. ${event.coLocated.name} is held alongside ${SITE_NAME} at the ${event.venue.name}, covering building materials and construction.`,
  },
  {
    q: 'I am based outside Kenya. Who should I contact?',
    a: 'International exhibitors can contact Futurex or ETSIPL in India. Companies in China can book through TOPE Exhibition. All contact details are listed on the Contact page.',
    link: { href: '/contact', label: 'Contact the organisers' },
  },
];

/** The four answers surfaced on the homepage. */
export const homeFaqs = faqs.slice(1, 5);
