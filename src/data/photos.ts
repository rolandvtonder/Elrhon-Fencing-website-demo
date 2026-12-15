import manifest from './photos.json';
import generated from './photos.generated.json';

export type Photo = {
  slug: string;
  cat: string;
  alt: string;
  sizes: {w: number; h: number}[];
};

const sizes = generated as Record<string, {sizes: {w: number; h: number}[]}>;

export const photos: Photo[] = manifest
  .filter((p) => sizes[p.slug])
  .map((p) => ({slug: p.slug, cat: p.cat, alt: p.alt, sizes: sizes[p.slug].sizes}));

const bySlug = new Map(photos.map((p) => [p.slug, p]));

export function photo(slug: string): Photo {
  const p = bySlug.get(slug);
  if (!p) throw new Error(`Unknown photo "${slug}" — check src/data/photos.json and run npm run images`);
  return p;
}

export const photoUrl = (p: Photo, large = false) => {
  const s = large ? p.sizes[p.sizes.length - 1] : p.sizes[0];
  return `/media/${p.slug}-${s.w}.webp`;
};

/** Labels for the project gallery filters, in display order. */
export const categories: {id: string; label: string}[] = [
  {id: 'clearview', label: 'Clearview & mesh'},
  {id: 'palisade', label: 'Palisade'},
  {id: 'slatted', label: 'Slatted'},
  {id: 'gates', label: 'Gates'},
  {id: 'automation', label: 'Automation'},
  {id: 'electric', label: 'Electric'},
  {id: 'commercial', label: 'Commercial'},
];
