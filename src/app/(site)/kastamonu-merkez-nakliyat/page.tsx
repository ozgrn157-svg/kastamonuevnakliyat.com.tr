import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, toIntlDigits, whatsappLink } from "@/lib/site";
import Link from "next/link";

const pageTitle = "Kastamonu Merkez Nakliyat";
const pageDescription =
  "Kastamonu merkez ilçesinde ev ve eşya taşıma. Adres, kat, asansör ve tarih bilgilerinize göre planlı taşıma ve özenli paketleme. Teklif alın.";
const pageUrl = `${siteConfig.url}/kastamonu-merkez-nakliyat`;

const centerFaq = [
  {
    q: "Kastamonu merkezde taşıma aynı gün yapılabilir mi?",
    a: "Talebiniz ve müsaitliğimiz birlikte değerlendirilir; uygunluk durumuna göre aynı gün veya en yakın tarih planlanır. Adres ve eşya bilgilerinizi ilettiğinizde kesin tarih netleştirilir.",
  },
  {
    q: "Merkez ilçede dar sokak ve park sorunu nasıl çözülür?",
    a: "Dar sokak, park yasağı ve bina giriş kısıtlamaları taşıma planına önceden dahil edilir. Gerekli durumda alternatif yükleme noktası ve yürüme mesafesi planlanır.",
  },
  {
    q: "Kastamonu merkezde asansörsüz binada taşıma yapıyor musunuz?",
    a: "Evet. Asansör olmayan binalarda kat sayısı, merdiven genişliği ve eşya hacmi değerlendirilir; gerekli personel ve ekipman ile taşıma planlanır.",
  },
  {
    q: "Evden eve taşıma öncesi paketleme dahil mi?",
    a: "Paketleme hizmeti sunulmaktadır. Kırılacak eşyalar ayrı kutulanır, mobilyalar koruyucu malzeme ile sarılır. Talebinize göre tam veya kısmi paketleme planlanır.",
  },
  {
    q: "Taşıma teklifini nasıl alabilirim?",
    a: "Sitedeki teklif formunu doldurup WhatsApp'a gönderebilir veya telefonla arayabilirsiniz. Eşyalarınızın fotoğraflarını ekleyebilirsiniz; talebiniz incelenip en kısa sürede dönüş yapılır.",
  },
];

