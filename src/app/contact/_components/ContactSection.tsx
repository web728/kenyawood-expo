import { MapPin, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import ContactCards from '@/components/ui/ContactCards';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import { event, waHref } from '@/config/site';

export default function ContactSection() {
  return (
    <>
      <Section labelledBy="team-contacts">
        <Container className="space-y-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Heading id="team-contacts" size="md">
              Contact the <em>organising team</em>
            </Heading>
            <div className="flex flex-wrap gap-3">
              <a
                href={waHref()}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-ui bg-[#1f7a4d] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#186640]"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={event.venue.mapsUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-ui border border-ink/20 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink/45"
              >
                <MapPin aria-hidden="true" className="size-4" />
                Venue map
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <ContactCards />
        </Container>
      </Section>
      <Section tone="sand">
        <Container className="mx-auto max-w-3xl">
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}
