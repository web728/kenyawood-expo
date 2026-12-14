import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Organiser } from '@/types';
import LogoPlate from './LogoPlate';

/** Organiser card: logo on the shared dark plate, then role, name, location and link. */
export default function OrganiserCard({ organiser: o, detailed }: { organiser: Organiser; detailed?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-panel border border-ink/10 bg-white">
      <LogoPlate src={o.logoReverse} alt={`${o.name} logo`} width={o.logoWidth} height={o.logoHeight} className="h-36" />
      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre-700">{o.role}</p>
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">{o.name}</h3>
        <p className="flex items-center gap-1.5 text-xs text-ink-muted">
          <MapPin aria-hidden="true" className="size-3.5" />
          {o.location}
        </p>
        {detailed && <p className="text-sm leading-relaxed text-ink-soft">{o.summary}</p>}
        {o.url && (
          <a
            href={o.url}
            target="_blank"
            rel="noopener"
            className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-ochre-700 hover:text-ochre-800"
          >
            Visit website
            <ArrowUpRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
