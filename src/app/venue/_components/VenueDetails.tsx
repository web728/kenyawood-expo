import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import { event } from '@/config/site';

export default function VenueDetails() {
  const rows = [
    { icon: MapPin, term: 'Venue', detail: `${event.venue.name}, ${event.venue.area}, ${event.venue.city}, ${event.venue.country}` },
    { icon: CalendarDays, term: 'Dates', detail: `${event.datesLabel} (${event.weekdays})` },
    { icon: Clock, term: 'Opening hours', detail: event.hoursLabel },
  ];
  return (
    <Section labelledBy="venue-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <RevealOnScroll className="space-y-6">
          <Heading id="venue-title" size="md">
            Where is Kenya Wood <em>International Expo?</em>
          </Heading>
          <p className="leading-relaxed text-ink-soft">
            The expo is held at the {event.venue.name} in {event.venue.area}, {event.venue.city}. The same venue hosts{' '}
            {event.coLocated.name} on the same dates, and hosted the 2026 edition of Kenya Wood.
          </p>
          <dl className="divide-y divide-ink/10 rounded-panel border border-ink/10 bg-white">
            {rows.map(({ icon: Icon, term, detail }) => (
              <div key={term} className="flex gap-4 px-5 py-4">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ochre-700" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{term}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">{detail}</dd>
                </div>
              </div>
            ))}
          </dl>
          <a
            href={event.venue.mapsUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-700 hover:text-ochre-800"
          >
            <Navigation aria-hidden="true" className="size-4" />
            Get directions in Google Maps
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <div className="pt-2">
            <ButtonLink href="/visitor-registration">Register to visit</ButtonLink>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1} className="relative min-h-[22rem] overflow-hidden rounded-panel border border-ink/10 bg-sand-200 lg:min-h-full">
          <iframe
            src={event.venue.embedUrl}
            title={`Map showing the ${event.venue.name}, ${event.venue.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
