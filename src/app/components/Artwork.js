import Image from 'next/image';
import artwork from '@/data/artwork.json';
import { artworkSlug } from '@/data/storyImage';

// Thumbnails sit inside named links. Only the full-size image needs alternative text.
export default function Artwork({ slug, thumbnail = false, priority = false }) {
  const imageSlug = artworkSlug(slug);
  const item = artwork[imageSlug];
  if (!item) return null;
  const image = (
    <Image
      src={`/yazi/${imageSlug}.webp`}
      width={item.width}
      height={item.height}
      alt={thumbnail ? '' : item.alt}
      unoptimized
      priority={priority}
    />
  );
  if (thumbnail) return <span className="story-thumb">{image}</span>;
  return (
    <figure className="story-art">
      {image}
      <figcaption>{item.width > 600 ? 'Temsili görsel' : 'İllüstrasyon'} · Yapay zekâ ile üretildi</figcaption>
    </figure>
  );
}
