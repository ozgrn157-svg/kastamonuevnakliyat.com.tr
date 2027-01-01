import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Şehirler Arası Nakliyat",
  description: "Kastamonu çıkışlı şehirler arası ev ve eşya taşıma ihtiyacınız için güzergâh ve taşıma tarihi hakkında bilgi alın.",
  alternates: { canonical: "/kastamonu-sehirler-arasi-nakliyat" },
  openGraph: {
    title: "Kastamonu Şehirler Arası Nakliyat | Yalçınkaya Nakliye",
    description: "Kastamonu çıkışlı şehirler arası ev ve eşya taşıma ihtiyacınız için güzergâh ve taşıma tarihi hakkında bilgi alın.",
    url: "/kastamonu-sehirler-arasi-nakliyat",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu şehirler arası nakliyat hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Kastamonu Şehirler Arası Nakliyat", serviceType: "Şehirler arası nakliyat", description: "Kastamonu çıkışlı şehirler arası ev ve eşya taşıma.", provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url }, areaServed: { "@type": "Country", name: "Türkiye" }, url: `${siteConfig.url}/kastamonu-sehirler-arasi-nakliyat` },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Kastamonu Şehirler Arası Nakliyat", item: `${siteConfig.url}/kastamonu-sehirler-arasi-nakliyat` },
      ] },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Hizmetlerimiz" title="KASTAMONU ŞEHİRLER ARASI NAKLİYAT" lead="Uzun yolda en önemli iki konu eşyanın araç içinde doğru sabitlenmesi ve yükleme-teslim zamanlarının baştan netleşmesidir." crumb={{ label: "Şehirler Arası Nakliyat" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">SÖZLEŞMEDE NETLEŞMESİ GEREKENLER</h2>
            <p>Yükleme ve tahmini teslim günü, aracın size özel mi paylaşımlı mı olacağı, paketleme kapsamı, ödeme planı, hasar bildirim süresi ve sigorta.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">HİZMET VERİLEN GÜZERGÂHLAR</h2>
            <p>Gerçekten hizmet verilen güzergâhlar taşıma öncesinde teyit edilir. Çıkış ve varış adreslerini, eşya miktarını ve tercih ettiğiniz tarihi paylaşarak teklif alabilirsiniz.</p>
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