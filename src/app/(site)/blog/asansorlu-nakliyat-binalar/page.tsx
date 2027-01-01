import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Asansörlü Nakliyat Hangi Binalarda Kullanılabilir? | Yalçınkaya Nakliye",
  description: "Asansörlü (dış cephe) nakliyat hangi binalarda uygundur: bina önü, zemin, cephe, pencere/balkon ölçüsü.",
  alternates: { canonical: "/blog/asansorlu-nakliyat-binalar" },
  openGraph: {
    title: "Asansörlü Nakliyat Hangi Binalarda Kullanılabilir?",
    description: "Asansörlü (dış cephe) nakliyat hangi binalarda uygundur: bina önü, zemin, cephe, pencere/balkon ölçüsü.",
    url: "/blog/asansorlu-nakliyat-binalar",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="ASANSÖRLÜ NAKLIYAT HANGI BINALARDA KULLANILABILIR?" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HANGI DURUMDA GEREKIR</h2>
            <p>Merdiven dar veya dönemeçliyse, eşya bina asansörüne sığmıyorsa, kat yüksekse dış cephe asansörü tercih edilebilir.</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">BINA ÖNÜ</h2>
            <p>Asansör aracının duracağı alan olmalı.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">ZEMIN</h2>
            <p>Zeminin eğimi ve taşıma kapasitesi değerlendirilmelidir.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">ELEKTRIK HATLARI VE AĞAÇLAR</h2>
            <p>Cephe önünde engel olmamalıdır.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">PENCERE/BALKON ÖLÇÜSÜ</h2>
            <p>Eşyanın geçeceği açıklık yeterli olmalıdır.</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">DEĞERLENDIRME</h2>
            <p>Bu dört noktanın fotoğrafını göndermek ilk değerlendirmeyi hızlandırır.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">GÜVENLIK</h2>
            <p>Kurulum sırasında alt bölge boşaltılmalı, asansör yalnızca yetkili operatörce kullanılmalıdır. Kuvvetli rüzgâr ve buzda işlem ertelenebilir.</p>
          </Reveal>
          <Reveal delay={280}>
            <h2 className="h2">NOT</h2>
            <p>Asansörlü taşıma yalnızca uygun ekipman ve operasyon imkânı bulunduğunda sunulur.</p>
          </Reveal>
          <Reveal delay={280}>
            <p>İlgili hizmet: <Link href="/kastamonu-asansorlu-nakliyat">Kastamonu asansörlü nakliyat sayfamız</Link>.</p>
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
