import Image from 'next/image';
import { getImage } from '@/lib/images';
import { cn } from '@/lib/utils/cn';

const rings = getImage('/images/site/tree-rings.webp');

/**
 * The tree-ring artwork from the KenyaWood brochure, used as a decorative
 * brand motif on dark sections. Purely decorative: hidden from assistive tech.
 */
export default function TreeRings({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none select-none', className)}>
      <Image
        src={rings.src}
        width={rings.width}
        height={rings.height}
        alt=""
        priority={priority}
        sizes="(max-width: 768px) 90vw, 50vw"
        className="h-auto w-full"
      />
    </div>
  );
}
