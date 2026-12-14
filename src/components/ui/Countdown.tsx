'use client';

import { useCountdown } from '@/hooks/useCountdown';
import { cn } from '@/lib/utils/cn';

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
] as const;

/**
 * Countdown to opening day. Renders fixed-width placeholders on the server so
 * there is no layout shift when the client values arrive.
 */
export default function Countdown({ target, onDark }: { target: string; onDark?: boolean }) {
  const parts = useCountdown(target);
  if (parts?.done) {
    return (
      <p className={cn('font-display text-xl font-semibold', onDark ? 'text-sand-50' : 'text-ink')}>
        The show is open.
      </p>
    );
  }
  return (
    <div role="timer" aria-label="Time remaining until the expo opens" className="grid grid-cols-4 gap-2 sm:gap-3">
      {UNITS.map(({ key, label }) => (
        <div
          key={key}
          className={cn(
            'flex flex-col items-center rounded-ui border px-1 py-3 sm:py-4',
            onDark ? 'border-sand-50/12 bg-sand-50/[0.04]' : 'border-ink/10 bg-white',
          )}
        >
          <span
            aria-hidden={key === 'seconds' ? true : undefined}
            className={cn(
              'font-display text-[clamp(1.5rem,4vw,2.35rem)] font-semibold leading-none tabular-nums',
              onDark ? 'text-sand-50' : 'text-ink',
            )}
          >
            {parts ? String(parts[key]).padStart(2, '0') : '--'}
          </span>
          <span
            className={cn(
              'mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em]',
              onDark ? 'text-sand-400' : 'text-ink-muted',
            )}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
