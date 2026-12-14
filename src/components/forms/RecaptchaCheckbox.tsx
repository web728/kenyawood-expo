'use client';

import { LoaderCircle } from 'lucide-react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';
import { loadRecaptcha } from './recaptcha-loader';

export interface RecaptchaHandle {
  reset: () => void;
  /** Scrolls the widget into view, e.g. when the form is submitted without ticking it. */
  reveal: () => void;
}

interface Props {
  onChange: (token: string | null) => void;
  error?: string;
  id: string;
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

/**
 * Google reCAPTCHA v2 Checkbox ("I'm not a robot"). The script loads when the
 * widget is about to scroll into view; the token is passed up via onChange and
 * cleared when it expires. Call ref.reset() after every server response.
 */
const RecaptchaCheckbox = forwardRef<RecaptchaHandle, Props>(function RecaptchaCheckbox({ onChange, error, id }, ref) {
  const holder = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle');

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useImperativeHandle(ref, () => ({
    reset() {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
      onChangeRef.current(null);
    },
    reveal() {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      holder.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    },
  }));

  useEffect(() => {
    const el = holder.current;
    if (!el || !SITE_KEY) return;
    let cancelled = false;

    const mount = () => {
      setState('loading');
      loadRecaptcha()
        .then((g) => {
          if (cancelled || widgetId.current !== null) return;
          widgetId.current = g.render(el, {
            sitekey: SITE_KEY,
            theme: 'light',
            callback: (token) => onChangeRef.current(token),
            'expired-callback': () => onChangeRef.current(null),
            'error-callback': () => onChangeRef.current(null),
          });
          setState('ready');
        })
        .catch(() => !cancelled && setState('failed'));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  if (!SITE_KEY) {
    return (
      <p role="alert" className="rounded-ui border border-danger/30 bg-danger-50 px-4 py-3 text-sm text-danger">
        Spam protection is not configured, so this form cannot be submitted. Please contact the organisers by email or phone.
      </p>
    );
  }

  return (
    <div>
      <div
        className={cn(
          'relative min-h-[78px] w-[304px] max-w-full',
          // The Google widget is a fixed 304 px; scale it down on very narrow screens.
          'max-[360px]:origin-left max-[360px]:scale-[0.88]',
        )}
      >
        <div ref={holder} id={id} aria-describedby={error ? `${id}-error` : undefined} />
        {state !== 'ready' && state !== 'failed' && (
          <div className="pointer-events-none absolute inset-0 flex items-center gap-2 rounded-[3px] border border-ink/15 bg-[#f9f9f9] px-3 text-sm text-ink-muted">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Loading spam protection…
          </div>
        )}
      </div>
      {state === 'failed' && (
        <p role="alert" className="mt-2 text-sm text-danger">
          The “I’m not a robot” check could not load. Check your connection or disable content blockers, then reload the page.
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
});

export default RecaptchaCheckbox;
