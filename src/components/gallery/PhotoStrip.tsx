import Image from 'next/image';
import type { ManifestImage } from '@/types';

/**
 * Slow horizontal marquee of event photos (decorative duplicate is hidden from
 * assistive tech; animation stops for reduced-motion users).
 */
export default function PhotoStrip({ images }: { images: ManifestImage[] }) {
  const row = (hidden: boolean) =>
    images.map((img) => (
      <li key={`${hidden ? 'b' : 'a'}-${img.src}`} className="relative h-48 w-72 shrink-0 overflow-hidden rounded-ui sm:h-60 sm:w-[22rem]">
        <Image
          src={img.src}
          alt={hidden ? '' : img.alt}
          fill
          placeholder="blur"
          blurDataURL={img.blurDataURL}
          sizes="352px"
          className="object-cover"
        />
      </li>
    ));
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        <ul className="flex gap-3 pr-3">{row(false)}</ul>
        <ul className="flex gap-3 pr-3" aria-hidden="true">
          {row(true)}
        </ul>
      </div>
    </div>
  );
}
