import type { MetadataRoute } from 'next';
import { SITE_NAME, SITE_SHORT_NAME } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_SHORT_NAME,
    description: 'B2B exhibition for wood, woodworking machinery and furniture production in Nairobi, Kenya.',
    start_url: '/',
    display: 'browser',
    background_color: '#fbf8f3',
    theme_color: '#161110',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
