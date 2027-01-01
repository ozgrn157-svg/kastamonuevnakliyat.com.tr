import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kırılacak Eşyalar Taşınırken Nasıl Hazırlanmalı? | Yalçınkaya Nakliye",
  description: "Kırılacak eşyaların taşınma öncesi hazırlanması: sarım, koli seçimi ve yerleştirme ipuçları.",
  alternates: { canonical: "/blog/kirilacak-esya-hazirlama" },
  openGraph: {
    title: "Kırılacak Eşyalar Taşınırken Nasıl Hazırlanmalı?",
    description: "Kırılacak eşyaların taşınma öncesi hazırlanması: sarım, koli seçimi ve yerleştirme ipuçları.",
    url: "/blog/kirilacak-esya-hazirlama",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="KIRILACAK EŞYALAR TAŞINIRKEN NASIL HAZIRLANMALI?" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">DOĞRU MALZEME</h2>
            <p>Balonlu naylon, kağıt, köpük ve sağlam koliler kullanın. İnce poşetler koruma sağlamaz.</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">TEK TEK SARIM</h2>
            <p>Her parçayı ayrı sarın; temas eden parçalar çizilir veya kırılır.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">KOLI SEÇIMI</h2>
            <p>Çok büyük koliye çok eşya koymayın; ağırlık taşımayı zorlaştırır.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">BOŞLUK DOLDURMA</h2>
            <p>Koli içinde boşluk bırakmayın; kırışmış kağıt veya köpük ile doldurun.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">DIK YERLEŞTIRME</h2>
            <p>Tabakları dik yerleştirin; yatay yerleştirme kırılma riskini artırır.</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">ETIKETLEME</h2>
            <p>Koliye 'kırılacak' ve hedef oda yazın. Üstüne ağır eşya koymayın.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">TAŞIMA GÜNÜ</h2>
            <p>Kırılacak kolileri son yükleyin, ilk indirin.</p>
          </Reveal>
          <Reveal delay={280}>
            <p>İlgili hizmet: <Link href="/kastamonu-esya-paketleme">Kastamonu eşya paketleme sayfamız</Link>.</p>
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
