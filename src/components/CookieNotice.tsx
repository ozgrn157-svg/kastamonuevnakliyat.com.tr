"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "ylc_cookie_notice_v1";

/**
 * Kısa çerez bilgilendirme bildirimi.
 * Sitede zorunlu çerez dışında çerez kullanılmadığını ve haritanın onayla yüklendiğini belirtir.
 * Kullanıcı "Tamam" dediğinde tercih tarayıcıda saklanır ve bir daha gösterilmez.
 */
export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let accepted = false;
    try {
      accepted = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      accepted = false;
    }
    if (!accepted) setVisible(true);
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Depolama kapalıysa yalnızca bu görüntüleme için kapat.
    }
  }

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Çerez bilgilendirmesi">
      <p>
        Yalnızca zorunlu çerez kullanılır; Google Haritalar onayınızla yüklenir.{" "}
        <Link href="/cerez-politikasi">Çerez Politikası</Link>
      </p>
      <button type="button" className="cookie-notice-btn" onClick={dismiss}>
        Tamam
      </button>
    </div>
  );
}
