import Container from '@/components/ui/Container';
import IndustryFacts from '@/components/ui/IndustryFacts';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

export default function WhyKenya() {
  return (
    <Section labelledBy="kenya-title">
      <Container className="space-y-12">
        <SectionHeading
          id="kenya-title"
          align="split"
          eyebrow="Why Nairobi"
          title={
            <>
              East Africa’s furniture market, <em>in numbers</em>
            </>
          }
          lead="The World Bank’s 2015 situational analysis (2013 data) found Kenya was the region’s largest furniture producer, with a sizeable domestic market and a share of demand met by imports."
        />
        <IndustryFacts />
      </Container>
    </Section>
  );
}
