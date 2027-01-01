import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Taşköprü Nakliyat | Yalçınkaya Nakliye",
  description: "Kastamonu Taşköprü ilçesi ve merkez arası ev ve eşya taşıma için adres, kat ve tarih bilgilerinizi iletin.",
  alternates: { canonical: "/kastamonu-taskopru-nakliyat" },
  openGraph: {
    title: "Kastamonu Taşköprü Nakliyat | Yalçınkaya Nakliye | Yalçınkaya Nakliye",
    description: "Kastamonu Taşköprü ilçesi ve merkez arası ev ve eşya taşıma için adres, kat ve tarih bilgilerinizi iletin.",
    url: "/kastamonu-taskopru-nakliyat",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu Taşköprü nakliyat hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Kastamonu Taşköprü Nakliyat", serviceType: "İlçe nakliyat", description: "Kastamonu Taşköprü ilçesi ve merkez arası ev ve eşya taşıma.", provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url }, areaServed: [{ "@type": "City", name: "Kastamonu" }, { "@type": "AdministrativeArea", name: "Taşköprü" }], url: `${siteConfig.url}/kastamonu-taskopru-nakliyat` },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Hizmet Bölgeleri", item: `${siteConfig.url}/kastamonu-hizmet-bolgeleri` },
        { "@type": "ListItem", position: 3, name: "Kastamonu Taşköprü Nakliyat", item: `${siteConfig.url}/kastamonu-taskopru-nakliyat` },
      ] },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Hizmet Bölgeleri" title="KASTAMONU TAŞKÖPRÜ NAKLİYAT" lead="Kastamonu merkeze doğu yönünde. İlçe içi ve merkez arası ev ve iş yeri taşıma." crumb={{ label: "Taşköprü Nakliyat" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HİZMET KAPSAMI</h2>
            <p>Kastamonu Taşköprü ilçesi ile Kastamonu merkez arasında ev ve eşya taşıma talepleriniz için adres, kat, eşya miktarı ve tarih bilgilerinizi iletin. Uygunluk ve güzergâh taşıma öncesinde teyit edilir.</p>
            <p>Sarımsak ticaretiyle bilinen ilçede, talep olması halinde iş yeri taşıma da planlanır.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">TEKLİF İÇİN PAYLAŞMANIZ GEREKENLER</h2>
            <ul>
              <li>Alınacak ve teslim edilecek adres (ilçe / mahalle)</li>
              <li>Taşınacak evin oda sayısı ve yaklaşık eşya miktarı</li>
              <li>Mevcut ve yeni adresin kat bilgisi</li>
              <li>Binalarda yük asansörü bulunup bulunmadığı</li>
              <li>Tercih edilen taşıma tarihi</li>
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
