import type { Metadata } from 'next';
import { event, SITE_NAME, SITE_URL } from '@/config/site';

export type OgImage = 'default' | 'exhibit' | 'visit' | 'brochure';

interface PageMetaInput {
  /** Full, unique <title>. Keep under ~60 characters. */
  title: string;
  /** Unique meta description, ~140–160 characters. */
  description: string;
  /** Canonical path, starting with "/". */
  path: string;
  og?: OgImage;
  noindex?: boolean;
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

/** Builds complete per-page metadata: title, description, canonical, robots, Open Graph and Twitter. */
export function pageMetadata({ title, description, path, og = 'default', noindex = false }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: `/og/og-${og}.jpg`,
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} ${event.year}, ${event.datesLabel}, ${event.venue.full}`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: 'en_GB',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
