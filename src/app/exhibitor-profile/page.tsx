import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME, SITE_SHORT_NAME } from '@/config/site';
import { productCount, zones } from '@/data/zones';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { absoluteUrl, pageMetadata } from '@/lib/seo/metadata';
import ZoneDirectory from './_components/ZoneDirectory';

const trail = [{ name: 'Exhibitor Profile', path: '/exhibitor-profile' }];

export const metadata: Metadata = pageMetadata({
  title: `Exhibitor Profile & Product Categories | ${SITE_SHORT_NAME}`,
  description: `Who exhibits at ${SITE_SHORT_NAME} ${event.year}: woodworking machinery, CNC, plywood, panels, laminates, timber, adhesives, coatings, hardware and wood products.`,
  path: '/exhibitor-profile',
  og: 'exhibit',
});

export default function ExhibitorProfilePage() {
  const list = {
    '@type': 'ItemList',
    name: `${SITE_NAME} exhibition zones`,
    itemListElement: zones.map((z, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: z.title,
      url: absoluteUrl(`/exhibitor-profile/${z.slug}`),
    })),
  };
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail), list)} />
      <PageHero
        trail={trail}
        eyebrow="Exhibitor profile"
        title={
          <>
            Who exhibits at <em>Kenya Wood</em>
          </>
        }
        lead={`Manufacturers, distributors and importers across ${zones.length} zones and ${productCount} product categories, from woodworking machinery and panels to timber, finishes, fittings and finished wood products.`}
        actions={
          <>
            <ButtonLink href="/exhibitor-registration">Book a stand</ButtonLink>
            <ButtonLink href="/downloads/event-brochure" variant="ghost" icon="download">
              Brochure
            </ButtonLink>
          </>
        }
      />
      <ZoneDirectory />
      <CtaBand
        title={
          <>
            Your products belong <em>on this floor.</em>
          </>
        }
        text="Tell the organisers which zone fits your products and the space you need. They will reply with available stands and pricing."
      />
    </>
  );
}
