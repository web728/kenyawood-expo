import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import CheckList from '@/components/ui/CheckList';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { meetList, objectives } from '@/data/content';

export default function Objectives() {
  return (
    <Section tone="dark" labelledBy="objectives-title">
      <Container className="space-y-12">
        <SectionHeading
          id="objectives-title"
          align="split"
          onDark
          eyebrow="Purpose"
          title={
            <>
              Built for <em>business, not browsing</em>
            </>
          }
          lead="The organisers set four objectives for the expo and name the people it aims to bring together."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <StaggerContainer as="ol" className="grid gap-px overflow-hidden rounded-panel border border-sand-50/10 bg-sand-50/10">
            {objectives.map((o, i) => (
              <StaggerItem as="li" key={o} className="flex gap-5 bg-charcoal-900 p-6">
                <span className="font-display text-sm font-semibold tabular-nums text-ochre-400">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sand-100">{o}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <div className="rounded-panel border border-sand-50/10 bg-charcoal-800/60 p-7">
            <h3 className="font-display text-lg font-semibold text-sand-50">Meet the right people</h3>
            <p className="mt-2 text-sm text-sand-300">Who the 2027 brochure says you will meet at the show:</p>
            <CheckList items={meetList} onDark className="mt-6" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
