import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME, SITE_SHORT_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import StandEnquiry from './_components/StandEnquiry';

const trail = [{ name: 'Book a Stand', path: '/exhibitor-registration' }];

export const metadata: Metadata = pageMetadata({
  title: `Book a Stand at ${SITE_SHORT_NAME} ${event.year} | Exhibitor Registration`,
  description: `Enquire about exhibition space at ${SITE_NAME} ${event.year}, ${event.datesLabel}, Sarit Expo Centre, Nairobi. Send a stand enquiry and get options and pricing.`,
  path: '/exhibitor-registration',
  og: 'exhibit',
});

export default function ExhibitorRegistrationPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Book a stand"
        title={
          <>
            Exhibit at <em>Kenya Wood {event.year}</em>
          </>
        }
        lead={`Send a stand enquiry for ${event.datesLabel} at the ${event.venue.name}, Nairobi. It takes about two minutes, and the organising team will come back to you with stand options and pricing.`}
      />
      <StandEnquiry />
    </>
  );
}
