const envText = (value: string | undefined, fallback: string): string => {
  const v = (value || "").trim();
  return v || fallback;
};

/**
 * Site ve işletme bilgileri.
 * Varsayılanlar Google Maps işletme kaydı (Yalçınkaya Group) ve kurumsal site ile uyumludur;
 * tümü NEXT_PUBLIC_SITE_* ortam değişkenleriyle override edilebilir.
 */
export const siteConfig = {
  name: "Yalçınkaya Nakliye & Taşımacılık",
  legalName: envText(process.env.NEXT_PUBLIC_SITE_LEGAL_NAME, "Yalçınkaya Group Taşımacılık ve Depolama Hizmetleri"),
  shortName: "Yalçınkaya Nakliye",
  tagline: "Yolculuğunuz güvenle başlar.",
  description:
    "Yalçınkaya Nakliye & Taşımacılık; evden eve, şehirler arası, ofis ve parça eşya taşımacılığında planlı çalışma ve özenli paketleme ile eşyalarınızı güvenle taşır.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kastamonuevnakliyat.com.tr").replace(/\/$/, ""),
  phone: envText(process.env.NEXT_PUBLIC_SITE_PHONE, "0850 471 0 606"),
  phone2: envText(process.env.NEXT_PUBLIC_SITE_PHONE_2, "0501 565 00 37"),
  whatsapp: envText(process.env.NEXT_PUBLIC_SITE_WHATSAPP || process.env.NEXT_PUBLIC_SITE_PHONE_2, "0501 565 00 37"),
  email: envText(process.env.NEXT_PUBLIC_SITE_EMAIL, "info@yalcinkayagrp.com"),
  legalEmail: envText(process.env.NEXT_PUBLIC_SITE_LEGAL_EMAIL, "hukuk@yalcinkayagrp.com"),
  address: envText(
    process.env.NEXT_PUBLIC_SITE_ADDRESS,
    "Cebrail mahallesi uzun sokak yalçınkaya nakliyat, 37100 Kastamonu Merkez/Kastamonu, Türkiye"
  ),
  street: "Cebrail mahallesi uzun sokak yalçınkaya nakliyat",
  district: "Kastamonu Merkez",
  city: "Kastamonu",
  postalCode: "37100",
  country: "TR",
  hours: envText(process.env.NEXT_PUBLIC_SITE_HOURS, "Her gün 24 saat açık"),
  /** Google Haritalar'da işletme konumu (arama bağlantısı). */
  mapsPlaceUrl:
    "https://www.google.com/maps/search/?api=1&query=Cebrail+mahallesi+uzun+sokak+yal%C3%A7%C4%B1nkaya+nakliyat+37100+Kastamonu+Merkez+Kastamonu",
  mapsUrl: envText(
    process.env.NEXT_PUBLIC_SITE_MAPS_URL,
    "https://www.google.com/maps/search/?api=1&query=Cebrail+mahallesi+uzun+sokak+yal%C3%A7%C4%B1nkaya+nakliyat+37100+Kastamonu+Merkez+Kastamonu"
  ),
  mapsEmbedUrl: envText(
    process.env.NEXT_PUBLIC_SITE_MAPS_EMBED_URL,
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2993.836838290403!2d33.7788308!3d41.3776295!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4084f1e01bbbd387%3A0xf1d7baf25839e1ed!2zWWFsw6fEsW5rYXlhIE5ha2xpeWUgJiBUYcWfxLFtYWPEsWzEsWs!5e0!3m2!1str!2snl!4v1798811429237!5m2!1str!2snl"
  ),
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=41.3776295,33.7788308",
  geo: { lat: 41.3776295, lng: 33.7788308 },
  corporateUrl: envText(process.env.NEXT_PUBLIC_SITE_CORPORATE_URL, "https://www.yalcinkayagrp.com"),
};

/** Telefon numarasını wa.me / tel: için uluslararası rakam biçimine çevirir (0533... -> 90533...). */
export function toIntlDigits(value: string): string {
  let d = value.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = `90${d.slice(1)}`;
  else if (d.length === 10) d = `90${d}`;
  return d;
}

