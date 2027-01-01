import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServicesGrid from "@/components/ServicesGrid";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Evden eve nakliyat, şehirler arası nakliyat, ofis ve iş yeri taşımacılığı ile parça eşya taşımacılığı hizmetleri. Yalçınkaya Nakliye & Taşımacılık.",
  alternates: { canonical: "/hizmetlerimiz" },
  openGraph: {
    title: "Hizmetlerimiz | Yalçınkaya Nakliye & Taşımacılık",
    description: "Evden eve, şehirler arası, ofis ve parça eşya taşımacılığı.",
    url: "/hizmetlerimiz",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title="TAŞIMA HİZMETLERİMİZ"
        lead="Her taşıma ihtiyacı farklıdır. Aşağıdaki hizmetlerden hangisinin size uygun olduğunu birlikte belirleyelim."
        crumb={{ label: "Hizmetlerimiz" }}
      />

      <section className="section">
        <div className="container">
          <ServicesGrid />
        </div>
      </section>

      <section className="section theme-beige">
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <h2>HANGİ HİZMETİN SİZE UYGUN OLDUĞUNU BİLMİYOR MUSUNUZ?</h2>
              <p>Eşyalarınızı ve taşıma detaylarınızı paylaşın, en uygun çözümü birlikte seçelim.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/iletisim#teklif" className="btn btn-primary">
                Teklif Al <Icon name="arrow" size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
