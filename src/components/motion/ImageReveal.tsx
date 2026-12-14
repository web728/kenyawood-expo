'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';
import { EASE, viewportOnce } from './variants';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reveals an image with a clip-path wipe and a gentle settle in scale.
 * The wrapper keeps its size from the start, so nothing shifts.
 */
export default function ImageReveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      className={cn('overflow-hidden', className)}
      initial={{ clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      <m.div
        className="h-full w-full"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, ease: EASE, delay }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
