import { ArrowUpRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { industryFacts, industrySource } from '@/data/content';

/**
 * Sourced industry figures. Each value is shown with its source and data year;
 * nothing here is an expo statistic.
 */
export default function IndustryFacts() {
  return (
    <figure className="space-y-6">
      <StaggerContainer as="dl" className="grid gap-px overflow-hidden rounded-panel border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {industryFacts.map((f) => (
          <StaggerItem key={f.label} className="flex flex-col gap-3 bg-white p-6 sm:p-7">
            <dt className="order-2 text-sm leading-relaxed text-ink-soft">{f.label}</dt>
            <dd className="order-1 font-display text-[clamp(2rem,3.4vw,2.6rem)] font-semibold leading-none tracking-tight text-ink">
              {f.value}
            </dd>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <figcaption className="text-xs leading-relaxed text-ink-muted">
        Source:{' '}
        <a
          href={industrySource.url}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 font-medium text-ink-soft underline decoration-ink/25 underline-offset-2 hover:decoration-ink"
        >
          {industrySource.label}
          <ArrowUpRight aria-hidden="true" className="size-3" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        . Figures describe the market in 2013 and are shown for context; they are not expo statistics.
      </figcaption>
    </figure>
  );
}
