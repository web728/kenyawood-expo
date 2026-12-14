import Link from 'next/link';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import { zones } from '@/data/zones';

/**
 * Every exhibitor category from the official profile, grouped by zone. Kept as
 * real text (not images) so buyers and search engines can find each product.
 */
export default function ZoneDirectory() {
  return (
    <Section labelledBy="directory-title">
      <Container className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="Zones" className="lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:self-start">
          <h2 id="directory-title" className="font-display text-xl font-semibold text-ink">
            Product categories
          </h2>
          <ol className="mt-5 space-y-1 text-sm">
            {zones.map((z, i) => (
              <li key={z.slug}>
                <Link href={`#${z.slug}`} className="flex gap-3 rounded-ui px-3 py-2 text-ink-soft transition-colors hover:bg-sand-100 hover:text-ink">
                  <span className="font-display tabular-nums text-ochre-700">{String(i + 1).padStart(2, '0')}</span>
                  {z.short}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-6">
          {zones.map((z, i) => {
            const Icon = z.icon;
            return (
              <RevealOnScroll as="article" key={z.slug} className="rounded-panel border border-ink/10 bg-white p-6 sm:p-9">
                <div id={z.slug} className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-ui bg-ochre-500/12 text-ochre-700">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-semibold tabular-nums text-ink-muted">Zone {String(i + 1).padStart(2, '0')}</p>
                      <h3 className="font-display text-xl font-semibold text-ink">{z.title}</h3>
                    </div>
                  </div>
                  <p className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-ink-soft">
                    {z.products.length} categories
                  </p>
                </div>
                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft sm:text-base">{z.intro}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-ink sm:grid-cols-2 lg:grid-cols-3">
                  {z.products.map((p) => (
                    <li key={p} className="flex gap-2.5 border-b border-ink/[0.06] pb-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ochre-600" />
                      {p}
                    </li>
                  ))}
                </ul>
                <LinkArrow href={`/exhibitor-profile/${z.slug}`} className="mt-6">
                  {z.title}: who buys and how to exhibit
                </LinkArrow>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
