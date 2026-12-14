import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { cn } from '@/lib/utils/cn';

export interface Step {
  title: string;
  text: string;
}

/** Numbered process steps joined by a rule (used for "how to book" and "how to register"). */
export default function StepList({ steps, onDark }: { steps: Step[]; onDark?: boolean }) {
  return (
    <StaggerContainer as="ol" className="grid gap-8 md:grid-cols-3 md:gap-6">
      {steps.map((s, i) => (
        <StaggerItem as="li" key={s.title} className="relative space-y-3">
          <div className="flex items-center gap-4">
            <span
              className={cn(
                'inline-flex size-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold',
                onDark ? 'bg-ochre-500 text-charcoal-950' : 'bg-charcoal-900 text-sand-50',
              )}
            >
              {i + 1}
            </span>
            <span aria-hidden="true" className={cn('h-px flex-1', onDark ? 'bg-sand-50/15' : 'bg-ink/15', i === steps.length - 1 && 'md:invisible')} />
          </div>
          <h3 className={cn('font-display text-lg font-semibold', onDark ? 'text-sand-50' : 'text-ink')}>{s.title}</h3>
          <p className={cn('text-sm leading-relaxed', onDark ? 'text-sand-300' : 'text-ink-soft')}>{s.text}</p>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
