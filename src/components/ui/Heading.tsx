import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

type Size = 'display' | 'lg' | 'md' | 'sm';

const sizes: Record<Size, string> = {
  display: 'text-[clamp(2.25rem,5vw,4rem)] leading-[1.04]',
  lg: 'text-[clamp(1.75rem,3.2vw,2.65rem)] leading-[1.1]',
  md: 'text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.2]',
  sm: 'text-lg leading-snug sm:text-xl',
};

interface Props {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  size?: Size;
  onDark?: boolean;
  id?: string;
  className?: string;
}

/**
 * Display typography. Wrap a phrase in <em> for the company's italic serif
 * accent, coloured in KenyaWood ochre.
 */
export default function Heading({ children, as: Tag = 'h2', size = 'lg', onDark, id, className }: Props) {
  return (
    <Tag
      id={id}
      className={cn(
        'font-display font-semibold tracking-[-0.02em] text-balance',
        '[&_em]:font-serif [&_em]:font-normal [&_em]:italic [&_em]:tracking-normal',
        onDark ? 'text-sand-50 [&_em]:text-ochre-400' : 'text-ink [&_em]:text-ochre-700',
        sizes[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
