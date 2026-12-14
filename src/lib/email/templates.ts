import 'server-only';
import { brochure, contacts, event, SITE_NAME, SITE_URL } from '@/config/site';
import { formTitles, presentRows } from '@/lib/forms/present';
import type { FormKind } from '@/lib/validation/schemas';
import type { Mail } from './mailer';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f5efe6;font-family:Arial,Helvetica,sans-serif;color:#1b1412">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden">
<tr><td style="background:#161110;padding:20px 28px;color:#e6a765;font-size:13px;letter-spacing:2px;text-transform:uppercase">${esc(SITE_NAME)} ${event.year}</td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 16px;font-size:20px;line-height:1.3">${esc(title)}</h1>${body}</td></tr>
<tr><td style="padding:18px 28px;background:#fbf8f3;color:#6b5e57;font-size:12px;line-height:1.5">${esc(event.datesLabel)} · ${esc(event.venue.full)}<br><a href="${SITE_URL}" style="color:#95561c">${SITE_URL.replace(/^https?:\/\//, '')}</a></td></tr>
</table></td></tr></table></body></html>`;
}

/** Notification to the organisers' team with every submitted field. */
export function adminMail(form: FormKind, data: Record<string, unknown>, submissionId: string, to: string): Mail {
  const rows = presentRows(form, data).filter(([, v]) => v);
  const name = String(data.name ?? '');
  const company = String(data.company ?? '');
  const subject = `[${SITE_NAME}] ${formTitles[form]}: ${company || name}`;
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#6b5e57;font-size:13px;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;font-size:14px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('');
  const html = shell(
    `New ${formTitles[form].toLowerCase()}`,
    `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${table}</table>
     <p style="margin:20px 0 0;color:#6b5e57;font-size:12px">Reference: ${esc(submissionId)}</p>`,
  );
  const text = `${formTitles[form]}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nReference: ${submissionId}`;
  return { to, subject, html, text, replyTo: String(data.email ?? '') || undefined };
}

const nextSteps: Record<FormKind, string> = {
  exhibitor:
    'Thank you for your interest in exhibiting. A member of the organising team will contact you with available stand locations, options and pricing.',
  visitor: `Thank you for registering as a trade visitor. We look forward to welcoming you to the ${event.venue.name}, ${event.venue.city}, from ${event.datesLabel}. Show timings and entry details will be shared before the event.`,
  brochure: 'Thank you for your interest. You can download the brochure using the link below.',
  contact: 'Thank you for your message. The organising team will reply as soon as possible.',
};

/** Confirmation to the person who submitted the form. */
export function userMail(form: FormKind, data: Record<string, unknown>, submissionId: string): Mail {
  const name = String(data.name ?? '').split(' ')[0] || 'there';
  const lead = contacts[0];
  const download = `${SITE_URL}${brochure.file}`;
  const brochureBlock =
    form === 'brochure' || form === 'exhibitor'
      ? `<p style="margin:16px 0"><a href="${download}" style="display:inline-block;background:#dd9550;color:#0e0a09;padding:12px 18px;border-radius:7px;text-decoration:none;font-weight:bold">Download the ${event.year} brochure (PDF)</a></p>`
      : '';
  const html = shell(
    `Thank you, ${name}`,
    `<p style="font-size:15px;line-height:1.6">${esc(nextSteps[form])}</p>${brochureBlock}
     <p style="font-size:14px;line-height:1.6;color:#4a3d38">Questions? Contact ${esc(lead.name)} on ${esc(lead.phone)} or <a href="mailto:${lead.email}" style="color:#95561c">${esc(lead.email)}</a>.</p>
     <p style="margin:20px 0 0;color:#6b5e57;font-size:12px">Your reference: ${esc(submissionId)}</p>`,
  );
  const text = `Thank you, ${name}\n\n${nextSteps[form]}\n${brochureBlock ? `\nBrochure: ${download}\n` : ''}\nQuestions? ${lead.name}, ${lead.phone}, ${lead.email}\n\nReference: ${submissionId}`;
  return {
    to: String(data.email),
    subject: `${SITE_NAME} ${event.year}: ${formTitles[form].toLowerCase()} received`,
    html,
    text,
    replyTo: lead.email,
  };
}
