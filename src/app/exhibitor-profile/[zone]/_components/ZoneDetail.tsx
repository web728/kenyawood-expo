import RevealOnScroll from '@/components/motion/RevealOnScroll';
import ButtonLink from '@/components/ui/ButtonLink';
import CheckList from '@/components/ui/CheckList';
import LinkArrow from '@/components/ui/LinkArrow';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import type { Zone } from '@/types';

export default function ZoneDetail({ zone }: { zone: Zone }) {
  return (
    <Section labelledBy="products-title">
      <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <RevealOnScroll className="space-y-6">
          <Heading id="products-title" size="md">
            What exhibitors show <em>in this zone</em>
          </Heading>
          <p className="text-sm text-ink-muted">
            {zone.products.length} categories from the official 2027 exhibitor profile.
          </p>
          <ul className="grid gap-x-6 gap-y-0 sm:grid-cols-2">
            {zone.products.map((p) => (
              <li key={p} className="flex gap-3 border-b border-ink/10 py-3 text-sm text-ink sm:text-base">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ochre-600" />
                {p}
              </li>
            ))}
          </ul>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1} className="space-y-5 self-start rounded-panel bg-sand-100 p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-lg font-semibold text-ink">Who sources from this zone</h2>
          <p className="text-sm text-ink-soft">Visitor groups from the brochure most likely to buy these products:</p>
          <CheckList items={zone.buyers} columns={1} />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/10 pt-5">
            <ButtonLink href={`/exhibitor-registration?zone=${zone.slug}`}>Book a stand</ButtonLink>
            <LinkArrow href="/downloads/event-brochure">Brochure</LinkArrow>
          </div>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
