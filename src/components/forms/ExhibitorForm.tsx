'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import ButtonLink from '@/components/ui/ButtonLink';
import { zones } from '@/data/zones';
import { useEnquirySubmit } from '@/hooks/useEnquirySubmit';
import { exhibitorSchema, labels } from '@/lib/validation/schemas';
import ConsentField from './ConsentField';
import { Choice, ChoiceGroup, checkCls, describedBy, Field, inputCls } from './fields';
import { focusFirstError } from './focus-first-error';
import FormShell from './FormShell';

type Input = z.input<typeof exhibitorSchema>;
type Output = z.output<typeof exhibitorSchema>;

export default function ExhibitorForm() {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<Input, unknown, Output>({
    resolver: zodResolver(exhibitorSchema),
    mode: 'onTouched',
    shouldFocusError: false,
    defaultValues: { zones: [], standType: 'not-sure', company: '', name: '', email: '', phone: '', country: '' },
  });
  const { status, message, result, submit, captcha, honeypotRef } = useEnquirySubmit('exhibitor', setError);

  // Pre-select a zone when arriving from a zone page (/exhibitor-registration?zone=...).
  useEffect(() => {
    const zone = new URLSearchParams(window.location.search).get('zone');
    if (zone && zones.some((z) => z.slug === zone)) setValue('zones', [zone]);
  }, [setValue]);

  const e = errors;
  return (
    <FormShell
      id="exhibitor-form"
      title="Stand enquiry"
      intro="Tell us about your company and what you would like to exhibit. The organising team will reply with available stands and pricing."
      submitLabel="Send stand enquiry"
      status={status}
      message={message}
      result={result}
      onSubmit={handleSubmit(submit, focusFirstError('exhibitor-form'))}
      captcha={captcha}
      honeypotRef={honeypotRef}
      consent={<ConsentField id="ex-consent" registration={register('consent')} error={e.consent?.message} />}
      success={(r) => (
        <div className="space-y-4 text-sm text-ink-soft">
          <p>While you wait, the brochure has the full exhibitor profile and organiser contacts.</p>
          {r.download && (
            <ButtonLink href={r.download} download icon="download" variant="dark">
              Download the brochure (PDF)
            </ButtonLink>
          )}
        </div>
      )}
    >
      <Field id="ex-company" label="Company name" required error={e.company?.message} className="sm:col-span-2">
        <input {...register('company')} {...describedBy('ex-company', e.company?.message)} autoComplete="organization" className={inputCls(!!e.company)} />
      </Field>
      <Field id="ex-name" label="Your full name" required error={e.name?.message}>
        <input {...register('name')} {...describedBy('ex-name', e.name?.message)} autoComplete="name" className={inputCls(!!e.name)} />
      </Field>
      <Field id="ex-designation" label="Job title" error={e.designation?.message}>
        <input {...register('designation')} {...describedBy('ex-designation', e.designation?.message)} autoComplete="organization-title" className={inputCls(!!e.designation)} />
      </Field>
      <Field id="ex-email" label="Business email" required error={e.email?.message}>
        <input {...register('email')} {...describedBy('ex-email', e.email?.message)} type="email" autoComplete="email" inputMode="email" className={inputCls(!!e.email)} />
      </Field>
      <Field id="ex-phone" label="Phone / WhatsApp" required hint="Include the country code." error={e.phone?.message}>
        <input {...register('phone')} {...describedBy('ex-phone', e.phone?.message, 'hint')} type="tel" autoComplete="tel" inputMode="tel" placeholder="+254 …" className={inputCls(!!e.phone)} />
      </Field>
      <Field id="ex-country" label="Country" required error={e.country?.message}>
        <input {...register('country')} {...describedBy('ex-country', e.country?.message)} autoComplete="country-name" className={inputCls(!!e.country)} />
      </Field>
      <Field id="ex-website" label="Company website" error={e.website?.message}>
        <input {...register('website')} {...describedBy('ex-website', e.website?.message)} type="url" inputMode="url" autoComplete="url" placeholder="https://" className={inputCls(!!e.website)} />
      </Field>

      <ChoiceGroup legend="Which zones do your products fit?" name="zones" hint="Select all that apply." error={e.zones?.message}>
        {zones.map((z) => (
          <Choice key={z.slug} invalid={!!e.zones}>
            <input type="checkbox" value={z.slug} {...register('zones')} className={checkCls} />
            <span>{z.title}</span>
          </Choice>
        ))}
      </ChoiceGroup>

      <ChoiceGroup legend="Stand type" name="standType" error={e.standType?.message} columns={1}>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(labels.standType) as (keyof typeof labels.standType)[]).map((k) => (
            <Choice key={k} invalid={!!e.standType}>
              <input type="radio" value={k} {...register('standType')} className={checkCls} />
              <span>{labels.standType[k]}</span>
            </Choice>
          ))}
        </div>
      </ChoiceGroup>

      <Field id="ex-size" label="Approximate stand size" hint="For example 9 m², 18 m² or 36 m²." error={e.standSize?.message}>
        <input {...register('standSize')} {...describedBy('ex-size', e.standSize?.message, 'hint')} className={inputCls(!!e.standSize)} />
      </Field>
      <Field id="ex-message" label="Anything else we should know?" error={e.message?.message} className="sm:col-span-2">
        <textarea {...register('message')} {...describedBy('ex-message', e.message?.message)} rows={4} className={inputCls(!!e.message)} />
      </Field>
    </FormShell>
  );
}
