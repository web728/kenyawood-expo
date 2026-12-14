import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import CtaBand from '@/components/ui/CtaBand';
import { event, SITE_NAME } from '@/config/site';
import { brandNode, eventNode, graph, organiserNodes, websiteNode } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import AboutExpo from './_components/AboutExpo';
import ExhibitorZones from './_components/ExhibitorZones';
import GalleryBand from './_components/GalleryBand';
import HomeFaq from './_components/HomeFaq';
import HomeHero from './_components/HomeHero';
import PartnersSection from './_components/PartnersSection';
import PathsSection from './_components/PathsSection';
import WhyKenya from './_components/WhyKenya';

export const metadata: Metadata = pageMetadata({
  title: `${SITE_NAME} ${event.year} | Wood Expo Nairobi`,
  description: `${SITE_NAME} ${event.year}: ${event.datesLabel.replace(` ${event.year}`, '')}, Sarit Expo Centre, Nairobi. Woodworking machinery, panels, timber, finishes and hardware. Book a stand or visit.`,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(brandNode(), websiteNode(), ...organiserNodes(), eventNode())} />
      <HomeHero />
      <AboutExpo />
      <PathsSection />
      <ExhibitorZones />
      <WhyKenya />
      <GalleryBand />
      <PartnersSection />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
