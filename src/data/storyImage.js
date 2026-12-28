import artwork from '@/data/artwork.json';

// This guide shares an existing illustration with the same subject.
export function artworkSlug(slug) {
  return slug === 'agirlik-antrenmani-kayit' ? 'hareket' : slug;
}

export function storyImage(origin, path) {
  if (!path.startsWith('/blog/')) return null;
  const slug = artworkSlug(path.slice(6));
  return Object.hasOwn(artwork, slug)
    ? { ...artwork[slug], url: `${origin}/yazi/${slug}.webp` }
    : null;
}
