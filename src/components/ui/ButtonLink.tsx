import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'ghost';

export const buttonStyles: Record<ButtonVariant, string> = {
  primary: 'bg-ochre-500 text-charcoal-950 hover:bg-ochre-400 shadow-[inset_0_-1px_0_rgb(0_0_0/0.12)]',
  dark: 'bg-charcoal-900 text-sand-50 hover:bg-charcoal-700',
  outline: 'border border-ink/20 bg-transparent text-ink hover:border-ink/45 hover:bg-ink/[0.03]',
  ghost: 'border border-sand-50/25 bg-transparent text-sand-50 hover:border-sand-50/50 hover:bg-sand-50/[0.06]',
};

export const buttonBase =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-ui px-5 py-2.5 text-sm font-semibold tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-300 ease-premium active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60';

interface Props {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: 'arrow' | 'download' | 'none';
  className?: string;
  /** Use for files (e.g. the brochure PDF) so Next does not prefetch them. */
  download?: boolean;
}

export default function ButtonLink({ href, children, variant = 'primary', icon = 'arrow', className, download }: Props) {
  const content = (
    <>
      {icon === 'download' && <Download aria-hidden="true" className="size-4" />}
      <span>{children}</span>
      {icon === 'arrow' && (
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 ease-premium group-hover:translate-x-0.5" />
      )}
    </>
  );
  const classes = cn(buttonBase, buttonStyles[variant], className);
  if (download) {
    return (
      <a href={href} className={classes} download>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
