import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ZoneCard from '@/components/ui/ZoneCard';
import { zones } from '@/data/zones';

export default function OtherZones({ current }: { current: string }) {
  return (
    <Section tone="dark" labelledBy="other-zones-title">
      <Container className="space-y-10">
        <SectionHeading
          id="other-zones-title"
          onDark
          eyebrow="More zones"
          title={
            <>
              Explore the <em>other zones</em>
            </>
          }
        />
        <StaggerContainer as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((z, i) =>
            z.slug === current ? null : (
              <StaggerItem as="li" key={z.slug}>
                <ZoneCard zone={z} index={i} onDark />
              </StaggerItem>
            ),
          )}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
