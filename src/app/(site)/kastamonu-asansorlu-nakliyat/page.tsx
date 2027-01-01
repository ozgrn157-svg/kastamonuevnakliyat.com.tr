import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, toIntlDigits, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Asansörlü Nakliyat",
  description: "Kastamonu'da yüksek kat eşya taşıma ve asansörlü nakliyat ihtiyacınız için bina ve adres uygunluğunu öğrenin.",
  alternates: { canonical: "/kastamonu-asansorlu-nakliyat" },
  openGraph: {
    title: "Kastamonu Asansörlü Nakliyat | Yalçınkaya Nakliye",
    description: "Kastamonu'da yüksek kat eşya taşıma ve asansörlü nakliyat ihtiyacınız için bina ve adres uygunluğunu öğrenin.",
    url: "/kastamonu-asansorlu-nakliyat",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu asansörlü nakliyat hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Kastamonu Asansörlü Nakliyat",
        serviceType: "Asansörlü nakliyat",
        description: "Kastamonu'da yüksek kat eşya taşıma ve asansörlü nakliyat.",
        provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url },
        areaServed: { "@type": "City", name: "Kastamonu" },
        url: `${siteConfig.url}/kastamonu-asansorlu-nakliyat`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Kastamonu Asansörlü Nakliyat", item: `${siteConfig.url}/kastamonu-asansorlu-nakliyat` },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title="KASTAMONU ASANSÖRLÜ NAKLİYAT"
        lead="Merdivenden inmeyen bir gardırop veya yüksek kattaki bir ev için dış cephe asansörü, eşyayı pencere ya da balkondan doğrudan araca indirmeyi sağlar."
        crumb={{ label: "Asansörlü Nakliyat" }}
      />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HANGİ DURUMDA GEREKİR?</h2>
            <p>Merdiven dar veya dönemeçliyse, eşya bina asansörüne sığmıyorsa veya kat yüksekse dış cephe asansörü uygun bir çözüm olabilir.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">UYGUNLUK İÇİN NELERE BAKILIR?</h2>
            <p>Bina önünde asansör aracının duracağı alan, zeminin eğimi, elektrik hatları ve ağaçlar, pencere veya balkon ölçüsü. Bu dört noktanın fotoğrafını göndermeniz ilk değerlendirmeyi hızlandırır.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">GÜVENLİK</h2>
            <p>Kurulum sırasında alt bölge boşaltılmalı, asansör yalnızca yetkili operatörce kullanılmalıdır. Kuvvetli rüzgâr ve buzda işlem ertelenebilir.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">TEKLİF ÖNCESİ BİLGİLER</h2>
            <ul className="check-list">
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Alınacak ve teslim edilecek adresler</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Kat bilgileri ve bina cephesi fotoğrafları</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Taşınacak büyük eşyaların ölçüleri</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Tercih edilen taşıma tarihi</span></li>
            </ul>
          </Reveal>
          <Reveal delay={320} className="text-center mt-40"><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/iletisim#teklif" className="btn btn-primary">Taşıma Teklifi Al <Icon name="arrow" size={16} /></Link>
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">WhatsApp&apos;tan Yazın</a> : null}
          </div></Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}