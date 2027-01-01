"use client";

import { useState } from "react";
import Link from "next/link";
import { CITIES } from "@/lib/cities";
import { elevatorOptions, moveTypes, siteConfig, whatsappLink } from "@/lib/site";
import { validateQuoteInput } from "@/lib/validation";
import { Icon } from "./Icons";

type Errors = Record<string, string>;

type QuoteData = {
  full_name: string;
  phone: string;
  move_type: string;
  origin_city: string;
  destination_city: string;
  move_date: string;
  elevator: string;
  origin_floor: string;
  dest_floor: string;
  details: string;
};

type SentState = { href: string; message: string };

function formatDateTR(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}.${m}.${y}`;
}

function buildMessage(d: QuoteData): string {
  const floors: string[] = [];
  if (d.origin_floor) floors.push(`${d.origin_floor}. kat`);
  if (d.dest_floor) floors.push(`${d.dest_floor}. kat`);

  const lines = [
    "Merhaba, web sitesi üzerinden taşıma teklifi almak istiyorum.",
    "",
    `Ad Soyad: ${d.full_name}`,
    `Telefon: ${d.phone}`,
    `Taşıma Türü: ${d.move_type}`,
    `Güzergâh: ${d.origin_city} → ${d.destination_city}`,
    `Taşınma Tarihi: ${d.move_date ? formatDateTR(d.move_date) : "Belirtilmedi"}`,
    `Asansör: ${d.elevator || "Belirtilmedi"}`,
    `Kat Bilgisi: ${floors.length ? floors.join(" → ") : "Belirtilmedi"}`,
    `Detaylar: ${d.details || "Belirtilmedi"}`,
  ];
  return lines.join("\n");
}

export default function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [alert, setAlert] = useState("");
  const [sent, setSent] = useState<SentState | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAlert("");
    setErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const text = (key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max);
    const data: QuoteData = {
      full_name: text("full_name", 120),
      phone: text("phone", 30),
      move_type: text("move_type", 80),
      origin_city: text("origin_city", 60),
      destination_city: text("destination_city", 60),
      move_date: text("move_date", 10),
      elevator: text("elevator", 40),
      origin_floor: text("origin_floor", 2),
      dest_floor: text("dest_floor", 2),
      details: text("details", 2000),
    };

    const errs = validateQuoteInput(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setAlert("Lütfen işaretli alanları kontrol edin.");
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }

    const message = buildMessage(data);
    const href = whatsappLink(message);
    if (!href) {
      setAlert(
        "WhatsApp bağlantısı şu anda kullanılamıyor. Lütfen bizi telefonla arayın: " + siteConfig.phone
      );
      return;
    }

    // Talep kaydını sunucuda da tut (ekip panelinde görünür); WhatsApp akışını engellemez.
    try {
      const saveFd = new FormData();
      Object.entries(data).forEach(([k, v]) => saveFd.append(k, v));
      fetch("/api/quotes", { method: "POST", body: saveFd }).catch(() => {});
    } catch {
      /* kayıt başarısız olsa bile WhatsApp yönlendirmesi devam eder */
    }

    // WhatsApp'ı hazır mesajla yeni sekmede / uygulamada aç.
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSent({ href, message });
  }

  if (sent) {
    return (
      <div className="quote-card">
        <div className="form-success" role="status">
          <span className="big-check wa">
            <Icon name="whatsapp" size={30} />
          </span>
          <h3 className="h3">WHATSAPP&apos;A YÖNLENDİRİLDİNİZ</h3>
          <p className="lead">
            Taşıma bilgileriniz mesaj olarak hazırlandı. Açılan WhatsApp ekranında mesajı kontrol edip{" "}
            <strong>Gönder</strong>&apos;e basmanız yeterli.
          </p>
          <pre className="wa-preview">{sent.message}</pre>
          <div className="form-actions" style={{ marginTop: 4 }}>
            <a href={sent.href} target="_blank" rel="noopener noreferrer" className="btn btn-sage">
              WhatsApp&apos;ı Yeniden Aç <Icon name="whatsapp" size={17} />
            </a>
            <button type="button" className="btn btn-outline-dark" onClick={() => setSent(null)}>
              Yeni Talep Oluştur
            </button>
          </div>
          <p className="form-note">
            WhatsApp açılmadıysa yukarıdaki düğmeye dokunun. Fotoğraflarınızı açılan sohbete ekleyebilirsiniz.
          </p>
        </div>
      </div>
    );
  }

  const err = (key: string) => (errors[key] ? <span className="error">{errors[key]}</span> : null);
  const cls = (key: string, extra = "") => `field ${extra} ${errors[key] ? "has-error" : ""}`;

  return (
    <form className="quote-card" onSubmit={onSubmit} noValidate>
      <div className={cls("full_name")}>
        <label htmlFor="q-name">Ad Soyad</label>
        <input
          id="q-name"
          name="full_name"
          type="text"
          autoComplete="name"
          placeholder="Adınız ve soyadınız"
          maxLength={120}
          required
        />
        {err("full_name")}
      </div>

      <div className="quote-grid" style={{ marginTop: 20 }}>
        <div className={cls("phone")}>
          <label htmlFor="q-phone">Telefon</label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            maxLength={30}
            required
          />
          {err("phone")}
        </div>

        <div className={cls("move_type")}>
          <label htmlFor="q-type">Taşıma Türü</label>
          <select id="q-type" name="move_type" defaultValue="" required>
            <option value="" disabled>
              Seçiniz
            </option>
            {moveTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {err("move_type")}
        </div>

        <div className={cls("origin_city")}>
          <label htmlFor="q-from">Nereden Taşınacak?</label>
          <select id="q-from" name="origin_city" defaultValue="" required>
            <option value="" disabled>
              İl seçiniz
            </option>
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {err("origin_city")}
        </div>

        <div className={cls("destination_city")}>
          <label htmlFor="q-to">Nereye Taşınacak?</label>
          <select id="q-to" name="destination_city" defaultValue="" required>
            <option value="" disabled>
              İl seçiniz
            </option>
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          {err("destination_city")}
        </div>

        <div className={cls("move_date")}>
          <label htmlFor="q-date">
            Taşınma Tarihi <span className="opt">(isteğe bağlı)</span>
          </label>
          <input id="q-date" name="move_date" type="date" />
          {err("move_date")}
        </div>

        <div className={cls("elevator")}>
          <label htmlFor="q-elevator">
            Asansör Durumu <span className="opt">(isteğe bağlı)</span>
          </label>
          <select id="q-elevator" name="elevator" defaultValue="">
            <option value="">Seçiniz</option>
            {elevatorOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className={cls("origin_floor")}>
          <label htmlFor="q-floor-from">
            Bulunulan Kat <span className="opt">(isteğe bağlı)</span>
          </label>
          <input
            id="q-floor-from"
            name="origin_floor"
            type="number"
            min={0}
            max={99}
            inputMode="numeric"
            placeholder="Örn. 3"
          />
          {err("origin_floor")}
        </div>

        <div className={cls("dest_floor")}>
          <label htmlFor="q-floor-to">
            Hedef Kat <span className="opt">(isteğe bağlı)</span>
          </label>
          <input
            id="q-floor-to"
            name="dest_floor"
            type="number"
            min={0}
            max={99}
            inputMode="numeric"
            placeholder="Örn. 5"
          />
          {err("dest_floor")}
        </div>

        <div className={cls("details", "field--full")}>
          <label htmlFor="q-details">
            Eşya ve Taşıma Detayları <span className="opt">(isteğe bağlı)</span>
          </label>
          <textarea
            id="q-details"
            name="details"
            maxLength={2000}
            placeholder="Eşya sayısı, büyük mobilyalar, özel durumlar (ör. piyano, kırılacak eşya)..."
          />
          {err("details")}
        </div>

        <div className="wa-info field--full">
          <span className="wa-info-icon" aria-hidden="true">
            <Icon name="whatsapp" size={20} />
          </span>
          <p>
            Bilgileriniz düzenli bir <strong>WhatsApp mesajı</strong> olarak hazırlanır.{" "}
            <strong>Teklif Talebi Gönder</strong>&apos;e bastığınızda WhatsApp açılır; mesajı siz gönderirsiniz.
            Fotoğraflarınızı açılan WhatsApp sohbetine ekleyebilirsiniz.
          </p>
        </div>
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="q-website">Web sitesi</label>
        <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {alert ? (
        <div className="form-alert error" role="alert" style={{ marginTop: 20 }}>
          {alert}
        </div>
      ) : null}

      <div className="form-actions">
        <button type="submit" className="btn btn-dark">
          Teklif Talebi Gönder <Icon name="whatsapp" size={17} />
        </button>
        <p className="form-note">
          Formu göndererek bilgilerinizin yalnızca talebinizi değerlendirmek ve teklif hazırlamak amacıyla işlenmesine
          izin vermiş olursunuz. Ayrıntılar için{" "}
          <Link href="/kvkk" target="_blank" rel="noopener noreferrer">
            KVKK Aydınlatma Metni
          </Link>
          ,{" "}
          <Link href="/gizlilik" target="_blank" rel="noopener noreferrer">
            Gizlilik Politikası
          </Link>{" "}
          ve{" "}
          <Link href="/cerez-politikasi" target="_blank" rel="noopener noreferrer">
            Çerez Politikası
          </Link>
          {"’nı"} inceleyebilirsiniz.
        </p>
      </div>
    </form>
  );
}
