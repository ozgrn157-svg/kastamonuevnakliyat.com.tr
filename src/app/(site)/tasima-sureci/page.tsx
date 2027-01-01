import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { processSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Taşıma Süreci",
  description:
    "Yalçınkaya Nakliye'de taşıma süreci: iletişim, planlama, taşıma ve teslimat. Her aşamada ne olduğunu ve sırada ne olduğunu bilirsiniz.",
  alternates: { canonical: "/tasima-sureci" },
  openGraph: {
    title: "Taşıma Süreci | Yalçınkaya Nakliye & Taşımacılık",
    description: "İletişim, planlama, taşıma ve teslimat: baştan sona planlı taşıma.",
    url: "/tasima-sureci",
  },
};

const details = [
  {
    title: "İletişim",
    text: "Müşterimiz bizimle iletişime geçer ve taşıma talebini iletir.",
    extra:
      "Talebinizi telefon, WhatsApp veya sitedeki teklif formu üzerinden iletebilirsiniz. Formu doldurduğunuzda bilgileriniz düzenli bir WhatsApp mesajı olarak hazırlanır. Eşya miktarı, çıkış ve varış noktası, kat bilgisi ve taşınma tarihi gibi temel bilgileri alırız.",
  },
  {
    title: "Planlama",
    text: "Taşıma detayları değerlendirilir ve uygun plan hazırlanır.",
    extra:
      "Eşyalarınızın türüne ve taşıma koşullarına göre bir plan hazırlarız. Gerekli paketleme malzemeleri, araç düzeni ve tahmini süre bu aşamada belirlenir. Taşıma günü, saat aralığı ve ekip düzeni sizinle birlikte netleştirilir.",
  },
  {
    title: "Taşıma",
    text: "Eşyalar dikkatle hazırlanır ve taşıma işlemi gerçekleştirilir.",
    extra:
      "Eşyalarınız türüne göre paketlenir, etiketlenir ve araca düzenli yerleştirilir. Yükleme tamamlandığında yola çıkılır; yol boyunca taşımanın durumu hakkında sizinle iletişimde kalırız.",
  },
  {
    title: "Teslimat",
    text: "Eşyalar yeni adresine ulaştırılır ve teslim edilir.",
    extra:
      "Varış adresinize ulaştığında eşyalar sizinle birlikte belirlenen düzene göre indirilir. Hangi eşyanın hangi odaya gideceğini birlikte belirler, teslimatı tamamlandıktan sonra sizinle birlikte kontrol ederiz.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Taşıma Süreci"
        title="BAŞTAN SONA PLANLI TAŞIMA"
        lead="Taşıma sürecimiz baştan sona belirlidir. Her adımda ne olduğunu ve sırada ne olduğunu bilirsiniz."
        crumb={{ label: "Taşıma Süreci" }}
      />

      <section className="section">
        <div className="container">
          <div className="prose" style={{ maxWidth: 760, marginBottom: 48 }}>
            {processSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 80} className="split" variant="up">
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  <span className="step-icon">
                    <Icon name={step.icon} size={32} />
                  </span>
                  <h2 className="h3" style={{ color: "var(--brown)" }}>
                    {details[i].title}
                  </h2>
                </div>
                <div className="prose">
                  <p style={{ color: "var(--ink)", fontWeight: 600, fontSize: "1.05rem" }}>{details[i].text}</p>
                  <p>{details[i].extra}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section theme-beige">
        <div className="container text-center">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Hazırsanız</span>
            <h2 className="h2">İLK ADIMI BİRLİKTE ATALIM.</h2>
            <p>Taşıma talebinizi iletin; planlamayı birlikte yapalım.</p>
          </Reveal>
          <Reveal delay={80}>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/iletisim#teklif" className="btn btn-dark">
                Taşıma Teklifi Al <Icon name="arrow" size={16} />
              </Link>
              <Link href="/iletisim" className="btn btn-outline-dark">
                Bize Ulaşın
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
