import { findCity } from "./cities";

export type FieldErrors = Record<string, string>;

export function isPhoneTR(value: string): boolean {
  const digits = value.replace(/[^\d]/g, "");
  return /^(\+?90)?0?5\d{9}$/.test(digits) || (digits.length >= 10 && digits.length <= 13);
}

export function isISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(d.getTime());
}

export function clean(value: unknown, max = 200): string {
  return String(value ?? "").replace(/\u0000/g, "").trim().slice(0, max);
}

export function validateQuoteInput(data: {
  full_name: string;
  phone: string;
  origin_city: string;
  destination_city: string;
  move_type: string;
  move_date: string;
  origin_floor: string;
  dest_floor: string;
  elevator: string;
  details: string;
}): FieldErrors {
  const e: FieldErrors = {};
  if (data.full_name.length < 3) e.full_name = "Ad Soyad en az 3 karakter olmalı.";
  if (data.full_name.length > 120) e.full_name = "Ad Soyad çok uzun.";
  if (!isPhoneTR(data.phone)) e.phone = "Geçerli bir telefon numarası girin.";
  if (!findCity(data.origin_city)) e.origin_city = "Nereden taşınacağınızı seçin.";
  if (!findCity(data.destination_city)) e.destination_city = "Nereye taşınacağınızı seçin.";
  if (!data.move_type) e.move_type = "Taşıma türünü seçin.";
  if (data.move_date && !isISODate(data.move_date)) e.move_date = "Geçerli bir tarih girin.";
  if (data.origin_floor && !/^\d{1,2}$/.test(data.origin_floor)) e.origin_floor = "Kat bilgisi sayı olmalı (0-99).";
  if (data.dest_floor && !/^\d{1,2}$/.test(data.dest_floor)) e.dest_floor = "Kat bilgisi sayı olmalı (0-99).";
  if (data.details.length > 2000) e.details = "Detaylar en fazla 2000 karakter olabilir.";
  return e;
}
