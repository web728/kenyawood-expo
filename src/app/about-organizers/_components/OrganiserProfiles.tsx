import LogoPlate from '@/components/brand/LogoPlate';
import OrganiserCard from '@/components/brand/OrganiserCard';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { event, organisers, supporters } from '@/config/site';

export default function OrganiserProfiles() {
  const kncci = supporters[0];
  return (
    <Section labelledBy="organisers-title">
      <Container className="space-y-12">
        <SectionHeading
          id="organisers-title"
          eyebrow="Joint organisers"
          title={
            <>
              Two organisers, <em>one show</em>
            </>
          }
          lead="Kenya Wood International Expo is jointly organised by two Indian exhibition companies."
        />
        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          {organisers.map((o) => (
            <StaggerItem key={o.id} className="h-full">
              <OrganiserCard organiser={o} detailed />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid items-center gap-8 rounded-panel border border-ink/10 bg-white p-7 sm:p-10 md:grid-cols-[auto_1fr]">
          <LogoPlate
            src={kncci.logo}
            alt={`${kncci.name} logo`}
            width={kncci.logoWidth}
            height={kncci.logoHeight}
            chip
            className="h-28 w-full rounded-ui md:w-64"
          />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-acacia-700">Supported by</p>
            <h3 className="font-display text-xl font-semibold text-ink">{kncci.name}</h3>
            <p className="text-sm leading-relaxed text-ink-soft">
              The {event.year} edition is supported by KNCCI, Kenya’s national chamber of commerce and industry, as
              listed in the official {event.year} brochure.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
