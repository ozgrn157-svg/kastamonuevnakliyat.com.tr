import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Evden Eve Nakliyat Fiyatı Hangi Kriterlere Göre Değişir? | Yalçınkaya Nakliye",
  description: "Kastamonu evden eve nakliyat fiyatı etkileyen faktörler: eşya miktarı, mesafe, kat, asansör, paketleme ve tarih.",
  alternates: { canonical: "/blog/nakliyat-fiyati-kriterleri" },
  openGraph: {
    title: "Evden Eve Nakliyat Fiyatı Hangi Kriterlere Göre Değişir?",
    description: "Kastamonu evden eve nakliyat fiyatı etkileyen faktörler: eşya miktarı, mesafe, kat, asansör, paketleme ve tarih.",
    url: "/blog/nakliyat-fiyati-kriterleri",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="EVDEN EVE NAKLIYAT FIYATI HANGI KRITERLERE GÖRE DEĞIŞIR?" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">EŞYA MIKTARI VE HACMI</h2>
            <p>Taşınacak eşyanın türü ve miktarı araç ve ekip planlamasını belirler. 1+1 ile 3+1 evin iş yükü farklıdır.</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">İKI ADRES ARASINDAKI MESAFE</h2>
            <p>Merkez içi taşıma ile ilçeler arası veya şehirler arası taşıma farklı planlanır.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">KAT BILGISI</h2>
            <p>Mevcut ve yeni adresin katı yükleme süresini etkiler. Yüksek katlarda asansör durumu önemlidir.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">BINA ERIŞIMI</h2>
            <p>Aracın yanaşabileceği nokta, dar sokak ve merdiven koşulları işi etkiler.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">PAKETLEME VE MONTAJ</h2>
            <p>Paketleme malzemesi ve mobilya sökme-takma hizmeti kapsamı fiyatı değiştirir.</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">TAŞIMA TARIHI</h2>
            <p>Hafta sonu ve ay sonu dönemlerinde yoğunluk artabilir.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">TEKLIFLERI KARŞILAŞTIRIRKEN</h2>
            <p>Paketleme malzemesi dahil mi, asansör ayrı mı, KDV ve fatura var mı, yetki belgesi var mı kontrol edin. Yalnızca en düşük rakama değil, kapsama bakın.</p>
          </Reveal>
          <Reveal delay={280}>
            <p>İlgili hizmet: <Link href="/kastamonu-nakliyat-fiyatlari">Kastamonu nakliyat fiyatları sayfamız</Link>.</p>
          </Reveal>
          <Reveal delay={320} className="text-center mt-40"><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/iletisim#teklif" className="btn btn-primary">Taşıma Teklifi Al <Icon name="arrow" size={16} /></Link>
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">WhatsApp&apos;tan Yazın</a> : null}
          </div></Reveal>
        </div>
      </section>
    </>
  );
}
