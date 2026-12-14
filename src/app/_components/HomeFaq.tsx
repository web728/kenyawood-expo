import Container from '@/components/ui/Container';
import FaqList from '@/components/ui/FaqList';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { homeFaqs } from '@/data/faqs';

export default function HomeFaq() {
  return (
    <Section tone="sand" labelledBy="faq-title">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="space-y-6">
          <SectionHeading
            id="faq-title"
            eyebrow="Quick answers"
            title={
              <>
                Before you <em>plan your trip</em>
              </>
            }
            lead="Dates, venue, organisers and what the show covers."
          />
          <LinkArrow href="/faq">All frequently asked questions</LinkArrow>
        </div>
        <FaqList items={homeFaqs} openFirst />
      </Container>
    </Section>
  );
}
