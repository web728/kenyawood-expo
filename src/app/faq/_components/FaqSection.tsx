import { Mail, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import FaqList from '@/components/ui/FaqList';
import Section from '@/components/ui/Section';
import { waHref } from '@/config/site';
import { faqs } from '@/data/faqs';

export default function FaqSection() {
  return (
    <Section labelledBy="faq-list-title">
      <Container className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <h2 id="faq-list-title" className="sr-only">
            Questions and answers
          </h2>
          <FaqList items={faqs} openFirst />
        </div>
        <aside className="space-y-4 self-start rounded-panel bg-charcoal-900 p-7 text-sand-100 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
          <h2 className="font-display text-xl font-semibold text-sand-50">Still have a question?</h2>
          <p className="text-sm text-sand-300">The organisers answer questions about stands, visiting and sponsorship.</p>
          <Link
            href="/contact"
            className="flex items-center gap-2 text-sm font-semibold text-ochre-400 hover:text-ochre-300"
          >
            <Mail aria-hidden="true" className="size-4" />
            Send a message
          </Link>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 text-sm font-semibold text-ochre-400 hover:text-ochre-300"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Chat on WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </aside>
      </Container>
    </Section>
  );
}
