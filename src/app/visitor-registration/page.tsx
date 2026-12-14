import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import VisitorSignup from './_components/VisitorSignup';

const trail = [{ name: 'Visitor Registration', path: '/visitor-registration' }];

export const metadata: Metadata = pageMetadata({
  title: `Visitor Registration | ${SITE_NAME} ${event.year}`,
  description: `Register free as a trade visitor for ${SITE_NAME} ${event.year}, ${event.datesLabel} at the Sarit Expo Centre, Nairobi.`,
  path: '/visitor-registration',
  og: 'visit',
});

export default function VisitorRegistrationPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Visitor registration"
        title={
          <>
            Register to <em>visit</em>
          </>
        }
        lead={`Free trade-visitor registration for ${event.datesLabel} at the ${event.venue.name}, Nairobi. Entry terms for ${event.year} will be confirmed by the organisers; entry was free for visitors in 2026.`}
      />
      <VisitorSignup />
    </>
  );
}
