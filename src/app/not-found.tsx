import Link from "next/link";
import { Icon } from "@/components/Icons";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        background: "var(--cream, #F4F0E8)",
        color: "var(--brown-deep, #2A1F18)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <p style={{ fontSize: 14, letterSpacing: 2, textTransform: "uppercase", opacity: 0.7 }}>
          Hata 404
        </p>
        <h1 style={{ fontSize: 48, margin: "12px 0 16px", lineHeight: 1.1 }}>
          Sayfa Bulunamadı
        </h1>
        <p style={{ fontSize: 16, opacity: 0.8, marginBottom: 28 }}>
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir. Ana sayfaya dönün veya taşıma teklifi alın.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Ana Sayfa <Icon name="arrow" size={16} />
          </Link>
          <Link href="/iletisim#teklif" className="btn btn-outline-dark">
            Teklif Alın
          </Link>
        </div>
      </div>
    </main>
  );
}