/** Telefon numarasından wa.me bağlantısı üretir. Numara yoksa null döner. */
export function whatsappLink(message?: string): string | null {
  const digits = toIntlDigits(siteConfig.whatsapp);
  if (digits.length < 12) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

/** Telefon numarasından tel: bağlantısı üretir. Varsayılan olarak birincil numarayı kullanır. */
export function telLink(phone: string = siteConfig.phone): string | null {
  const digits = toIntlDigits(phone);
  return digits.length >= 12 ? `tel:+${digits}` : null;
}

export const navItems = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Hizmetlerimiz", href: "/hizmetlerimiz" },
  { label: "Taşıma Süreci", href: "/tasima-sureci" },
  { label: "İletişim", href: "/iletisim" },
];

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  paragraphs: string[];
  bullets: string[];
  image: string;
  imageAlt: string;
};

export const services: ServiceItem[] = [
  {
    slug: "evden-eve-nakliyat",
    title: "Evden Eve Nakliyat",
    short:
      "Evinizdeki her eşyayı tek tek hazırlar, yeni adresinize düzen içinde teslim ederiz.",
    intro:
      "Evden eve nakliyat, bir evin bütün düzeninin yeni bir adrese taşınmasıdır. Bu süreçte eşyalarınızın hazırlanması, yüklenmesi, taşınması ve yeni evde yerleşmesi tek bir plan içinde ilerler.",
    paragraphs: [
      "Taşıma gününden önce eşyalarınızın türüne ve miktarına göre bir plan hazırlarız. Kırılacak eşyalar ayrı kutulanır, mobilyalar koruyucu malzeme ile sarılır ve her koli üzerine içeriği yazılır.",
      "Eşyalarınız araca düzenli yerleştirilir. Yeni adresinize ulaştığında hangi eşyanın hangi odaya gideceğini sizinle birlikte belirleriz.",
    ],
    bullets: [
      "Eşya miktarına göre önceden planlama",
      "Kırılacak eşyalar için ayrı paketleme",
      "Mobilyalarda koruyucu örtü ve sarım",
      "Kat, asansör ve bina koşullarına uygun taşıma",
    ],
    image: "/media/daire-nakliye.webp",
    imageAlt: "Yalçınkaya Nakliye ekibinin dairede koli ve eşyaları taşımaya hazırlaması",
  },
  {
    slug: "sehirler-arasi-nakliyat",
    title: "Şehirler Arası Nakliyat",
    short:
      "Farklı şehirler arasında planlı taşıma ve dikkatli teslimat.",
    intro:
      "Şehirler arası nakliyat, yükün bir ilden başka bir ile taşınmasıdır. Uzun yol nedeniyle planlama, zamanlama ve iletişim bu taşımalarda daha çok önem kazanır.",
    paragraphs: [
      "Taşıma öncesinde çıkış ve varış noktalarınızı değerlendirir, yol mesafesini ve tahmini süreyi planlarız. Böylece eşyalarınızın yolda geçireceği süreyi bilirsiniz.",
      "Yükleme sırasında eşyalar sabitlenir ve teslimat öncesinde sizinle iletişime geçeriz.",
    ],
    bullets: [
      "Yola uygun sabitleme ve yükleme düzeni",
      "Teslimat öncesi varış onayı",
    ],
    image: "/media/home-poster.webp",
    imageAlt: "Eşyalarla dolu nakliye tırının gün batımında şehirler arası yolda ilerlemesi",
  },
  {
    slug: "ofis-ve-is-yeri-tasimaciligi",
    title: "Ofis ve İş Yeri Taşımacılığı",
    short:
      "İşinizi aksatmayacak şekilde, planlı ve düzenli iş yeri taşıma.",
    intro:
      "Ofis taşımacılığında hedef, çalışma düzenini koruyarak iş yeri eşyalarını yeni adrese geçirmektir. Evrak, bilgisayar, mobilya ve demirbaşlar farklı özen ister.",
    paragraphs: [
      "Taşımadan önce birimleri ve eşyaları birlikte gözden geçiririz. Hangi eşyanın hangi sırayla çıkacağını ve yeni adreste nereye kurulacağını planlarız.",
      "Masa, dolap ve sandalyeler etiketlenir. Evrak ve elektronik eşyalar ayrı ve korumalı şekilde taşınır. Yeni iş yerinde kurulum sırasında yanınızda oluruz.",
    ],
    bullets: [
      "Birim bazlı etiketleme ve planlama",
      "Evrak ve elektronik eşyalar için korumalı taşıma",
      "Mobilya söküm ve kurulum desteği",
      "Çalışma saatlerinize uygun zamanlama",
    ],
    image: "/media/esya-paketleme.webp",
    imageAlt: "Yalçınkaya Nakliye ekibinin mobilya ve eşyaları balonlu naylonla paketlemesi",
  },
  {
    slug: "parca-esya-tasimaciligi",
    title: "Parça Eşya Taşımacılığı",
    short:
      "Az miktardaki eşyanız için bütçenizi yormayan, düzenli parça taşıma.",
    intro:
      "Parça eşya taşımacılığı, tek bir evi doldurmayan eşyanın planlı biçimde taşınmasıdır. Tek bir koltuk, birkaç koli veya küçük bir mobilya için tercih edilir.",
    paragraphs: [
      "Taşınacak eşyanın cinsini, ölçüsünü ve teslim adresini öğreniriz. Eşyanız uygun bir taşıma planına yerleştirilir.",
      "Parça eşyalar diğer yüklerden ayrı ve korumalı biçimde yerleştirilir. Teslim zamanı sizinle önceden paylaşılır.",
    ],
    bullets: [
      "Küçük hacimli eşyalar için uygun çözüm",
      "Ölçüye göre paketleme ve koruma",
      "Teslim öncesi bilgilendirme",
      "Şehir içi ve şehirler arası taşıma",
    ],
    image: "/media/daire-nakliye.webp",
    imageAlt: "Koli ve mobilyaların parça eşya taşıması için araca hazırlanması",
  },
];

