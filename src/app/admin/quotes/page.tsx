import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import QuoteStatusSelect from "@/components/admin/QuoteStatusSelect";
import { requireAdmin } from "@/lib/auth";
import { formatDateTimeTR } from "@/lib/format";
import { listQuotes } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export default async function AdminQuotesPage() {
  await requireAdmin();
  const quotes = listQuotes().map((q) => ({ ...q }));
  const newCount = quotes.filter((q) => q.status === "new").length;

  return (
    <AdminShell>
      <div className="admin-head">
        <div>
          <Link href="/admin" className="admin-crumb">
            ← Genel Bakış
          </Link>
          <h1>Teklif Talepleri</h1>
          <p>
            Toplam {quotes.length} talep, {newCount} yeni. Form üzerinden gelen talepler burada listelenir.
          </p>
        </div>
      </div>

      {quotes.length === 0 ? (
        <div className="admin-card">
          <div className="admin-empty">Henüz teklif talebi yok. Web sitesindeki teklif formu doldurulduğunda burada görünür.</div>
        </div>
      ) : (
        quotes.map((q) => (
          <article key={q.id} className="admin-quote-card">
            <div className="admin-quote-top">
              <div>
                <h3>
                  #{q.id} · {q.full_name}
                </h3>
                <div className="when">{formatDateTimeTR(q.created_at)}</div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <QuoteStatusSelect id={q.id} status={q.status} />
              </div>
            </div>

            <dl className="admin-kv">
              <dt>Telefon</dt>
              <dd>
                <a href={`tel:${q.phone.replace(/[^\d+]/g, "")}`} className="link">
                  {q.phone}
                </a>
              </dd>
              <dt>Güzergâh</dt>
              <dd>
                {q.origin_city} → {q.destination_city}
              </dd>
              <dt>Taşıma Türü</dt>
              <dd>{q.move_type}</dd>
              <dt>Taşınma Tarihi</dt>
              <dd>{q.move_date || "Belirtilmedi"}</dd>
              <dt>Kat / Asansör</dt>
              <dd>
                Bulunulan: {q.origin_floor || "—"} · Hedef: {q.dest_floor || "—"} · Asansör: {q.elevator || "Belirtilmedi"}
              </dd>
            </dl>

            {q.details ? <div className="admin-quote-detail">{q.details}</div> : null}
          </article>
        ))
      )}
    </AdminShell>
  );
}
