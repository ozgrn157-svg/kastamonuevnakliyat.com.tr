import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon, trustIcon } from "@/components/Icons";
import { trustFeatures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Yalçınkaya Nakliye & Taşımacılık; planlı çalışma, özenli paketleme ve düzenli iletişim ile evden eve, şehirler arası, ofis ve parça eşya taşımacılığı yapar.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda | Yalçınkaya Nakliye & Taşımacılık",
    description: "Planlı çalışma, özenli paketleme ve düzenli iletişimle güvenli taşıma.",
    url: "/hakkimizda",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Bizi Tanıyın"
        title="HAKKIMIZDA"
        lead="Yalçınkaya Nakliye & Taşımacılık, taşıma işini baştan sona planlanan bir süreç olarak ele alır. Eşyalarınızın her biri bizim için önemlidir."
        crumb={{ label: "Hakkımızda" }}
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal variant="left">
              <div className="photo-frame">
                <img
                  src="/media/esya-paketleme.webp"
                  alt="Yalçınkaya Nakliye ekibinin mobilyaları ve kırılacak eşyaları balonlu naylonla paketlemesi"
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
            <Reveal className="prose" variant="right" delay={100}>
              <span className="eyebrow">Çalışma Biçimimiz</span>
              <h2 className="h2">TAŞIMA, PLANLA BAŞLAR.</h2>
              <p>
                Evden eve, şehirler arası, ofis ve parça eşya taşımacılığı yapıyoruz. Her taşımanın kendine özgü
                koşulları vardır: eşya miktarı, kat bilgisi, asansör durumu, mesafe ve tarih. Bu nedenle taşımaya
                başlamadan önce ihtiyacınızı dinler, süreci birlikte planlarız.
              </p>
              <p>
                Paketleme aşamasında eşyalarınızın türüne göre malzeme seçeriz. Kırılacak eşyalar ayrı kutulanır,
                mobilyalar koruyucu örtü ve sarım ile hazırlanır, her kolinin içeriği etiketlenir. Böylece yeni
                adresinizde hangi eşyanın hangi odaya gideceği kolayca anlaşılır.
              </p>
              <p>
                Yükleme, yol ve teslimat boyunca sizinle iletişimi açık tutarız. Eşyalarınız adresinize ulaştığında
                düzenli bir teslimat için yanınızda oluruz.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">İlkelerimiz</span>
            <h2 className="h2">MESAFELER DEĞİŞİR, GÜVEN DEĞİŞMEZ.</h2>
            <p>Çalışmalarımızı bu ilkeler üzerine kuruyoruz.</p>
          </Reveal>
          <div className="process-grid">
            {trustFeatures.map((f, i) => (
              <Reveal key={f.title} className="process-step" delay={i * 100}>
                <div className="step-icon">
                  <Icon name={trustIcon(f.icon)} size={30} />
                </div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section theme-beige">
        <div className="container">
          <Reveal className="cta-band">
            <div>
              <h2>TAŞIMA İHTİYACINIZI BİRLİKTE PLANLAYALIM.</h2>
              <p>Bilgilerinizi paylaşın, size uygun taşıma planı ve teklifi hazırlayalım.</p>
            </div>
            <div className="cta-band-actions">
              <Link href="/iletisim#teklif" className="btn btn-primary">
                Taşıma Teklifi Al <Icon name="arrow" size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
