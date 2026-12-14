'use client';

import { AnimatePresence, m } from 'motion/react';
import { CircleCheck, Info, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import type { FormEventHandler, ReactNode, RefObject } from 'react';
import { EASE } from '@/components/motion/variants';
import { buttonBase, buttonStyles } from '@/components/ui/ButtonLink';
import type { EnquirySuccess } from '@/hooks/useEnquirySubmit';
import { cn } from '@/lib/utils/cn';
import RecaptchaCheckbox, { type RecaptchaHandle } from './RecaptchaCheckbox';

interface Props {
  id: string;
  title: string;
  intro?: string;
  submitLabel: string;
  status: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
  result: EnquirySuccess | null;
  onSubmit: FormEventHandler<HTMLFormElement>;
  captcha: { ref: RefObject<RecaptchaHandle | null>; onChange: (t: string | null) => void; error?: string };
  honeypotRef: RefObject<HTMLInputElement | null>;
  consent: ReactNode;
  success: (result: EnquirySuccess) => ReactNode;
  children: ReactNode;
}

/**
 * Common frame for every enquiry form: heading, fields, honeypot, consent,
 * reCAPTCHA, submit button, error banner and the animated success state.
 */
export default function FormShell({
  id,
  title,
  intro,
  submitLabel,
  status,
  message,
  result,
  onSubmit,
  captcha,
  honeypotRef,
  consent,
  success,
  children,
}: Props) {
  const submitting = status === 'submitting';
  return (
    <div className="rounded-panel border border-ink/10 bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' && result ? (
          <m.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="space-y-5 py-4 focus:outline-none"
            role="status"
            tabIndex={-1}
            ref={(el) => el?.focus()}
          >
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-acacia-50 text-acacia-700">
              <CircleCheck aria-hidden="true" className="size-6" />
            </span>
            <h2 className="font-display text-2xl font-semibold text-ink">{result.message}</h2>
            {success(result)}
            <p className="text-xs text-ink-muted">Reference: {result.reference}</p>
          </m.div>
        ) : (
          <m.form
            key="form"
            id={id}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="space-y-7"
            aria-busy={submitting}
          >
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
              {intro && <p className="text-sm text-ink-soft">{intro}</p>}
              <p className="text-xs text-ink-muted">
                Fields marked <span className="text-ochre-700">*</span> are required.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">{children}</div>

            {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
            <div aria-hidden="true" className="sr-only">
              <label>
                Leave this field empty
                <input ref={honeypotRef} type="text" name="kwe_company_url" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            {consent}

            <RecaptchaCheckbox ref={captcha.ref} id={`${id}-recaptcha`} onChange={captcha.onChange} error={captcha.error} />

            {status === 'error' && message && (
              <div role="alert" className="flex gap-3 rounded-ui border border-danger/30 bg-danger-50 px-4 py-3 text-sm text-danger">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <p>{message}</p>
              </div>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" disabled={submitting} className={cn(buttonBase, buttonStyles.primary, 'min-w-48')}>
                {submitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  submitLabel
                )}
              </button>
              <p className="text-xs text-ink-muted">
                Protected by reCAPTCHA. See our{' '}
                <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-ink">
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
