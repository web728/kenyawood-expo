import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import BrochureDownload from './_components/BrochureDownload';

const trail = [{ name: 'Event Brochure', path: '/downloads/event-brochure' }];

export const metadata: Metadata = pageMetadata({
  title: `Event Brochure ${event.year} (PDF) | ${SITE_NAME}`,
  description: `Download the ${SITE_NAME} ${event.year} brochure: show profile, exhibitor and visitor profiles, product categories and organiser contacts.`,
  path: '/downloads/event-brochure',
  og: 'brochure',
});

export default function EventBrochurePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Event brochure"
        title={
          <>
            Download the <em>{event.year} brochure</em>
          </>
        }
        lead="Everything you need to plan your participation in one PDF: show profile, exhibitor and visitor profiles, product categories and contacts."
      />
      <BrochureDownload />
    </>
  );
}
