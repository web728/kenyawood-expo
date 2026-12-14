'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { EASE } from '@/components/motion/variants';
import type { NavGroup } from '@/types';
import { cn } from '@/lib/utils/cn';

/** Desktop navigation with hover/focus dropdowns. Keyboard: Enter/Space toggles, Escape closes. */
export default function DesktopNav({ groups }: { groups: NavGroup[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const enter = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  const isActive = (g: NavGroup) =>
    g.href ? pathname === g.href : g.items?.some((i) => pathname === i.href || pathname.startsWith(`${i.href}/`));

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {groups.map((group, i) => (
          <li key={group.label} className="relative" onMouseEnter={() => enter(i)} onMouseLeave={leave}>
            {group.href ? (
              <Link
                href={group.href}
                className={cn(
                  'inline-flex h-10 items-center rounded-ui px-3 text-sm font-medium transition-colors hover:text-ochre-700',
                  isActive(group) ? 'text-ochre-700' : 'text-ink',
                )}
              >
                {group.label}
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`nav-panel-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className={cn(
                    'inline-flex h-10 items-center gap-1 rounded-ui px-3 text-sm font-medium transition-colors hover:text-ochre-700',
                    isActive(group) || open === i ? 'text-ochre-700' : 'text-ink',
                  )}
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('size-3.5 transition-transform duration-300', open === i && 'rotate-180')}
                  />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <m.div
                      id={`nav-panel-${i}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3"
                    >
                      <ul className="rounded-panel border border-ink/10 bg-white p-2 shadow-[0_24px_48px_-24px_rgb(27_20_18/0.35)]">
                        {group.items?.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className={cn(
                                'block rounded-ui px-3 py-2.5 transition-colors hover:bg-sand-100 focus-visible:bg-sand-100',
                                pathname === item.href && 'bg-sand-100',
                              )}
                            >
                              <span className="block text-sm font-semibold text-ink">{item.label}</span>
                              {item.desc && <span className="mt-0.5 block text-xs text-ink-muted">{item.desc}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </m.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
