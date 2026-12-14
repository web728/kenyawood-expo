import type { Metadata } from 'next';
import Link from 'next/link';
import TreeRings from '@/components/brand/TreeRings';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import Eyebrow from '@/components/ui/Eyebrow';
import Heading from '@/components/ui/Heading';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const links = [
  { href: '/why-exhibit', label: 'Why exhibit' },
  { href: '/why-visit', label: 'Why visit' },
  { href: '/exhibitor-profile', label: 'Exhibitor profile' },
  { href: '/downloads/event-brochure', label: 'Event brochure' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-charcoal-900 text-sand-100">
      <TreeRings className="absolute -right-32 top-0 w-[36rem] opacity-15" />
      <Container className="relative py-28 sm:py-36">
        <div className="max-w-2xl space-y-6">
          <Eyebrow onDark>Error 404</Eyebrow>
          <Heading as="h1" size="display" onDark>
            This page has <em>moved or no longer exists.</em>
          </Heading>
          <p className="text-lg text-sand-300">
            The Kenya Wood website has been rebuilt, so some older addresses have changed. Try one of these pages instead.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-ochre-400 hover:text-ochre-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/">Back to the homepage</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
