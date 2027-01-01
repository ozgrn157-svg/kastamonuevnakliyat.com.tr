import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kastamonu'da Ev Taşımadan Önce Yapılması Gereken 10 Hazırlık | Yalçınkaya Nakliye",
  description: "Kastamonu'da ev taşıma öncesinde yapılması gereken hazırlıklar: eşya listesi, paketleme, adres ve tarih planlaması.",
  alternates: { canonical: "/blog/kastamonu-ev-tasima-hazirlik" },
  openGraph: {
    title: "Kastamonu'da Ev Taşımadan Önce Yapılması Gereken 10 Hazırlık",
    description: "Kastamonu'da ev taşıma öncesinde yapılması gereken hazırlıklar: eşya listesi, paketleme, adres ve tarih planlaması.",
    url: "/blog/kastamonu-ev-tasima-hazirlik",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="KASTAMONU'DA EV TAŞIMADAN ÖNCE YAPILMASI GEREKEN 10 HAZIRLIK" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">EŞYA LISTESI OLUŞTURUN</h2>
            <p>Taşınacak her odayı gezin ve büyük eşyaları, beyaz eşyaları ve kırılacakları listeleyin. Bu liste teklif alırken ve taşıma günü kontrol için kullanılır.</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">PAKETLEME MALZEMESINI HAZIRLAYIN</h2>
            <p>Koli, streç film, balonlu naylon, etiket ve kalem alın. Kırılacak eşyalar için daha kalın koruma kullanın.</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">KOLILERI ODA ADIYLA ETIKETLEYIN</h2>
            <p>Her koliye hedef odanın adını yazın. Yeni evde yerleştirme hızlanır.</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">BINA YÖNETICISINE HABER VERIN</h2>
            <p>Asansör ve otopark kullanımını önceden ayarlayın. Aracın yanaşacağı noktayı boş tutun.</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">KIŞISEL VE DEĞERLI EŞYALARI AYIRIN</h2>
            <p>Evrak, ilaç, mücevher ve elektronik küçük cihazları ayrı bir çantada taşıyın.</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">BEYAZ EŞYALARI HAZIRLAYIN</h2>
            <p>Buzdolabını boşaltıp buzunu çözdürün. Çamaşır makinesinin suyunu boşaltın ve nakliye vidalarını takın.</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">MOBILYALARI ÖLÇÜN</h2>
            <p>Gardırop, koltuk ve masa gibi büyük parçaların kapıdan geçip geçmeyeceğini kontrol edin.</p>
          </Reveal>
          <Reveal delay={280}>
            <h2 className="h2">YENI EVI KONTROL EDIN</h2>
            <p>Elektrik, su ve anahtar durumunu önceden doğrulayın.</p>
          </Reveal>
          <Reveal delay={320}>
            <h2 className="h2">TAŞIMA TARIHINI NETLEŞTIRIN</h2>
            <p>Hafta sonu ve ay sonu yoğun olabilir; tarihi önceden ayarlayın.</p>
          </Reveal>
          <Reveal delay={360}>
            <h2 className="h2">TEKLIF BILGILERINI ILETIN</h2>
            <p>Adresler, katlar, oda sayısı, eşya miktarı ve tarih bilgisiyle teklif alın.</p>
          </Reveal>
          <Reveal delay={280}>
            <p>İlgili hizmet: <Link href="/kastamonu-evden-eve-nakliyat">Kastamonu evden eve nakliyat hizmet sayfamız</Link>.</p>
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
