import Link from "next/link";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import { navItems, services, siteConfig, telLink, whatsappLink } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const tel1 = telLink(siteConfig.phone);
  const tel2 = telLink(siteConfig.phone2);
  const wa = whatsappLink("Merhaba, Yalçınkaya Nakliye hizmetleri hakkında bilgi almak istiyorum.");

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/media/logo.png" alt="Yalçınkaya Nakliye & Taşımacılık logosu" width={2240} height={1120} />
            <p>
              Evden eve, şehirler arası, ofis ve parça eşya taşımacılığında planlı çalışma, özenli paketleme ve
              dikkatli teslimat ile eşyalarınızı yeni adresine ulaştırıyoruz.
            </p>
          </div>

          <div className="footer-col">
            <h4>Sayfalar</h4>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hizmetlerimiz</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/hizmetlerimiz/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact-col">
            <h4>İletişim</h4>
            <ul className="footer-contact">
              <li>
                <span className="k">Telefon:</span>
                <span>{tel1 ? <a href={tel1}>{siteConfig.phone}</a> : siteConfig.phone}</span>
              </li>
              <li>
                <span className="k">Cep:</span>
                <span>{tel2 ? <a href={tel2}>{siteConfig.phone2}</a> : siteConfig.phone2}</span>
              </li>
              <li>
                <span className="k">WhatsApp:</span>
                <span>
                  {wa ? (
                    <a href={wa} target="_blank" rel="noopener noreferrer">
                      {siteConfig.whatsapp}
                    </a>
                  ) : (
                    siteConfig.whatsapp
                  )}
                </span>
              </li>
              <li>
                <span className="k">E-posta:</span>
                <span>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </span>
              </li>
              <li>
                <span className="k">Adres:</span>
                <span>
                  <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                    {siteConfig.address}
                  </a>
                </span>
              </li>
              <li>
                <span className="k">Çalışma saatleri:</span>
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-map" style={{ marginTop: 32 }}>
          <GoogleMapEmbed />
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {siteConfig.name} · {siteConfig.legalName}. Tüm hakları saklıdır.
          </span>
          <nav aria-label="Yasal bağlantılar">
            <Link href="/iletisim">İletişim</Link>
            <Link href="/gizlilik">Gizlilik Politikası</Link>
            <Link href="/kvkk">KVKK Aydınlatma Metni</Link>
            <Link href="/cerez-politikasi">Çerez Politikası</Link>
          </nav>
        </div>

        <div
          className="footer-credit"
          style={{
            textAlign: "center",
            marginTop: 24,
            paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontWeight: 700,
            fontSize: "1rem",
            color: "#f5b800",
            letterSpacing: "0.02em",
          }}
        >
          Bu sayfa{" "}
          <a
            href="https://rastla.com.tr"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#f5b800", textDecoration: "underline" }}
          >
            rastla.com.tr
          </a>{" "}
          tarafından yayına alınmıştır.
        </div>
      </div>
    </footer>
  );
}
