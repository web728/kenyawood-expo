import { Building2, CalendarDays, MapPin, Users } from 'lucide-react';
import { event, organisers } from '@/config/site';
import { cn } from '@/lib/utils/cn';

/**
 * Answer-first fact list (what / when / where / who). Rendered as real text so
 * search and answer engines can quote it, and reused wherever a summary helps.
 */
export default function EventFacts({ onDark, className }: { onDark?: boolean; className?: string }) {
  const facts = [
    { icon: CalendarDays, term: 'Dates', detail: `${event.datesLabel} (${event.weekdays})` },
    { icon: MapPin, term: 'Venue', detail: event.venue.full },
    { icon: Building2, term: 'Held alongside', detail: event.coLocated.name },
    { icon: Users, term: 'Organisers', detail: `${organisers.map((o) => o.short).join(' and ')}, supported by KNCCI` },
  ];
  return (
    <dl
      className={cn(
        'divide-y rounded-panel border',
        onDark ? 'divide-sand-50/10 border-sand-50/12 bg-charcoal-800/60' : 'divide-ink/10 border-ink/10 bg-white',
        className,
      )}
    >
      {facts.map(({ icon: Icon, term, detail }) => (
        <div key={term} className="flex gap-4 px-5 py-4">
          <Icon aria-hidden="true" className={cn('mt-0.5 size-5 shrink-0', onDark ? 'text-ochre-400' : 'text-ochre-700')} />
          <div>
            <dt className={cn('text-xs font-semibold uppercase tracking-[0.14em]', onDark ? 'text-sand-400' : 'text-ink-muted')}>
              {term}
            </dt>
            <dd className={cn('mt-0.5 text-sm font-medium', onDark ? 'text-sand-50' : 'text-ink')}>{detail}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
