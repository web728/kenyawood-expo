import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { event, SITE_NAME } from '@/config/site';
import { faqs } from '@/data/faqs';
import { breadcrumbNode, faqNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import FaqSection from './_components/FaqSection';

const trail = [{ name: 'FAQs', path: '/faq' }];

export const metadata: Metadata = pageMetadata({
  title: `FAQs | ${SITE_NAME} ${event.year}`,
  description: `Answers about ${SITE_NAME} ${event.year}: dates, venue, organisers, product categories, booking a stand, visitor registration and the brochure.`,
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail), faqNode(faqs))} />
      <PageHero
        trail={trail}
        eyebrow="FAQs"
        title={
          <>
            Frequently asked <em>questions</em>
          </>
        }
        lead={`Short answers about ${SITE_NAME} ${event.year}: when and where it is, who organises it, what is on show and how to take part.`}
      />
      <FaqSection />
      <CtaBand />
    </>
  );
}
