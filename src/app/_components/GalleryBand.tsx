import PhotoStrip from '@/components/gallery/PhotoStrip';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { galleryImages } from '@/lib/images';

export default function GalleryBand() {
  return (
    <Section tone="sand" labelledBy="gallery-title" className="overflow-hidden">
      <Container className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="gallery-title"
          eyebrow="Previous edition"
          title={
            <>
              Scenes from the <em>show floor</em>
            </>
          }
          lead="Inauguration, exhibitor stands and business meetings at the Sarit Expo Centre."
        />
        <LinkArrow href="/gallery" className="shrink-0">
          View the gallery
        </LinkArrow>
      </Container>
      <PhotoStrip images={galleryImages()} />
    </Section>
  );
}
