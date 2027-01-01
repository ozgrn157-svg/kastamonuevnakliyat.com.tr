import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Nakliyat Fiyatları ve Teklif",
  description: "Nakliye fiyatını etkileyen unsurları öğrenin, bilgilerinizi gönderip teklif isteyin.",
  alternates: { canonical: "/kastamonu-nakliyat-fiyatlari" },
  openGraph: {
    title: "Kastamonu Nakliyat Fiyatları ve Teklif | Yalçınkaya Nakliye",
    description: "Nakliye fiyatını etkileyen unsurları öğrenin, bilgilerinizi gönderip teklif isteyin.",
    url: "/kastamonu-nakliyat-fiyatlari",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu nakliyat fiyat teklifi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Kastamonu Nakliyat Fiyatları ve Teklif", serviceType: "Nakliyat teklifi", description: "Nakliye fiyatını etkileyen unsurlar ve teklif süreci.", provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url }, areaServed: { "@type": "City", name: "Kastamonu" }, url: `${siteConfig.url}/kastamonu-nakliyat-fiyatlari` },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Kastamonu Nakliyat Fiyatları", item: `${siteConfig.url}/kastamonu-nakliyat-fiyatlari` },
      ] },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Fiyat ve Teklif" title="KASTAMONU NAKLİYAT FİYATLARI NASIL BELİRLENİR?" lead="Fiyat; eşya miktarı, mesafe, kat, asansör, tarih ve ek hizmetlere göre değişir." crumb={{ label: "Nakliyat Fiyatları" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">FİYATI ETKİLEYEN UNSURLAR</h2>
            <p>Eşya hacmi, kat ve asansör durumu, iki adres arası mesafe, paketleme, montaj ve taşıma tarihi (ay sonu ve hafta sonu yoğun olabilir).</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">TEKLİFLERİ KARŞILAŞTIRIRKEN</h2>
            <p>Paketleme malzemesi dahil mi? Dış cephe asansörü ayrı mı? KDV ve fatura? Kapora ve iptal koşulu? Yetki belgesi ve sigorta var mı? Yalnızca en düşük rakama değil, kapsama bakın.</p>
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