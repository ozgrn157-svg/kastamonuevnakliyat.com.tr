import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import LegalCompanyInfo from "@/components/LegalCompanyInfo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: "Yalçınkaya Nakliye & Taşımacılık web sitesinde kullanılan çerezler ve çerez tercihleriniz.",
  alternates: { canonical: "/cerez-politikasi" },
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="ÇEREZ POLİTİKASI"
        lead="Bu politika, web sitemizde kullanılan çerezleri, bu çerezlerin amaçlarını ve çerez tercihlerinizi nasıl yönetebileceğinizi açıklar."
        crumb={{ label: "Çerez Politikası" }}
      />
      <section className="section">
        <div className="container">
          <div className="legal-body">
            <div>
              <h2>Çerez Nedir?</h2>
              <p>
                Çerez (cookie), ziyaret ettiğiniz web siteleri tarafından tarayıcınıza kaydedilen küçük metin
                dosyalarıdır. Çerezler; sitenin güvenli ve düzgün çalışması, oturumların sürdürülmesi ve tercihlerin
                hatırlanması için kullanılabilir. Bu politikada “çerez” ifadesi, benzeri yerel depolama teknolojilerini de
                kapsar.
              </p>
            </div>

            <div>
              <h2>Kullandığımız Çerezler</h2>
              <p>
                Web sitemizde reklam, hedefleme veya analitik amaçlı çerez kullanılmamaktadır. Kullanılan çerezler ve
                yerel depolama kayıtları aşağıdaki tabloda yer almaktadır:
              </p>
              <div className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th scope="col">Çerez</th>
                      <th scope="col">Sağlayıcı</th>
                      <th scope="col">Amaç</th>
                      <th scope="col">Tür</th>
                      <th scope="col">Süre</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>ylc_admin</code>
                      </td>
                      <td>Bu site (birinci taraf)</td>
                      <td>
                        Yönetim paneline giriş yapan yetkili kullanıcının oturumunu doğrulamak. Ziyaretçiler için
                        kullanılmaz.
                      </td>
                      <td>Zorunlu · HTTP çerezi (HttpOnly, SameSite=Lax)</td>
                      <td>8 saat</td>
                    </tr>
                    <tr>
                      <td>
                        <code>ylc_cookie_notice_v1</code>
                      </td>
                      <td>Bu site (birinci taraf)</td>
                      <td>
                        Çerez bilgilendirme bildiriminin kapatıldığını hatırlamak; bildirim bir daha gösterilmez.
                      </td>
                      <td>Zorunlu · yerel depolama (localStorage)</td>
                      <td>Tarayıcı verileri silinene kadar</td>
                    </tr>
                    <tr>
                      <td>Google Haritalar çerezleri (ör. NID, CONSENT, SOCS, AEC ve benzeri)</td>
                      <td>Google LLC (üçüncü taraf)</td>
                      <td>
                        Yalnızca “Haritayı Yükle” düğmesine bastığınızda yüklenen Google Haritalar’ın güvenlik, tercih ve
                        kullanım işlevlerini sağlamak.
                      </td>
                      <td>Tercihe bağlı · üçüncü taraf</td>
                      <td>Google tarafından belirlenir (değişebilir)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Google Haritalar bileşeni, siz “Haritayı Yükle” düğmesine basmadan önce yüklenmez ve Google’a istek
                göndermez. Haritayı yüklediğinizde Google’ın{" "}
                <a href="https://policies.google.com/technologies/cookies?hl=tr" target="_blank" rel="noopener noreferrer">
                  çerez politikası
                </a>{" "}
                ve{" "}
                <a href="https://policies.google.com/privacy?hl=tr" target="_blank" rel="noopener noreferrer">
                  gizlilik politikası
                </a>{" "}
                geçerli olur.
              </p>
              <p>
                WhatsApp bağlantıları bu site üzerinde çerez yerleştirmez; bağlantıya tıkladığınızda veya teklif
                formunda hazırlanan mesajı gönderdiğinizde WhatsApp’ın kendi gizlilik ve çerez politikaları geçerli
                olur. Ayrıntılar için <Link href="/gizlilik">Gizlilik Politikası</Link>’nı inceleyin.
              </p>
            </div>

            <div>
              <h2>Çerez Tercihlerinizi Nasıl Yönetebilirsiniz?</h2>
              <ul>
                <li>
                  <strong>Harita onayı:</strong> Google Haritalar’ı yalnızca “Haritayı Yükle” düğmesine basarak
                  etkinleştirirsiniz. Düğmeye basmadığınız sürece harita yüklenmez; adres bilgisi ve Google Maps
                  bağlantısı sayfada görüntülenmeye devam eder.
                </li>
                <li>
                  <strong>Tarayıcı ayarları:</strong> Tarayıcınızın “Ayarlar &gt; Gizlilik ve güvenlik &gt; Site
                  ayarları &gt; Çerezler” bölümünden mevcut çerezleri silebilir, yeni çerezleri engelleyebilir veya
                  üçüncü taraf çerezleri sınırlandırabilirsiniz. Bu ayarlar tarayıcıya göre değişebilir.
                </li>
                <li>
                  <strong>Google tercihleri:</strong> Google hesabınızın reklam ve çerez tercihlerini{" "}
                  <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
                    Google Reklam Merkezi
                  </a>{" "}
                  üzerinden yönetebilirsiniz.
                </li>
              </ul>
            </div>

            <div>
              <h2>Çerezleri Reddetmenin Etkisi</h2>
              <p>
                Ziyaretçiler için zorunlu çerez bulunmadığından, tarayıcınızda çerezleri engellemeniz sitenin temel
                işlevlerini etkilemez; yalnızca Google Haritalar görüntülenmez. Çerez bilgilendirmesinin kapatıldığını
                hatırlamak için kullanılan yerel depolama kaydı silinirse bildirim yeniden gösterilir.{" "}
                <code>ylc_admin</code> çerezi engellendiğinde yönetim paneline giriş yapılamaz. Haritayı bir kez
                yükledikten sonra Google’ın yerleştirdiği çerezler tarayıcınızda kalabilir; bunları tarayıcı
                ayarlarınızdan silebilirsiniz.
              </p>
            </div>

            <div>
              <h2>Mevzuat ve Haklarınız</h2>
              <p>
                Çerezler aracılığıyla işlenen kişisel verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu’na
                (“KVKK”), 5809 sayılı Elektronik Haberleşme Kanunu’na ve Kişisel Verileri Koruma Kurulu’nun ilgili
                düzenlemelerine uygun olarak işlenir. KVKK’nın 11. maddesi kapsamındaki haklarınız ve başvuru yönteminiz
                için <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’ni inceleyebilir, taleplerinizi{" "}
                <a href={`mailto:${siteConfig.legalEmail}`}>{siteConfig.legalEmail}</a> adresine iletebilirsiniz.
              </p>
            </div>

            <LegalCompanyInfo />

            <div>
              <h2>Değişiklikler</h2>
              <p>
                Bu Çerez Politikası, kullanılan çerezlerde veya mevzuatta meydana gelen değişikliklere göre
                güncellenebilir. Güncel sürüm bu sayfada yayımlanır ve aşağıdaki güncelleme tarihi yenilenir. Politika,{" "}
                <Link href="/gizlilik">Gizlilik Politikası</Link> ve{" "}
                <Link href="/kvkk">KVKK Aydınlatma Metni</Link> ile birlikte okunmalıdır.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
