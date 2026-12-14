import {
  Building2,
  Eye,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Megaphone,
  Scale,
  Target,
  Users,
} from 'lucide-react';
import type { Benefit, SourcedFact } from '@/types';

/** Reasons to exhibit, based on the 2027 brochure objectives and the existing exhibitor page. */
export const whyExhibit: Benefit[] = [
  {
    icon: Users,
    title: 'Meet the people who specify and buy',
    text: 'The visitor profile is built around furniture, plywood, panel and laminate manufacturers, saw millers, timber importers, procurement managers, architects and interior specialists, the people who decide what is ordered.',
  },
  {
    icon: Eye,
    title: 'Let buyers see and handle your products',
    text: 'Machinery, boards, finishes and fittings are easier to sell in person. A stand lets buyers inspect build quality, compare samples and ask technical questions face to face.',
  },
  {
    icon: Globe,
    title: 'Enter East Africa through Nairobi',
    text: 'A World Bank analysis (2013 data) found Kenya was the largest furniture producer in East Africa. Nairobi gives suppliers a base to meet buyers from Kenya and the wider region in one place.',
  },
  {
    icon: Handshake,
    title: 'Find distributors and partners',
    text: 'The organisers position the expo as a meeting point for partnerships and joint ventures, useful when you need a local dealer, agent or service partner to grow in the market.',
  },
  {
    icon: Building2,
    title: 'Reach construction buyers as well',
    text: 'Kenya Wood runs alongside Kenya Buildcon International Expo 2027 at the Sarit Expo Centre, putting wood products in front of architects, builders and contractors too.',
  },
  {
    icon: Megaphone,
    title: 'Launch products and build your brand',
    text: 'Whether you are launching a new product, differentiating from competitors or raising awareness, the show gives your brand three days of direct exposure to a focused trade audience.',
  },
];

/** Reasons to visit. */
export const whyVisit: Benefit[] = [
  {
    icon: Scale,
    title: 'Compare suppliers side by side',
    text: 'Machinery, panels, laminates, timber, adhesives, finishes and hardware in one hall, so you can compare options and prices without travelling between suppliers.',
  },
  {
    icon: Target,
    title: 'Check technology before you invest',
    text: 'Speak directly to manufacturers and distributors about specifications, installation, training, spare parts and after-sales service before committing to new equipment.',
  },
  {
    icon: Layers,
    title: 'Discover materials and finishes',
    text: 'See decorative laminates, veneers, flooring, coatings and fittings in person, and collect samples for upcoming furniture, kitchen and interior projects.',
  },
  {
    icon: Globe,
    title: 'Meet local and international suppliers',
    text: 'Kenyan distributors exhibit alongside overseas manufacturers. The organisers aim to attract industry players and visitors from more than seven countries.',
  },
  {
    icon: Lightbulb,
    title: 'Learn what is changing in the industry',
    text: 'Knowledge sharing is a stated objective of the expo: conversations on the show floor are a practical way to understand new production methods and market trends.',
  },
  {
    icon: Building2,
    title: 'Visit two industry shows in one trip',
    text: 'Kenya Buildcon International Expo 2027 runs at the same venue, so architects, builders and interior professionals can cover both wood and construction suppliers.',
  },
];

/** "Meet the right people" list from the 2027 brochure. */
export const meetList = [
  'International wood industry executives',
  'Institutional investors',
  'Importers and distributors',
  'Venture capitalists',
  'Analysts',
  'Woodworkers and manufacturers',
  'Academia and industry experts',
];

/** Objectives stated in the 2027 brochure. */
export const objectives = [
  'Facilitate knowledge sharing and market understanding',
  'Stimulate B2B and B2C interaction',
  'Attract industry players and visitors from over seven countries',
  'Provide a concrete strategy to address industry challenges and capture opportunities',
];

/** Visitor profile from the 2027 brochure, grouped into segments. */
export const visitorSegments: { title: string; items: string[] }[] = [
  {
    title: 'Manufacturers',
    items: [
      'Furniture manufacturers',
      'Plywood manufacturers',
      'Particle board manufacturers',
      'Laminate manufacturers',
      'Kitchen and cabinet manufacturers',
      'Office furniture manufacturers',
      'Wooden shelves manufacturers',
      'Manufacturers of wood-based products',
      'Hardware and furniture fittings manufacturers',
    ],
  },
  {
    title: 'Trade and supply chain',
    items: [
      'Timber importers and merchants',
      'Importers and exporters of wood-related products',
      'Procurement managers',
      'Particle board and laminate traders',
      'Hardware distributors and dealers',
      'Furniture fittings distributors and dealers',
      'Saw millers',
      'Packaging industry',
    ],
  },
  {
    title: 'Design and construction',
    items: ['Architects and builders', 'Interior decorators', 'Craftsmen and carpenters'],
  },
  {
    title: 'Institutions',
    items: ['Government officers', 'Industry associations'],
  },
];

/**
 * Industry context. Figures come from the World Bank's 2015 situational
 * analysis (2013 data). They are reported with their year so readers do not
 * mistake them for current market sizes.
 */
const WORLD_BANK = {
  label: 'World Bank Group (2015), Furniture Industry in Kenya: Situational Analysis and Strategy, 2013 data',
  url: 'https://openknowledge.worldbank.org/entities/publication/429610fb-de35-5690-af03-d221ecb22c27',
};

export const industryFacts: SourcedFact[] = [
  {
    value: 'US$1.2 bn',
    label: 'Annual furniture consumption across East African economies, of which 22% was imported',
    source: WORLD_BANK,
  },
  {
    value: '2×',
    label: 'Kenya manufactured about twice as much furniture as Ethiopia, the next-largest East African market',
    source: WORLD_BANK,
  },
  {
    value: 'US$496 m',
    label: 'Kenyan furniture market sales, growing at about 10% a year between 2009 and 2013',
    source: WORLD_BANK,
  },
  {
    value: '160,000',
    label: 'People employed across Kenya’s furniture and timber value chain',
    source: WORLD_BANK,
  },
];

export const industrySource = WORLD_BANK;
