import { siteConfig, whatsappLink } from "@/lib/site";

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.94 12.94 0 0 0 16.04 29c7.18 0 12.96-5.82 12.96-13S23.22 3 16.04 3zm0 23.7c-2.06 0-4.08-.55-5.84-1.6l-.42-.25-3.96 1.04 1.06-3.86-.27-.44A10.65 10.65 0 0 1 5.34 16c0-5.9 4.8-10.7 10.7-10.7s10.7 4.8 10.7 10.7-4.8 10.7-10.7 10.7zm5.87-8.01c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

/** Site genelinde sabit duran WhatsApp iletişim düğmesi. Numara Google Maps kaydındaki numaradır. */
export default function WhatsAppFab() {
  const href = whatsappLink(
    `Merhaba, ${siteConfig.shortName} hizmetleri hakkında bilgi almak istiyorum.`
  );
  if (!href) return null;

  return (
    <a
      className="wa-fab"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ile yazın: ${siteConfig.whatsapp}`}
      title={`WhatsApp: ${siteConfig.whatsapp}`}
    >
      <span className="wa-fab-icon">
        <WhatsAppGlyph />
      </span>
      <span className="wa-fab-text">WhatsApp ile Yazın</span>
    </a>
  );
}
