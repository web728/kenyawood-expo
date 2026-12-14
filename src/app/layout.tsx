import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Inter, Instrument_Serif } from 'next/font/google';
import SiteFooter from '@/components/footer/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import MotionProvider from '@/components/motion/MotionProvider';
import { event, SITE_NAME, SITE_URL } from '@/config/site';
import '@/styles/globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
  weight: '400',
  style: ['italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} ${event.year} | ${event.datesLabel}, Nairobi`,
    template: `%s | ${event.shortName}`,
  },
  description: `${SITE_NAME} ${event.year}: the B2B wood, woodworking machinery and furniture production exhibition at the ${event.venue.full}, ${event.datesLabel}.`,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  // Paste the Search Console HTML-tag token into this env var if you verify by meta tag
  // (DNS verification of the domain property is recommended instead).
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  themeColor: '#161110',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-ui focus:bg-ochre-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-charcoal-950"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
