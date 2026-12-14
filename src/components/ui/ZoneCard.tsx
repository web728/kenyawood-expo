import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { photo } from '@/lib/images';
import { cn } from '@/lib/utils/cn';
import type { Zone } from '@/types';

/** Linked card for one exhibition zone (used on the homepage and the exhibitor profile). */
export default function ZoneCard({ zone, onDark, index }: { zone: Zone; onDark?: boolean; index: number }) {
  const img = photo(zone.image);
  const Icon = zone.icon;
  return (
    <Link
      href={`/exhibitor-profile/${zone.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-panel border transition-colors duration-300',
        onDark
          ? 'border-sand-50/10 bg-charcoal-800/60 hover:border-ochre-500/50'
          : 'border-ink/10 bg-white hover:border-ochre-600/40',
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-charcoal-800">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          placeholder="blur"
          blurDataURL={img.blurDataURL}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover opacity-90 transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 inline-flex size-10 items-center justify-center rounded-ui bg-charcoal-950/80 text-ochre-400">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="absolute right-4 top-4 font-display text-sm font-semibold tabular-nums text-sand-50/90">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className={cn('font-display text-lg font-semibold leading-snug', onDark ? 'text-sand-50' : 'text-ink')}>{zone.title}</h3>
        <p className={cn('line-clamp-3 text-sm leading-relaxed', onDark ? 'text-sand-300' : 'text-ink-soft')}>{zone.intro}</p>
        <p
          className={cn(
            'mt-auto flex items-center justify-between pt-4 text-sm font-semibold',
            onDark ? 'text-ochre-400' : 'text-ochre-700',
          )}
        >
          {zone.products.length} product categories
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </p>
      </div>
    </Link>
  );
}
