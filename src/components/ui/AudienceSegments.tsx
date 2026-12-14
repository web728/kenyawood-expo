import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { visitorSegments } from '@/data/content';
import { cn } from '@/lib/utils/cn';

/** The brochure visitor profile, grouped into four segments. */
export default function AudienceSegments({ onDark }: { onDark?: boolean }) {
  return (
    <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {visitorSegments.map((seg) => (
        <StaggerItem
          key={seg.title}
          as="article"
          className={cn(
            'rounded-panel border p-6',
            onDark ? 'border-sand-50/10 bg-charcoal-800/60' : 'border-ink/10 bg-white',
          )}
        >
          <h3 className={cn('font-display text-lg font-semibold', onDark ? 'text-sand-50' : 'text-ink')}>{seg.title}</h3>
          <ul className={cn('mt-4 space-y-2 text-sm', onDark ? 'text-sand-300' : 'text-ink-soft')}>
            {seg.items.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className={cn('mt-2 size-1.5 shrink-0 rounded-full', onDark ? 'bg-ochre-400' : 'bg-ochre-600')} />
                {item}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
