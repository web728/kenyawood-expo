import { Check } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface Props {
  items: string[];
  columns?: 1 | 2 | 3;
  onDark?: boolean;
  className?: string;
}

export default function CheckList({ items, columns = 2, onDark, className }: Props) {
  return (
    <ul
      className={cn(
        'grid gap-x-8 gap-y-3 text-sm',
        columns === 2 && 'sm:grid-cols-2',
        columns === 3 && 'sm:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className={cn('flex gap-3', onDark ? 'text-sand-200' : 'text-ink-soft')}>
          <Check aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0', onDark ? 'text-ochre-400' : 'text-acacia-600')} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
