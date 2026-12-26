import Artwork from '@/app/components/Artwork';

import Link from 'next/link';
import { treatments } from '@/data/treatments';

const categories = [
  {
    label: "Omurga ve Ağrı",
    slugs: [
      "bel-fitigi",
      "boyun-fitigi",
      "bel-kaymasi",
      "gtos-terapi",
      "manuel-terapi",
      "fibromiyalji",
    ],
  },
  {
    label: "Hareket ve Performans",
    slugs: ["klinik-pilates", "reformer-pilates", "spor-yaralanmalari"],
  },
  {
    label: "Rehabilitasyon",
    slugs: [
      "skolyoz-schroth",
      "norolojik-rehabilitasyon",
      "ameliyat-sonrasi-rehabilitasyon",
      "diz-protezi-rehabilitasyon",
      "evde-fizyoterapi",
      "onkolojik-rehabilitasyon",
      "pediatrik-rehabilitasyon",
      "yogun-bakim-rehabilitasyonu",
    ],
  },
];

export default function CalismaAlanlariPage() {
  return (
    <div className="field-directory">
      <header className="folio-scene">
        <div>
          <p className="kicker">Fizyoterapist Enes Arıca</p>
          <h1>Çalışma alanlarım</h1>
          <p>Omurgadan spor yaralanmalarına kadar her başlıkta değerlendirme sürecini ve görüşmede sorabileceğiniz soruları bulabilirsiniz.</p>
        </div>
        <Artwork slug="hareket" priority />
      </header>
      <div className="editorial-shell">
        {categories.map(({label, slugs}) => (
          <section key={label}>
            <h2>{label}</h2>
            <ul>
              {slugs.map(slug => treatments.find(item => item.slug === slug)).filter(Boolean).map(item => (
                <li key={item.slug}>
                  <Link href={'/calisma-alanlari/' + item.slug}>{item.title}<span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <nav aria-label="Diğer sayfalar">
          <Link href="/blog">Fizyoterapi yazıları →</Link>
          <Link href="/iletisim">Yalova Merkez · İletişim ve ulaşım →</Link>
        </nav>
      </div>
    </div>
  );
}
