import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Şehir İçi Nakliyat",
  description: "Kastamonu merkez içinde ev ve eşya taşıma için adres ve tarih bilginizi iletin.",
  alternates: { canonical: "/kastamonu-sehir-ici-nakliyat" },
  openGraph: {
    title: "Kastamonu Şehir İçi Nakliyat | Yalçınkaya Nakliye",
    description: "Kastamonu merkez içinde ev ve eşya taşıma için adres ve tarih bilginizi iletin.",
    url: "/kastamonu-sehir-ici-nakliyat",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu şehir içi nakliyat hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Kastamonu Şehir İçi Nakliyat",
        serviceType: "Şehir içi nakliyat",
        description: "Kastamonu merkez içinde ev ve eşya taşıma.",
        provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url },
        areaServed: { "@type": "City", name: "Kastamonu" },
        url: `${siteConfig.url}/kastamonu-sehir-ici-nakliyat`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Kastamonu Şehir İçi Nakliyat", item: `${siteConfig.url}/kastamonu-sehir-ici-nakliyat` },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Hizmetlerimiz" title="KASTAMONU ŞEHİR İÇİ NAKLİYAT" lead="Merkez içindeki taşımalarda mesafe kısa olsa da süreyi çoğunlukla kat sayısı, park imkânı ve paketleme durumu belirler." crumb={{ label: "Şehir İçi Nakliyat" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">GÜNÜ KOLAYLAŞTIRAN HAZIRLIKLAR</h2>
            <p>Bina yöneticisine haber verin, aracın duracağı yeri boş tutun, yeni evin anahtarını ve elektrik-su durumunu önceden kontrol edin.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">TEKLİF İÇİN GEREKLİ BİLGİLER</h2>
            <ul className="check-list">
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Alınacak ve teslim edilecek adresler</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Kat bilgileri ve asansör durumu</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Taşınacak eşya miktarı</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Tercih edilen taşıma tarihi</span></li>
            </ul>
          </Reveal>
          <Reveal delay={160} className="text-center mt-40"><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/iletisim#teklif" className="btn btn-primary">Taşıma Teklifi Al <Icon name="arrow" size={16} /></Link>
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">WhatsApp&apos;tan Yazın</a> : null}
          </div></Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}