"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const options = [
  { value: "new", label: "Yeni" },
  { value: "contacted", label: "İletişime Geçildi" },
  { value: "closed", label: "Kapatıldı" },
];

export default function QuoteStatusSelect({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [busy, setBusy] = useState(false);

  async function onChange(next: string) {
    setValue(next);
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/quotes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error();
      router.refresh();
    } catch {
      setValue(status);
      alert("Talep durumu güncellenemedi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <select
      className="admin-select-inline"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={busy}
      aria-label={`Talep #${id} durumu`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
