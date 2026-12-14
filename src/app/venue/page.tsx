import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import CtaBand from '@/components/ui/CtaBand';
import EventFacts from '@/components/ui/EventFacts';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME, SITE_SHORT_NAME } from '@/config/site';
import { breadcrumbNode, graph, placeNode } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import TravelInfo from './_components/TravelInfo';
import VenueDetails from './_components/VenueDetails';

const trail = [{ name: 'Plan Your Visit', path: '/venue' }];

export const metadata: Metadata = pageMetadata({
  title: `Venue & Travel: Sarit Expo Centre, Nairobi | ${SITE_SHORT_NAME}`,
  description: `Plan your visit to ${SITE_NAME} at the Sarit Expo Centre, Westlands, Nairobi, ${event.datesLabel}: location, map, directions, entry and travel tips.`,
  path: '/venue',
});

export default function VenuePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail), placeNode())} />
      <PageHero
        trail={trail}
        eyebrow="Plan your visit"
        title={
          <>
            See you at the <em>Sarit Expo Centre</em>
          </>
        }
        lead={`Kenya Wood International Expo ${event.year} takes place from ${event.datesLabel} at the ${event.venue.name} in ${event.venue.area}, ${event.venue.city}.`}
        aside={<EventFacts onDark />}
      />
      <VenueDetails />
      <TravelInfo />
      <CtaBand />
    </>
  );
}
