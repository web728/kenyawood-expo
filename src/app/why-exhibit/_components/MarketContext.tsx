import Container from '@/components/ui/Container';
import IndustryFacts from '@/components/ui/IndustryFacts';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

export default function MarketContext() {
  return (
    <Section labelledBy="market-title">
      <Container className="space-y-12">
        <SectionHeading
          id="market-title"
          align="split"
          eyebrow="Market context"
          title={
            <>
              A furniture industry <em>worth serving</em>
            </>
          }
          lead="Independent figures on Kenya’s furniture and timber sector from the World Bank. They describe the market in 2013 and are the most detailed public baseline available."
        />
        <IndustryFacts />
      </Container>
    </Section>
  );
}
