import GalleryGrid from '@/components/gallery/GalleryGrid';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { galleryCategories, galleryImages } from '@/lib/images';

export default function GallerySection() {
  return (
    <Section labelledBy="photos-title">
      <Container>
        <h2 id="photos-title" className="sr-only">
          Photographs
        </h2>
        <GalleryGrid images={galleryImages()} categories={galleryCategories()} />
        <p className="mt-12 border-t border-ink/10 pt-6 text-xs leading-relaxed text-ink-muted">
          All photographs are from previous editions of Kenya Wood International Expo at the Sarit Expo Centre, Nairobi.
          Exhibitors who would like a copy of a photograph of their stand can ask the organisers through the contact page.
        </p>
      </Container>
    </Section>
  );
}
