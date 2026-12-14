import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import { SITE_NAME } from '@/config/site';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import ContactSection from './_components/ContactSection';

const trail = [{ name: 'Contact', path: '/contact' }];

export const metadata: Metadata = pageMetadata({
  title: `Contact the Organisers | ${SITE_NAME}`,
  description: `Contact the ${SITE_NAME} team about exhibiting, stand bookings, visiting or sponsorship. Phone, email and WhatsApp contacts in India and China.`,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Contact"
        title={
          <>
            Talk to the <em>Kenya Wood team</em>
          </>
        }
        lead="For stand bookings, sponsorship, visiting or media, call, email or message the organisers directly, or use the form below."
      />
      <ContactSection />
    </>
  );
}
