import Image from 'next/image';
import Link from 'next/link';
import { OPENING_HOURS } from '@/lib/site';

export default function Hero() {
  return (
    <section className="cover" aria-labelledby="hero-heading">
      <div className="editorial-shell">
        <div className="cover-copy">
          <p className="kicker">Yalova Merkez</p>
          <h1 id="hero-heading"><span>Fizyoterapist</span> Enes Arıca</h1>
          <p>Tek bir basamağı inerken dengemizi nasıl koruruz? Sahaya dönüşü nasıl planlarız? Yazılarımda fizyoterapiyi günlük hayattan örneklerle anlatıyorum.</p>
          <nav className="cover-links" aria-label="Tanıtım ve yazılar">
            <Link href="/blog">Yazıları oku <span aria-hidden="true">→</span></Link>
            <Link href="/hakkimda">Hakkımda <span aria-hidden="true">↗</span></Link>
          </nav>
          <div className="cover-note"><span>{OPENING_HOURS}</span><Link href="/iletisim">İletişim ve yol tarifi</Link></div>
        </div>
        <div className="cover-photo">
          <Image src="/imgs/enes-arica.webp" alt="Fizyoterapist Enes Arıca" fill priority unoptimized />
        </div>
      </div>
    </section>
  );
}
