import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ZoneCard from '@/components/ui/ZoneCard';
import { zones } from '@/data/zones';

export default function WhatYouCanSource() {
  return (
    <Section tone="sand" labelledBy="source-title">
      <Container className="space-y-12">
        <SectionHeading
          id="source-title"
          align="split"
          eyebrow="What you can source"
          title={
            <>
              Products across <em>six zones</em>
            </>
          }
          lead="Open a zone to see every product category exhibitors can show, taken from the official exhibitor profile."
        />
        <StaggerContainer as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((z, i) => (
            <StaggerItem as="li" key={z.slug}>
              <ZoneCard zone={z} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
