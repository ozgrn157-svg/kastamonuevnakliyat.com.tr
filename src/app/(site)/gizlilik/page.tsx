import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import LegalCompanyInfo from "@/components/LegalCompanyInfo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Yalçınkaya Nakliye & Taşımacılık web sitesi gizlilik politikası.",
  alternates: { canonical: "/gizlilik" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Yasal"
        title="GİZLİLİK POLİTİKASI"
        lead="Bu sayfa, web sitemizde paylaştığınız bilgilerin nasıl toplandığını, kullanıldığını, korunduğunu ve haklarınızı açıklar."
        crumb={{ label: "Gizlilik Politikası" }}
      />
      <section className="section">
        <div className="container">
          <div className="legal-body">
            <div>
              <h2>Kapsam</h2>
              <p>
                Bu Gizlilik Politikası, {siteConfig.legalName} (“Şirket”, “biz”) tarafından işletilen bu web sitesini
                ziyaret ettiğinizde veya site üzerinden bizimle iletişime geçtiğinizde kişisel verilerinizin nasıl
                işlendiğini açıklar. Kişisel verilerinizin işlenmesine ilişkin ayrıntılı bilgi için{" "}
                <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’ni, çerezler için{" "}
                <Link href="/cerez-politikasi">Çerez Politikası</Link>’nı incelemenizi öneririz.
              </p>
            </div>

            <LegalCompanyInfo />

            <div>
              <h2>Toplanan Bilgiler</h2>
              <ul>
                <li>
                  <strong>Teklif formu:</strong> ad soyad, telefon numarası, taşıma türü, taşınma başlangıç ve varış
                  şehri, taşınma tarihi, bulunulan ve hedef kat, asansör durumu ve taşıma detayları. Form gönderildiğinde
                  bilgileriniz düzenli bir WhatsApp mesajı olarak hazırlanır ve WhatsApp üzerinden tarafımıza iletilir;
                  talep ayrıca yönetim panelimizde kayıt altına alınır.
                </li>
                <li>
                  <strong>Talep kayıtları:</strong> form aracılığıyla ilettiğiniz talep bilgileri, talebinizi
                  değerlendirmek ve yanıtlamak amacıyla yalnızca yetkili yöneticilerin erişebildiği yönetim panelimizde
                  saklanır.
                </li>
                <li>
                  <strong>İletişim bilgileri:</strong> telefon, WhatsApp veya e-posta yoluyla bize ilettiğiniz mesaj
                  içeriği, eklediğiniz fotoğraflar ve iletişim bilgileriniz.
                </li>
                <li>
                  <strong>Teknik veriler:</strong> IP adresi, tarayıcı ve cihaz bilgisi, istek zamanı ve sayfa adresi;
                  yalnızca sitenin güvenliği ve kötüye kullanımın (ör. spam taleplerin) önlenmesi amacıyla sınırlı olarak
                  işlenir.
                </li>
              </ul>
            </div>

            <div>
              <h2>Bilgilerin Kullanım Amaçları</h2>
              <ul>
                <li>Taşıma talebinizi değerlendirmek ve fiyat teklifi hazırlamak</li>
                <li>Sizinle telefon, WhatsApp veya e-posta yoluyla iletişime geçmek</li>
                <li>Taşıma sürecini planlamak, yürütmek ve teslimatı gerçekleştirmek</li>
                <li>Talep, öneri ve şikâyetlerinizi yanıtlamak</li>
                <li>Hukuki yükümlülüklerimizi yerine getirmek ve yetkili kurumlara bilgi vermek</li>
                <li>Web sitesinin güvenliğini sağlamak ve kötüye kullanımı önlemek</li>
              </ul>
              <p>
                Paylaştığınız bilgiler bu amaçlar dışında kullanılmaz; pazarlama amacıyla üçüncü kişilere satılmaz veya
                kiralanmaz.
              </p>
            </div>

            <div>
              <h2>Hukuki Sebepler</h2>
              <p>
                Kişisel verileriniz, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 5. maddesi kapsamında
                aşağıdaki hukuki sebeplere dayanılarak işlenir:
              </p>
              <ul>
                <li>Talebiniz üzerine sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m.5/2-c)</li>
                <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (KVKK m.5/2-ç)</li>
                <li>
                  İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaatleri
                  için zorunlu olması (KVKK m.5/2-f)
                </li>
                <li>Bu hukuki sebeplerin bulunmadığı hâllerde açık rızanızın olması (KVKK m.5/1)</li>
              </ul>
            </div>

            <div>
              <h2>Çerezler ve Benzeri Teknolojiler</h2>
              <p>
                Web sitemizde reklam, hedefleme veya analitik çerezleri kullanılmaz. Yalnızca yönetim paneli oturumu
                için zorunlu bir çerez (<code>ylc_admin</code>, 8 saat) kullanılır. Google Haritalar bileşeni, siz
                “Haritayı Yükle” düğmesine basmadan önce yüklenmez ve Google’a istek göndermez. Haritayı yüklediğinizde
                Google kendi gizlilik ve çerez politikaları kapsamında çerez yerleştirebilir. Ayrıntılar için{" "}
                <Link href="/cerez-politikasi">Çerez Politikası</Link> sayfamızı inceleyin.
              </p>
            </div>

            <div>
              <h2>Verilerin Aktarılması ve Üçüncü Taraf Hizmetleri</h2>
              <p>
                Kişisel verileriniz yalnızca aşağıdaki hizmet sağlayıcılar ve amaçlarla sınırlı olarak paylaşılır:
              </p>
              <ul>
                <li>
                  <strong>Barındırma ve sunucu hizmeti sağlayıcıları:</strong> web sitesinin yayını ve veri tabanının
                  güvenli biçimde saklanması.
                </li>
                <li>
                  <strong>Google Haritalar (Google LLC):</strong> konum haritası yalnızca “Haritayı Yükle” düğmesine
                  bastığınızda Google sunucularından yüklenir; bu sırada IP adresiniz ve tarayıcı bilgileriniz Google’a
                  iletilir. Google’ın{" "}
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
                  geçerlidir.
                </li>
                <li>
                  <strong>WhatsApp (Meta Platforms):</strong> teklif formunu gönderdiğinizde bilgileriniz düzenli bir
                  mesaj olarak hazırlanır ve yeni sekmede WhatsApp açılır. Mesajı göndermenizle birlikte mesajlaşma
                  WhatsApp’ın kendi gizlilik ve çerez politikalarına tabi olur; açılan sohbete eklediğiniz fotoğraflar
                  WhatsApp üzerinden iletilir. Paylaştığınız içerik yalnızca talebinizi yanıtlamak için kullanılır.
                </li>
                <li>
                  <strong>Yetkili kurum ve kuruluşlar:</strong> mevzuat gereği mahkeme, savcılık, vergi idaresi gibi
                  yetkili kamu kurumlarının talepleri hâlinde.
                </li>
              </ul>
              <p>
                Google ve Meta/WhatsApp sunucuları yurt dışında bulunabilir. Bu hizmetlere yapılan aktarımlar KVKK’nın 9.
                maddesi kapsamında, ilgili hizmeti yalnızca sizin talebiniz veya onayınızla kullanmanız ve hizmetin
                sunulması için zorunlu verilerle sınırlı olarak gerçekleştirilir.
              </p>
            </div>

            <div>
              <h2>Saklama Süresi</h2>
              <ul>
                <li>
                  <strong>Teklif talepleri:</strong> talebin sonuçlanmasından itibaren en fazla 2 yıl. Talep sözleşmeye
                  dönüşürse sözleşme ve ticari kayıtlar, Türk Ticaret Kanunu ve Vergi Usul Kanunu uyarınca 5 yıl
                  (dava zamanaşımı süreleri saklı kalmak kaydıyla) saklanır.
                </li>
                <li>
                  <strong>Yönetim paneli oturum çerezi:</strong> 8 saat; oturum kapatıldığında veya süre dolduğunda
                  geçersiz olur.
                </li>
                <li>
                  <strong>Güvenlik kayıtları:</strong> kötüye kullanımın önlenmesi amacıyla en fazla 1 yıl; oran sınırlama
                  sayaçları ise yalnızca bellek içinde geçici olarak tutulur.
                </li>
              </ul>
              <p>
                Saklama sürelerinin sonunda kişisel verileriniz silinir, yok edilir veya anonim hâle getirilir.
              </p>
            </div>

            <div>
              <h2>Veri Güvenliği</h2>
              <p>
                Kişisel verilerinizin yetkisiz erişime, kayba, kötüye kullanıma ve hukuka aykırı işlemeye karşı
                korunması için idari ve teknik tedbirler uygularız: SSL/TLS şifreleme, erişim yetkilerinin
                sınırlandırılması, güçlü oturum doğrulaması, düzenli yedekleme ve güncelleme. Olası bir veri ihlali
                hâlinde KVKK ve ilgili mevzuat uyarınca gecikmeksizin ve en geç 72 saat içinde gerekli bildirimleri
                yaparız.
              </p>
            </div>

            <div>
              <h2>WhatsApp Üzerinden Paylaşılan Bilgiler</h2>
              <p>
                Teklif formunu gönderdiğinizde bilgileriniz düzenli bir WhatsApp mesajı olarak hazırlanır; mesajı
                göndermenizle birlikte iletişim WhatsApp üzerinden devam eder ve WhatsApp’ın kendi gizlilik koşulları
                geçerli olur. Açılan sohbete eklediğiniz fotoğraflar yalnızca talebinizi değerlendirmek amacıyla
                kullanılır, herkese açık bir adreste yayınlanmaz ve saklama süresinin sonunda silinir.
              </p>
            </div>

            <div>
              <h2>Haklarınız ve Başvuru</h2>
              <p>
                KVKK’nın 11. maddesi kapsamında haklarınıza ve başvuru yöntemine ilişkin ayrıntılı bilgi{" "}
                <Link href="/kvkk">KVKK Aydınlatma Metni</Link>’nde yer almaktadır. Taleplerinizi{" "}
                <a href={`mailto:${siteConfig.legalEmail}`}>{siteConfig.legalEmail}</a> adresine veya{" "}
                {siteConfig.address} adresine yazılı olarak iletebilirsiniz. Başvurularınız en geç 30 gün içinde
                ücretsiz olarak yanıtlanır.
              </p>
            </div>

            <div>
              <h2>Üçüncü Taraf Bağlantıları</h2>
              <p>
                Web sitemizden WhatsApp, Google Haritalar ve kurumsal web sitemiz ({siteConfig.corporateUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}) gibi üçüncü taraf sitelere bağlantılar bulunabilir. Bu
                sitelerin veri uygulamalarından Şirketimiz sorumlu değildir; ilgili sitelerin gizlilik politikalarını
                incelemenizi öneririz.
              </p>
            </div>

            <div>
              <h2>Değişiklikler</h2>
              <p>
                Bu Gizlilik Politikası gerektiğinde güncellenebilir. Güncel sürüm bu sayfada yayımlanır ve sayfanın
                başındaki güncelleme tarihi yenilenir. Bu politika, KVKK Aydınlatma Metni ve Çerez Politikası ile
                birlikte okunmalıdır.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
