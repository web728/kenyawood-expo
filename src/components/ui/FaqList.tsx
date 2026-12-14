import { Plus } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import type { Faq } from '@/types';

/**
 * Accessible accordion built on native <details>, so answers are in the HTML,
 * work without JavaScript and can be read by search and answer engines.
 */
export default function FaqList({ items, className, openFirst }: { items: Faq[]; className?: string; openFirst?: boolean }) {
  return (
    <div className={cn('divide-y divide-ink/10 border-y border-ink/10', className)}>
      {items.map((f, i) => (
        <details key={f.q} className="group" open={openFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">{f.q}</h3>
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-transform duration-300 ease-premium group-open:rotate-45 group-open:border-ochre-600 group-open:text-ochre-700"
            >
              <Plus className="size-4" />
            </span>
          </summary>
          <div className="max-w-3xl pb-6 pr-12 text-sm leading-relaxed text-ink-soft sm:text-base">
            <p>{f.a}</p>
            {f.link && (
              <Link
                href={f.link.href}
                className="mt-3 inline-block text-sm font-semibold text-ochre-700 underline decoration-ochre-300 underline-offset-4 hover:decoration-ochre-700"
              >
                {f.link.label}
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
