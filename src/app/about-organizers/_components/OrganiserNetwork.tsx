import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import ContactCards from '@/components/ui/ContactCards';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

const sister = [
  { name: 'Bangladesh Wood International Expo', url: 'https://bangladeshwoodexpo.com/', city: 'Dhaka' },
  { name: 'Nepal Wood International Expo', url: 'https://nepalwood.com.np/', city: 'Kathmandu' },
];

export default function OrganiserNetwork() {
  return (
    <Section tone="sand" labelledBy="team-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="space-y-8">
          <SectionHeading
            id="team-title"
            eyebrow="The team"
            title={
              <>
                Speak to the <em>organisers</em>
              </>
            }
            lead="Stand bookings, sponsorship and visitor questions are handled by the organiser teams in India, with a booking partner for companies in China."
          />
          <div className="rounded-panel border border-ink/10 bg-white p-6">
            <h3 className="font-display text-base font-semibold text-ink">Sister wood-industry expos by Futurex</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {sister.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center justify-between gap-4 text-ink-soft hover:text-ochre-700"
                  >
                    <span>
                      {s.name} <span className="text-ink-muted">· {s.city}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactCards />
      </Container>
    </Section>
  );
}
