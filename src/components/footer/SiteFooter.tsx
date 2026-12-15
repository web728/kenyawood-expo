
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import Container from '@/components/ui/Container';
import {
  contacts,
  event,
  organisers,
  SITE_NAME,
  supporters,
  telHref,
} from '@/config/site';

const columns = [
  {
    title: 'Exhibit',
    links: [
      { label: 'Why Exhibit', href: '/why-exhibit' },
      { label: 'Exhibitor Profile', href: '/exhibitor-profile' },
      { label: 'Book a Stand', href: '/exhibitor-registration' },
      { label: 'Event Brochure', href: '/downloads/event-brochure' },
    ],
  },
  {
    title: 'Visit',
    links: [
      { label: 'Why Visit', href: '/why-visit' },
      { label: 'Visitor Profile', href: '/visitor-profile' },
      { label: 'Visitor Registration', href: '/visitor-registration' },
      { label: 'Plan Your Visit', href: '/venue' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About the Expo', href: '/about-show' },
      { label: 'Organisers', href: '/about-organizers' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'FAQs', href: '/faq' },
    ],
  },
];

export default function SiteFooter() {
  const team = contacts.slice(0, 2);

  return (
    <footer className="bg-charcoal-950 text-sand-300">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr] lg:gap-16 lg:py-20">
        <div className="space-y-6">
          <Logo variant="light" className="w-44" />

          <p className="max-w-sm text-sm leading-relaxed">
            {SITE_NAME} is a B2B trade exhibition for woodworking machinery,
            panels, laminates, timber, finishes, furniture hardware and wood
            products in Nairobi, Kenya.
          </p>

          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="font-semibold text-ochre-400">
                {event.datesLabel}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-ochre-400"
              />
              {event.venue.full}
            </li>
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1.5fr]">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-sand-50">
                {col.title}
              </h2>

              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-ochre-400"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-sand-50">
              Talk to the team
            </h2>

            <ul className="mt-4 space-y-4 text-sm">
              {team.map((c) => (
                <li key={c.email} className="space-y-1">
                  <p className="font-medium text-sand-100">
                    {c.name}
                  </p>

                  <a
                    href={telHref(c.phone)}
                    className="flex items-center gap-2 hover:text-ochre-400"
                  >
                    <Phone
                      aria-hidden="true"
                      className="size-3.5 shrink-0"
                    />
                    {c.phone}
                  </a>

                  <a
                    href={`mailto:${c.email}`}
                    className="flex items-center gap-2 [overflow-wrap:anywhere] hover:text-ochre-400"
                  >
                    <Mail
                      aria-hidden="true"
                      className="size-3.5 shrink-0"
                    />
                    {c.email}
                  </a>
                </li>
              ))}

              <li>
                <Link
                  href="/contact"
                  className="font-semibold text-ochre-400 hover:text-ochre-300"
                >
                  All contacts →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-sand-50/10">
        {/* Extra space for the floating WhatsApp button. */}
        <Container className="flex flex-col gap-8 pt-8 pb-24 md:flex-row md:items-center md:justify-between">

          {/* Organisers and Supporters */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">

            <p className="text-xs uppercase tracking-[0.16em] text-sand-400">
              Organised by
            </p>

            {organisers.map((o) => {
              const isFuturex =
                o.id.toLowerCase().includes('futurex') ||
                o.name.toLowerCase().includes('futurex');

              return isFuturex ? (
                <span
                  key={o.id}
                  className="inline-flex items-center justify-center rounded-ui  px-3 py-2"
                >
                  <Image
                    src="/logos/futurex-logo.png"
                    alt={`${o.name} logo`}
                    width={180}
                    height={60}
                    sizes="140px"
                    className="h-8 w-auto max-w-[140px] object-contain"
                    style={{ width: 'auto' }}
                  />
                </span>
              ) : (
                <Image
                  key={o.id}
                  src={o.logoReverse}
                  alt={o.name}
                  width={o.logoWidth}
                  height={o.logoHeight}
                  sizes="140px"
                  className={
                    o.id === 'etsipl'
                      ? 'h-12 w-auto'
                      : 'h-7 w-auto'
                  }
                />
              );
            })}

            <p className="text-xs uppercase tracking-[0.16em] text-sand-400">
              Supported by
            </p>

            {supporters.map((s) => (
              <span
                key={s.id}
                className="rounded-ui bg-white px-2 py-1.5"
              >
                <Image
                  src={s.logo}
                  alt={s.name}
                  width={s.logoWidth}
                  height={s.logoHeight}
                  sizes="120px"
                  className="h-7 w-auto"
                />
              </span>
            ))}
          </div>

          {/* Copyright and Footer Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-sand-400">
            <p>
              © {new Date().getFullYear()} {SITE_NAME}
            </p>

            <Link
              href="/privacy-policy"
              className="hover:text-ochre-400"
            >
              Privacy policy
            </Link>

            <Link
              href="/contact"
              className="hover:text-ochre-400"
            >
              Contact
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
