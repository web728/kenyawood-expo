import Link from 'next/link';
import Container from '@/components/ui/Container';
import { contacts, SITE_NAME } from '@/config/site';

const sections: { h: string; p: string[]; links?: { href: string; label: string }[] }[] = [
  {
    h: 'Who we are',
    p: [
      `This website promotes ${SITE_NAME}, organised by Futurex Trade Fair & Events Pvt. Ltd. (New Delhi, India) and Exhibitions & Trade Services India Pvt. Ltd. (Navi Mumbai, India). In this policy, "we" means the organisers.`,
    ],
  },
  {
    h: 'What we collect',
    p: [
      'When you submit a stand enquiry, visitor registration, brochure request or contact message, we collect the details you enter: typically your name, company, job title, email address, phone number, country and, depending on the form, your products of interest, stand requirements or message.',
      'We also record technical information needed to protect the forms from abuse, such as the time of submission, your IP address and browser user agent.',
    ],
  },
  {
    h: 'How we use it',
    p: [
      'We use your details to respond to your enquiry, send stand options and pricing, confirm your registration, share the event brochure and keep you informed about the expo you asked about. We do not sell your personal information.',
    ],
  },
  {
    h: 'Where it is stored and who can see it',
    p: [
      'Submissions are stored in a secure database and may be copied to the organisers’ internal spreadsheets and email inboxes so the event team can follow up. Access is limited to the organisers’ staff and the service providers who host these systems for us.',
    ],
  },
  {
    h: 'Spam protection (Google reCAPTCHA)',
    p: [
      'Our forms use Google reCAPTCHA to check that submissions come from people rather than automated programs. reCAPTCHA collects hardware and software information, such as device and application data, and sends it to Google for analysis. Its use is subject to the Google Privacy Policy and Terms of Service.',
    ],
    links: [
      { href: 'https://policies.google.com/privacy', label: 'Google Privacy Policy' },
      { href: 'https://policies.google.com/terms', label: 'Google Terms of Service' },
    ],
  },
  {
    h: 'How long we keep it',
    p: [
      'We keep enquiry and registration records for as long as they are needed to organise the current and future editions of the expo, after which they are deleted or anonymised. You can ask us to delete your details at any time.',
    ],
  },
  {
    h: 'Your rights',
    p: [
      'You can ask to see the personal information we hold about you, correct it, ask us to delete it, or object to us using it to send you event information. If you are in Kenya, you also have rights under the Data Protection Act, 2019. To make a request, contact us using the details below.',
    ],
  },
  {
    h: 'Changes to this policy',
    p: ['We may update this policy when our forms or services change. The date at the top shows when it was last updated.'],
  },
];

export default function PolicyBody() {
  const primary = contacts[0];
  return (
    <section className="bg-sand-50 py-section">
      <Container>
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.h} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-ink">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t.slice(0, 32)} className="leading-relaxed text-ink-soft">
                  {t}
                </p>
              ))}
              {s.links && (
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {s.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener"
                      className="font-semibold text-ochre-700 underline decoration-ochre-300 underline-offset-4"
                    >
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </div>
          ))}
          <div className="space-y-3 rounded-panel border border-ink/10 bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-ink">Contact us about privacy</h2>
            <p className="leading-relaxed text-ink-soft">
              Email{' '}
              <a href={`mailto:${primary.email}`} className="font-semibold text-ochre-700 underline underline-offset-4">
                {primary.email}
              </a>{' '}
              or use the{' '}
              <Link href="/contact" className="font-semibold text-ochre-700 underline underline-offset-4">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
