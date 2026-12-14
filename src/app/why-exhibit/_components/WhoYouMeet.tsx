import AudienceSegments from '@/components/ui/AudienceSegments';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

export default function WhoYouMeet() {
  return (
    <Section tone="dark" labelledBy="meet-title">
      <Container className="space-y-12">
        <SectionHeading
          id="meet-title"
          align="split"
          onDark
          eyebrow="Visitor profile"
          title={
            <>
              Who you will <em>meet on your stand</em>
            </>
          }
          lead="The organisers invite trade visitors from across the wood and furniture value chain, as listed in the 2027 brochure."
        />
        <AudienceSegments onDark />
        <LinkArrow href="/visitor-profile" onDark>
          Full visitor profile
        </LinkArrow>
      </Container>
    </Section>
  );
}
