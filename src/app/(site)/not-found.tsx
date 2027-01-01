import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="SAYFA BULUNAMADI"
        lead="Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfaya dönüp devam edebilirsiniz."
        crumb={{ label: "Sayfa Bulunamadı" }}
      />
      <section className="section">
        <div className="container" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-dark">
            Ana Sayfa <Icon name="arrow" size={16} />
          </Link>
          <Link href="/iletisim" className="btn btn-outline-dark">
            İletişim
          </Link>
        </div>
      </section>
    </>
  );
}
