import Image from 'next/image';
import Link from 'next/link';

const topics = [
  { label: 'Pilates', title: 'Klinik pilates ve reformer pilates farkı', text: 'Klinik yaklaşımın mat ve reformer egzersizleriyle nasıl ilişkilendirildiği.', href: '/blog/reformer-klinik-pilates-farklari' },
  { label: 'Denge', title: 'Propriyosepsiyon nedir?', text: 'Bir basamağa çıkarken konum duyusu ile dengenin farklı rolleri.', href: '/blog/propriyoseptif-egzersizler' },
  { label: 'İlk görüşme', title: 'FTR hekimi ile fizyoterapist arasındaki fark', text: 'Tanıdan hareket değerlendirmesine, hangi soruyu kime sorabilirsiniz?', href: '/blog/ftr-hekimi-fizyoterapist-farki' },
];

export default function LatestArticles() {
  return (
    <section className="topic-section" aria-labelledby="rehberler-baslik">
      <div className="editorial-shell">
        <div className="editorial-heading"><div><p className="eyebrow">Enes Arıca’nın yazıları</p><h2 id="rehberler-baslik">Fizyoterapi rehberleri</h2></div><Link href="/blog" className="editorial-link">Tüm rehberler <span aria-hidden="true">↗</span></Link></div>
        <div className="topic-layout">
          <figure className="equipment-figure">
            <div className="equipment-frame"><Image src="/editorial/sports-equipment.webp" alt="Dambıllar ve köpük rulo ile hazırlanmış temsili egzersiz ekipmanı kompozisyonu" fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1239px) 42vw, 500px" className="object-cover" /></div>
            <figcaption>Yapay zekâ ile üretilmiş temsili ekipman görseli.</figcaption>
          </figure>
          <div className="topic-list">{topics.map((topic) => <article key={topic.href}><Link href={topic.href} className="topic-link"><div><p className="eyebrow">{topic.label}</p><h3>{topic.title}</h3><p className="topic-description">{topic.text}</p></div><span className="topic-arrow" aria-hidden="true">↗</span></Link></article>)}</div>
        </div>
        <p className="editorial-disclaimer">Bu içerikler genel bilgilendirme amaçlıdır; hekim değerlendirmesinin yerine geçmez.</p>
      </div>
    </section>
  );
}
