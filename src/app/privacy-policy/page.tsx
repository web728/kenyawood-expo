import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import { SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import PolicyBody from './_components/PolicyBody';

const trail = [{ name: 'Privacy Policy', path: '/privacy-policy' }];
const UPDATED = '7 December 2026';

export const metadata: Metadata = pageMetadata({
  title: `Privacy Policy | ${SITE_NAME}`,
  description: `How ${SITE_NAME} collects, uses and protects the personal information you submit through this website's enquiry and registration forms.`,
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Legal"
        title="Privacy policy"
        lead={`How we handle the information you share with us through this website. Last updated ${UPDATED}.`}
      />
      <PolicyBody />
    </>
  );
}
