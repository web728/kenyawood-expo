import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph, organiserNodes } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import OrganiserNetwork from './_components/OrganiserNetwork';
import OrganiserProfiles from './_components/OrganiserProfiles';

const trail = [{ name: 'Organisers', path: '/about-organizers' }];

export const metadata: Metadata = pageMetadata({
  title: `Organisers | ${SITE_NAME}`,
  description: `${SITE_NAME} is organised by Futurex Trade Fair & Events and ETSIPL, supported by KNCCI. Meet the organisers and find the right contact.`,
  path: '/about-organizers',
});

export default function AboutOrganizersPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail), ...organiserNodes())} />
      <PageHero
        trail={trail}
        eyebrow="Organisers"
        title={
          <>
            The people <em>behind the expo</em>
          </>
        }
        lead="Kenya Wood International Expo is organised by Futurex Trade Fair & Events Pvt. Ltd. and Exhibitions & Trade Services India Pvt. Ltd. (ETSIPL), with the support of the Kenya National Chamber of Commerce and Industry."
        actions={<ButtonLink href="/contact">Contact the organisers</ButtonLink>}
      />
      <OrganiserProfiles />
      <OrganiserNetwork />
      <CtaBand />
    </>
  );
}
