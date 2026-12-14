
import 'server-only';
import { createSign } from 'node:crypto';
import { presentRows } from '@/lib/forms/present';
import type { FormKind } from '@/lib/validation/schemas';

/**
 * Single Google Sheet tab for all website enquiries.
 */

const SHEET_TAB = 'Website Enquiries';

export const sheetTabs: Record<FormKind, string> = {
  exhibitor: SHEET_TAB,
  visitor: SHEET_TAB,
  brochure: SHEET_TAB,
  contact: SHEET_TAB,
};

const registerTypes: Record<FormKind, string> = {
  exhibitor: 'Exhibitor',
  visitor: 'Visitor',
  brochure: 'Brochure',
  contact: 'Contact',
};

/**
 * Fixed Google Sheet column structure.
 */

const SHEET_HEADERS = [
  'Date & Time',
  'Platform',
  'Register As',
  'Company Name',
  'Contact Person',
  'Designation',
  'Email Id',
  'Mobile No.',
  'Website',
  'Address',
  'Country',
  'Booth Size Requirement',
  'Products/Services to Display',
  'Sponsorship/Branding Opportunities Interest',
  'Visitor Type',
  'Area of Interest',
  'Info. Get From',
  'Message',
  'Correction',
  'STATUS 1',
  'STATUS 2',
  'STATUS 3',
  'STATUS 4',
  'STATUS 5',
  'STATUS 6',
  'STATUS 7',
  'STATUS 8',
  'STATUS 9',
];

/**
 * Google Service Account authentication.
 */

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

export function sheetsConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_BASE64 &&
    process.env.GOOGLE_SHEET_ID,
  );
}

let cachedAccount: ServiceAccount | undefined;

let cachedToken:
  | {
      value: string;
      expires: number;
    }
  | undefined;

let cachedSheet:
  | {
      spreadsheetId: string;
      sheetId: number;
      expires: number;
    }
  | undefined;

function account(): ServiceAccount {
  if (!cachedAccount) {
    const json = Buffer.from(
      process.env.GOOGLE_SERVICE_ACCOUNT_BASE64 || '',
      'base64',
    ).toString('utf8');

    const parsed = JSON.parse(json) as ServiceAccount;

    if (!parsed.client_email || !parsed.private_key) {
      throw new Error(
        'Service account JSON is missing client_email or private_key',
      );
    }

    cachedAccount = parsed;
  }

  return cachedAccount;
}

const b64url = (input: string | Buffer) =>
  Buffer.from(input).toString('base64url');

/**
 * Generate and cache Google OAuth access token.
 */

async function accessToken(): Promise<string> {
  if (
    cachedToken &&
    cachedToken.expires > Date.now() + 60_000
  ) {
    return cachedToken.value;
  }

  const sa = account();
  const now = Math.floor(Date.now() / 1000);

  const header = b64url(
    JSON.stringify({
      alg: 'RS256',
      typ: 'JWT',
    }),
  );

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
  signer.end();

  const jwt =
    `${header}.${claims}.` +
    b64url(signer.sign(sa.private_key));

  const res = await fetch(
    'https://oauth2.googleapis.com/token',
    {
      method: 'POST',
      headers: {
        'Content-Type':
          'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type:
          'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwt,
      }),
      signal: AbortSignal.timeout(8_000),
      cache: 'no-store',
    },
  );

  if (!res.ok) {
    throw new Error(
      `Google token request failed: ${res.status} ${
        (await res.text()).slice(0, 300)
      }`,
    );
  }

  const data = (await res.json()) as {
    access_token: string;
    expires_in: number;
  };

  cachedToken = {
    value: data.access_token,
    expires: Date.now() + data.expires_in * 1000,
  };

  return data.access_token;
}

/**
 * Normalize different form field names.
 */

function normalizeKey(key: string): string {
  return key
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Convert submitted values into spreadsheet text.
 */

function formatValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }

  if (Array.isArray(value)) {
    return value
      .map(formatValue)
      .filter(Boolean)
      .join(', ');
  }

  if (typeof value === 'object') {
    return JSON.stringify(value);
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  return String(value).trim();
}

/**
 * Find a submitted field using possible aliases.
 */

function getField(
  data: Record<string, unknown>,
  ...aliases: string[]
): string {
  const fields = new Map<string, string>();

  for (const [key, value] of Object.entries(data)) {
    const normalized = normalizeKey(key);
    const formatted = formatValue(value);

    if (formatted || !fields.has(normalized)) {
      fields.set(normalized, formatted);
    }
  }

  for (const alias of aliases) {
    const value = fields.get(normalizeKey(alias));

    if (value !== undefined && value.trim() !== '') {
      return value;
    }
  }

  return '';
}

