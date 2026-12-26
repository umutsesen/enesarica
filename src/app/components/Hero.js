import Image from 'next/image';
import Link from 'next/link';
import { OPENING_HOURS } from '@/lib/site';

export default function Hero() {
  return (
    <section className="portrait" aria-labelledby="hero-heading">
      <div className="editorial-shell">
        <div className="portrait-photo">
          <Image src="/imgs/enes-arica.webp" alt="Fizyoterapist Enes Arıca" fill priority unoptimized />
        </div>
        <h1 id="hero-heading">
          <span>Fizyoterapist</span>
          <b>Enes</b>{' '}<em>Arıca</em>
        </h1>
        <div className="intro-note">
          <p>Bir basamağı inerken dengeyi nasıl koruruz? Sahaya dönüşü nasıl planlarız? Hareket üzerine yazdıklarımı burada bulabilirsiniz.</p>
          <Link href="/blog">Yazıları oku <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="author-address">
          <p>Yalova Merkez</p>
          <span>{OPENING_HOURS}</span>
          <Link href="/iletisim">İletişim ve yol tarifi ↗</Link>
        </div>
      </div>
    </section>
  );
}
