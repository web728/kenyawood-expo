import { Mail, Phone } from 'lucide-react';
import { telHref } from '@/config/site';
import type { Contact } from '@/types';

/** Compact contact list for form sidebars. */
export default function ContactList({ title, items }: { title: string; items: Contact[] }) {
  return (
    <div className="rounded-panel border border-ink/10 bg-white p-7">
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      <ul className="mt-5 divide-y divide-ink/10">
        {items.map((c) => (
          <li key={c.email} className="space-y-1.5 py-4 first:pt-0 last:pb-0">
            <p className="text-sm font-semibold text-ink">{c.name}</p>
            <p className="text-xs text-ink-muted">
              {c.organisation} · {c.role}
            </p>
            <a href={telHref(c.phone)} className="flex items-center gap-2 text-sm text-ink-soft hover:text-ochre-700">
              <Phone aria-hidden="true" className="size-3.5 text-ochre-700" />
              {c.phone}
            </a>
            <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-sm text-ink-soft [overflow-wrap:anywhere] hover:text-ochre-700">
              <Mail aria-hidden="true" className="size-3.5 shrink-0 text-ochre-700" />
              {c.email}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
