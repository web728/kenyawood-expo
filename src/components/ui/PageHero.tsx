import type { ReactNode } from 'react';
import TreeRings from '@/components/brand/TreeRings';
import FadeIn from '@/components/motion/FadeIn';
import Breadcrumbs, { type Crumb } from '@/components/navigation/Breadcrumbs';
import Container from './Container';
import Eyebrow from './Eyebrow';
import Heading from './Heading';

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  trail: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
}

/** Inner-page hero: charcoal band with the brochure tree-ring motif, breadcrumbs and a single H1. */
export default function PageHero({ eyebrow, title, lead, trail, actions, aside }: Props) {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 text-sand-100">
      <TreeRings className="absolute -right-40 -top-24 w-[34rem] opacity-[0.16] sm:-right-24 md:w-[44rem]" />
      <Container className="relative grid gap-10 pb-14 pt-10 md:pb-20 md:pt-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <FadeIn className="space-y-6">
          <Breadcrumbs trail={trail} onDark />
          <div className="space-y-4">
            <Eyebrow onDark>{eyebrow}</Eyebrow>
            <Heading as="h1" size="display" onDark className="max-w-3xl">
              {title}
            </Heading>
          </div>
          <p className="max-w-2xl text-base text-sand-300 sm:text-lg">{lead}</p>
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </FadeIn>
        {aside && <FadeIn delay={0.15}>{aside}</FadeIn>}
      </Container>
    </section>
  );
}
