import { Mail, Phone } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger';
import { contacts, telHref } from '@/config/site';
import type { Contact } from '@/types';

/** Named organiser contacts with click-to-call and email links. */
export default function ContactCards({ items = contacts }: { items?: Contact[] }) {
  return (
    <StaggerContainer as="ul" className="grid gap-4 sm:grid-cols-2">
      {items.map((c) => (
        <StaggerItem as="li" key={c.email} className="flex flex-col gap-4 rounded-panel border border-ink/10 bg-white p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ochre-700">{c.role}</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-ink">{c.name}</h3>
            <p className="text-sm text-ink-muted">{c.organisation}</p>
          </div>
          <div className="mt-auto space-y-2 text-sm">
            <a href={telHref(c.phone)} className="flex items-center gap-2.5 text-ink-soft hover:text-ochre-700">
              <Phone aria-hidden="true" className="size-4 text-ochre-700" />
              {c.phone}
            </a>
            <a href={`mailto:${c.email}`} className="flex items-center gap-2.5 text-ink-soft [overflow-wrap:anywhere] hover:text-ochre-700">
              <Mail aria-hidden="true" className="size-4 shrink-0 text-ochre-700" />
              {c.email}
            </a>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
