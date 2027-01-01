import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import MobileActionBar from "@/components/MobileActionBar";
import CookieNotice from "@/components/CookieNotice";
import { services, siteConfig, toIntlDigits } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    slogan: siteConfig.tagline,
    url: siteConfig.url,
    logo: `${siteConfig.url}/media/logo.png`,
    image: `${siteConfig.url}/media/hero-poster.webp`,
    description: siteConfig.description,
    foundingDate: "1992",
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
    hasMap: siteConfig.mapsPlaceUrl,
    sameAs: Array.from(new Set([siteConfig.mapsPlaceUrl, siteConfig.mapsUrl, siteConfig.corporateUrl])),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${toIntlDigits(siteConfig.phone)}`,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
      {
        "@type": "ContactPoint",
        telephone: `+${toIntlDigits(siteConfig.phone2)}`,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
    ],
    areaServed: { "@type": "Country", name: "Türkiye" },
    knowsAbout: [
      ...services.map((s) => s.title),
      "Kastamonu evden eve nakliyat",
      "Kastamonu şehir içi nakliyat",
      "Kastamonu şehirler arası nakliyat",
      "Kastamonu asansörlü nakliyat",
      "Kastamonu eşya paketleme",
      "Kastamonu ev boşaltma",
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link">
        İçeriğe geç
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFab />
      <MobileActionBar />
      <CookieNotice />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
