import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import EventFacts from '@/components/ui/EventFacts';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import HowToVisit from './_components/HowToVisit';
import VisitBenefits from './_components/VisitBenefits';
import WhatYouCanSource from './_components/WhatYouCanSource';

const trail = [{ name: 'Why Visit', path: '/why-visit' }];

export const metadata: Metadata = pageMetadata({
  title: `Why Visit | ${SITE_NAME} ${event.year}`,
  description: `Visit Kenya Wood Expo in Nairobi, ${event.datesLabel}, to compare machinery, panel, laminate, timber, finish and hardware suppliers in one place.`,
  path: '/why-visit',
  og: 'visit',
});

export default function WhyVisitPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Why visit"
        title={
          <>
            Source machinery, materials and <em>partners in one hall</em>
          </>
        }
        lead="For furniture, kitchen and cabinet makers, panel producers, timber traders, architects and interior designers: meet local and international suppliers, compare options and collect samples over three days in Nairobi."
        actions={
          <>
            <ButtonLink href="/visitor-registration">Register to visit</ButtonLink>
            <ButtonLink href="/exhibitor-profile" variant="ghost" icon="none">
              What is on show
            </ButtonLink>
          </>
        }
        aside={<EventFacts onDark />}
      />
      <VisitBenefits />
      <WhatYouCanSource />
      <HowToVisit />
      <CtaBand
        title={
          <>
            See it all in <em>three days.</em>
          </>
        }
        text="Register free on this website, then plan which zones and suppliers to see. Exhibiting instead? Send a stand enquiry."
      />
    </>
  );
}
