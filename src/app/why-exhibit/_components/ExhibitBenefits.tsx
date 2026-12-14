import BenefitGrid from '@/components/ui/BenefitGrid';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { whyExhibit } from '@/data/content';

export default function ExhibitBenefits() {
  return (
    <Section labelledBy="benefits-title">
      <Container className="space-y-12">
        <SectionHeading
          id="benefits-title"
          align="split"
          eyebrow="Six reasons to exhibit"
          title={
            <>
              What a stand at Kenya Wood <em>does for your business</em>
            </>
          }
          lead="Exhibiting puts your products, people and pricing in front of a focused trade audience for three days, in the market where you want to grow."
        />
        <BenefitGrid items={whyExhibit} />
      </Container>
    </Section>
  );
}
