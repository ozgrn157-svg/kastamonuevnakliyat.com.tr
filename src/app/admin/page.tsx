import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { formatDateTimeTR } from "@/lib/format";
import { getAdminStats } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await requireAdmin();
  const stats = getAdminStats();

  return (
    <AdminShell>
      <div className="admin-head">
        <div>
          <h1>Genel Bakış</h1>
          <p>Hoş geldiniz, {session.u}. Teklif taleplerini buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/quotes" className="admin-btn">
          Teklif Talepleri
        </Link>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <div className="k">Toplam Talep</div>
          <div className="v">{stats.quotes}</div>
        </div>
        <div className="admin-stat">
          <div className="k">Yeni</div>
          <div className="v">{stats.newQuotes}</div>
        </div>
        <div className="admin-stat">
          <div className="k">İletişime Geçildi</div>
          <div className="v">{stats.contacted}</div>
        </div>
        <div className="admin-stat">
          <div className="k">Kapatıldı</div>
          <div className="v">{stats.closed}</div>
        </div>
      </div>

      <div className="admin-card">
        <h2>Son Teklif Talepleri</h2>
        {stats.recentQuotes.length === 0 ? (
          <div className="admin-empty">Henüz teklif talebi yok.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Ad Soyad</th>
                  <th>Güzergâh</th>
                  <th>Taşıma Türü</th>
                  <th>Tarih</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {stats.recentQuotes.map((q) => (
                  <tr key={q.id}>
                    <td className="mono">#{q.id}</td>
                    <td>{q.full_name}</td>
                    <td>
                      {q.origin_city} → {q.destination_city}
                    </td>
                    <td>{q.move_type}</td>
                    <td>{formatDateTimeTR(q.created_at)}</td>
                    <td>
                      <Link href="/admin/quotes" className="link">
                        Görüntüle
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="admin-actions">
          <Link href="/admin/quotes" className="admin-btn ghost small">
            Tüm Talepler
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
