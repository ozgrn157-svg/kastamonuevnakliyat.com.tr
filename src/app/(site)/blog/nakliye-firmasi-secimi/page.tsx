import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nakliye Firması Seçerken Sorulması Gereken Sorular | Yalçınkaya Nakliye",
  description: "Nakliye firması seçerken sorulacak sorular: kapsam, paketleme, asansör, fatura, yetki belgesi, sigorta.",
  alternates: { canonical: "/blog/nakliye-firmasi-secimi" },
  openGraph: {
    title: "Nakliye Firması Seçerken Sorulması Gereken Sorular",
    description: "Nakliye firması seçerken sorulacak sorular: kapsam, paketleme, asansör, fatura, yetki belgesi, sigorta.",
    url: "/blog/nakliye-firmasi-secimi",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, taşıma konusunda bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Rehber" title="NAKLIYE FIRMASI SEÇERKEN SORULMASI GEREKEN SORULAR" lead="Taşınma sürecini planlamanıza yardımcı olacak bilgiler." crumb={{ label: "Rehber" }} />
      <section className="section">
        <div className="container prose">
          <Reveal>
            <h2 className="h2">HIZMET KAPSAMI</h2>
            <p>Paketleme, sökme-takma, yükleme ve yerleştirme dahil mi?</p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="h2">ASANSÖR</h2>
            <p>Dış cephe asansörü gerekiyorsa ayrı mı ücretlendirilir?</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2">PAKETLEME MALZEMESI</h2>
            <p>Malzeme fiyata dahil mi, hangi tür malzeme kullanılacak?</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="h2">FATURA VE KDV</h2>
            <p>Fatura kesilecek mi, fiyat KDV dahil mi?</p>
          </Reveal>
          <Reveal delay={160}>
            <h2 className="h2">YETKI BELGESI</h2>
            <p>K3/C3 yetki belgesi var mı, belgeye kayıtlı araçlar güncel mi?</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="h2">SIGORTA</h2>
            <p>Poliçe türü, limit ve istisnalar neler?</p>
          </Reveal>
          <Reveal delay={240}>
            <h2 className="h2">İPTAL VE HASAR</h2>
            <p>İptal koşulu ve hasar bildirim süresi nedir?</p>
          </Reveal>
          <Reveal delay={280}>
            <h2 className="h2">TARIH</h2>
            <p>Hafta sonu veya mesai dışı taşıma mümkün mü?</p>
          </Reveal>
          <Reveal delay={320}>
            <h2 className="h2">İLETIŞIM</h2>
            <p>Taşıma günü kiminle iletişim kurulacak?</p>
          </Reveal>
          <Reveal delay={360}>
            <h2 className="h2">TAVSIYE</h2>
            <p>Yalnızca en düşük rakama değil, kapsam ve güvenilirliğe bakın.</p>
          </Reveal>
          <Reveal delay={280}>
            <p>İlgili hizmet: <Link href="/iletisim">İletişim ve teklif sayfamız</Link>.</p>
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
