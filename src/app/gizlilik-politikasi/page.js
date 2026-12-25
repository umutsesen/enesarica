import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Gizlilik Politikası | Fzt. Enes Arıca',
  description: 'Web sitesi ve üçüncü taraf hizmetlerde veri işleme hakkında bilgiler. Gizlilik ve iletişim başvuruları.',
  path: '/gizlilik-politikasi',
});

export default function GizlilikPolitikasiPage() {
  return (
    <section className="bg-sand-50 py-24">
      <div className="max-w-3xl mx-auto px-6 prose">
        <h1 className="text-3xl md:text-4xl font-semibold text-forest-900 mb-8 tracking-tight">
          Gizlilik Politikasi
        </h1>

        <p>
          Bu gizlilik politikasi, fizyoterapistenesarica.com web sitesini ziyaret ettiginizde
          kisisel verilerinizin nasil toplandigi, kullanildigi ve korundugu
          hakkinda sizi bilgilendirmek amaciyla hazirlanmistir.
        </p>

        <h2>1. Cerez Politikasi</h2>
        <p>
          Web sitemizde yalnizca sitenin teknik olarak duzgun calismasi icin
          gerekli olan zorunlu cerezler kullanilmaktadir. Pazarlama veya analiz
          amacli onaya tabi cerezler kullanilmamaktadir. Kullanilan cerez turleri:
        </p>
        <ul>
          <li>
            <strong>Zorunlu cerezler:</strong> Web sitesinin duzgun calismasi
            icin gerekli olan cerezlerdir.
          </li>
        </ul>
        <p>
          Tarayici ayarlariniz uzerinden cerezleri devre disi birakabilirsiniz.
          Ancak bu durumda web sitesinin bazi ozellikleri duzenli calismayabilir.
          Detayli bilgi icin <a href="/cerez-politikasi">Cerez Politikasi</a>{' '}
          sayfamizi inceleyebilirsiniz.
        </p>

        <h2>2. Form Verileri</h2>
        <p>
          Web sitesinde şu anda iletişim formu bulunmamaktadır. Önceki form gönderimleri Web3Forms aracılığıyla iletilmiştir.
          Daha önce gönderilmiş form bilgileriyle ilgili sorularınızı veri sorumlusuna yöneltebilirsiniz.
        </p>

        <h2>3. Ucuncu Taraf Hizmetler</h2>
        <p>
          Web sitemizde asagidaki ucuncu taraf hizmetler kullanilmaktadir:
        </p>
        <ul>
          <li>
            <strong>Vercel:</strong> Web sitesi barındırma hizmeti ve çerez kullanmayan
            ziyaret istatistikleri (Vercel Web Analytics).
          </li>
          <li>
            <strong>Yazı tipleri:</strong> Sitenin alan adından sunulur; sayfa görüntülenirken
            Google Fonts’a ayrıca istek gönderilmez.
          </li>
        </ul>
        <p>
          İzin verirseniz Vercel Web Analytics çerez kullanmadan toplu ziyaret ve tıklama sayıları sunar. Harita, telefon, e-posta ve WhatsApp bağlantılarının kullanımı sayılır. Bu sayılar bir mesajın gönderildiğini veya randevu alındığını göstermez.</p>
          <p>İstatistikler başlangıçta kapalıdır. Kabul veya ret tercihiniz bu sekmenin oturum belleğinde saklanır. Sayfanın altındaki “İstatistik tercihini değiştir” düğmesinden tercihinizi değiştirebilirsiniz. Reddetmeniz siteyi kullanmanızı etkilemez.</p>
          <p>İstatistiklerde tam sayfa adresi yerine “ana sayfa” veya “rehber” gibi genel bir kategori kullanılır. Bağlantının sayfadaki konumu, yönlendiren sitenin alan adı, ülke, cihaz ve tarayıcı türü ölçülebilir. Konu başlığı, arama parametreleri, telefon numarası ve mesaj metni tıklama verilerine eklenmez. Barındırma ve istatistik hizmetleri kapsamında teknik veriler yurt dışında işlenebilir.
        </p>
        <p>
          Hizmet sağlayıcılar teknik altyapılarında veri işleyebilir. Veri işleme ve aktarım koşullarıyla ilgili
          ayrıntılar için veri sorumlusuna ulaşabilirsiniz. İletişim kanallarına ilişkin bilgi KVKK aydınlatma metninde yer alır.
        </p>

        <h2>5. Veri Saklama Sureleri</h2>
        <p>Saklama koşulları hakkında veri sorumlusundan bilgi isteyebilirsiniz:</p>
        <ul>
          <li>
            <strong>Önceki form gönderimleri:</strong> Saklama ve silme koşulları hakkında veri sorumlusundan bilgi isteyebilirsiniz.
          </li>
          <li>
            <strong>Çerezler:</strong> Saklama süresi kullanılan teknik çerezin işlevine göre değişebilir.
            Tarayıcınızın site verileri bölümünden mevcut çerezleri görüntüleyebilir ve silebilirsiniz.
          </li>
        </ul>

        <h2>6. Guncelleme Politikasi</h2>
        <p>
          Bu gizlilik politikasi, yasal duzenlemeler veya hizmet degisiklikleri
          dogrultusunda guncellenebilir. Guncellemeler bu sayfada
          yayimlanacaktir. Onemli degisiklikler icin web sitemiz uzerinden
          bilgilendirme yapilacaktir.
        </p>

        <h2>7. Iletisim</h2>
        <p>
          Gizlilik politikamiz hakkinda sorulariniz icin bize ulasabilirsiniz:
        </p>
        <p>
          <strong>Veri Sorumlusu:</strong> Enes Arica
          <br />
          <strong>E-posta:</strong> fizyones77@gmail.com
          <br />
          <strong>Telefon:</strong> +90 554 662 12 45
        </p>

        <p className="text-sm text-gray-400 mt-12">
          Son güncelleme: 19 Aralık 2026
        </p>
      </div>
    </section>
  );
}
