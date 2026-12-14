'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import ButtonLink from '@/components/ui/ButtonLink';
import { event } from '@/config/site';
import { businessTypes } from '@/data/form-options';
import { zones } from '@/data/zones';
import { useEnquirySubmit } from '@/hooks/useEnquirySubmit';
import { visitorSchema } from '@/lib/validation/schemas';
import ConsentField from './ConsentField';
import { Choice, ChoiceGroup, checkCls, describedBy, Field, inputCls } from './fields';
import { focusFirstError } from './focus-first-error';
import FormShell from './FormShell';

type Input = z.input<typeof visitorSchema>;
type Output = z.output<typeof visitorSchema>;

export default function VisitorForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors: e },
  } = useForm<Input, unknown, Output>({
    resolver: zodResolver(visitorSchema),
    mode: 'onTouched',
    shouldFocusError: false,
    defaultValues: { interests: [], name: '', company: '', email: '', phone: '', country: '' },
  });
  const { status, message, result, submit, captcha, honeypotRef } = useEnquirySubmit('visitor', setError);

  return (
    <FormShell
      id="visitor-form"
      title="Visitor registration"
      intro={`Register as a trade visitor for ${event.datesLabel} at the ${event.venue.name}, Nairobi. Registration on this website is free.`}
      submitLabel="Register to visit"
      status={status}
      message={message}
      result={result}
      onSubmit={handleSubmit(submit, focusFirstError('visitor-form'))}
      captcha={captcha}
      honeypotRef={honeypotRef}
      consent={<ConsentField id="vi-consent" registration={register('consent')} error={e.consent?.message} />}
      success={() => (
        <div className="space-y-4 text-sm text-ink-soft">
          <p>
            Save the dates: {event.datesLabel}, {event.venue.full}. Show timings and entry details will be shared by the
            organisers before the event.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/venue" variant="dark">
              Plan your visit
            </ButtonLink>
            <ButtonLink href="/exhibitor-profile" variant="outline" icon="none">
              See what is on show
            </ButtonLink>
          </div>
        </div>
      )}
    >
      <Field id="vi-name" label="Your full name" required error={e.name?.message}>
        <input {...register('name')} {...describedBy('vi-name', e.name?.message)} autoComplete="name" className={inputCls(!!e.name)} />
      </Field>
      <Field id="vi-company" label="Company / organisation" required error={e.company?.message}>
        <input {...register('company')} {...describedBy('vi-company', e.company?.message)} autoComplete="organization" className={inputCls(!!e.company)} />
      </Field>
      <Field id="vi-designation" label="Job title" error={e.designation?.message}>
        <input {...register('designation')} {...describedBy('vi-designation', e.designation?.message)} autoComplete="organization-title" className={inputCls(!!e.designation)} />
      </Field>
      <Field id="vi-email" label="Email" required error={e.email?.message}>
        <input {...register('email')} {...describedBy('vi-email', e.email?.message)} type="email" autoComplete="email" inputMode="email" className={inputCls(!!e.email)} />
      </Field>
      <Field id="vi-phone" label="Phone / WhatsApp" required hint="Include the country code." error={e.phone?.message}>
        <input {...register('phone')} {...describedBy('vi-phone', e.phone?.message, 'hint')} type="tel" autoComplete="tel" inputMode="tel" placeholder="+254 …" className={inputCls(!!e.phone)} />
      </Field>
      <Field id="vi-country" label="Country" required error={e.country?.message}>
        <input {...register('country')} {...describedBy('vi-country', e.country?.message)} autoComplete="country-name" className={inputCls(!!e.country)} />
      </Field>
      <Field id="vi-city" label="City" error={e.city?.message}>
        <input {...register('city')} {...describedBy('vi-city', e.city?.message)} autoComplete="address-level2" className={inputCls(!!e.city)} />
      </Field>
      <Field id="vi-business" label="Type of business" required error={e.businessType?.message}>
        <select {...register('businessType')} {...describedBy('vi-business', e.businessType?.message)} defaultValue="" className={inputCls(!!e.businessType)}>
          <option value="" disabled>
            Choose one…
          </option>
          {businessTypes.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </Field>

      <ChoiceGroup legend="What are you interested in?" name="interests" hint="Select all that apply." error={e.interests?.message}>
        {zones.map((z) => (
          <Choice key={z.slug} invalid={!!e.interests}>
            <input type="checkbox" value={z.slug} {...register('interests')} className={checkCls} />
            <span>{z.title}</span>
          </Choice>
        ))}
      </ChoiceGroup>
    </FormShell>
  );
}
