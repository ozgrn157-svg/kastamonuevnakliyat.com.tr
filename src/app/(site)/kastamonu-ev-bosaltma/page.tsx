import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu Ev ve Ofis Boşaltma Hizmeti",
  description: "Boşaltılacak eşyaların listesini ve gideceği adresi paylaşın, kapsamı netleştirelim.",
  alternates: { canonical: "/kastamonu-ev-bosaltma" },
  openGraph: {
    title: "Kastamonu Ev ve Ofis Boşaltma Hizmeti | Yalçınkaya Nakliye",
    description: "Boşaltılacak eşyaların listesini ve gideceği adresi paylaşın, kapsamı netleştirelim.",
    url: "/kastamonu-ev-bosaltma",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu ev boşaltma hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Kastamonu Ev ve Ofis Boşaltma", serviceType: "Ev boşaltma", description: "Boşaltılacak eşyaların taşınması ve yeni adrese götürülmesi.", provider: { "@type": "MovingCompany", name: siteConfig.name, url: siteConfig.url }, areaServed: { "@type": "City", name: "Kastamonu" }, url: `${siteConfig.url}/kastamonu-ev-bosaltma` },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Kastamonu Ev Boşaltma", item: `${siteConfig.url}/kastamonu-ev-bosaltma` },
      ] },
    ],
  };

  return (
    <>
      <PageHero eyebrow="Hizmetlerimiz" title="KASTAMONU EV VE OFİS BOŞALTMA" lead="Boşaltmadan önce eşyaları üç gruba ayırın: taşınacaklar, kalacaklar, elden çıkarılacaklar." crumb={{ label: "Ev Boşaltma" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">KAPSAMIN NETLEŞTİRİLMESİ</h2>
            <p>Ekibe yalnızca etiketli listeyi esas almasını söyleyin. Atık, moloz ve ikinci el alımı hizmetleri ayrı bir kapsam olup verilmiyorsa bu hizmetler varmış gibi gösterilmemelidir.</p>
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