import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { zones } from '@/data/zones';

export default function ZonesAtAGlance() {
  return (
    <Section labelledBy="glance-title">
      <Container className="space-y-10">
        <SectionHeading
          id="glance-title"
          eyebrow="What is on show"
          title={
            <>
              Six product zones, <em>one trade floor</em>
            </>
          }
        />
        <StaggerContainer as="ul" className="grid gap-x-10 border-t border-ink/10 md:grid-cols-2">
          {zones.map((z) => {
            const Icon = z.icon;
            return (
              <StaggerItem as="li" key={z.slug} className="border-b border-ink/10">
                <Link href={`/exhibitor-profile/${z.slug}`} className="group flex items-center gap-5 py-5">
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-ochre-700" />
                  <span className="flex-1">
                    <span className="block font-display text-base font-semibold text-ink group-hover:text-ochre-700">{z.title}</span>
                    <span className="block text-sm text-ink-muted">{z.products.slice(0, 3).join(', ')} and more</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 text-ink-muted transition-transform duration-300 ease-premium group-hover:translate-x-1 group-hover:text-ochre-700" />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
