import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import StepList from '@/components/ui/StepList';

const steps = [
  {
    title: 'Send a stand enquiry',
    text: 'Tell the organisers about your company, the products you want to show and the space you have in mind. It takes about two minutes.',
  },
  {
    title: 'Receive options and pricing',
    text: 'The team replies with available locations, stand types and costs, and answers questions about shipping, setup and the venue.',
  },
  {
    title: 'Confirm and prepare',
    text: 'Once your stand is confirmed, the organisers share the exhibitor information you need to plan your participation.',
  },
];

export default function HowToBook() {
  return (
    <Section tone="sand" labelledBy="book-title">
      <Container className="space-y-12">
        <SectionHeading
          id="book-title"
          eyebrow="How to book"
          title={
            <>
              Booking a stand in <em>three steps</em>
            </>
          }
        />
        <StepList steps={steps} />
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/exhibitor-registration">Start your stand enquiry</ButtonLink>
          <ButtonLink href="/downloads/event-brochure" variant="outline" icon="download">
            Get the brochure
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
