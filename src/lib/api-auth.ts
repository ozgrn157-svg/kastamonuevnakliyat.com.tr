import { NextResponse } from "next/server";
import { getAdminSession } from "./auth";

export async function guardAdmin(): Promise<NextResponse | null> {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Oturum bulunamadı. Lütfen tekrar giriş yapın." }, { status: 401 });
  }
  return null;
}
