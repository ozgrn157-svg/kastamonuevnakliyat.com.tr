import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";
import { siteConfig, toIntlDigits } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Yalçınkaya Nakliye & Taşımacılık | Evden Eve ve Şehirler Arası Nakliyat",
    template: "%s | Yalçınkaya Nakliye & Taşımacılık",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  icons: { icon: "/media/logo.png", apple: "/media/logo.png" },
  formatDetection: { telephone: false },
  verification: {
    google: "PqDIDXFp5JXD7MR3ndlBAzSgqMBhPtFmzG88VsFXP64",
    yandex: "9cef984159cc1420",
    other: { "msvalidate.01": "2A23D16E834B029C6B3A5EDB4AF326D0" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#382A22",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        inLanguage: "tr-TR",
        publisher: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
      },
      {
        "@type": "Organization",
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/media/logo.png`,
        email: siteConfig.email,
        telephone: `+${toIntlDigits(siteConfig.phone)}`,
        sameAs: [siteConfig.corporateUrl, siteConfig.mapsPlaceUrl, siteConfig.mapsUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.street,
          addressLocality: siteConfig.district,
          addressRegion: siteConfig.city,
          postalCode: siteConfig.postalCode,
          addressCountry: siteConfig.country,
        },
      },
      {
        "@type": "MovingCompany",
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/media/logo.png`,
        image: `${siteConfig.url}/media/hero-poster.webp`,
        description: siteConfig.description,
        telephone: `+${toIntlDigits(siteConfig.phone)}`,
        email: siteConfig.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.street,
          addressLocality: siteConfig.district,
          addressRegion: siteConfig.city,
          postalCode: siteConfig.postalCode,
          addressCountry: siteConfig.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
        openingHours: "Mo-Su 00:00-23:59",
        areaServed: { "@type": "Country", name: "Türkiye" },
        sameAs: [siteConfig.corporateUrl, siteConfig.mapsPlaceUrl, siteConfig.mapsUrl],
        hasMap: siteConfig.mapsPlaceUrl,
      },
    ],
  };
  return (
    <html lang="tr">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
