import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

export interface Crumb {
  name: string;
  path: string;
}

/** Visible breadcrumb trail (the matching BreadcrumbList JSON-LD is rendered by each page). */
export default function Breadcrumbs({ trail, onDark }: { trail: Crumb[]; onDark?: boolean }) {
  const all = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn('flex flex-wrap items-center gap-1 text-xs', onDark ? 'text-sand-400' : 'text-ink-muted')}>
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={onDark ? 'text-sand-200' : 'text-ink'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className={cn('transition-colors', onDark ? 'hover:text-ochre-400' : 'hover:text-ochre-700')}>
                    {c.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
