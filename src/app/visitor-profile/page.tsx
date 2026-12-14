import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import InterestMatrix from './_components/InterestMatrix';
import VisitorGroups from './_components/VisitorGroups';

const trail = [{ name: 'Visitor Profile', path: '/visitor-profile' }];

export const metadata: Metadata = pageMetadata({
  title: `Visitor Profile | ${SITE_NAME} ${event.year}`,
  description: `Who visits Kenya Wood Expo: furniture and cabinet makers, panel producers, saw millers, timber importers, buyers, architects and interior designers.`,
  path: '/visitor-profile',
  og: 'visit',
});

export default function VisitorProfilePage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Visitor profile"
        title={
          <>
            The buyers and specifiers <em>who attend</em>
          </>
        }
        lead="Kenya Wood International Expo is a trade show. It is aimed at the manufacturers, traders, specifiers and institutions that make, buy, sell or regulate wood and furniture products."
        actions={
          <>
            <ButtonLink href="/visitor-registration">Register to visit</ButtonLink>
            <ButtonLink href="/exhibitor-registration" variant="ghost" icon="none">
              Exhibit to reach them
            </ButtonLink>
          </>
        }
      />
      <VisitorGroups />
      <InterestMatrix />
      <CtaBand />
    </>
  );
}
