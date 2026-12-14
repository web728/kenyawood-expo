import { event, SITE_NAME, SITE_URL } from '@/config/site';

/** "Add to calendar" file for the show dates (all-day, since hours are not yet published). */
export const dynamic = 'force-static';

const compact = (iso: string) => iso.replace(/-/g, '');

function nextDay(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function GET() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kenya Wood International Expo//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:kenya-wood-expo-${event.year}@${new URL(SITE_URL).host}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    `DTSTART;VALUE=DATE:${compact(event.startDate)}`,
    `DTEND;VALUE=DATE:${compact(nextDay(event.endDate))}`,
    `SUMMARY:${SITE_NAME} ${event.year}`,
    `LOCATION:${event.venue.name}\\, ${event.venue.area}\\, ${event.venue.city}\\, ${event.venue.country}`,
    `DESCRIPTION:Trade exhibition for wood\\, woodworking machinery and furniture production. Register: ${SITE_URL}/visitor-registration`,
    `URL:${SITE_URL}/`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="kenya-wood-expo-${event.year}.ics"`,
      'X-Robots-Tag': 'noindex',
    },
  });
}
