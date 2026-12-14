'use client';

import { AnimatePresence, m } from 'motion/react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EASE } from '@/components/motion/variants';
import type { ManifestImage } from '@/types';

interface Props {
  images: ManifestImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

/** Full-screen photo viewer: arrow keys, Escape, swipe-free buttons, focus returned on close. */
export default function Lightbox({ images, index, onClose, onIndex }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const img = open ? images[index] : null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, go, onClose]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // Portalled to <body> so no transformed or filtered ancestor can clip the overlay.
  return createPortal(
    <AnimatePresence>
      {img && index !== null && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${images.length}`}
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal-950/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-sand-200 sm:px-6">
            <p className="text-xs tabular-nums tracking-[0.14em]">
              {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex size-11 items-center justify-center rounded-ui text-sand-100 transition-colors hover:bg-sand-50/10"
            >
              <X aria-hidden="true" className="size-6" />
              <span className="sr-only">Close photo viewer</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={onClose}>
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={img.src}
                className="flex max-h-full max-w-6xl flex-col items-center"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  placeholder="blur"
                  blurDataURL={img.blurDataURL}
                  sizes="(min-width: 1280px) 1152px, 100vw"
                  // Source photos are small, so cap the upscale to keep them sharp enough.
                  style={{ width: `min(94vw, ${Math.round(img.width * 1.75)}px, calc(72vh * ${(img.width / img.height).toFixed(3)}))` }}
                  className="h-auto rounded-ui object-contain"
                />
                <figcaption className="mt-4 max-w-2xl px-4 text-center text-sm text-sand-300">{img.caption}</figcaption>
              </m.figure>
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal-800/80 text-sand-50 transition-colors hover:bg-ochre-500 hover:text-charcoal-950 sm:left-5"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal-800/80 text-sand-50 transition-colors hover:bg-ochre-500 hover:text-charcoal-950 sm:right-5"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                  <span className="sr-only">Next photo</span>
                </button>
              </>
            )}
          </div>
          <div className="h-6 shrink-0" />
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
