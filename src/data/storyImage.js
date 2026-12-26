import artwork from '@/data/artwork.json';

export function storyImage(origin, path) {
  if (!path.startsWith('/blog/')) return null;
  const slug = path.slice(6);
  return Object.hasOwn(artwork, slug)
    ? { ...artwork[slug], url: `${origin}/yazi/${slug}.webp` }
    : null;
}
