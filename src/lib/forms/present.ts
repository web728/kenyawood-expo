import { zones } from '@/data/zones';
import { type FormKind, labels } from '@/lib/validation/schemas';

/**
 * Turns a stored submission into ordered label/value rows. The same rows feed
 * the team notification email and the Google Sheets columns, so both always
 * show the same fields in the same order.
 */
const zoneTitle = (slug: string) => zones.find((z) => z.slug === slug)?.title ?? slug;
const list = (v: unknown) => (Array.isArray(v) ? v.map((s) => zoneTitle(String(s))).join('; ') : '');
const str = (v: unknown) => (v === undefined || v === null ? '' : String(v));

type Row = [label: string, value: string];

export const formTitles: Record<FormKind, string> = {
  exhibitor: 'Stand enquiry',
  visitor: 'Visitor registration',
  brochure: 'Brochure request',
  contact: 'Contact message',
};

export function presentRows(form: FormKind, d: Record<string, unknown>): Row[] {
  switch (form) {
    case 'exhibitor':
      return [
        ['Company', str(d.company)],
        ['Name', str(d.name)],
        ['Job title', str(d.designation)],
        ['Email', str(d.email)],
        ['Phone', str(d.phone)],
        ['Country', str(d.country)],
        ['Website', str(d.website)],
        ['Zones', list(d.zones)],
        ['Stand type', labels.standType[d.standType as keyof typeof labels.standType] ?? str(d.standType)],
        ['Stand size', str(d.standSize)],
        ['Message', str(d.message)],
      ];
    case 'visitor':
      return [
        ['Name', str(d.name)],
        ['Company', str(d.company)],
        ['Job title', str(d.designation)],
        ['Email', str(d.email)],
        ['Phone', str(d.phone)],
        ['Country', str(d.country)],
        ['City', str(d.city)],
        ['Business type', str(d.businessType)],
        ['Interests', list(d.interests)],
      ];
    case 'brochure':
      return [
        ['Name', str(d.name)],
        ['Company', str(d.company)],
        ['Job title', str(d.designation)],
        ['Email', str(d.email)],
        ['Phone', str(d.phone)],
        ['Country', str(d.country)],
        ['Taking part as', labels.participateAs[d.participateAs as keyof typeof labels.participateAs] ?? str(d.participateAs)],
      ];
    case 'contact':
      return [
        ['Name', str(d.name)],
        ['Email', str(d.email)],
        ['Phone', str(d.phone)],
        ['Company', str(d.company)],
        ['Subject', labels.subject[d.subject as keyof typeof labels.subject] ?? str(d.subject)],
        ['Message', str(d.message)],
      ];
  }
}
