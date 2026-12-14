import { DoorOpen, Factory, Layers, Paintbrush, Trees, Wrench } from 'lucide-react';
import type { Zone } from '@/types';

/**
 * Exhibition zones. Every product listed below is taken from the official
 * exhibitor profile in the 2027 brochure (plus "Drying Kiln Equipment" and
 * "Furniture Materials, Hardware & Accessories" from the existing KenyaWood
 * exhibitor page). Zones group that list for easier navigation.
 */
export const zones: Zone[] = [
  {
    slug: 'woodworking-machinery',
    title: 'Woodworking Machinery & CNC',
    short: 'Machinery & CNC',
    icon: Factory,
    image: 'skl-kumar-machines-africa-stand',
    intro:
      'Machines that cut, shape, join and finish wood and panels, from CNC machining centres and edge banders to saws, moulders and sanding lines. This zone is where furniture factories, joinery workshops and cabinet makers compare equipment that raises output and consistency.',
    products: [
      'Woodworking machinery',
      'CNC machining centres',
      'Furniture machinery',
      'Saws and sawing machines',
      'Cutting machines and tools',
      'Boring machines',
      'Dowelling machines',
      'Edge banders and trimmers',
      'Moulding machines and moulders',
      'Profile cutting and forming machines',
      'Spindling and turning machines',
      'Sanding and polishing machines',
      'Joinery and assembly machines',
      'Carving machinery',
    ],
    buyers: [
      'Furniture manufacturers',
      'Kitchen and cabinet manufacturers',
      'Office furniture manufacturers',
      'Manufacturers of wood-based products',
      'Craftsmen and carpenters',
    ],
    seoTitle: 'Woodworking Machinery Exhibition in Kenya | Kenya Wood Expo',
    seoDescription:
      'CNC machining centres, edge banders, saws, moulders and sanding machines for furniture and joinery producers at Kenya Wood International Expo, 9–11 June 2027, Nairobi.',
  },
  {
    slug: 'panels-plywood-laminates',
    title: 'Panels, Plywood & Laminates',
    short: 'Panels & laminates',
    icon: Layers,
    image: 'exhibitor-presenting-wood-surface-samples',
    intro:
      'Board, sheet and surface materials together with the plant that produces them: plywood, MDF, chipboard, veneer and decorative laminates, plus laminating, veneering and pressing equipment. Built for panel producers, traders and the furniture and interior firms that specify them.',
    products: [
      'All kinds of panels',
      'Chipboard and MDF',
      'Plywood, hardwood decorative and composite panels',
      'Laminates',
      'Veneer',
      'Laminating equipment',
      'Veneering machines and plants',
      'Press and plates',
      'Pre-press equipment',
      'Hot coating',
      'Plywood manufacturing machinery',
      'Particle board plant',
    ],
    buyers: [
      'Plywood manufacturers',
      'Particle board manufacturers and traders',
      'Laminate manufacturers and traders',
      'Kitchen and cabinet manufacturers',
      'Interior decorators',
      'Architects and builders',
    ],
    seoTitle: 'Plywood & Laminates Exhibition in Kenya | Kenya Wood Expo',
    seoDescription:
      'Plywood, MDF, chipboard, veneer and decorative laminates, plus laminating and pressing equipment, at Kenya Wood International Expo 2027 in Nairobi.',
  },
  {
    slug: 'timber-raw-materials',
    title: 'Timber, Raw Materials & Wood Processing',
    short: 'Timber & processing',
    icon: Trees,
    image: 'green-resources-timber-solutions-stand',
    intro:
      'The start of the value chain: hardwood, softwood and exotic timber, forest products and the equipment that dries, grades, treats and processes them. Relevant to saw millers, timber merchants, importers and producers looking for steadier raw-material supply.',
    products: [
      'Timber: hardwood, softwood and exotic pieces',
      'Wood raw materials',
      'All related forest products',
      'Wood products and suppliers',
      'Timber processing',
      'Timber-based technical solutions',
      'Forestry equipment and machinery',
      'Dryers and graders',
      'Drying kiln equipment',
      'Fibre dryers',
      'Steam preheating',
      'Raw material screening and cleaning machines',
      'Specialised wood production plants',
      'Wood treatment plants and treatment products',
      'Bleaching plants',
      'Wood and paper recycling',
      'Papers and cardboard',
    ],
    buyers: [
      'Saw millers',
      'Timber importers and merchants',
      'Importers and exporters of wood-related products',
      'Procurement managers',
      'Plywood manufacturers',
      'Packaging industry',
    ],
    seoTitle: 'Timber & Wood Processing Exhibition Nairobi | Kenya Wood Expo',
    seoDescription:
      'Hardwood, softwood and exotic timber, forest products, drying kilns and wood treatment plants at Kenya Wood International Expo, Sarit Expo Centre, Nairobi.',
  },
  {
    slug: 'adhesives-finishing-coatings',
    title: 'Adhesives, Finishing & Coatings',
    short: 'Finishing & coatings',
    icon: Paintbrush,
    image: 'jat-paints-africa-stand-visitors',
    intro:
      'Everything that bonds, seals, protects and finishes wood: PUR and hot-melt adhesives, gluing systems, coatings, polishes, spraying equipment and surface treatment tools. The zone for manufacturers who want better finish quality and faster curing on the production line.',
    products: [
      'Adhesives for wood',
      'Special adhesives for wood',
      'PUR adhesives',
      'Hot melt',
      'Dispersions',
      'Glue and fixing products',
      'Gluing systems',
      'Gluing and fixing machines',
      'Finishing and coating',
      'Polishing products',
      'Surface treatment and finishing tools',
      'Spraying equipment',
      'Foams and sealants',
    ],
    buyers: [
      'Furniture manufacturers',
      'Kitchen and cabinet manufacturers',
      'Manufacturers of wood-based products',
      'Craftsmen and carpenters',
      'Hardware distributors and dealers',
    ],
    seoTitle: 'Wood Adhesives, Finishes & Coatings | Kenya Wood Expo 2027',
    seoDescription:
      'Wood adhesives, gluing systems, coatings, polishes and spraying equipment for furniture producers at Kenya Wood International Expo, 9–11 June 2027.',
  },
  {
    slug: 'hardware-fittings-tools',
    title: 'Furniture Hardware, Fittings & Tools',
    short: 'Hardware & tools',
    icon: Wrench,
    image: 'elite-tools-stand-product-discussion',
    intro:
      'The components and tools every workshop reorders: fastening systems, furniture fittings, blades and knives, pneumatic nailers, staplers and dust extraction. Suited to hardware brands looking for distributors and to dealers sourcing new lines.',
    products: [
      'Furniture materials, hardware and accessories',
      'Fastening systems',
      'Finishing and fittings',
      'Blades and knives',
      'Pneumatic nail and pinning guns',
      'Staplers',
      'Dust control and vacuum cleaners',
    ],
    buyers: [
      'Hardware manufacturers',
      'Hardware distributors and dealers',
      'Furniture fittings manufacturers',
      'Furniture fittings distributors and dealers',
      'Furniture manufacturers',
      'Craftsmen and carpenters',
    ],
    seoTitle: 'Furniture Hardware & Fittings Exhibition Kenya | Kenya Wood Expo',
    seoDescription:
      'Furniture hardware, fittings, fastening systems, blades, nailers and dust extraction for dealers and manufacturers at Kenya Wood International Expo 2027.',
  },
  {
    slug: 'wood-products-interiors',
    title: 'Wood Products, Flooring & Interiors',
    short: 'Flooring & interiors',
    icon: DoorOpen,
    image: 'business-meeting-at-exhibitor-stand',
    intro:
      'Finished and semi-finished wood products for buildings and interiors: timber flooring, doors and windows, cladding, mouldings and decorative units. A natural link to the architects, builders and interior specialists visiting the co-located Kenya Buildcon expo.',
    products: [
      'Wood and timber flooring',
      'Wooden windows and doors',
      'Wooden decorative materials and units',
      'Cladding',
      'Moulding, beading, wainscoting and panelling',
    ],
    buyers: [
      'Interior decorators',
      'Architects and builders',
      'Office furniture manufacturers',
      'Wooden shelves manufacturers',
      'Government officers',
      'Industry associations',
    ],
    seoTitle: 'Wood Flooring, Doors & Interiors Exhibition | Kenya Wood Expo',
    seoDescription:
      'Timber flooring, wooden doors and windows, cladding and mouldings for architects, builders and interior designers at Kenya Wood International Expo, Nairobi.',
  },
];

export const productCount = zones.reduce((n, z) => n + z.products.length, 0);

export function getZone(slug: string): Zone | undefined {
  return zones.find((z) => z.slug === slug);
}
