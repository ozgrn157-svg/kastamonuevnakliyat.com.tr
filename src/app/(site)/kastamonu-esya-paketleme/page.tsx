import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Eşya Paketleme ve Mobilya Sökme Takma",
  description: "Taşınma öncesi paketleme ve mobilya sökme-takma kapsamını öğrenin.",
  alternates: { canonical: "/kastamonu-esya-paketleme" },
  openGraph: {
    title: "Kastamonu Eşya Paketleme ve Mobilya Sökme Takma | Yalçınkaya Nakliye",
    description: "Taşınma öncesi paketleme ve mobilya sökme-takma kapsamını öğrenin.",
    url: "/kastamonu-esya-paketleme",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu eşya paketleme hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Kastamonu Eşya Paketleme ve Mobilya Sökme Takma", serviceType: "Eşya paketleme", description: "Taşınma öncesi paketleme ve mobilya sökme-takma.", provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url }, areaServed: { "@type": "City", name: "Kastamonu" }, url: `${siteConfig.url}/kastamonu-esya-paketleme` },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Kastamonu Eşya Paketleme", item: `${siteConfig.url}/kastamonu-esya-paketleme` },
      ] },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Hizmetlerimiz" title="KASTAMONU EŞYA PAKETLEME VE MONTAJ" lead="Cam ve porselen tek tek sarılır, mobilya vidaları etiketli poşete konur." crumb={{ label: "Eşya Paketleme" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HANGİ EŞYA NASIL KORUNUR?</h2>
            <p>Cam ve porselen: tek tek sarılır, koli boşlukları doldurulur, tabaklar dik yerleştirilir. Televizyon: varsa özgün kutusu, yoksa koruyucu örtü. Koltuk ve yatak: toz ve neme karşı kılıf. Mobilya: vidalar parça adıyla etiketli poşete konur.</p>
          </Reveal>
          <Reveal delay={80} className="text-center mt-40"><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/iletisim#teklif" className="btn btn-primary">Taşıma Teklifi Al <Icon name="arrow" size={16} /></Link>
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">WhatsApp&apos;tan Yazın</a> : null}
          </div></Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}