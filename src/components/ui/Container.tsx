import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

/** Company-standard content width (1240px) with fluid side gutters. */
export default function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-site px-gutter', className)}>{children}</div>;
}
