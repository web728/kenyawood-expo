'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { useEnquirySubmit } from '@/hooks/useEnquirySubmit';
import { contactSchema, labels } from '@/lib/validation/schemas';
import ConsentField from './ConsentField';
import { describedBy, Field, inputCls } from './fields';
import { focusFirstError } from './focus-first-error';
import FormShell from './FormShell';

type Input = z.input<typeof contactSchema>;
type Output = z.output<typeof contactSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors: e },
  } = useForm<Input, unknown, Output>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    shouldFocusError: false,
    defaultValues: { name: '', email: '', phone: '', company: '', message: '' },
  });
  const { status, message, result, submit, captcha, honeypotRef } = useEnquirySubmit('contact', setError);

  return (
    <FormShell
      id="contact-form"
      title="Send a message"
      intro="Questions about exhibiting, visiting, sponsorship or media? The organising team will reply by email."
      submitLabel="Send message"
      status={status}
      message={message}
      result={result}
      onSubmit={handleSubmit(submit, focusFirstError('contact-form'))}
      captcha={captcha}
      honeypotRef={honeypotRef}
      consent={<ConsentField id="co-consent" registration={register('consent')} error={e.consent?.message} />}
      success={() => <p className="text-sm text-ink-soft">A copy of your message has been saved. We usually reply within two working days.</p>}
    >
      <Field id="co-name" label="Your full name" required error={e.name?.message}>
        <input {...register('name')} {...describedBy('co-name', e.name?.message)} autoComplete="name" className={inputCls(!!e.name)} />
      </Field>
      <Field id="co-company" label="Company" error={e.company?.message}>
        <input {...register('company')} {...describedBy('co-company', e.company?.message)} autoComplete="organization" className={inputCls(!!e.company)} />
      </Field>
      <Field id="co-email" label="Email" required error={e.email?.message}>
        <input {...register('email')} {...describedBy('co-email', e.email?.message)} type="email" autoComplete="email" inputMode="email" className={inputCls(!!e.email)} />
      </Field>
      <Field id="co-phone" label="Phone / WhatsApp" required hint="Include the country code." error={e.phone?.message}>
        <input {...register('phone')} {...describedBy('co-phone', e.phone?.message, 'hint')} type="tel" autoComplete="tel" inputMode="tel" className={inputCls(!!e.phone)} />
      </Field>
      <Field id="co-subject" label="Subject" required error={e.subject?.message} className="sm:col-span-2">
        <select {...register('subject')} {...describedBy('co-subject', e.subject?.message)} defaultValue="" className={inputCls(!!e.subject)}>
          <option value="" disabled>
            Choose a subject…
          </option>
          {(Object.keys(labels.subject) as (keyof typeof labels.subject)[]).map((k) => (
            <option key={k} value={k}>
              {labels.subject[k]}
            </option>
          ))}
        </select>
      </Field>
      <Field id="co-message" label="Message" required error={e.message?.message} className="sm:col-span-2">
        <textarea {...register('message')} {...describedBy('co-message', e.message?.message)} rows={5} className={inputCls(!!e.message)} />
      </Field>
    </FormShell>
  );
}
