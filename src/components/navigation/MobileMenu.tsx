'use client';

import { Menu, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EASE } from '@/components/motion/variants';
import { buttonBase, buttonStyles } from '@/components/ui/ButtonLink';
import { event } from '@/config/site';
import { cn } from '@/lib/utils/cn';
import type { NavGroup } from '@/types';

/** Slide-in navigation for tablets and phones, with scroll lock and Escape to close. */
export default function MobileMenu({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // The panel is portalled to <body>: the sticky header uses backdrop-filter, which
  // would otherwise become the containing block for this fixed-position dialog.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open navigation menu"
        className="inline-flex size-11 items-center justify-center rounded-ui border border-ink/15 text-ink transition-colors hover:border-ink/40 lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] lg:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation">
            <m.div
              className="absolute inset-0 bg-charcoal-950/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
            />
            <m.div
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-sand-50 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="flex h-header items-center justify-between border-b border-ink/10 px-gutter">
                <p className="text-sm font-semibold text-ink">
                  {event.datesLabel} <span className="text-ink-muted">· Nairobi</span>
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex size-11 items-center justify-center rounded-ui border border-ink/15"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-gutter py-6">
                <ul className="space-y-6">
                  {groups.map((group, gi) => (
                    <m.li
                      key={group.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: EASE, delay: 0.08 + gi * 0.04 }}
                    >
                      {group.href ? (
                        <Link href={group.href} className="font-display text-xl font-semibold text-ink">
                          {group.label}
                        </Link>
                      ) : (
                        <>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre-700">{group.label}</p>
                          <ul className="mt-2 divide-y divide-ink/10">
                            {group.items?.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  className={cn(
                                    'flex min-h-11 items-center py-2 font-display text-lg font-medium',
                                    pathname === item.href ? 'text-ochre-700' : 'text-ink',
                                  )}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-3 border-t border-ink/10 p-gutter">
                <Link href="/exhibitor-registration" className={cn(buttonBase, buttonStyles.primary)}>
                  Book a stand
                </Link>
                <Link href="/visitor-registration" className={cn(buttonBase, buttonStyles.outline)}>
                  Register to visit
                </Link>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
