import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { createQuote } from "@/lib/quotes";
import { clean, validateQuoteInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const limit = rateLimit(`quote:${ip}`, 8, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Çok fazla teklif talebi gönderdiniz. Lütfen daha sonra tekrar deneyin." },
      { status: 429 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Form verisi okunamadı. Lütfen tekrar deneyin." }, { status: 400 });
  }

  // Honeypot: botlar doldurur, sessizce reddet.
  if (clean(form.get("website"), 100)) {
    return NextResponse.json({ ok: false, error: "İstek işlenemedi." }, { status: 400 });
  }

  const data = {
    full_name: clean(form.get("full_name"), 120),
    phone: clean(form.get("phone"), 30),
    origin_city: clean(form.get("origin_city"), 60),
    destination_city: clean(form.get("destination_city"), 60),
    move_type: clean(form.get("move_type"), 80),
    move_date: clean(form.get("move_date"), 10),
    origin_floor: clean(form.get("origin_floor"), 2),
    dest_floor: clean(form.get("dest_floor"), 2),
    elevator: clean(form.get("elevator"), 40),
    details: clean(form.get("details"), 2000),
  };

  const errors = validateQuoteInput(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Lütfen işaretli alanları kontrol edin.", errors }, { status: 400 });
  }

  try {
    const id = createQuote(data);
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("quote error", err);
    return NextResponse.json({ ok: false, error: "Talebiniz kaydedilemedi." }, { status: 500 });
  }
}
