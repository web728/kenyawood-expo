import { MessageCircle } from 'lucide-react';
import { waHref } from '@/config/site';

/** Floating WhatsApp shortcut, matching the company sites. */
export default function WhatsAppButton() {
  return (
    <a
      href={waHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the organisers on WhatsApp (opens in a new tab)"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgb(0_0_0/0.55)] transition-transform duration-300 ease-premium hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
