import Link from 'next/link';

const topics = [
  { label: 'Pilates', title: 'Klinik pilates ve reformer pilates farkı', text: 'Klinik yaklaşımın mat ve reformer egzersizleriyle nasıl ilişkilendirildiği.', href: '/blog/reformer-klinik-pilates-farklari' },
  { label: 'Denge', title: 'Propriyosepsiyon nedir?', text: 'Bir basamağa çıkarken konum duyusu ile dengenin farklı rolleri.', href: '/blog/propriyoseptif-egzersizler' },
  { label: 'Günlük yaşam', title: 'Ofiste boyun ağrısı', text: 'Masa başında geçen günün düzeni ve hareket molaları.', href: '/blog/ofiste-boyun-agrisi' },
];

export default function LatestArticles() {
  return (
    <section className="topic-section" aria-labelledby="rehberler-baslik">
      <div className="editorial-shell">
        <div className="editorial-heading"><div><p className="eyebrow">Enes Arıca’nın yazıları</p><h2 id="rehberler-baslik">Fizyoterapi rehberleri</h2></div><Link href="/blog" className="editorial-link">Tüm rehberler <span aria-hidden="true">↗</span></Link></div>
        <div className="topic-layout">
          <aside className="column-note">Bir görüşmede tanıyı, egzersiz planını ve takibi kiminle konuşabilirsiniz?<Link href="/blog/ftr-hekimi-fizyoterapist-farki">Hekim ve fizyoterapistin rolleri →</Link></aside>
          <div className="topic-list">{topics.map((topic) => <article key={topic.href}><Link href={topic.href} className="topic-link"><div><p className="eyebrow">{topic.label}</p><h3>{topic.title}</h3><p className="topic-description">{topic.text}</p></div><span className="topic-arrow" aria-hidden="true">↗</span></Link></article>)}</div>
        </div>
        <p className="editorial-disclaimer">Bu içerikler genel bilgilendirme amaçlıdır; hekim değerlendirmesinin yerine geçmez.</p>
      </div>
    </section>
  );
}
