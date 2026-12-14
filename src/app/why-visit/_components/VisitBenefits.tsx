import BenefitGrid from '@/components/ui/BenefitGrid';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { whyVisit } from '@/data/content';

export default function VisitBenefits() {
  return (
    <Section labelledBy="visit-benefits-title">
      <Container className="space-y-12">
        <SectionHeading
          id="visit-benefits-title"
          align="split"
          eyebrow="Six reasons to visit"
          title={
            <>
              Three days that save you <em>months of sourcing</em>
            </>
          }
          lead="Instead of visiting suppliers one by one, see the machinery, materials and fittings you need side by side and talk to the people who make and sell them."
        />
        <BenefitGrid items={whyVisit} />
      </Container>
    </Section>
  );
}
