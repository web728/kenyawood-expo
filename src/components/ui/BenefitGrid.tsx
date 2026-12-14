import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { cn } from '@/lib/utils/cn';
import type { Benefit } from '@/types';

/** Numbered benefit grid with Lucide icons; staggers in on scroll. */
export default function BenefitGrid({ items, onDark }: { items: Benefit[]; onDark?: boolean }) {
  return (
    <StaggerContainer as="ol" className="grid gap-px overflow-hidden rounded-panel border border-current/10 bg-current/10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, text }, i) => (
        <StaggerItem
          as="li"
          key={title}
          className={cn('flex flex-col gap-4 p-6 sm:p-7', onDark ? 'bg-charcoal-900' : 'bg-sand-50')}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                'inline-flex size-11 items-center justify-center rounded-ui',
                onDark ? 'bg-ochre-500/12 text-ochre-400' : 'bg-ochre-500/12 text-ochre-700',
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <span className={cn('font-display text-sm tabular-nums', onDark ? 'text-sand-400' : 'text-ink-muted')}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className={cn('font-display text-lg font-semibold leading-snug', onDark ? 'text-sand-50' : 'text-ink')}>{title}</h3>
          <p className={cn('text-sm leading-relaxed', onDark ? 'text-sand-300' : 'text-ink-soft')}>{text}</p>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
