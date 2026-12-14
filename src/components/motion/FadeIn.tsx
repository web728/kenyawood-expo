'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './variants';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Entrance animation on mount (used above the fold, e.g. in heroes). */
export default function FadeIn({ children, className, delay = 0, y = 16 }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}
