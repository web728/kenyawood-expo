'use client';

import { m } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeUp, stagger, viewportOnce } from './variants';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  step?: number;
  delay?: number;
  as?: 'div' | 'ul' | 'ol' | 'dl';
}

/** Parent that reveals its StaggerItem children one after another when scrolled into view. */
export function StaggerContainer({ children, className, step = 0.08, delay = 0, as = 'div' }: ContainerProps) {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={stagger(step, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </Component>
  );
}

interface ItemProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
}

export function StaggerItem({ children, className, as = 'div' }: ItemProps) {
  const Component = m[as];
  return (
    <Component className={className} variants={fadeUp}>
      {children}
    </Component>
  );
}
