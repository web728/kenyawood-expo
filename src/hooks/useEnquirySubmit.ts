'use client';

import { useCallback, useRef, useState } from 'react';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import type { RecaptchaHandle } from '@/components/forms/RecaptchaCheckbox';
import type { FormKind } from '@/lib/validation/schemas';

export interface EnquirySuccess {
  ok: true;
  status: 'created' | 'duplicate' | 'already-registered';
  reference: string;
  message: string;
  download?: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

function newSubmissionId(): string {
  // randomUUID only exists in secure contexts (HTTPS / localhost); fall back otherwise.
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Submission logic shared by every enquiry form:
 * - one submission id per attempt, reused on retry so the server stores it once
 * - in-flight guard against double clicks
 * - maps server field errors back onto the form
 * - resets the reCAPTCHA after any response that consumed the token
 */
export function useEnquirySubmit<T extends FieldValues>(form: FormKind, setError: UseFormSetError<T>) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState<string>();
  const [result, setResult] = useState<EnquirySuccess | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string>();
  const captchaRef = useRef<RecaptchaHandle>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const submissionId = useRef<string>('');
  const startedAt = useRef<number>(0);
  const inFlight = useRef(false);

  const onCaptcha = useCallback((t: string | null) => {
    setToken(t);
    if (t) setCaptchaError(undefined);
    if (!startedAt.current) startedAt.current = Date.now();
  }, []);

  const resetCaptcha = () => {
    captchaRef.current?.reset();
    setToken(null);
  };

  const submit = async (values: object) => {
    if (inFlight.current) return;
    if (!token) {
      setCaptchaError('Please tick “I’m not a robot” before submitting.');
      captchaRef.current?.reveal();
      return;
    }
    inFlight.current = true;
    if (!submissionId.current) submissionId.current = newSubmissionId();
    setStatus('submitting');
    setMessage(undefined);

    try {
      const res = await fetch(`/api/enquiries/${form}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          values,
          submissionId: submissionId.current,
          recaptchaToken: token,
          hp: honeypotRef.current?.value ?? '',
          fillMs: startedAt.current ? Date.now() - startedAt.current : undefined,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      const data = await res.json().catch(() => ({}) as Record<string, unknown>);

      if (res.ok && data.ok) {
        setResult(data as EnquirySuccess);
        setStatus('success');
        submissionId.current = '';
        return;
      }

      if (res.status === 422 && data.fieldErrors) {
        // Validation runs before the CAPTCHA check, so the token is still valid.
        for (const [field, msg] of Object.entries(data.fieldErrors as Record<string, string>)) {
          setError(field as Path<T>, { type: 'server', message: msg });
        }
        setMessage(String(data.message ?? 'Please check the highlighted fields.'));
        setStatus('error');
        return;
      }

      resetCaptcha();
      if (data.code === 'captcha' && data.reason !== 'not-configured' && data.reason !== 'unavailable') {
        setCaptchaError(String(data.message));
        setStatus('idle');
      } else {
        setMessage(String(data.message ?? 'Something went wrong. Please try again.'));
        setStatus('error');
      }
      if (data.code !== 'unavailable') submissionId.current = '';
    } catch {
      // Timeout or dropped connection: the server may or may not have saved it.
      // Keep the same submission id so a retry cannot create a duplicate.
      resetCaptcha();
      setMessage(
        'We could not confirm your submission because the connection was interrupted. Please tick “I’m not a robot” and submit again; you will not be registered twice.',
      );
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  return {
    status,
    message,
    result,
    submit,
    captcha: { ref: captchaRef, onChange: onCaptcha, error: captchaError },
    honeypotRef,
  };
}
