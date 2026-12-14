'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import ButtonLink from '@/components/ui/ButtonLink';
import { brochure } from '@/config/site';
import { useEnquirySubmit } from '@/hooks/useEnquirySubmit';
import { brochureSchema, labels } from '@/lib/validation/schemas';
import ConsentField from './ConsentField';
import { Choice, ChoiceGroup, checkCls, describedBy, Field, inputCls } from './fields';
import { focusFirstError } from './focus-first-error';
import FormShell from './FormShell';

type Input = z.input<typeof brochureSchema>;
type Output = z.output<typeof brochureSchema>;

export default function BrochureForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors: e },
  } = useForm<Input, unknown, Output>({
    resolver: zodResolver(brochureSchema),
    mode: 'onTouched',
    shouldFocusError: false,
    defaultValues: { name: '', company: '', email: '', phone: '', country: '' },
  });
  const { status, message, result, submit, captcha, honeypotRef } = useEnquirySubmit('brochure', setError);

  return (
    <FormShell
      id="brochure-form"
      title="Get the brochure"
      intro="Share a few details and the download link appears straight away."
      submitLabel="Get the brochure"
      status={status}
      message={message}
      result={result}
      onSubmit={handleSubmit(submit, focusFirstError('brochure-form'))}
      captcha={captcha}
      honeypotRef={honeypotRef}
      consent={<ConsentField id="br-consent" registration={register('consent')} error={e.consent?.message} />}
      success={(r) => (
        <div className="space-y-4">
          <ButtonLink href={r.download ?? brochure.file} download icon="download">
            Download PDF ({brochure.size})
          </ButtonLink>
          <p className="text-sm text-ink-soft">
            Ready to take part?{' '}
            <Link href="/exhibitor-registration" className="font-semibold text-ochre-700 underline underline-offset-2">
              Book a stand
            </Link>{' '}
            or{' '}
            <Link href="/visitor-registration" className="font-semibold text-ochre-700 underline underline-offset-2">
              register to visit
            </Link>
            .
          </p>
        </div>
      )}
    >
      <Field id="br-name" label="Your full name" required error={e.name?.message}>
        <input {...register('name')} {...describedBy('br-name', e.name?.message)} autoComplete="name" className={inputCls(!!e.name)} />
      </Field>
      <Field id="br-company" label="Company name" required error={e.company?.message}>
        <input {...register('company')} {...describedBy('br-company', e.company?.message)} autoComplete="organization" className={inputCls(!!e.company)} />
      </Field>
      <Field id="br-email" label="Email" required error={e.email?.message}>
        <input {...register('email')} {...describedBy('br-email', e.email?.message)} type="email" autoComplete="email" inputMode="email" className={inputCls(!!e.email)} />
      </Field>
      <Field id="br-phone" label="Phone / WhatsApp" required hint="Include the country code." error={e.phone?.message}>
        <input {...register('phone')} {...describedBy('br-phone', e.phone?.message, 'hint')} type="tel" autoComplete="tel" inputMode="tel" className={inputCls(!!e.phone)} />
      </Field>
      <Field id="br-designation" label="Job title" error={e.designation?.message}>
        <input {...register('designation')} {...describedBy('br-designation', e.designation?.message)} autoComplete="organization-title" className={inputCls(!!e.designation)} />
      </Field>
      <Field id="br-country" label="Country" required error={e.country?.message}>
        <input {...register('country')} {...describedBy('br-country', e.country?.message)} autoComplete="country-name" className={inputCls(!!e.country)} />
      </Field>
      <ChoiceGroup legend="How do you plan to take part?" name="participateAs" error={e.participateAs?.message}>
        {(Object.keys(labels.participateAs) as (keyof typeof labels.participateAs)[]).map((k) => (
          <Choice key={k} invalid={!!e.participateAs}>
            <input type="radio" value={k} {...register('participateAs')} className={checkCls} />
            <span>{labels.participateAs[k]}</span>
          </Choice>
        ))}
      </ChoiceGroup>
    </FormShell>
  );
}
