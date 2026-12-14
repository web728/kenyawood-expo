import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import ButtonLink from '@/components/ui/ButtonLink';
import CtaBand from '@/components/ui/CtaBand';
import PageHero from '@/components/ui/PageHero';
import { getZone, zones } from '@/data/zones';
import { photo } from '@/lib/images';
import { breadcrumbNode, graph } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import OtherZones from './_components/OtherZones';
import ZoneDetail from './_components/ZoneDetail';

type Params = { zone: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return zones.map((z) => ({ zone: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const zone = getZone((await params).zone);
  if (!zone) return {};
  return pageMetadata({
    title: zone.seoTitle,
    description: zone.seoDescription,
    path: `/exhibitor-profile/${zone.slug}`,
    og: 'exhibit',
  });
}

export default async function ZonePage({ params }: { params: Promise<Params> }) {
  const zone = getZone((await params).zone);
  if (!zone) notFound();
  const index = zones.findIndex((z) => z.slug === zone.slug);
  const img = photo(zone.image);
  const trail = [
    { name: 'Exhibitor Profile', path: '/exhibitor-profile' },
    { name: zone.title, path: `/exhibitor-profile/${zone.slug}` },
  ];

  return (
    <>
      <JsonLd data={graph(breadcrumbNode(trail))} />
      <PageHero
        trail={trail}
        eyebrow={`Zone ${String(index + 1).padStart(2, '0')} · Exhibitor profile`}
        title={zone.title}
        lead={zone.intro}
        actions={
          <>
            <ButtonLink href={`/exhibitor-registration?zone=${zone.slug}`}>Book a stand in this zone</ButtonLink>
            <ButtonLink href="/visitor-registration" variant="ghost" icon="none">
              Register to visit
            </ButtonLink>
          </>
        }
        aside={
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-panel bg-charcoal-800 ring-1 ring-sand-50/10">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority
                placeholder="blur"
                blurDataURL={img.blurDataURL}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-sand-400">{img.caption}, previous edition</figcaption>
          </figure>
        }
      />
      <ZoneDetail zone={zone} />
      <OtherZones current={zone.slug} />
      <CtaBand
        title={
          <>
            Exhibit in <em>{zone.short}.</em>
          </>
        }
        text="Send a stand enquiry with the products you want to show. The organisers will reply with available space, stand options and pricing."
      />
    </>
  );
}
