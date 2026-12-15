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
       
      </Container>
    </Section>
  );
}
