'use client';

import { Expand } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { EASE } from '@/components/motion/variants';
import { buttonBase, buttonStyles } from '@/components/ui/ButtonLink';
import { cn } from '@/lib/utils/cn';
import type { GalleryCategory, ManifestImage } from '@/types';
import Lightbox from './Lightbox';

interface Props {
  images: ManifestImage[];
  categories: GalleryCategory[];
  pageSize?: number;
}

/**
 * Filterable photo grid with "Load more" and a lightbox. Every tile reserves
 * its space with aspect-ratio and a blur placeholder, so loading causes no CLS.
 */
export default function GalleryGrid({ images, categories, pageSize = 12 }: Props) {
  const [filter, setFilter] = useState<string>('all');
  const [visible, setVisible] = useState(pageSize);
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? images : images.filter((i) => i.category === filter)),
    [filter, images],
  );
  const shown = filtered.slice(0, visible);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: images.length };
    for (const img of images) c[img.category] = (c[img.category] ?? 0) + 1;
    return c;
  }, [images]);

  const chips = [{ id: 'all', label: 'All photos' }, ...categories];

  return (
    <div>
    

      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((img, i) => (
            <m.li
              key={img.src}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open photo: ${img.alt}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-ui bg-sand-200"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={img.blurDataURL}
                  sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-end bg-linear-to-t from-charcoal-950/75 via-charcoal-950/0 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
                  <span className="flex w-full items-end justify-between gap-3 text-left text-xs text-sand-50 sm:text-sm">
                    
                    <Expand aria-hidden="true" className="size-4 shrink-0" />
                  </span>
                </span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="mt-10 flex flex-col items-center gap-3">
       
        {visible < filtered.length && (
          <button
            type="button"
            onClick={() => setVisible((v) => v + pageSize)}
            className={cn(buttonBase, buttonStyles.outline)}
          >
            Load more photos
          </button>
        )}
      </div>

      <Lightbox images={shown} index={active} onClose={() => setActive(null)} onIndex={setActive} />
    </div>
  );
}
