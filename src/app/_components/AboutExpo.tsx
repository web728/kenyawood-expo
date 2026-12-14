import Image from 'next/image';
import ImageReveal from '@/components/motion/ImageReveal';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import CheckList from '@/components/ui/CheckList';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { event, SITE_NAME } from '@/config/site';
import { objectives } from '@/data/content';
import { photo } from '@/lib/images';

export default function AboutExpo() {
  const a = photo('kenya-wood-expo-inaugural-ceremony-stage');
  const b = photo('green-resources-timber-solutions-stand');
  return (
    <Section labelledBy="about-title">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <ImageReveal className="relative aspect-[4/3] rounded-panel bg-sand-200">
            <Image
              src={a.src}
              alt={a.alt}
              fill
              placeholder="blur"
              blurDataURL={a.blurDataURL}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <ImageReveal
            delay={0.2}
            className="absolute -bottom-10 right-4 hidden aspect-[3/2] w-[46%] rounded-ui bg-sand-200 ring-8 ring-sand-50 sm:block"
          >
            <Image
              src={b.src}
              alt={b.alt}
              fill
              placeholder="blur"
              blurDataURL={b.blurDataURL}
              sizes="260px"
              className="object-cover"
            />
          </ImageReveal>
        </div>

        <RevealOnScroll className="order-1 space-y-6 lg:order-2">
          <SectionHeading
            id="about-title"
            eyebrow="About the expo"
            title={
              <>
                Where Kenya’s wood and furniture <em>supply chain meets</em>
              </>
            }
          />
          <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
            {SITE_NAME} is a three-day business-to-business exhibition for the wood, woodworking and furniture
            industries, held at the {event.venue.name} in Nairobi. It connects manufacturers and suppliers from Kenya
            and abroad with the furniture makers, panel producers, timber traders, architects and interior specialists
            who buy from them.
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            The {event.year} show is the {event.edition} edition. It is organised by Futurex Trade Fair & Events and
            ETSIPL with the support of the Kenya National Chamber of Commerce and Industry, and runs alongside{' '}
            {event.coLocated.name}.
          </p>
          <div className="space-y-3 pt-2">
            <h3 className="font-display text-base font-semibold text-ink">What the expo sets out to do</h3>
            <CheckList items={objectives} columns={1} />
          </div>
          <LinkArrow href="/about-show">More about the expo</LinkArrow>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
