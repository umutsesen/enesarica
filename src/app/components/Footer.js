import gallery from '@/data/gallery.json';
import branches from "@/data/branches";
import Link from "next/link";
import { FaFacebookF, FaPhone, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { getAllPosts } from "@/lib/mdx";

const socialLinks = [
  { icon: FaFacebookF, href: "https://www.facebook.com/fizyones/", label: "Facebook" },
];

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
  const blogPosts = getAllPosts('blog', { includeNoindex: false }).slice(0, 8);

  return (
    <footer className="bg-forest-900 text-gray-400">
      <div className="map-panel">
        <div>
          <strong>Yalova Merkez</strong>
          <p>Rüstem Paşa, Hürriyet Sk. Büyükgümüş İş Merkezi D:30/7</p>
        </div>
        <a className="map-open" href={mapUrl} target="_blank" rel="noopener noreferrer">Google Haritalar’da aç ↗</a>
      </div>
      {/* Top section: Brand description + CTA */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <Link href="/" className="text-lg font-semibold tracking-tight text-white">
                Fzt. Enes Arıca
              </Link>
              <p className="mt-4 text-gray-400 leading-relaxed max-w-lg">
                Fizyoterapist Enes Arıca, bel fıtığı, boyun fıtığı, skolyoz, GTOS terapi, manuel terapi, klinik pilates ve reformer pilates alanlarında ameliyatsız (konservatif) fizyoterapi hizmeti sunmaktadır. Yalova Merkez'deki iletişim noktasında, hekim tanısı ve yönlendirmesi doğrultusunda kişiye özel fizyoterapi programları uygulamaktadır.
              </p>
            </div>
            <div className="lg:text-right">
              <div className="inline-flex flex-col sm:flex-row gap-3">
                <Link
                  href="/iletisim"
                  className="px-7 py-3.5 bg-sage-600 text-white rounded-lg font-medium hover:bg-sage-700 transition-colors text-center"
                >
                  Randevu Al
                </Link>
                <a
                  href="tel:+905546621245"
                  className="px-7 py-3.5 border border-white/20 text-white rounded-lg font-medium hover:bg-white/10 transition-colors text-center"
                >
                  +90 554 662 12 45
                </a>
              </div>
              <div className="mt-5 flex gap-3 lg:justify-end">
                <a className="ig-profile" href={gallery.profile} rel="noopener noreferrer" target="_blank"><i aria-hidden="true" />Instagram ↗</a>
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-sage-400 hover:bg-white/15 transition-colors"
                  >
                    <social.icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
          {/* Sayfalar */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">Sayfalar</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-sage-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Öne Çıkan Rehberler */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">Öne Çıkan Rehberler</h3>
            <ul className="space-y-2.5">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="text-sm hover:text-sage-400 transition-colors line-clamp-1">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Çalışma Alanları İçeriği */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">Çalışma Alanları</h3>
            <ul className="space-y-2.5 text-sm">
              <li>Omurga sağlığı ve ağrı yönetimi</li>
              <li>Schroth ve skolyoz egzersiz yaklaşımı</li>
              <li>Egzersiz planlama ve ev programları</li>
              <li>Genel sağlık ve hareket bilgileri</li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">İletişim</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="tel:+905546621245" className="flex items-center gap-2 hover:text-sage-400 transition-colors">
                  <FaPhone className="w-3 h-3 shrink-0" />
                  +90 554 662 12 45
                </a>
              </li>
              <li>
                <a href="mailto:fizyones77@gmail.com" className="flex items-center gap-2 hover:text-sage-400 transition-colors">
                  <FaEnvelope className="w-3 h-3 shrink-0" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">fizyones77@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/905546621245?text=Merhaba%2C%20fizyoterapistenesarica.com%20%C3%BCzerinden%20yaz%C4%B1yorum.%20Bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sage-400 transition-colors">
                  <FaWhatsapp className="w-3 h-3 shrink-0" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">İletişim</h3>
            <ul className="space-y-2.5 text-sm">
              <li>Yalova Merkez</li>
            </ul>
            <a
              href="https://www.yalovafizyoterapist.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm text-sage-400 hover:text-sage-300 transition-colors"
            >
              Yalova Fizyoterapi &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Fzt. Enes Arıca. Tüm hakları saklıdır.
            <span className="mx-2 opacity-30">|</span>
            <a href="https://denklabs.com" target="_blank" rel="noopener noreferrer" className="hover:text-sage-400 transition-colors">Made by DenkLabs</a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/kvkk" className="hover:text-sage-400 transition-colors">KVKK Aydınlatma</Link>
            <span>&middot;</span>
            <Link href="/gizlilik-politikasi" className="hover:text-sage-400 transition-colors">Gizlilik Politikası</Link>
            <span>&middot;</span>
            <Link href="/cerez-politikasi" className="hover:text-sage-400 transition-colors">Çerez Politikası</Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-5 space-y-2">
          <p className="text-[11px] text-gray-400 text-center">
            Bu web sitesindeki bilgiler genel bilgilendirme amaçlıdır ve hekim değerlendirmesinin yerine geçmez. Tanı ve tıbbi kararlar için mutlaka hekiminize danışınız.
          </p>
          <p className="text-[11px] text-gray-400 text-center">
            İçerik sorumlusu / Veri sorumlusu: Fzt. Enes Arıca &middot; fizyones77@gmail.com &middot; +90 554 662 12 45 &middot; Son güncelleme: 3 Kasım 2026
          </p>
          <p className="text-sm text-gray-300 text-center leading-relaxed">
            Her cerrahi veya girişimsel işlemde sonuçlar kişiden kişiye değişiklik gösterebilir.
            İşlem öncesinde hekiminizden detaylı görüş almanız önerilir.
          </p>
        </div>
      </div>
    </footer>
  );
}
