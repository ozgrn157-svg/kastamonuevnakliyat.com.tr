import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Faq from "@/components/Faq";
import HeroVideo from "@/components/HeroVideo";
import LazyVideo from "@/components/LazyVideo";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import ServicesGrid from "@/components/ServicesGrid";
import { Icon, trustIcon } from "@/components/Icons";
import { faqItems, processSteps, siteConfig, trustFeatures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yalçınkaya Nakliye & Taşımacılık | Evden Eve ve Şehirler Arası Nakliyat",
  description:
    "Yalçınkaya Nakliye & Taşımacılık ile evden eve, şehirler arası, ofis ve parça eşya taşımacılığı. Planlı taşıma, özenli paketleme ve WhatsApp üzerinden hızlı teklif.",
  alternates: { canonical: "/" },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" aria-label="Giriş">
        <div className="hero-media">
          <img src="/media/hero-poster.webp" alt="" aria-hidden="true" />
          <HeroVideo />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-anim" style={d(120)}>
            Yalçınkaya Nakliye &amp; Taşımacılık
          </p>
          <h1 className="hero-anim" style={d(260)}>
            YOLCULUĞUNUZ
            <br />
            GÜVENLE BAŞLAR.
          </h1>
          <p className="hero-sub hero-anim" style={d(420)}>
            Eşyalarınızı yalnızca taşımıyoruz, yeni başlangıçlarınıza eşlik ediyoruz.
          </p>
          <div className="hero-actions hero-anim" style={d(560)}>
            <a href="#teklif" className="btn btn-primary">
              Taşıma Teklifi Al <Icon name="arrow" size={17} />
            </a>
            <Link href="/iletisim" className="btn btn-outline-light">
              Bize Ulaşın
            </Link>
          </div>
        </div>
        <a href="#hakkimizda" className="scroll-cue" aria-label="Sayfayı aşağı kaydır">
          <span>Keşfedin</span>
          <span className="scroll-cue-track" aria-hidden="true" />
        </a>
      </section>

      {/* ---------- VİDEO ALANI 2: TEKERLEK ---------- */}
      <section className="section" id="hakkimizda" aria-labelledby="feature-1-title">
        <div className="container">
          <div className="feature feature--media-left">
            <Reveal className="feature-media" variant="scale">
              <LazyVideo
                base="/media/wheel"
                poster="/media/wheel-poster.webp"
                ariaLabel="Gün batımında yol alan nakliye tırının tekerleğinin yakın çekimi"
              />
            </Reveal>
            <Reveal className="feature-copy" variant="right" delay={120}>
              <span className="eyebrow">Yalçınkaya Nakliye</span>
              <h2 className="h2" id="feature-1-title">
                HER YOLDA GÜÇLÜ, HER ADIMDA GÜVENLİ.
              </h2>
              <p>
                Modern taşımacılık anlayışımız, planlı çalışma sistemimiz ve her aşamada gösterdiğimiz özenle
                eşyalarınızı güvenle taşıyoruz.
              </p>
              <Link href="/hakkimizda" className="btn btn-outline-dark" style={{ alignSelf: "flex-start" }}>
                Hakkımızda <Icon name="arrow" size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- VİDEO ALANI 3: EV EŞYALI TIR ---------- */}
      <section className="section theme-dark" aria-labelledby="feature-2-title">
        <div className="container">
          <div className="feature feature--media-right">
            <Reveal className="feature-media" variant="scale">
              <LazyVideo
                base="/media/home"
                poster="/media/home-poster.webp"
                ariaLabel="Ev eşyalarıyla dolu nakliye tırının gün batımında otoyolda ilerlemesi"
              />
            </Reveal>
            <Reveal className="feature-copy" variant="left" delay={120}>
              <span className="eyebrow">Evden Eve Taşıma</span>
              <h2 className="h2" id="feature-2-title">
                YENİ EVİNİZE GÜVENLE TAŞININ.
              </h2>
              <p>
                Evden eve nakliyat sürecinde eşyalarınızın paketlenmesinden yeni adresinize ulaştırılmasına kadar her
                aşamayı dikkatle planlıyoruz.
              </p>
              <Link href="/hizmetlerimiz/evden-eve-nakliyat" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
                Evden Eve Nakliyat <Icon name="arrow" size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- HİZMETLERİMİZ ---------- */}
      <section className="section" id="hizmetlerimiz" aria-labelledby="services-title">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <span className="eyebrow">Hizmetlerimiz</span>
              <h2 className="h2" id="services-title">
                HER TAŞIMA İÇİN DOĞRU ÇÖZÜM.
              </h2>
              <p>
                İster tek bir koli, ister bütün bir ev. Taşıma ihtiyacınıza uygun hizmet türünü seçin, süreci birlikte
                planlayalım.
              </p>
            </div>
            <Link href="/hizmetlerimiz" className="btn btn-outline-dark">
              Tüm Hizmetler <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
          <ServicesGrid />
        </div>
      </section>

      {/* ---------- TAŞIMA SÜRECİ ---------- */}
      <section className="section theme-dark" id="tasima-sureci" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Taşıma Süreci</span>
            <h2 className="h2" id="process-title">
              BAŞTAN SONA PLANLI TAŞIMA.
            </h2>
            <p>
              İletişimden teslimata kadar her aşama belirlidir. Böylece eşyalarınızın hangi adımda olduğunu her an
              bilirsiniz.
            </p>
          </Reveal>
          <div className="process-grid">
            {processSteps.map((step, i) => (
              <Reveal key={step.title} className="process-step" delay={i * 110}>
                <div className="step-icon">
                  <Icon name={step.icon} size={32} />
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-40">
            <Link href="/tasima-sureci" className="btn btn-outline-light">
              Süreci Ayrıntılı İncele <Icon name="arrow" size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- GÜVEN + GOOGLE DEĞERLENDİRMELERİ ---------- */}
      <section className="section theme-beige" aria-labelledby="trust-title">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Güven</span>
            <h2 className="h2" id="trust-title">
              MESAFELER DEĞİŞİR, GÜVEN DEĞİŞMEZ.
            </h2>
            <p>Her taşımada aynı ilkelerle çalışırız: planlı hareket eder, özenle paketler, sizi düzenli bilgilendirir ve sağlam teslim ederiz.</p>
          </Reveal>
          <div className="trust-grid">
            {trustFeatures.map((f, i) => (
              <Reveal key={f.title} className="trust-item" delay={i * 90}>
                <span className="icon">
                  <Icon name={trustIcon(f.icon)} size={22} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="cta-band mt-40" delay={80}>
            <div>
              <span className="cta-band-eyebrow">Yalçınkaya Nakliye</span>
              <h2>İDDİA EDİYORUZ: EN HIZLISI DA, EN UYGUNU DA BİZİZ.</h2>
              <p>
                Planlı çalışma, özenli paketleme ve zamanında teslimat ile taşımanızı en hızlı ve en uygun
                şekilde tamamlıyoruz. Taşıma talebinizi iletin, size en uygun çözümü birlikte planlayalım.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link href="/iletisim#teklif" className="btn btn-primary">
                Teklif Alın <Icon name="arrow" size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- SSS ---------- */}
      <section className="section" id="sss" aria-labelledby="faq-title">
        <div className="container">
          <div className="faq-layout">
            <Reveal className="prose">
              <span className="eyebrow">Sıkça Sorulan Sorular</span>
              <h2 className="h2" id="faq-title">
                MERAK ETTİKLERİNİZ.
              </h2>
              <p>
                Nakliye süreciyle ilgili en sık sorulan soruları yanıtladık. Aradığınız yanıt burada yoksa bizimle
                iletişime geçebilirsiniz.
              </p>
              <Link href="/iletisim" className="btn btn-outline-dark" style={{ alignSelf: "flex-start" }}>
                Soru Sorun <Icon name="arrow" size={16} />
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <Faq />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- TEKLİF FORMU ---------- */}
      <section className="section theme-beige" id="teklif" aria-labelledby="quote-title">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Taşıma Teklifi</span>
            <h2 className="h2" id="quote-title">
              TAŞIMANIZ İÇİN TEKLİF ALIN.
            </h2>
            <p>
              Bilgilerinizi doldurun; talebiniz düzenli bir WhatsApp mesajı olarak hazırlansın. Mesajı gönderdiğinizde
              en kısa sürede size dönüş yapalım.
            </p>
          </Reveal>
          <Reveal delay={100} className="quote-wrap">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
