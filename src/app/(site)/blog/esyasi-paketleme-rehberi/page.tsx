import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Taşınma Öncesi Eşya Paketleme Rehberi | Yalçınkaya Nakliye",
  description: "Taşınma öncesi eşya paketleme: cam, porselen, elektronik, mobilya ve tekstil için koruma yöntemleri.",
  alternates: { canonical: "/blog/esyasi-paketleme-rehberi" },
  openGraph: {
    title: "Taşınma Öncesi Eşya Paketleme Rehberi",
    description: "Taşınma öncesi eşya paketleme: cam, porselen, elektronik, mobilya ve tekstil için koruma yöntemleri.",
    url: "/blog/esyasi-paketleme-rehberi",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="TAŞINMA ÖNCESI EŞYA PAKETLEME REHBERI" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">CAM VE PORSELEN</h2>
            <p>Tek tek sarın, koli boşluklarını doldurun, tabakları dik yerleştirin.</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">ELEKTRONIK CIHAZLAR</h2>
            <p>Mümkünse özgün kutusunu kullanın; yoksa koruyucu örtü ve sert destek ekleyin. Kabloları etiketleyin.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">TELEVIZYON</h2>
            <p>Özgün kutu yoksa koruyucu örtü ve köşe koruyucular kullanın.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">KOLTUK VE YATAK</h2>
            <p>Toz ve neme karşı kılıf kullanın.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">MOBILYA</h2>
            <p>Vidaları parça adıyla etiketli poşete koyun. Çıkarılan parçaları birlikte saklayın.</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">TEKSTIL</h2>
            <p>Çantalar ve valizler kullanın; kırışmasını istemediğiniz parçaları ayrı saklayın.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">KOLI ETIKETI</h2>
            <p>Her koliye hedef oda ve içerik özeti yazın. 'Açılacak ilk' kolileri ayrıca işaretleyin.</p>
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
