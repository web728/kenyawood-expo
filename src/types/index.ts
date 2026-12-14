import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
  desc?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  items?: NavLink[];
}

export interface Organiser {
  id: string;
  name: string;
  short: string;
  role: string;
  logo: string;
  logoReverse: string;
  logoWidth: number;
  logoHeight: number;
  url: string | null;
  location: string;
  summary: string;
}

export interface Contact {
  name: string;
  organisation: string;
  role: string;
  phone: string;
  email: string;
}

export interface ManifestImage {
  /** Public URL path, e.g. /images/gallery/inauguration/x.webp */
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
  caption: string;
  category: string;
  gallery: boolean;
}

export interface GalleryCategory {
  id: string;
  label: string;
}

export interface Zone {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  image: string;
  /** Plain-language summary used as the page introduction and meta description basis. */
  intro: string;
  /** Products taken from the official exhibitor profile in the 2027 brochure. */
  products: string[];
  /** Who typically sources from this zone (from the brochure visitor profile). */
  buyers: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface Benefit {
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface Faq {
  q: string;
  a: string;
  /** Optional internal link that supports the answer. */
  link?: { href: string; label: string };
}

export interface SourcedFact {
  value: string;
  label: string;
  source: { label: string; url: string };
}