export const metadata: Metadata = {
  title: `${pageTitle} | Yalçınkaya Nakliye`,
  description: pageDescription,
  keywords: [
    "Kastamonu merkez nakliyat",
    "Kastamonu evden eve nakliyat",
    "Kastamonu şehir içi nakliyat",
    "Kastamonu nakliye firması",
    "Kastamonu ev taşıma",
    "Yalçınkaya Nakliye",
  ],
  alternates: { canonical: "/kastamonu-merkez-nakliyat" },
  openGraph: {
    title: `${pageTitle} | Yalçınkaya Nakliye`,
    description: pageDescription,
    url: "/kastamonu-merkez-nakliyat",
    type: "website",
    images: [{ url: "/media/hero-poster.webp", alt: "Kastamonu merkez nakliyat hizmeti" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Yalçınkaya Nakliye`,
    description: pageDescription,
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu merkez nakliyat hizmeti hakkında bilgi almak istiyorum.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: pageTitle,
        serviceType: "Şehir içi nakliyat",
        description: pageDescription,
        provider: {
          "@type": "MovingCompany",
          name: siteConfig.name,
          legalName: siteConfig.legalName,
          url: siteConfig.url,
          logo: `${siteConfig.url}/media/logo.png`,
          telephone: `+${toIntlDigits(siteConfig.phone)}`,
          email: siteConfig.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.street,
            addressLocality: siteConfig.district,
            addressRegion: siteConfig.city,
            postalCode: siteConfig.postalCode,
            addressCountry: siteConfig.country,
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: siteConfig.geo.lat,
            longitude: siteConfig.geo.lng,
          },
          sameAs: [siteConfig.mapsPlaceUrl, siteConfig.corporateUrl],
        },
        areaServed: [
          { "@type": "City", name: "Kastamonu" },
          { "@type": "AdministrativeArea", name: "Kastamonu Merkez" },
        ],
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Hizmet Bölgeleri", item: `${siteConfig.url}/kastamonu-hizmet-bolgeleri` },
          { "@type": "ListItem", position: 3, name: pageTitle, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: centerFaq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "Place",
        name: "Kastamonu Merkez",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.street,
          addressLocality: siteConfig.district,
          addressRegion: siteConfig.city,
          postalCode: siteConfig.postalCode,
          addressCountry: siteConfig.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.lat,
          longitude: siteConfig.geo.lng,
        },
      },
    ],
  };

  const services = [
    { title: "Evden Eve Nakliyat", href: "/hizmetlerimiz/evden-eve-nakliyat", text: "Tüm ev düzenini yeni adrese taşıma." },
    { title: "Şehir İçi Nakliyat", href: "/kastamonu-sehir-ici-nakliyat", text: "Merkez ve ilçeler arası kısa mesafe taşıma." },
    { title: "Şehirler Arası Nakliyat", href: "/kastamonu-sehirler-arasi-nakliyat", text: "Kastamonu çıkışlı il dışı taşıma." },
    { title: "Asansörlü Nakliyat", href: "/kastamonu-asansorlu-nakliyat", text: "Yüksek katlarda asansörlü taşıma." },
    { title: "Eşya Paketleme", href: "/kastamonu-esya-paketleme", text: "Kırılacak ve mobilya paketleme." },
    { title: "Ev Boşaltma", href: "/kastamonu-ev-bosaltma", text: "Toplu eşya boşaltma ve taşıma." },
  ];

  const nearbyDistricts = [
    "Taşköprü", "Tosya", "İnebolu", "Araç", "Devrekani", "Daday",
    "Cide", "Bozkurt", "Abana",
  ];

  return (
    <>
      <PageHero
        eyebrow="Hizmet Bölgeleri"
        title="KASTAMONU MERKEZ NAKLİYAT"
        lead="Şehir merkezinde ev ve iş yeri taşıma. Apartman, site ve müstakil konutlara uygun planlama."
        crumb={{ label: "Merkez Nakliyat", href: "/kastamonu-hizmet-bolgeleri" }}
      />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HİZMET KAPSAMI</h2>
            <p>
              Kastamonu merkez ilçesinde ev ve eşya taşıma talepleriniz için alınacak ve teslim edilecek adres, kat,
              eşya miktarı ve tarih bilgilerinizi iletin. Uygunluk ve planlama taşıma öncesinde teyit edilir.
            </p>
            <p>
              Merkez ilçede dar sokak, park yasağı ve bina giriş kısıtlamaları taşıma planına dahil edilir. Kat,
              asansör ve bina koşullarına göre personel ve ekipman planlanır.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="h2">MERKEZ İLÇEDE TAŞIMA PLANI</h2>
            <ul className="check-list">
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Adres ve sokak genişliğinin önceden değerlendirilmesi</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Park ve yükleme noktası planlaması</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Kat ve asansör durumuna göre personel sayısı</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Kırılacak eşyalar için ayrı paketleme</span></li>
              <li><span className="tick"><Icon name="check" size={13} strokeWidth={2.4} /></span><span>Teslim öncesi varış onayı ve bilgilendirme</span></li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="h2">SUNULAN HİZMETLER</h2>
            <p>Merkez ilçede aşağıdaki hizmet türleri için teklif alabilirsiniz.</p>
            <div className="related-grid" style={{ marginTop: 12 }}>
              {services.map((s, i) => (
                <Reveal key={s.href} delay={i * 60}>
                  <Link href={s.href} className="related-card" style={{ height: "100%" }}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="more">Detayları İncele <Icon name="arrow" size={13} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <h2 className="h2">TEKLİF İÇİN PAYLAŞMANIZ GEREKENLER</h2>
            <ul>
              <li>Alınacak ve teslim edilecek adres (mahalle / sokak)</li>
              <li>Taşınacak evin oda sayısı ve yaklaşık eşya miktarı</li>
              <li>Mevcut ve yeni adresin kat bilgisi</li>
              <li>Binalarda yük asansörü bulunup bulunmadığı</li>
              <li>Tercih edilen taşıma tarihi</li>
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <h2 className="h2">YAKIN İLÇELER</h2>
            <p>Merkez ilçenin yanı sıra aşağıdaki ilçelerde de hizmet verilmektedir.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {nearbyDistricts.map((d) => {
                const districtSlugMap: Record<string, string> = {
                  "Taşköprü": "taskopru", "Tosya": "tosya", "İnebolu": "inebolu", "Araç": "arac",
                  "Devrekani": "devrekani", "Daday": "daday", "Cide": "cide", "Bozkurt": "bozkurt",
                  "Abana": "abana",
                };
                const s = districtSlugMap[d];
                return s ? (
                  <Link key={d} href={`/kastamonu-${s}-nakliyat`} className="chip">{d}</Link>
                ) : (
                  <span key={d} className="chip">{d}</span>
                );
              })}
            </div>
            <p style={{ marginTop: 12 }}>
              Tüm hizmet bölgelerini görmek için{" "}
              <Link href="/kastamonu-hizmet-bolgeleri">Kastamonu Hizmet Bölgeleri</Link> sayfasını ziyaret edin.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <h2 className="h2">SIK SORULAN SORULAR</h2>
            {centerFaq.map((f) => (
              <div key={f.q} style={{ marginBottom: 16 }}>
                <h3 style={{ fontSize: "1.05rem", marginBottom: 4 }}>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={280} className="text-center mt-40">
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/iletisim#teklif" className="btn btn-primary">
                Taşıma Teklifi Al <Icon name="arrow" size={16} />
              </Link>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                  WhatsApp&apos;tan Yazın
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}