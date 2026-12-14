import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import EventFacts from '@/components/ui/EventFacts';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import ExhibitBenefits from './_components/ExhibitBenefits';
import HowToBook from './_components/HowToBook';
import MarketContext from './_components/MarketContext';
import WhoYouMeet from './_components/WhoYouMeet';

const trail = [{ name: 'Why Exhibit', path: '/why-exhibit' }];

export const metadata: Metadata = pageMetadata({
  title: `Why Exhibit | ${SITE_NAME} ${event.year}`,
  description: `Exhibit at ${SITE_NAME} to meet furniture, panel and timber buyers in Nairobi, ${event.datesLabel}. See the benefits and how to book a stand.`,
  path: '/why-exhibit',
  og: 'exhibit',
});

export default function WhyExhibitPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Why exhibit"
        title={
          <>
            Meet the buyers who <em>shape the market</em>
          </>
        }
        lead="Kenya Wood International Expo brings furniture makers, panel producers, timber traders, procurement managers and specifiers to one hall in Nairobi. A stand puts your machinery, materials or fittings in front of them."
        actions={
          <>
            <ButtonLink href="/exhibitor-registration">Book a stand</ButtonLink>
            <ButtonLink href="/downloads/event-brochure" variant="ghost" icon="download">
              Brochure
            </ButtonLink>
          </>
        }
        aside={<EventFacts onDark />}
      />
      <ExhibitBenefits />
      <WhoYouMeet />
      <MarketContext />
      <HowToBook />
      <CtaBand />
    </>
  );
}
