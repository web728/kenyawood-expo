import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import StepList from '@/components/ui/StepList';
import { event } from '@/config/site';

const steps = [
  {
    title: 'Register online',
    text: 'Complete the free visitor registration form with your company details and the products you are interested in.',
  },
  {
    title: 'Plan your days',
    text: `Check the venue, travel and stay information, and look through the six product zones to decide which suppliers to meet.`,
  },
  {
    title: `Visit the show`,
    text: `Come to the ${event.venue.name}, ${event.venue.city}, between ${event.datesLabel}. Bring business cards for supplier meetings.`,
  },
];

export default function HowToVisit() {
  return (
    <Section tone="dark" labelledBy="how-visit-title">
      <Container className="space-y-12">
        <SectionHeading
          id="how-visit-title"
          onDark
          eyebrow="How to visit"
          title={
            <>
              From registration to <em>show floor</em>
            </>
          }
          lead="Registration on this website is free. Entry terms for 2027 will be confirmed by the organisers; entry was free for visitors in 2026."
        />
        <StepList steps={steps} onDark />
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/visitor-registration">Register to visit</ButtonLink>
          <ButtonLink href="/venue" variant="ghost" icon="none">
            Venue and travel
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
