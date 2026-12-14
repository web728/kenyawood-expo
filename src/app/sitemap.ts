import type { MetadataRoute } from 'next';
import { CONTENT_UPDATED } from '@/config/site';
import { zones } from '@/data/zones';
import { galleryImages } from '@/lib/images';
import { absoluteUrl } from '@/lib/seo/metadata';

/** Every indexable page. Update CONTENT_UPDATED in site config when content changes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED}T00:00:00Z`);
  const paths = [
    '/',
    '/about-show',
    '/about-organizers',
    '/why-exhibit',
    '/exhibitor-profile',
    ...zones.map((z) => `/exhibitor-profile/${z.slug}`),
    '/exhibitor-registration',
    '/why-visit',
    '/visitor-profile',
    '/visitor-registration',
    '/venue',
    '/gallery',
    '/downloads/event-brochure',
    '/faq',
    '/contact',
    '/privacy-policy',
  ];
  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    ...(path === '/gallery' ? { images: galleryImages().map((img) => absoluteUrl(img.src)) } : {}),
  }));
}
