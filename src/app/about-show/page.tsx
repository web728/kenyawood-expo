import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import EventFacts from '@/components/ui/EventFacts';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, eventNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import Objectives from './_components/Objectives';
import ShowOverview from './_components/ShowOverview';
import ZonesAtAGlance from './_components/ZonesAtAGlance';

const trail = [{ name: 'About the Expo', path: '/about-show' }];

export const metadata: Metadata = pageMetadata({
  title: `About the Expo | ${SITE_NAME} ${event.year}`,
  description: `What ${SITE_NAME} is, who it is for, who organises it and what is on show at the Sarit Expo Centre, Nairobi, ${event.datesLabel}.`,
  path: '/about-show',
});

export default function AboutShowPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail), eventNode())} />
      <PageHero
        trail={trail}
        eyebrow="About the expo"
        title={
          <>
            A trade platform for <em>Kenya’s wood industry</em>
          </>
        }
        lead={`Three days in Nairobi where the wood, woodworking and furniture supply chain meets: machinery and materials suppliers on one side, the manufacturers, traders and specifiers who buy from them on the other.`}
        actions={
          <>
            <ButtonLink href="/exhibitor-registration">Book a stand</ButtonLink>
            <ButtonLink href="/visitor-registration" variant="ghost" icon="none">
              Register to visit
            </ButtonLink>
          </>
        }
        aside={<EventFacts onDark />}
      />
      <ShowOverview />
      <Objectives />
      <ZonesAtAGlance />
      <CtaBand />
    </>
  );
}
