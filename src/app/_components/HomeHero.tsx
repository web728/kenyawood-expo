import { Building2, CalendarDays, CalendarPlus, Download, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import TreeRings from '@/components/brand/TreeRings';
import FadeIn from '@/components/motion/FadeIn';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Countdown from '@/components/ui/Countdown';
import Eyebrow from '@/components/ui/Eyebrow';
import Heading from '@/components/ui/Heading';
import { event } from '@/config/site';
import { photo } from '@/lib/images';

export default function HomeHero() {
  const hero = photo('kenya-wood-expo-opening-session-audience');
  const facts = [
    { icon: CalendarDays, label: 'Dates', value: `${event.datesLabel}`, sub: event.weekdays },
    { icon: MapPin, label: 'Venue', value: event.venue.name, sub: `${event.venue.area}, ${event.venue.city}` },
    { icon: Building2, label: 'Held alongside', value: 'Kenya Buildcon International Expo', sub: 'Same venue, same dates' },
  ];

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-charcoal-900 text-sand-100">
      <TreeRings priority className="absolute -right-64 -top-48 w-[56rem] opacity-[0.2] lg:-right-40" />
      <Container className="relative grid gap-12 pb-14 pt-12 md:pt-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-20">
        <FadeIn className="space-y-7">
          <Eyebrow onDark>
            {event.edition} edition · {event.datesShort} · Nairobi
          </Eyebrow>
          <Heading as="h1" id="hero-title" size="display" onDark>
            Kenya Wood International Expo <em>{event.year}</em>
          </Heading>
          <p className="max-w-xl text-lg leading-relaxed text-sand-300 sm:text-xl">
            The trade exhibition for wood, woodworking machinery and furniture production in Kenya. Suppliers of
            machinery, panels, timber, finishes and fittings meet the manufacturers, traders and specifiers who buy them.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/exhibitor-registration">Book a stand</ButtonLink>
            <ButtonLink href="/visitor-registration" variant="ghost" icon="none">
              Register to visit
            </ButtonLink>
          </div>
          <Link
            href="/downloads/event-brochure"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-400 transition-colors hover:text-ochre-300"
          >
            <Download aria-hidden="true" className="size-4" />
            Download the {event.year} brochure
          </Link>
        </FadeIn>

        <FadeIn delay={0.15} className="relative">
          <figure className="relative">
            <div className="relative aspect-[3/2] overflow-hidden rounded-panel bg-charcoal-800 ring-1 ring-sand-50/10">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                placeholder="blur"
                blurDataURL={hero.blurDataURL}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-sand-400">{hero.caption}, previous edition</figcaption>
          </figure>
          <div className="mt-6 rounded-panel border border-sand-50/10 bg-charcoal-950/70 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sand-400">
                Opens in <span className="sr-only">(countdown to {event.datesLabel})</span>
              </p>
              <a
                href="/calendar.ics"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ochre-400 hover:text-ochre-300"
              >
                <CalendarPlus aria-hidden="true" className="size-3.5" />
                Add to calendar
              </a>
            </div>
            <Countdown target={event.countdownTarget} onDark />
          </div>
        </FadeIn>
      </Container>

      <div className="relative border-t border-sand-50/10 bg-charcoal-950/40">
        <Container>
          <dl className="grid divide-y divide-sand-50/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {facts.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="flex gap-4 py-5 sm:px-6 sm:first:pl-0">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-ochre-400" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-sand-400">{label}</dt>
                  <dd className="mt-1 font-display text-base font-semibold text-sand-50">{value}</dd>
                  <dd className="text-sm text-sand-400">{sub}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
