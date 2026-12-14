import LogoPlate from '@/components/brand/LogoPlate';
import OrganiserCard from '@/components/brand/OrganiserCard';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { organisers, supporters } from '@/config/site';

export default function PartnersSection() {
  const kncci = supporters[0];
  return (
    <Section labelledBy="partners-title">
      <Container className="space-y-12">
        <SectionHeading
          id="partners-title"
          align="split"
          eyebrow="Organisers"
          title={
            <>
              Organised by <em>exhibition specialists</em>
            </>
          }
          lead="Two Indian trade-fair organisers run the expo, supported by Kenya’s national chamber of commerce."
        />
        <StaggerContainer className="grid gap-5 md:grid-cols-3">
          {organisers.map((o) => (
            <StaggerItem key={o.id} className="h-full">
              <OrganiserCard organiser={o} />
            </StaggerItem>
          ))}
          <StaggerItem className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-panel border border-ink/10 bg-white">
              <LogoPlate
                src={kncci.logo}
                alt={`${kncci.name} logo`}
                width={kncci.logoWidth}
                height={kncci.logoHeight}
                chip
                className="h-36"
              />
              <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-acacia-700">Supported by</p>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">{kncci.name}</h3>
                <p className="text-xs text-ink-muted">Nairobi, Kenya</p>
              </div>
            </article>
          </StaggerItem>
        </StaggerContainer>
        <LinkArrow href="/about-organizers">About the organisers</LinkArrow>
      </Container>
    </Section>
  );
}
