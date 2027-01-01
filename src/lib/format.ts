const STD_TZ = "Europe/Istanbul";

export function formatDateTR(value: string | null | undefined): string {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "long", year: "numeric", timeZone: STD_TZ }).format(d);
}

export function formatDateTimeTR(value: string | null | undefined): string {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: STD_TZ,
  }).format(d);
}

export function formatDuration(min: number): string {
  const total = Math.round(min);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h <= 0) return `${m} dk`;
  return `${h} sa ${m.toString().padStart(2, "0")} dk`;
}

export function formatDistance(km: number): string {
  return `${Math.round(km).toLocaleString("tr-TR")} km`;
}

export function todayISO(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: STD_TZ }).format(new Date());
}
