import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import Link from "next/link";

const districtLinks: Record<string, string> = {
  "Kastamonu Merkez": "merkez", "Taşköprü": "taskopru", "Tosya": "tosya", "İnebolu": "inebolu", "Araç": "arac",
  "Devrekani": "devrekani", "Daday": "daday", "Cide": "cide", "Bozkurt": "bozkurt",
  "Abana": "abana",
};
const districts = [
  "Kastamonu Merkez", "Taşköprü", "Tosya", "İnebolu", "Araç", "Devrekani", "Daday", "Cide",
  "Bozkurt", "Abana", "Çatalzeytin", "Doğanyurt", "Küre", "Seydiler",
  "İhsangazi", "Ağlı", "Azdavay", "Pınarbaşı", "Şenpazar", "Hanönü",
];

export const metadata: Metadata = {
  title: "Kastamonu Hizmet Bölgeleri",
  description: "Kastamonu merkez ve ilçelerinde nakliyat ve ev taşıma hizmet bölgelerimiz.",
  alternates: { canonical: "/kastamonu-hizmet-bolgeleri" },
  openGraph: {
    title: "Kastamonu Hizmet Bölgeleri | Yalçınkaya Nakliye",
    description: "Kastamonu merkez ve ilçelerinde nakliyat ve ev taşıma hizmet bölgelerimiz.",
    url: "/kastamonu-hizmet-bolgeleri",
  },
};

export default function Page() {
  const wa = whatsappLink("Merhaba, Kastamonu hizmet bölgesi hakkında bilgi almak istiyorum.");
  return (
    <>
      <PageHero eyebrow="Hizmet Bölgeleri" title="KASTAMONU HİZMET BÖLGELERİ" lead="Kastamonu merkez ve ilçelerinde nakliyat ve ev taşıma hizmeti için adres ve tarih bilgilerinizi iletin." crumb={{ label: "Hizmet Bölgeleri" }} />
      <section className="section">
        <div className="container">
          <Reveal>
            <p>Hizmet verilen ilçeler talep ve güzergâh uygunluğuna göre planlanır. Adres ve tarih bilgilerinizi paylaşırsanız uygunluk kontrol edilir.</p>
          </Reveal>
          <Reveal delay={80}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
              {districts.map((d) => (
                districtLinks[d] ? (
                  <Link key={d} href={`/kastamonu-${districtLinks[d]}-nakliyat`} className="chip">{d}</Link>
                ) : (
                  <span key={d} className="chip">{d}</span>
                )
              ))}
            </div>
          </Reveal>
          <Reveal delay={160} className="text-center mt-40"><div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/iletisim#teklif" className="btn btn-primary">Taşıma Teklifi Al <Icon name="arrow" size={16} /></Link>
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">WhatsApp&apos;tan Yazın</a> : null}
          </div></Reveal>
        </div>
      </section>
    </>
  );
}