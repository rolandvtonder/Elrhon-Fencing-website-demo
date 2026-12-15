import {photo, photoUrl} from '../data/photos';
import {u} from '../lib/url';

/**
 * A photo from public/media with both sizes in srcset and real width/height,
 * so the browser reserves its space before it loads (no layout shift).
 */
export function Img({
  slug,
  className = '',
  sizes = '100vw',
  eager = false,
  alt,
}: {
  slug: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
  alt?: string;
}) {
  const p = photo(slug);
  const small = p.sizes[0];
  return (
    <img
      src={u(photoUrl(p))}
      srcSet={p.sizes.map((s) => `${u(`/media/${p.slug}-${s.w}.webp`)} ${s.w}w`).join(', ')}
      sizes={sizes}
      width={small.w}
      height={small.h}
      alt={alt ?? p.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      className={className}
    />
  );
}
