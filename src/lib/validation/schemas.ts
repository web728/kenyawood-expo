import { z } from 'zod';
import { businessTypes } from '@/data/form-options';
import { zones } from '@/data/zones';

/**
 * Form schemas shared by the browser (instant feedback) and the API
 * (authoritative validation). Never trust the client copy alone.
 */

const zoneSlugs = zones.map((z) => z.slug) as [string, ...string[]];

const text = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, min <= 1 ? `Please enter your ${label}.` : `${capitalise(label)} must be at least ${min} characters.`)
    .max(max, `${capitalise(label)} must be ${max} characters or fewer.`);

const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, `${capitalise(label)} must be ${max} characters or fewer.`).optional().or(z.literal(''));

function capitalise(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const fields = {
  name: text('full name', 2, 80),
  company: text('company name', 2, 120),
  designation: optionalText('job title', 80),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'Please enter your email address.')
    .max(160, 'Email must be 160 characters or fewer.')
    .pipe(z.email('Please enter a valid email address, e.g. name@company.com.')),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your phone number.')
    .max(24, 'Phone number is too long.')
    .regex(/^\+?[\d\s()-]+$/, 'Use digits, spaces and an optional leading +, e.g. +254 712 345 678.')
    .refine((v) => v.replace(/\D/g, '').length >= 7, 'Phone number looks too short. Include the country code.'),
  country: text('country', 2, 60),
  consent: z.literal(true, { error: 'Please confirm so the organisers can contact you.' }),
};

export const exhibitorSchema = z.object({
  company: fields.company,
  name: fields.name,
  designation: fields.designation,
  email: fields.email,
  phone: fields.phone,
  country: fields.country,
  website: optionalText('website', 200),
  zones: z.array(z.enum(zoneSlugs)).min(1, 'Select at least one product zone.'),
  standType: z.enum(['shell-scheme', 'raw-space', 'not-sure'], { error: 'Please choose a stand type.' }),
  standSize: optionalText('stand size', 40),
  message: optionalText('message', 1500),
  consent: fields.consent,
});

export const visitorSchema = z.object({
  name: fields.name,
  company: fields.company,
  designation: fields.designation,
  email: fields.email,
  phone: fields.phone,
  country: fields.country,
  city: optionalText('city', 60),
  businessType: z.enum(businessTypes, { error: 'Please choose your type of business.' }),
  interests: z.array(z.enum(zoneSlugs)).min(1, 'Select at least one area of interest.'),
  consent: fields.consent,
});

export const brochureSchema = z.object({
  name: fields.name,
  company: fields.company,
  designation: fields.designation,
  email: fields.email,
  phone: fields.phone,
  country: fields.country,
  participateAs: z.enum(['exhibitor', 'visitor', 'sponsor', 'other'], { error: 'Please tell us how you plan to take part.' }),
  consent: fields.consent,
});

export const contactSchema = z.object({
  name: fields.name,
  email: fields.email,
  phone: fields.phone,
  company: optionalText('company name', 120),
  subject: z.enum(['exhibiting', 'visiting', 'sponsorship', 'media', 'other'], { error: 'Please choose a subject.' }),
  message: text('message', 10, 2000),
  consent: fields.consent,
});

export const formSchemas = {
  exhibitor: exhibitorSchema,
  visitor: visitorSchema,
  brochure: brochureSchema,
  contact: contactSchema,
} as const;

export type FormKind = keyof typeof formSchemas;
export const formKinds = Object.keys(formSchemas) as FormKind[];
export type FormValues<K extends FormKind> = z.infer<(typeof formSchemas)[K]>;
export type FormInput<K extends FormKind> = z.input<(typeof formSchemas)[K]>;

/** Envelope fields added by the client to every submission. */
export const envelopeSchema = z.object({
  submissionId: z.uuid('Invalid submission id.'),
  recaptchaToken: z.string().min(20, 'Please tick “I’m not a robot”.').max(4000),
  /** Honeypot: real users never see or fill this field. */
  hp: z.string().max(200).optional().default(''),
  /** Milliseconds between the form rendering and submission (spam signal only). */
  fillMs: z.number().int().nonnegative().max(86_400_000).optional(),
});

export const labels = {
  standType: { 'shell-scheme': 'Shell scheme (built stand)', 'raw-space': 'Raw space only', 'not-sure': 'Not sure yet' },
  participateAs: { exhibitor: 'Exhibitor', visitor: 'Visitor', sponsor: 'Sponsor', other: 'Other' },
  subject: {
    exhibiting: 'Exhibiting / booking a stand',
    visiting: 'Visiting the expo',
    sponsorship: 'Sponsorship',
    media: 'Media and partnerships',
    other: 'Something else',
  },
} as const;
