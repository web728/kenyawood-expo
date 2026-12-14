import manifest from '@/data/image-manifest.json';
import type { GalleryCategory, ManifestImage } from '@/types';

const images = manifest.images as ManifestImage[];
const bySrc = new Map(images.map((img) => [img.src, img]));

/** Returns manifest data (dimensions, blur placeholder, alt) for a public image path. */
export function getImage(src: string): ManifestImage {
  const img = bySrc.get(src);
  if (!img) throw new Error(`Image not found in manifest: ${src}. Run "npm run images".`);
  return img;
}

/** Convenience: looks up a gallery photo by its file name (without extension). */
export function photo(name: string): ManifestImage {
  const img = images.find((i) => i.src.endsWith(`/${name}.webp`) || i.src.endsWith(`/${name}.jpg`));
  if (!img) throw new Error(`Photo not found in manifest: ${name}`);
  return img;
}

export function galleryImages(): ManifestImage[] {
  return images.filter((img) => img.gallery);
}

export function galleryCategories(): GalleryCategory[] {
  const used = new Set(galleryImages().map((i) => i.category));
  return (manifest.categories as GalleryCategory[]).filter((c) => used.has(c.id));
}
