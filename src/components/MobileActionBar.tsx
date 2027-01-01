"use client";

import { telLink, whatsappLink, siteConfig } from "@/lib/site";
import { Icon } from "./Icons";

export default function MobileActionBar() {
  const tel = telLink(siteConfig.phone2);
  const wa = whatsappLink();

  return (
    <div
      className="mobile-action-bar"
      role="navigation"
      aria-label="Hızlı iletişim"
    >
      {tel ? (
        <a href={tel} className="mobile-action-bar__btn mobile-action-bar__btn--call">
          <Icon name="phone" size={18} />
          <span>Hemen Ara</span>
        </a>
      ) : null}
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-bar__btn mobile-action-bar__btn--wa"
        >
          <Icon name="whatsapp" size={18} />
          <span>WhatsApp</span>
        </a>
      ) : null}
    </div>
  );
}