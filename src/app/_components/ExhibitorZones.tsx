import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ZoneCard from '@/components/ui/ZoneCard';
import { zones } from '@/data/zones';

export default function ExhibitorZones() {
  return (
    <Section tone="dark" labelledBy="zones-title" className="overflow-hidden">
      <Container className="space-y-12">
        <SectionHeading
          id="zones-title"
          align="split"
          onDark
          eyebrow="Exhibitor profile"
          title={
            <>
              Six zones across the <em>whole production chain</em>
            </>
          }
          lead="From sawn timber to finished interiors. Every category below comes from the official 2027 exhibitor profile."
        />
        <StaggerContainer as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((zone, i) => (
            <StaggerItem as="li" key={zone.slug}>
              <ZoneCard zone={zone} index={i} onDark />
            </StaggerItem>
          ))}
        </StaggerContainer>
        <LinkArrow href="/exhibitor-profile" onDark>
          See the full exhibitor profile
        </LinkArrow>
      </Container>
    </Section>
  );
}
