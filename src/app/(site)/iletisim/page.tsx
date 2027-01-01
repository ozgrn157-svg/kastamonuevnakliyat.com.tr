import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import { Icon } from "@/components/Icons";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim ve Taşıma Teklifi",
  description:
    "Yalçınkaya Nakliye & Taşımacılık ile iletişime geçin. Kastamonu Merkez / Kastamonu adresindeki merkez ofisimiz, telefon ve WhatsApp hatlarımız ve taşıma teklifi formu.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    title: "İletişim | Yalçınkaya Nakliye & Taşımacılık",
    description: "Taşıma teklifi alın veya bizimle iletişime geçin.",
    url: "/iletisim",
  },
};

export default function ContactPage() {
  const tel1 = telLink(siteConfig.phone);
  const tel2 = telLink(siteConfig.phone2);
  const wa = whatsappLink("Merhaba, Yalçınkaya Nakliye'den taşıma teklifi almak istiyorum.");
  const waGeneral = whatsappLink("Merhaba, Yalçınkaya Nakliye hizmetleri hakkında bilgi almak istiyorum.");
  const corporateLabel = siteConfig.corporateUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "İletişim", item: `${siteConfig.url}/iletisim` },
    ],
  };

  const rows: Array<{
    label: string;
    icon: "phone" | "mail" | "pin" | "clock";
    value: string;
    href: string | null;
    external?: boolean;
  }> = [
    { label: "Santral", icon: "phone", value: siteConfig.phone, href: tel1 },
    { label: "Cep", icon: "phone", value: siteConfig.phone2, href: tel2 },
    {
      label: "E-posta",
      icon: "mail",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      label: "Adres",
      icon: "pin",
      value: siteConfig.address,
      href: siteConfig.mapsUrl,
      external: true,
    },
    { label: "Çalışma Saatleri", icon: "clock", value: siteConfig.hours, href: null },
  ];

  return (
    <>
      <PageHero
        eyebrow="İletişim"
        title="BİZE ULAŞIN"
        lead="Taşımanızla ilgili sorunuz mu var? Formu doldurun ya da size uygun iletişim kanalından yazın. Talebinizi alır almaz sizinle iletişime geçeriz."
        crumb={{ label: "İletişim" }}
      />

      <section className="section" id="iletisim">
        <div className="container">
          <div className="contact-layout">
            <Reveal className="contact-info" variant="left">
              <span className="eyebrow">İletişim Bilgileri</span>
              <h2 className="h2" style={{ maxWidth: "12ch" }}>
                YANINIZDAYIZ.
              </h2>

              {rows.map((r) => (
                <div className="info-row" key={r.label}>
                  <span className="icon">
                    <Icon name={r.icon} size={20} />
                  </span>
                  <div>
                    <div className="label">{r.label}</div>
                    {r.href ? (
                      <a
                        className="value"
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {r.value}
                      </a>
                    ) : (
                      <div className="value">{r.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="info-row">
                <span className="icon">
                  <Icon name="whatsapp" size={20} />
                </span>
                <div style={{ flex: 1 }}>
                  <div className="label">WhatsApp</div>
                  <div className="value">{siteConfig.whatsapp}</div>
                  {wa ? (
                    <a
                      className="btn btn-sage"
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ marginTop: 10 }}
                    >
                      WhatsApp ile Yazın <Icon name="arrow" size={15} />
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} id="teklif">
              <div className="section-head" style={{ marginBottom: 24 }}>
                <span className="eyebrow">Taşıma Teklifi</span>
                <h2 className="h2">TEKLİF FORMU</h2>
                <p>
                  Eşyalarınızı ve taşıma bilgilerinizi paylaşın; bilgileriniz düzenli bir WhatsApp mesajı olarak
                  hazırlansın. Mesajı gönderdikten sonra en kısa sürede size dönüş yapalım.
                </p>
              </div>
              <QuoteForm />
            </Reveal>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
          </div>
        </div>
      </section>

      <section className="section theme-beige" id="konum" aria-labelledby="location-title">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Konum ve Şirket Bilgileri</span>
            <h2 className="h2" id="location-title">
              MERKEZ OFİSİMİZ
            </h2>
            <p>
              Kastamonu Merkez / Kastamonu adresindeki merkez ofisimize Google Haritalar üzerinden ulaşabilir, yol
              tarifi alabilirsiniz.
            </p>
          </Reveal>

          <div className="location-grid">
            <Reveal variant="left" className="location-card">
              <h3>Şirket Bilgileri</h3>
              <dl className="location-list">
                <div>
                  <dt>Ünvan</dt>
                  <dd>{siteConfig.legalName}</dd>
                </div>
                <div>
                  <dt>Marka</dt>
                  <dd>{siteConfig.name}</dd>
                </div>
                <div>
                  <dt>Adres</dt>
                  <dd>
                    <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                      {siteConfig.address}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Telefon</dt>
                  <dd>
                    {tel1 ? <a href={tel1}>{siteConfig.phone}</a> : siteConfig.phone}
                    {tel2 ? (
                      <>
                        {" · "}
                        <a href={tel2}>{siteConfig.phone2}</a>
                      </>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt>E-posta</dt>
                  <dd>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    {waGeneral ? (
                      <a href={waGeneral} target="_blank" rel="noopener noreferrer">
                        {siteConfig.whatsapp}
                      </a>
                    ) : (
                      siteConfig.whatsapp
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Çalışma Saatleri</dt>
                  <dd>{siteConfig.hours}</dd>
                </div>
                <div>
                  <dt>Kurumsal Site</dt>
                  <dd>
                    <a href={siteConfig.corporateUrl} target="_blank" rel="noopener noreferrer">
                      {corporateLabel}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Google Harita</dt>
                  <dd>
                    <a href={siteConfig.mapsPlaceUrl} target="_blank" rel="noopener noreferrer">
                      Konumu Gör
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <GoogleMapEmbed />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
