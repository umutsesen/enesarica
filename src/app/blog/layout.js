import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Spor, denge ve fizyoterapi yazıları | Fzt. Enes Arıca',
  description: 'Antrenman günlüğü örnekleri, spora dönüşte sorulacak sorular, merdivende denge ve ilk fizyoterapi görüşmesine hazırlık üzerine yazılar.',
  path: '/blog',
});

export default function BlogLayout({ children }) {
  return children;
}
