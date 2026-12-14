import ExhibitorForm from '@/components/forms/ExhibitorForm';
import ContactList from '@/components/ui/ContactList';
import Container from '@/components/ui/Container';
import NextSteps from '@/components/ui/NextSteps';
import Section from '@/components/ui/Section';
import { contacts } from '@/config/site';

export default function StandEnquiry() {
  const exhibitorContacts = contacts.filter((c) => /exhibitor|stand/i.test(c.role));
  return (
    <Section tone="sand">
      <Container className="grid gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
        <ExhibitorForm />
        <aside className="space-y-6 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)] lg:self-start">
          <NextSteps
            steps={[
              'Your enquiry is saved and passed to the organising team straight away.',
              'They reply with available stand locations, stand types and pricing.',
              'Once you confirm, you receive the exhibitor information to plan your participation.',
            ]}
          />
          <ContactList title="Prefer to talk?" items={exhibitorContacts} />
        </aside>
      </Container>
    </Section>
  );
}
