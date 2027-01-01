import { NextResponse } from "next/server";
import { guardAdmin } from "@/lib/api-auth";
import { updateQuoteStatus } from "@/lib/quotes";
import { clean } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const denied = await guardAdmin();
  if (denied) return denied;

  const { id: idRaw } = await ctx.params;
  const id = Number(idRaw);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ ok: false, error: "Geçersiz kayıt." }, { status: 400 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz istek." }, { status: 400 });
  }
  const status = clean(body.status, 20);
  if (!updateQuoteStatus(id, status)) {
    return NextResponse.json({ ok: false, error: "Durum güncellenemedi." }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
