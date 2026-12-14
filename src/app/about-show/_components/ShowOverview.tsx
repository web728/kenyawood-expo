import Image from 'next/image';
import ImageReveal from '@/components/motion/ImageReveal';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import { event, SITE_NAME } from '@/config/site';
import { photo } from '@/lib/images';

export default function ShowOverview() {
  const img = photo('kenya-wood-expo-inaugural-ceremony-dignitaries');
  const floor = [photo('exhibition-hall-aisle-visitors'), photo('one-to-one-business-meeting')];
  return (
    <Section labelledBy="overview-title">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <RevealOnScroll className="space-y-6">
          <Heading id="overview-title">
            What is <em>{SITE_NAME}?</em>
          </Heading>
          <p className="text-lg leading-relaxed text-ink">
            {SITE_NAME} is a trade exhibition in Nairobi for companies that make, supply and use wood, woodworking
            machinery and furniture production materials. It runs for three days, from {event.datesLabel}, at the{' '}
            {event.venue.full}.
          </p>
          <p className="leading-relaxed text-ink-soft">
            Exhibitors include manufacturers, distributors and importers of machinery, CNC equipment, tools, panels,
            plywood, laminates, veneer, timber, adhesives, coatings, furniture fittings and finished wood products.
            Visitors are the businesses that buy and specify them: furniture, kitchen and cabinet makers, panel and
            laminate producers, saw millers, timber merchants, procurement teams, architects, builders and interior
            designers.
          </p>
          <p className="leading-relaxed text-ink-soft">
            The expo is organised by Futurex Trade Fair & Events and Exhibitions & Trade Services India (ETSIPL), and
            supported by the Kenya National Chamber of Commerce and Industry. It is held alongside {event.coLocated.name},
            so wood, building-material and construction buyers are in the same venue on the same days.
          </p>
          <div className="rounded-panel border border-ink/10 bg-sand-100 p-5 text-sm leading-relaxed text-ink-soft">
            <p className="font-semibold text-ink">The previous edition</p>
            <p className="mt-1">
              The 2026 edition took place from {event.previousEdition.dates} at the {event.previousEdition.venue},
              alongside {event.previousEdition.coLocated}, with free entry for visitors (
              <a
                href={event.previousEdition.source.url}
                target="_blank"
                rel="noopener"
                className="underline decoration-ink/25 underline-offset-2 hover:decoration-ink"
              >
                {event.previousEdition.source.label}
              </a>
              ).
            </p>
          </div>
        </RevealOnScroll>
        {/* Sticky on large screens so the photos stay beside the longer text column. */}
        <div className="space-y-3 self-start lg:sticky lg:top-28">
          <ImageReveal className="relative aspect-[1067/425] rounded-panel bg-sand-200">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              placeholder="blur"
              blurDataURL={img.blurDataURL}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <p className="text-xs text-ink-muted">{img.caption}, previous edition.</p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {floor.map((p) => (
              <figure key={p.src} className="space-y-2">
                <ImageReveal className="relative aspect-[4/3] rounded-ui bg-sand-200">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={p.blurDataURL}
                    sizes="(min-width: 1024px) 265px, 50vw"
                    className="object-cover"
                  />
                </ImageReveal>
                <figcaption className="text-xs text-ink-muted">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
