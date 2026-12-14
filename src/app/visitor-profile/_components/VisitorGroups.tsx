import AudienceSegments from '@/components/ui/AudienceSegments';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

export default function VisitorGroups() {
  return (
    <Section labelledBy="groups-title">
      <Container className="space-y-12">
        <SectionHeading
          id="groups-title"
          align="split"
          eyebrow="Who visits"
          title={
            <>
              Trade visitors from across the <em>value chain</em>
            </>
          }
          lead="The 2027 brochure lists the professionals the organisers invite. They are grouped here by what they do."
        />
        <AudienceSegments />
      </Container>
    </Section>
  );
}
