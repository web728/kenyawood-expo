import { Briefcase, Ticket } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import ButtonLink from '@/components/ui/ButtonLink';
import CheckList from '@/components/ui/CheckList';
import Container from '@/components/ui/Container';
import LinkArrow from '@/components/ui/LinkArrow';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils/cn';

const paths = [
  {
    id: 'exhibit',
    icon: Briefcase,
    eyebrow: 'For exhibitors',
    title: 'Put your products in front of the buyers who matter',
    points: [
      'Six zones covering machinery, panels, timber, finishes, fittings and wood products',
      'Meet manufacturers, importers, procurement managers and specifiers',
      'Reach construction buyers at the co-located Kenya Buildcon expo',
      'International booking contacts in India and China',
    ],
    primary: { href: '/exhibitor-registration', label: 'Book a stand' },
    secondary: { href: '/why-exhibit', label: 'Why exhibit' },
    dark: true,
  },
  {
    id: 'visit',
    icon: Ticket,
    eyebrow: 'For trade visitors',
    title: 'Source equipment, materials and partners in one place',
    points: [
      'Compare machinery, boards, finishes and hardware side by side',
      'Talk to manufacturers and distributors about specifications and service',
      'Collect samples for furniture, kitchen and interior projects',
      'Visitor registration on this website is free',
    ],
    primary: { href: '/visitor-registration', label: 'Register to visit' },
    secondary: { href: '/why-visit', label: 'Why visit' },
    dark: false,
  },
];

export default function PathsSection() {
  return (
    <Section tone="sand" labelledBy="paths-title">
      <Container className="space-y-12">
        <SectionHeading
          id="paths-title"
          align="split"
          eyebrow="Take part"
          title={
            <>
              Two ways to make the <em>most of three days</em>
            </>
          }
          lead="Whether you sell into the wood and furniture industry or buy from it, start with the route that fits your business."
        />
        <StaggerContainer className="grid gap-5 lg:grid-cols-2">
          {paths.map(({ id, icon: Icon, eyebrow, title, points, primary, secondary, dark }) => (
            <StaggerItem
              as="article"
              key={id}
              className={cn(
                'flex flex-col gap-6 rounded-panel p-7 sm:p-10',
                dark ? 'bg-charcoal-900 text-sand-100' : 'border border-ink/10 bg-white',
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'inline-flex size-11 items-center justify-center rounded-ui',
                    dark ? 'bg-ochre-500 text-charcoal-950' : 'bg-acacia-50 text-acacia-700',
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <p className={cn('text-xs font-semibold uppercase tracking-[0.16em]', dark ? 'text-ochre-400' : 'text-acacia-700')}>
                  {eyebrow}
                </p>
              </div>
              <h3 className={cn('font-display text-2xl font-semibold leading-tight sm:text-[1.75rem]', dark ? 'text-sand-50' : 'text-ink')}>
                {title}
              </h3>
              <CheckList items={points} columns={1} onDark={dark} />
              <div className="mt-auto flex flex-wrap items-center gap-6 pt-2">
                <ButtonLink href={primary.href} variant={dark ? 'primary' : 'dark'}>
                  {primary.label}
                </ButtonLink>
                <LinkArrow href={secondary.href} onDark={dark}>
                  {secondary.label}
                </LinkArrow>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </Section>
  );
}
