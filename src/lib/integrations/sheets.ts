import 'server-only';
import { createSign } from 'node:crypto';
import { formTitles, presentRows } from '@/lib/forms/present';
import type { FormKind } from '@/lib/validation/schemas';

/**
 * Appends a submission to Google Sheets using a service account. The JWT is
 * signed with Node's crypto, so no Google SDK dependency is needed.
 * Each form writes to its own tab (create the tabs before going live).
 */
export const sheetTabs: Record<FormKind, string> = {
  exhibitor: 'Exhibitors',
  visitor: 'Visitors',
  brochure: 'Brochure',
  contact: 'Contact',
};

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

export function sheetsConfigured(): boolean {
  return Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_BASE64 && process.env.GOOGLE_SHEET_ID);
}

let cachedAccount: ServiceAccount | undefined;
let cachedToken: { value: string; expires: number } | undefined;

function account(): ServiceAccount {
  if (!cachedAccount) {
    const json = Buffer.from(process.env.GOOGLE_SERVICE_ACCOUNT_BASE64 || '', 'base64').toString('utf8');
    const parsed = JSON.parse(json) as ServiceAccount;
    if (!parsed.client_email || !parsed.private_key) throw new Error('Service account JSON is missing client_email or private_key');
    cachedAccount = parsed;
  }
  return cachedAccount;
}

const b64url = (input: string | Buffer) => Buffer.from(input).toString('base64url');

async function accessToken(): Promise<string> {
  if (cachedToken && cachedToken.expires > Date.now() + 60_000) return cachedToken.value;
  const sa = account();
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  const jwt = `${header}.${claims}.${b64url(signer.sign(sa.private_key))}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
    signal: AbortSignal.timeout(8_000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Google token request failed: ${res.status} ${await res.text()}`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

/** Spreadsheet-safe value: prevents a submitted "=..." from being run as a formula. */
const safe = (v: string) => (/^[=+\-@]/.test(v) ? `'${v}` : v);

export async function appendToSheet(
  form: FormKind,
  data: Record<string, unknown>,
  submissionId: string,
  createdAt: Date,
): Promise<void> {
  const row = [
    createdAt.toISOString(),
    formTitles[form],
    ...presentRows(form, data).map(([, v]) => safe(v)),
    submissionId,
  ];
  const range = encodeURIComponent(`${sheetTabs[form]}!A1`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${process.env.GOOGLE_SHEET_ID}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ values: [row] }),
    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Sheets append failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
}

/** Header row for each tab, in the same order as appendToSheet writes values. */
export function sheetHeader(form: FormKind): string[] {
  return ['Submitted at (UTC)', 'Form', ...presentRows(form, {}).map(([k]) => k), 'Reference'];
}
