import WhatsAppLink from './WhatsAppLink';
import branches from "@/data/branches";
import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";


const quickLinks = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Hakkımda", href: "/hakkimda" },
  { name: "Çalışma Alanları", href: "/calisma-alanlari" },
  { name: "Blog", href: "/blog" },
  { name: "Sık Sorulan Sorular", href: "/sss" },
  { name: "İletişim", href: "/iletisim" },
];

export default function Footer() {
  const { lat, lng } = branches[0].coordinates;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng;
  const blogPosts = getAllPosts('blog', { includeNoindex: false }).slice(0, 4);

  return (
    <footer className="site-footer">
      <div className="map-panel">
        <div>
          <strong>Yalova Merkez</strong>
          <p>Rüstem Paşa, Hürriyet Sk. Büyükgümüş İş Merkezi D:30/7</p>
        </div>
        <a className="map-open" href={mapUrl} target="_blank" rel="noopener noreferrer">Google Haritalar’da aç ↗</a>
      </div>
      <div className="footer-grid">
        <div className="footer-id">
          <p className="footer-name">Enes Arıca</p>
          <p>Fizyoterapist · Yalova Merkez</p>
          <a href="tel:+905546621245">+90 554 662 12 45</a>
          <a href="mailto:fizyones77@gmail.com">fizyones77@gmail.com</a>
          <WhatsAppLink placement="footer">WhatsApp ↗</WhatsAppLink>
        </div>
        <nav aria-label="Alt menü">
          <h2>Sayfalar</h2>
          {quickLinks.map(link => <Link key={link.href} href={link.href}>{link.name}</Link>)}
          <Link href="/hastaliklar">Hareket ve sağlık</Link>
        </nav>
        <nav aria-label="Öne çıkan rehberler">
          <h2>Öne çıkan rehberler</h2>
          {blogPosts.map(post => <Link key={post.slug} href={'/blog/' + post.slug}>{post.title}</Link>)}
        </nav>
        <nav aria-label="Medya ve bağlantılar">
          <h2>Medya</h2>
          <Link href="/#galeri">Videolar</Link>
          <a href="https://www.yalovafizyoterapist.com" target="_blank" rel="noopener noreferrer">Yalova Merkez bilgileri ↗</a>
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="footer-legal">
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Fzt. Enes Arıca. Tüm hakları saklıdır.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/kvkk" className="hover:text-sage-400 transition-colors">KVKK Aydınlatma</Link>
            <span>&middot;</span>
            <Link href="/gizlilik-politikasi" className="hover:text-sage-400 transition-colors">Gizlilik Politikası</Link>
            <span>&middot;</span>
            <Link href="/cerez-politikasi" className="hover:text-sage-400 transition-colors">Çerez Politikası</Link>
          </div>
        </div>
        <div className="footer-fine">
          <p>
            Bu web sitesindeki bilgiler genel bilgilendirme amaçlıdır ve hekim değerlendirmesinin yerine geçmez. Tanı ve tıbbi kararlar için mutlaka hekiminize danışınız.
          </p>
          <p>
            İçerik sorumlusu / Veri sorumlusu: Fzt. Enes Arıca &middot; fizyones77@gmail.com &middot; +90 554 662 12 45 &middot; Son güncelleme: <time dateTime="2026-12-30">30 Aralık 2026</time>
          </p>
          <p>
            Her cerrahi veya girişimsel işlemde sonuçlar kişiden kişiye değişiklik gösterebilir.
            İşlem öncesinde hekiminizden detaylı görüş almanız önerilir.
          </p>
        </div>
      </div>
    </footer>
  );
}
