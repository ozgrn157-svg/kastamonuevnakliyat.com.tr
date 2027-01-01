import type { MetadataRoute } from "next";
import { services, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const staticPages: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/hakkimizda", priority: 0.7, changeFrequency: "monthly" },
    { path: "/hizmetlerimiz", priority: 0.9, changeFrequency: "monthly" },
    { path: "/tasima-sureci", priority: 0.7, changeFrequency: "monthly" },
    { path: "/iletisim", priority: 0.9, changeFrequency: "monthly" },
    { path: "/gizlilik", priority: 0.2, changeFrequency: "monthly" },
    { path: "/kvkk", priority: 0.2, changeFrequency: "monthly" },
    { path: "/cerez-politikasi", priority: 0.2, changeFrequency: "monthly" },
    { path: "/kastamonu-asansorlu-nakliyat", priority: 0.8, changeFrequency: "monthly" },
    { path: "/kastamonu-sehir-ici-nakliyat", priority: 0.8, changeFrequency: "monthly" },
    { path: "/kastamonu-sehirler-arasi-nakliyat", priority: 0.8, changeFrequency: "monthly" },
    { path: "/kastamonu-esya-paketleme", priority: 0.7, changeFrequency: "monthly" },
    { path: "/kastamonu-ev-bosaltma", priority: 0.7, changeFrequency: "monthly" },
    { path: "/kastamonu-nakliyat-fiyatlari", priority: 0.8, changeFrequency: "monthly" },
    { path: "/kastamonu-hizmet-bolgeleri", priority: 0.7, changeFrequency: "monthly" },
    { path: "/kastamonu-merkez-nakliyat", priority: 0.7, changeFrequency: "monthly" },
    { path: "/kastamonu-taskopru-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-tosya-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-inebolu-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-arac-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-devrekani-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-daday-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-cide-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-bozkurt-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kastamonu-abana-nakliyat", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog/kastamonu-ev-tasima-hazirlik", priority: 0.5, changeFrequency: "monthly" },
    { path: "/blog/nakliyat-fiyati-kriterleri", priority: 0.5, changeFrequency: "monthly" },
    { path: "/blog/esyasi-paketleme-rehberi", priority: 0.5, changeFrequency: "monthly" },
    { path: "/blog/kirilacak-esya-hazirlama", priority: 0.5, changeFrequency: "monthly" },
    { path: "/blog/asansorlu-nakliyat-binalar", priority: 0.5, changeFrequency: "monthly" },
    { path: "/blog/nakliye-firmasi-secimi", priority: 0.5, changeFrequency: "monthly" },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${base}${p.path === "/" ? "" : p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${base}/hizmetlerimiz/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