/**
 * Format submission date and time.
 * Kenya local time (East Africa Time).
 */

function formatDateTime(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value || '';

  return (
    `${get('day')}/${get('month')}/${get('year')} ` +
    `${get('hour')}:${get('minute')}:${get('second')}`
  );
}

/**
 * Get and cache the numeric Google Sheet tab ID.
 */

async function getSheetTabId(
  spreadsheetId: string,
): Promise<number> {
  if (
    cachedSheet &&
    cachedSheet.spreadsheetId === spreadsheetId &&
    cachedSheet.expires > Date.now()
  ) {
    return cachedSheet.sheetId;
  }

  const fields = encodeURIComponent(
    'sheets(properties(sheetId,title))',
  );

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=${fields}`,
    {
      headers: {
        Authorization: `Bearer ${await accessToken()}`,
      },
      signal: AbortSignal.timeout(8_000),
      cache: 'no-store',
    },
  );

  if (!res.ok) {
    throw new Error(
      `Unable to fetch sheet properties: ${res.status} ${
        (await res.text()).slice(0, 300)
      }`,
    );
  }

  const data = (await res.json()) as {
    sheets?: {
      properties: {
        sheetId: number;
        title: string;
      };
    }[];
  };

  const sheet = data.sheets?.find(
    (item) => item.properties.title === SHEET_TAB,
  );

  if (!sheet) {
    throw new Error(`Sheet "${SHEET_TAB}" not found`);
  }

  cachedSheet = {
    spreadsheetId,
    sheetId: sheet.properties.sheetId,
    expires: Date.now() + 10 * 60 * 1000,
  };

  return cachedSheet.sheetId;
}

/**
 * Reset only the newly inserted row background to white.
 * Existing rows and other cell formatting remain unchanged.
 */

async function resetRowBackground(
  spreadsheetId: string,
  updatedRange: string,
): Promise<void> {
  const rowMatch = updatedRange.match(
    /!\$?[A-Z]+\$?(\d+)(?::\$?[A-Z]+\$?\d+)?$/i,
  );

  if (!rowMatch) {
    throw new Error(
      `Unable to identify inserted row: ${updatedRange}`,
    );
  }

  const rowIndex = Number(rowMatch[1]) - 1;

  // Never modify the header row.
  if (rowIndex < 1) {
    throw new Error('Refusing to format the header row');
  }

  const sheetId = await getSheetTabId(spreadsheetId);

  const white = {
    red: 1,
    green: 1,
    blue: 1,
  };

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
    {
      method: 'POST',

      headers: {
        Authorization: `Bearer ${await accessToken()}`,
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: rowIndex,
                endRowIndex: rowIndex + 1,
                startColumnIndex: 0,
                endColumnIndex: SHEET_HEADERS.length,
              },

              cell: {
                userEnteredFormat: {
                  backgroundColor: white,
                  backgroundColorStyle: {
                    rgbColor: white,
                  },
                },
              },

              fields:
                'userEnteredFormat.backgroundColor,' +
                'userEnteredFormat.backgroundColorStyle',
            },
          },
        ],
      }),

      signal: AbortSignal.timeout(8_000),
      cache: 'no-store',
    },
  );

  if (!res.ok) {
    cachedSheet = undefined;

    throw new Error(
      `Row background reset failed: ${res.status} ${
        (await res.text()).slice(0, 300)
      }`,
    );
  }
}

/**
 * Append any website form submission to the
 * Website Enquiries tab.
 */

export async function appendToSheet(
  form: FormKind,
  data: Record<string, unknown>,
  _submissionId: string,
  createdAt: Date,
): Promise<void> {
  if (!sheetsConfigured()) {
    throw new Error('Google Sheets is not configured');
  }

  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!sheetId) {
    throw new Error('GOOGLE_SHEET_ID is missing');
  }

  /**
   * Combine original submitted fields with
   * existing formatted presentation fields.
   */

  const fields: Record<string, unknown> = {
    ...data,
  };

  for (const [key, value] of presentRows(form, data)) {
    if (formatValue(value) !== '') {
      fields[key] = value;
    }
  }

  const get = (...keys: string[]) =>
    getField(fields, ...keys);

  const isExhibitor = form === 'exhibitor';
  const isVisitor = form === 'visitor';

  const row: string[] = [
    // A - Date & Time
    formatDateTime(createdAt),

    // B - Platform
    'Website',

    // C - Register As
    registerTypes[form],

    // D - Company Name
    get(
      'companyName',
      'company',
      'organization',
      'organisation',
      'businessName',
      'organizationName',
      'organisationName',
    ),

    // E - Contact Person
    get(
      'contactPerson',
      'contactName',
      'contactPersonName',
      'fullName',
      'name',
      'yourName',
    ) ||
      [
        get('firstName', 'givenName'),
        get('lastName', 'surname'),
      ]
        .filter(Boolean)
        .join(' '),

    // F - Designation
    get(
      'designation',
      'jobTitle',
      'position',
      'jobDesignation',
      'role',
    ),

    // G - Email Id
    get(
      'emailId',
      'email',
      'emailAddress',
      'businessEmail',
      'workEmail',
    ),

    // H - Mobile No.
    get(
      'mobileNo',
      'mobile',
      'phone',
      'phoneNumber',
      'mobileNumber',
      'contactNumber',
      'telephone',
      'whatsapp',
      'whatsappNumber',
    ),

    // I - Website
    get(
      'website',
      'websiteUrl',
      'companyWebsite',
      'webAddress',
    ),

    // J - Address
    get(
      'address',
      'companyAddress',
      'postalAddress',
      'officeAddress',
      'businessAddress',
      'streetAddress',
    ),

    // K - Country
    get(
      'country',
      'countryName',
      'countryOfResidence',
    ),

    // L - Booth Size Requirement
    isExhibitor
      ? get(
          'boothSizeRequirement',
          'boothSize',
          'standSize',
          'spaceRequirement',
          'boothRequirement',
          'standSizeRequirement',
          'requiredSpace',
          'exhibitionSpace',
        )
      : '',

    // M - Products/Services to Display
    isExhibitor
      ? get(
          'productsServicesToDisplay',
          'productsServices',
          'products',
          'services',
          'productCategory',
          'productCategories',
          'productsToDisplay',
          'exhibitProducts',
          'exhibitProfile',
        )
      : '',

    // N - Sponsorship/Branding Opportunities Interest
    isExhibitor
      ? get(
          'sponsorshipBrandingOpportunitiesInterest',
          'sponsorshipInterest',
          'sponsorship',
          'brandingInterest',
          'branding',
          'sponsorshipBranding',
          'sponsorshipOpportunities',
          'sponsorshipBrandingInterest',
        )
      : '',

    // O - Visitor Type
    isVisitor
      ? get(
          'visitorType',
          'typeOfVisitor',
          'visitorCategory',
          'businessType',
          'natureOfBusiness',
        )
      : '',

    // P - Area of Interest
    isVisitor
      ? get(
          'areaOfInterest',
          'areasOfInterest',
          'interests',
          'interest',
          'productInterest',
          'productInterests',
          'interestedIn',
        )
      : '',

    // Q - Info. Get From
    get(
      'infoGetFrom',
      'source',
      'informationSource',
      'heardFrom',
      'howDidYouHear',
      'howDidYouHearAboutUs',
      'howDidYouHearAboutTheEvent',
      'hearAbout',
      'referralSource',
      'eventSource',
      'hearAboutUs',
      'heardAbout',
    ),

    // R - Message
    get(
      'message',
      'comments',
      'enquiry',
      'inquiry',
      'query',
      'remarks',
      'additionalInformation',
      'additionalComments',
      'requirements',
    ),

    // S - Correction
    '',

    // T to AB - STATUS 1 to STATUS 9
    ...Array<string>(9).fill(''),
  ];

  /**
   * Append the submission to the Google Sheet.
   * A through AB = 28 fixed columns.
   */

  const range = encodeURIComponent(
    `'${SHEET_TAB}'!A:AB`,
  );

  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/` +
    `${sheetId}/values/${range}:append` +
    `?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;

  const res = await fetch(url, {
    method: 'POST',

    headers: {
      Authorization: `Bearer ${await accessToken()}`,
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      majorDimension: 'ROWS',
      values: [row],
    }),

    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(
      `Sheets append failed: ${res.status} ${
        (await res.text()).slice(0, 300)
      }`,
    );
  }

  /**
   * Reset only the newly appended row to white.
   * A formatting failure must not fail the saved submission.
   */

  try {
    const result = (await res.json()) as {
      updates?: {
        updatedRange?: string;
      };
    };

    const updatedRange = result.updates?.updatedRange;

    if (!updatedRange) {
      throw new Error(
        'Google Sheets did not return the updated row range',
      );
    }

    await resetRowBackground(
      sheetId,
      updatedRange,
    );
  } catch (error) {
    console.error(
      'Google Sheets row background reset failed:',
      error,
    );
  }
}

/**
 * Return the same header structure for every form.
 * Preserves compatibility with existing callers.
 */

export function sheetHeader(
  _form?: FormKind,
): string[] {
  return [...SHEET_HEADERS];
}
