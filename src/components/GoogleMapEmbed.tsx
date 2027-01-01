"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";
import { Icon } from "./Icons";

/**
 * Google Haritalar gömme alanı.
 * KVKK / gizlilik açısından harita, kullanıcı "Haritayı Yükle" düğmesine basmadan
 * Google'a hiçbir istek göndermez. Yüklendiğinde Google'ın gizlilik ve çerez politikaları geçerli olur.
 */
export default function GoogleMapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="map-embed">
      <div className="map-embed-frame">
        {loaded ? (
          <iframe
            src={siteConfig.mapsEmbedUrl}
            title={`${siteConfig.legalName} konumu — Google Haritalar`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="map-consent">
            <span className="map-consent-pin" aria-hidden="true">
              <Icon name="pin" size={26} />
            </span>
            <h3>{siteConfig.shortName} — Merkez Ofis</h3>
            <p className="map-consent-address">{siteConfig.address}</p>
            <div className="map-consent-actions">
              <button type="button" className="btn btn-dark" onClick={() => setLoaded(true)}>
                Haritayı Yükle <Icon name="arrow" size={16} />
              </button>
              <a
                className="btn btn-outline-dark"
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps&apos;te Aç
              </a>
            </div>
            <p className="map-consent-note">
              Haritayı yükleyene kadar Google&apos;a istek gönderilmez. Yüklediğinizde Google&apos;ın{" "}
              <a href="https://policies.google.com/privacy?hl=tr" target="_blank" rel="noopener noreferrer">
                Gizlilik Politikası
              </a>{" "}
              ve{" "}
              <a
                href="https://policies.google.com/technologies/cookies?hl=tr"
                target="_blank"
                rel="noopener noreferrer"
              >
                Çerez Politikası
              </a>{" "}
              geçerli olur. Ayrıntılar için{" "}
              <a href="/cerez-politikasi">Çerez Politikamızı</a> inceleyebilirsiniz.
            </p>
          </div>
        )}
      </div>

      <div className="map-embed-foot">
        <span className="map-embed-address">
          <Icon name="pin" size={16} /> {siteConfig.address}
        </span>
        <span className="map-embed-links">
          <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
            Google Maps&apos;te Görüntüle
          </a>
          <a href={siteConfig.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
            Yol Tarifi Al
          </a>
        </span>
      </div>
    </div>
  );
}
