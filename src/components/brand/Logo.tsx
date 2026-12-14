import Image from 'next/image';
import Link from 'next/link';
import { event, SITE_NAME } from '@/config/site';
import { cn } from '@/lib/utils/cn';

interface Props {
  variant?: 'dark' | 'light';
  className?: string;
  priority?: boolean;
}

/** Official KenyaWood "4th Edition" logo; dark text for light backgrounds, white for dark. */
export default function Logo({ variant = 'dark', className, priority }: Props) {
  return (
    <Link href="/" aria-label={`${SITE_NAME}, home`} className={cn('inline-flex shrink-0', className)}>
      <Image
        src={variant === 'dark' ? '/logos/kenya-wood-expo-logo.png' : '/logos/kenya-wood-expo-logo-white.png'}
        alt={`${SITE_NAME}, ${event.edition} edition`}
        width={720}
        height={340}
        priority={priority}
        sizes="180px"
        className="h-auto w-full"
      />
    </Link>
  );
}
