import { FileText } from 'lucide-react';
import Image from 'next/image';
import BrochureForm from '@/components/forms/BrochureForm';
import CheckList from '@/components/ui/CheckList';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { brochure } from '@/config/site';
import { getImage } from '@/lib/images';

export default function BrochureDownload() {
  const cover = getImage('/images/site/brochure-cover.webp');
  return (
    <Section tone="sand">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <div className="space-y-8">
          <div className="relative mx-auto w-full max-w-sm overflow-hidden sm:-rotate-1 rounded-ui shadow-[0_24px_60px_-20px_rgb(14_10_9/0.45)] ring-1 ring-ink/10 lg:mx-0">
            <Image
              src={cover.src}
              alt="Cover of the Kenya Wood International Expo 2027 brochure: 4th edition, 9–11 June 2027, Sarit Expo Centre, Nairobi"
              width={cover.width}
              height={cover.height}
              placeholder="blur"
              blurDataURL={cover.blurDataURL}
              sizes="(min-width: 1024px) 384px, 90vw"
              priority
            />
          </div>
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-ink">Inside the brochure</h2>
            <CheckList
              columns={1}
              items={[
                'Show profile, dates and venue',
                'Objectives and who you will meet',
                'Full exhibitor profile by product category',
                'Visitor profile',
                'Photographs from the previous edition',
                'Organiser and booking contacts',
              ]}
            />
            <p className="flex items-center gap-2 text-sm text-ink-muted">
              <FileText aria-hidden="true" className="size-4" />
              PDF · {brochure.pages} pages · {brochure.size}
            </p>
          </div>
        </div>
        <BrochureForm />
      </Container>
    </Section>
  );
}
