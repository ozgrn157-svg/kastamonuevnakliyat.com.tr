import AdminNav from "./AdminNav";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <img src="/media/logo.png" alt="Yalçınkaya Nakliye logosu" width={2240} height={1120} />
          <div>
            <small>Yönetim Paneli</small>
          </div>
        </div>
        <AdminNav />
      </aside>
      <div className="admin-main">{children}</div>
    </div>
  );
}
