"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || "Giriş yapılamadı.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Sunucuya ulaşılamadı. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="admin-login-card" onSubmit={onSubmit}>
      <img src="/media/logo.png" alt="Yalçınkaya Nakliye & Taşımacılık logosu" width={2240} height={1120} />
      <h1>Yönetim Paneli</h1>
      <p>Devam etmek için giriş yapın.</p>

      {error ? (
        <div className="admin-alert err" role="alert">
          {error}
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="admin-user">Kullanıcı Adı</label>
        <input
          id="admin-user"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="admin-pass">Şifre</label>
        <input
          id="admin-pass"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="admin-btn" style={{ width: "100%", marginTop: 6 }} disabled={loading}>
        {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
      </button>
    </form>
  );
}
