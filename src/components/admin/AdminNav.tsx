"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/admin", label: "Genel Bakış", exact: true },
  { href: "/admin/quotes", label: "Teklif Talepleri", exact: false },
];

function isActive(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminNav() {
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  return (
    <>
      <nav className="admin-nav" aria-label="Yönetim menüsü">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={isActive(pathname, l.href, l.exact) ? "active" : ""}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="admin-side-foot">
        <Link href="/" target="_blank" rel="noopener">
          Siteyi Görüntüle ↗
        </Link>
        <button type="button" onClick={logout} disabled={busy}>
          {busy ? "Çıkış yapılıyor..." : "Çıkış Yap"}
        </button>
      </div>
    </>
  );
}
