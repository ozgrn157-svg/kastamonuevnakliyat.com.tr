import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import LegalCompanyInfo from "@/components/LegalCompanyInfo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
  alternates: { canonical: "/kvkk" },
};

export default function KvkkPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="KVKK AYDINLATMA METNİ"
        lead="6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi kapsamında, veri sorumlusu sıfatıyla kişisel verilerinizin işlenmesine ilişkin bu aydınlatma metnini bilginize sunarız."
        crumb={{ label: "KVKK Aydınlatma Metni" }}
      />
      <section className="section">
        <div className="container">
          <div className="legal-body">
            <LegalCompanyInfo title="Veri Sorumlusu" />

            <div>
              <h2>Konu ve Kapsam</h2>
              <p>
                Bu Aydınlatma Metni, veri sorumlusu {siteConfig.legalName} tarafından işletilen web sitesi ve bu site
                üzerinden sunulan taşıma teklifi ve iletişim hizmetleri kapsamında işlenen kişisel verilerinize ilişkin
                olarak sizi bilgilendirmek amacıyla hazırlanmıştır. Metin, KVKK’nın 10. maddesi ile Aydınlatma
                Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ’e uygun olarak
                hazırlanmıştır.
              </p>
            </div>

            <div>
              <h2>İşlenen Kişisel Veriler ve Toplama Yöntemleri</h2>
              <p>
                Kişisel verileriniz; web sitemizdeki teklif formu, telefon, WhatsApp ve e-posta kanalları ile otomatik
                yollarla (sunucu kayıtları ve çerezler) toplanır:
              </p>
              <ul>
                <li>
                  <strong>Kimlik ve iletişim verileri:</strong> ad soyad, telefon numarası, (iletişim kurulması hâlinde)
                  e-posta adresi.
                </li>
                <li>
                  <strong>Talep ve taşıma bilgileri:</strong> taşınma başlangıç ve varış şehri, taşıma türü, taşınma
                  tarihi, bulunulan ve hedef kat, asansör durumu ve taşıma detayları.
                </li>
                <li>
                  <strong>Talep içeriği ve ekler:</strong> WhatsApp üzerinden tarafımıza ilettiğiniz mesajlar ve
                  eklediğiniz fotoğraflar.
                </li>
                <li>
                  <strong>İşlem güvenliği verileri:</strong> IP adresi, tarayıcı ve cihaz bilgisi, istek zamanı ve sayfa
                  adresi; yalnızca güvenlik ve kötüye kullanımın önlenmesi amacıyla sınırlı olarak işlenir.
                </li>
                <li>
                  <strong>Çerez verileri:</strong> yalnızca yönetim paneli oturumu için zorunlu çerez (
                  <code>ylc_admin</code>, 8 saat). Ayrıntılar için <Link href="/cerez-politikasi">Çerez Politikası</Link>’nı
                  inceleyin.
                </li>
              </ul>
            </div>

            <div>
              <h2>İşleme Amaçları</h2>
              <ul>
                <li>Taşıma talebinizi değerlendirmek ve fiyat teklifi hazırlamak</li>
                <li>Talep, öneri ve şikâyetlerinizi yönetmek, sizinle iletişime geçmek</li>
                <li>Taşıma sürecini planlamak, yürütmek ve teslimatı gerçekleştirmek</li>
                <li>Sözleşme süreçlerini yürütmek ve muhasebe ile finans işlemlerini takip etmek</li>
                <li>Hukuki yükümlülüklerimizi yerine getirmek ve hukuki süreçleri takip etmek</li>
                <li>Bilgi güvenliği süreçlerini yürütmek, sitenin güvenliğini sağlamak ve kötüye kullanımı önlemek</li>
              </ul>
            </div>

            <div>
              <h2>Hukuki Sebepler</h2>
              <p>
                Kişisel verileriniz KVKK’nın 5. maddesinde yer alan aşağıdaki hukuki sebeplere dayanılarak işlenir:
              </p>
              <ul>
                <li>Talebiniz üzerine sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m.5/2-c)</li>
                <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (KVKK m.5/2-ç)</li>
                <li>
                  İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaatleri
                  için zorunlu olması (KVKK m.5/2-f)
                </li>
                <li>Yukarıdaki hukuki sebeplerin bulunmadığı hâllerde açık rızanızın olması (KVKK m.5/1)</li>
              </ul>
              <p>
                Google Haritalar’ı “Haritayı Yükle” düğmesiyle etkinleştirmek tamamen sizin tercihinize bağlıdır; bu
                tercih hizmetten yararlanmanız için zorunlu değildir. Teklif formunu gönderdiğinizde bilgileriniz
                WhatsApp mesajı olarak hazırlanır; mesajı WhatsApp üzerinden göndermeniz hâlinde bu iletişim WhatsApp’ın
                kendi gizlilik koşullarına da tabi olur.
              </p>
            </div>

            <div>
              <h2>Kişisel Verilerin Aktarılması</h2>
              <p>
                Kişisel verileriniz, KVKK’nın 8. ve 9. maddeleri kapsamında ve yukarıdaki amaçlarla sınırlı olarak
                aşağıdaki taraflara aktarılabilir:
              </p>
              <ul>
                <li>
                  <strong>Yurt içi:</strong> barındırma ve sunucu hizmeti sağlayıcıları, muhasebe ve mali müşavirlik
                  hizmeti aldığımız iş ortakları, taşıma sürecinde görev alan yetkili ekip ve iş ortakları ile mevzuat
                  gereği yetkili kamu kurum ve kuruluşları.
                </li>
                <li>
                  <strong>Yurt dışı:</strong> Google Haritalar (yalnızca “Haritayı Yükle” düğmesine bastığınızda),
                  WhatsApp (bağlantıya tıkladığınızda veya mesajı gönderdiğinizde) ile e-posta ve barındırma altyapısı
                  sağlayıcıları. Bu hizmetlerin sunucuları yurt dışında bulunabilir; aktarımlar hizmetin sunulması için
                  zorunlu verilerle sınırlıdır ve KVKK m.9’a uygun olarak yapılır.
                </li>
              </ul>
              <p>
                Kişisel verileriniz pazarlama amacıyla üçüncü kişilere satılmaz veya kiralanmaz.
              </p>
            </div>

            <div>
              <h2>Saklama ve İmha</h2>
              <p>
                Kişisel verileriniz, ilgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar
                saklanır. Teklif talepleri en fazla 2 yıl; sözleşmeye dönüşen taşıma kayıtları ve ticari kayıtlar Türk
                Ticaret Kanunu ve Vergi Usul Kanunu uyarınca 5 yıl; güvenlik kayıtları en fazla 1 yıl saklanır. Yönetim
                paneli oturum çerezi 8 saat geçerlidir. Sürelerin sonunda veriler KVKK’nın 7. maddesi ve Kişisel
                Verilerin Silinmesi, Yok Edilmesi veya Anonim Hâle Getirilmesi Hakkında Yönetmelik uyarınca silinir, yok
                edilir veya anonim hâle getirilir.
              </p>
            </div>

            <div>
              <h2>İlgili Kişinin Hakları</h2>
              <p>KVKK’nın 11. maddesi uyarınca sahip olduğunuz haklar şunlardır:</p>
              <ul>
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
                <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
                <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                <li>Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme,</li>
                <li>Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini isteme,</li>
                <li>Kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
                <li>
                  Düzeltme, silme veya yok etme işlemlerinin kişisel verilerinizin aktarıldığı üçüncü kişilere
                  bildirilmesini isteme,
                </li>
                <li>
                  Münhasıran otomatik sistemler ile analiz edilmesi nedeniyle aleyhinize bir sonucun ortaya çıkmasına
                  itiraz etme,
                </li>
                <li>Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
              </ul>
            </div>

            <div>
              <h2>Başvuru Yolu</h2>
              <p>
                Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun
                olarak yazılı şekilde {siteConfig.address} adresine veya kayıtlı elektronik posta (KEP), güvenli
                elektronik imza, mobil imza ya da sistemimizde kayıtlı e-posta adresiniz üzerinden{" "}
                <a href={`mailto:${siteConfig.legalEmail}`}>{siteConfig.legalEmail}</a> adresine iletebilirsiniz.
              </p>
              <p>
                Başvurunuzda adınız ve soyadınız, T.C. kimlik numaranız (yabancı iseniz pasaport numaranız), tebligata
                esas adresiniz ve talep konunuzun yer alması gerekir. Talebiniz en geç 30 gün içinde ücretsiz olarak
                yanıtlanır; işlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu tarafından
                belirlenen tarifedeki ücret talep edilebilir.
              </p>
            </div>

            <div>
              <h2>Değişiklik ve Yürürlük</h2>
              <p>
                Bu Aydınlatma Metni, ihtiyaç hâlinde güncellenebilir. Güncel sürüm bu sayfada yayımlanır. Bu metin{" "}
                <Link href="/gizlilik">Gizlilik Politikası</Link> ve{" "}
                <Link href="/cerez-politikasi">Çerez Politikası</Link> ile birlikte okunmalıdır.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
