import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { SITE_NAME } from '@/config/site';
import { galleryImages } from '@/lib/images';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import GallerySection from './_components/GallerySection';

const trail = [{ name: 'Gallery', path: '/gallery' }];

export const metadata: Metadata = pageMetadata({
  title: `Photo Gallery | ${SITE_NAME}`,
  description: `Photographs from ${SITE_NAME} in Nairobi: the inauguration, exhibitor stands, the exhibition floor and business meetings at the Sarit Expo Centre.`,
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow="Gallery"
        title={
          <>
            Photographs from the <em>show floor</em>
          </>
        }
        lead={`${galleryImages().length} photographs from the previous edition: the inauguration, exhibitor stands, the exhibition hall and business meetings at the Sarit Expo Centre.`}
      />
      <GallerySection />
      <CtaBand />
    </>
  );
}
