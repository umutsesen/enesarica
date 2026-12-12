import Link from 'next/link';

export default function Explore() {
  return (
    <section className="discover-topics">
      <div>
        <h2>Hangi konuda okumak istersiniz?</h2>
        <Link className="discover-all" href="/hastaliklar">Tüm sorular →</Link>
      </div>
      <nav aria-label="Hastalıklar ve belirtiler">
        <Link href="/blog/siyatik-agrisi-evde">Siyatik</Link>
        <Link href="/calisma-alanlari/skolyoz-schroth">Skolyoz</Link>
        <Link href="/blog/ofiste-boyun-agrisi">Boyun ağrısı</Link>
        <Link href="/blog/boyun-fitigi-ameliyat-gerekir-mi">Boyun fıtığı</Link>
      </nav>
    </section>
  );
}
