import { Download } from 'lucide-react';
import Link from 'next/link';
import TreeRings from '@/components/brand/TreeRings';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import { event } from '@/config/site';
import ButtonLink from './ButtonLink';
import Container from './Container';
import Eyebrow from './Eyebrow';
import Heading from './Heading';

interface Props {
  title?: React.ReactNode;
  text?: string;
}

/** Closing call to action used at the end of most pages. */
export default function CtaBand({
  title = (
    <>
      Be part of the <em>{event.edition} edition.</em>
    </>
  ),
  text = 'Tell the organisers what you want to show or source, and the team will come back with stand options, availability and visitor information.',
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-charcoal-950 text-sand-100">
      {/* Faded towards the bottom so the artwork never ends in a hard edge against the footer. */}
      <TreeRings className="absolute -bottom-56 -left-40 w-[40rem] opacity-[0.14] [mask-image:linear-gradient(to_bottom,#000_20%,transparent_62%)] md:-left-24" />
      <Container className="relative py-section">
        <RevealOnScroll className="mx-auto max-w-3xl space-y-6 text-center">
          <Eyebrow onDark className="justify-center">
            {event.edition} edition · {event.datesLabel}
          </Eyebrow>
          <Heading id="cta-title" size="display" onDark>
            {title}
          </Heading>
          <p className="mx-auto max-w-xl text-base text-sand-300 sm:text-lg">{text}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <ButtonLink href="/exhibitor-registration">Book a stand</ButtonLink>
            <ButtonLink href="/visitor-registration" variant="ghost" icon="none">
              Register to visit
            </ButtonLink>
          </div>
          <Link
            href="/downloads/event-brochure"
            className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-ochre-400 transition-colors hover:text-ochre-300"
          >
            <Download aria-hidden="true" className="size-4" />
            Download the {event.year} brochure
          </Link>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
