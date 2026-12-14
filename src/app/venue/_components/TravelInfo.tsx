import { Car, Hotel, Plane, ShieldCheck } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';

const items = [
  {
    icon: Plane,
    title: 'Flying in',
    text: 'International visitors usually arrive at Jomo Kenyatta International Airport (NBO), Nairobi’s main airport. Allow for city traffic when travelling to Westlands.',
  },
  {
    icon: ShieldCheck,
    title: 'Entry to Kenya',
    text: 'Check whether you need an Electronic Travel Authorisation (eTA) before you travel. Requirements depend on your nationality, so confirm them on the official portal well before your trip.',
    link: { href: 'https://www.etakenya.go.ke/', label: 'eTA Kenya (official portal)' },
  },
  {
    icon: Hotel,
    title: 'Where to stay',
    text: 'Westlands and the surrounding neighbourhoods have a wide choice of hotels close to the venue. Book early: the show runs alongside Kenya Buildcon on the same dates.',
  },
  {
    icon: Car,
    title: 'Getting around',
    text: 'Taxis and app-based ride services are the simplest way to reach the venue. Plan extra time at peak hours, especially on the opening morning.',
  },
];

export default function TravelInfo() {
  return (
    <Section tone="sand" labelledBy="travel-title">
      <Container className="space-y-12">
        <SectionHeading
          id="travel-title"
          align="split"
          eyebrow="Travel and stay"
          title={
            <>
              Planning a trip <em>to Nairobi</em>
            </>
          }
          lead="Practical pointers for exhibitors and visitors travelling to the show. Travel rules change, so always confirm with official sources."
        />
        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text, link }) => (
            <StaggerItem key={title} as="article" className="flex flex-col gap-4 rounded-panel border border-ink/10 bg-white p-6">
              <Icon aria-hidden="true" className="size-6 text-ochre-700" />
              <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
              {link && (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-auto text-sm font-semibold text-ochre-700 underline decoration-ochre-300 underline-offset-4 hover:decoration-ochre-700"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