export function getService(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}

export const processSteps = [
  {
    title: "İletişim",
    text: "Müşterimiz bizimle iletişime geçer ve taşıma talebini iletir.",
    icon: "message",
  },
  {
    title: "Planlama",
    text: "Taşıma detayları değerlendirilir ve uygun plan hazırlanır.",
    icon: "clipboard",
  },
  {
    title: "Taşıma",
    text: "Eşyalar dikkatle hazırlanır ve taşıma işlemi gerçekleştirilir.",
    icon: "truck",
  },
  {
    title: "Teslimat",
    text: "Eşyalar yeni adresine ulaştırılır ve teslim edilir.",
    icon: "home",
  },
] as const;

export const trustFeatures = [
  {
    title: "Özenli Paketleme",
    text: "Kırılacak eşyalar ayrı, mobilyalar koruyucu malzeme ile hazırlanır.",
    icon: "box",
  },
  {
    title: "Dikkatli Teslimat",
    text: "Eşyalar yeni adrese sağlam ve düzenli biçimde ulaştırılır.",
    icon: "check",
  },
];

export const faqItems = [
  {
    q: "Nakliye fiyatı nasıl belirlenir?",
    a: "Fiyat; eşya miktarı, taşınacak mesafe, kat bilgisi, asansör durumu, paketleme ihtiyacı ve taşıma tarihine göre belirlenir. Formu doldurduğunuzda bu bilgiler değerlendirilir ve size uygun bir teklif hazırlanır.",
  },
  {
    q: "Şehirler arası nakliyat yapıyor musunuz?",
    a: "Evet. Türkiye genelinde şehirler arası taşıma yapıyoruz. Çıkış ve varış şehrinizi teklif formunda belirtin; mesafeye ve eşya durumunuza göre size uygun planı ve teklifi hazırlayalım.",
  },
  {
    q: "Paketleme hizmeti sunuyor musunuz?",
    a: "Evet. Eşyalarınızın türüne göre koli, koruyucu örtü ve sarım malzemeleriyle paketleme yapıyoruz. Kırılacak eşyalar ayrı kutulanır ve etiketlenir.",
  },
  {
    q: "Taşınma tarihi nasıl belirlenir?",
    a: "Taşınma tarihinizi talep formunda belirtirsiniz. Talebinizi ve müsaitliğimizi birlikte değerlendirir, ardından tarihi kesinleştiririz.",
  },
  {
    q: "Parça eşya taşımacılığı yapıyor musunuz?",
    a: "Evet. Tek bir mobilya veya birkaç koli gibi küçük hacimli eşyalar için parça eşya taşımacılığı yapıyoruz. Talebiniz uygun bir taşıma planına yerleştirilir.",
  },
  {
    q: "Teklif talebimi nasıl iletebilirim?",
    a: "Sitedeki teklif formunu doldurup WhatsApp'a gönderebilir, dilerseniz bizi telefonla arayabilirsiniz. Eşyalarınızın fotoğraflarını WhatsApp sohbetine ekleyebilirsiniz; talebinizi inceleyip en kısa sürede dönüş yapalım.",
  },
];

export const moveTypes = [
  "Evden Eve Nakliyat",
  "Şehirler Arası Nakliyat",
  "Ofis ve İş Yeri Taşımacılığı",
  "Parça Eşya Taşımacılığı",
];

export const elevatorOptions = ["Var", "Yok", "Bilmiyorum / Emin değilim"];
