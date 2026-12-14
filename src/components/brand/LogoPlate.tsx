import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Logos that only exist on white (KNCCI) sit on a white chip inside the plate. */
  chip?: boolean;
  className?: string;
}

/**
 * Charcoal plate behind every partner logo so the organiser and supporter marks
 * read as one set. Organisers use their reverse (light-on-dark) artwork, which is
 * how the official brochure shows them.
 */
export default function LogoPlate({ src, alt, width, height, chip, className }: Props) {
  const tall = width / height < 1.4;
  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="240px"
      className={tall ? 'h-24 w-auto' : chip ? 'h-auto w-44 max-w-full' : 'h-auto w-52 max-w-full'}
    />
  );
  return (
    <div
      className={cn(
        'flex items-center justify-center bg-charcoal-900 bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_255_255/0.06),transparent_60%)] px-8',
        className,
      )}
    >
      {chip ? <span className="rounded-ui bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)]">{image}</span> : image}
    </div>
  );
}
