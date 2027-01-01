import { siteConfig, telLink } from "@/lib/site";

/** Gizlilik, KVKK ve çerez politikalarında kullanılan ortak veri sorumlusu / şirket bilgileri kutusu. */
export default function LegalCompanyInfo({ title = "Veri Sorumlusu ve İletişim Bilgileri" }: { title?: string }) {
  const tel1 = telLink(siteConfig.phone);
  const tel2 = telLink(siteConfig.phone2);
  const corporateLabel = siteConfig.corporateUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const lastUpdated = "1 Ocak 2027";

  return (
    <div className="legal-info-card">
      <h2>{title}</h2>
      <p>
        Bu web sitesi <strong>{siteConfig.name}</strong> markası adına <strong>{siteConfig.legalName}</strong>{" "}
        tarafından işletilmektedir. 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında veri
        sorumlusu {siteConfig.legalName}&apos;dir.
      </p>
      <dl>
        <div>
          <dt>Ünvan</dt>
          <dd>{siteConfig.legalName}</dd>
        </div>
        <div>
          <dt>Adres</dt>
          <dd>{siteConfig.address}</dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd>
            {tel1 ? <a href={tel1}>{siteConfig.phone}</a> : siteConfig.phone}
            {tel2 ? (
              <>
                {" · "}
                <a href={tel2}>{siteConfig.phone2}</a>
              </>
            ) : null}
          </dd>
        </div>
        <div>
          <dt>E-posta</dt>
          <dd>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </dd>
        </div>
        <div>
          <dt>KVKK / Hukuk başvuru e-postası</dt>
          <dd>
            <a href={`mailto:${siteConfig.legalEmail}`}>{siteConfig.legalEmail}</a>
          </dd>
        </div>
        <div>
          <dt>Kurumsal web sitesi</dt>
          <dd>
            <a href={siteConfig.corporateUrl} target="_blank" rel="noopener noreferrer">
              {corporateLabel}
            </a>
          </dd>
        </div>
        <div>
          <dt>Son güncelleme</dt>
          <dd>{lastUpdated}</dd>
        </div>
      </dl>
    </div>
  );
}
