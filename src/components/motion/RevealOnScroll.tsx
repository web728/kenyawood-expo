'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE, viewportOnce } from './variants';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical offset in px; 0 for a pure fade. */
  y?: number;
  as?: 'div' | 'section' | 'li' | 'article' | 'header';
}

/** Fades and lifts content into view once, using transform + opacity only. */
export default function RevealOnScroll({ children, className, delay = 0, y = 22, as = 'div' }: Props) {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}
