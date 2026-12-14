'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './variants';

interface Props {
  children: ReactNode;
  className?: string;
  lift?: number;
}

/** Subtle lift on hover/focus for cards; transform-only so it never reflows. */
export default function SmoothHover({ children, className, lift = 4 }: Props) {
  return (
    <m.div
      className={className}
      whileHover={{ y: -lift }}
      whileFocus={{ y: -lift }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
