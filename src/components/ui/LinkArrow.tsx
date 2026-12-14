import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface Props {
  href: string;
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}

/** Text link with an underline that grows on hover and a nudging arrow. */
export default function LinkArrow({ href, children, onDark, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 text-sm font-semibold',
        onDark ? 'text-sand-50' : 'text-ink',
        className,
      )}
    >
      <span
        className={cn(
          'bg-[length:100%_1px] bg-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-premium group-hover:bg-[length:0%_1px]',
          onDark ? 'bg-linear-to-r from-ochre-400 to-ochre-400' : 'bg-linear-to-r from-ochre-600 to-ochre-600',
        )}
      >
        {children}
      </span>
      <ArrowRight
        aria-hidden="true"
        className={cn('size-4 transition-transform duration-300 ease-premium group-hover:translate-x-1', onDark ? 'text-ochre-400' : 'text-ochre-700')}
      />
    </Link>
  );
}
