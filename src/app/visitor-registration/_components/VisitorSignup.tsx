import VisitorForm from '@/components/forms/VisitorForm';
import Container from '@/components/ui/Container';
import EventFacts from '@/components/ui/EventFacts';
import LinkArrow from '@/components/ui/LinkArrow';
import NextSteps from '@/components/ui/NextSteps';
import Section from '@/components/ui/Section';

export default function VisitorSignup() {
  return (
    <Section tone="sand">
      <Container className="grid gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
        <VisitorForm />
        <aside className="space-y-6 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:self-start">
          <EventFacts />
          <NextSteps
            title="After you register"
            steps={[
              'Your registration is saved immediately.',
              'The organisers share show timings and entry details before the event.',
              'Plan which zones and suppliers you want to see.',
            ]}
          />
          <div className="space-y-3 px-1">
            <LinkArrow href="/why-visit">Why visit</LinkArrow>
            <br />
            <LinkArrow href="/venue">Venue and travel</LinkArrow>
          </div>
        </aside>
      </Container>
    </Section>
  );
}
