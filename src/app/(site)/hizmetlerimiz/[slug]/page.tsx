import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { getService, services, siteConfig, toIntlDigits, whatsappLink } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const seoMeta: Record<string, { title: string; description: string }> = {
  "evden-eve-nakliyat": {
    title: "Kastamonu Evden Eve Nakliyat",
    description: "Kastamonu ev taşıma ve evden eve nakliye hizmeti için eşya, adres ve tarih bilgilerinizi paylaşın; taşıma teklifinizi alın.",
  },
  "sehirler-arasi-nakliyat": {
    title: "Kastamonu Şehirler Arası Nakliyat",
    description: "Kastamonu çıkışlı şehirler arası ev ve eşya taşıma ihtiyacınız için güzergâh ve taşıma tarihi hakkında bilgi alın.",
  },
  "ofis-ve-is-yeri-tasimaciligi": {
    title: "Kastamonu Ofis Taşıma ve Büro Nakliyat",
    description: "Kastamonu ofis, büro ve iş yeri taşıma ihtiyaçlarınız için taşınacak eşyaları ve çalışma takviminizi birlikte planlayın.",
  },
  "parca-esya-tasimaciligi": {
    title: "Kastamonu Parça Eşya Taşıma",
    description: "Kastamonu'da az eşya, tek parça eşya ve öğrenci eşyası taşıma talebiniz için adres ve eşya bilgilerinizi iletin.",
  },
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Hizmet Bulunamadı" };
  const meta = seoMeta[slug] ?? { title: service.title, description: service.short };
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/hizmetlerimiz/${service.slug}` },
    openGraph: {
      title: `${meta.title} | Yalçınkaya Nakliye`,
      description: meta.description,
      url: `/hizmetlerimiz/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const wa = whatsappLink(`Merhaba, ${service.title} hizmeti hakkında bilgi almak istiyorum.`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.short,
        provider: {
          "@type": "MovingCompany",
          name: siteConfig.name,
          legalName: siteConfig.legalName,
          url: siteConfig.url,
          logo: `${siteConfig.url}/media/logo.png`,
          telephone: `+${toIntlDigits(siteConfig.phone)}`,
          sameAs: [siteConfig.mapsPlaceUrl, siteConfig.corporateUrl],
        },
        areaServed: { "@type": "Country", name: "Türkiye" },
        url: `${siteConfig.url}/hizmetlerimiz/${service.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Hizmetlerimiz", item: `${siteConfig.url}/hizmetlerimiz` },
          { "@type": "ListItem", position: 3, name: service.title, item: `${siteConfig.url}/hizmetlerimiz/${service.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow="Hizmetlerimiz"
        title={service.title}
        lead={service.intro}
        crumb={{ label: "Hizmetlerimiz", href: "/hizmetlerimiz" }}
      >
        <div className="service-meta">
          <span className="chip">Türkiye Geneli</span>
          <span className="chip">Planlı Taşıma</span>
          <span className="chip">Özenli Paketleme</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal className="prose" variant="left">
              <span className="eyebrow">Hizmet Ayrıntıları</span>
              <h2 className="h2">NASIL ÇALIŞIYORUZ?</h2>
              {service.paragraphs.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
              <ul className="check-list">
                {service.bullets.map((b) => (
                  <li key={b}>
                    <span className="tick">
                      <Icon name="check" size={13} strokeWidth={2.4} />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                <Link href="/iletisim#teklif" className="btn btn-dark">
                  Taşıma Teklifi Al <Icon name="arrow" size={16} />
                </Link>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                    WhatsApp&apos;tan Yazın
                  </a>
                ) : (
                  <Link href="/iletisim" className="btn btn-outline-dark">
                    Bize Ulaşın
                  </Link>
                )}
              </div>
            </Reveal>
            <Reveal variant="right" delay={100}>
              <div className="service-hero-media">
                <img src={service.image} alt={service.imageAlt} width={1600} height={1000} loading="lazy" decoding="async" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section theme-beige">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Diğer Hizmetler</span>
            <h2 className="h2">DİĞER HİZMETLERİMİZ</h2>
          </Reveal>
          <div className="related-grid">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 90}>
                <Link href={`/hizmetlerimiz/${o.slug}`} className="related-card" style={{ height: "100%" }}>
                  <h3>{o.title}</h3>
                  <p>{o.short}</p>
                  <span className="more">
                    Detayları İncele <Icon name="arrow" size={13} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
