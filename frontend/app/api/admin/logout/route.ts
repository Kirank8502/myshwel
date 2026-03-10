import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_TOKEN_COOKIE, getBackendBaseUrl } from "@/lib/admin-auth";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_TOKEN_COOKIE)?.value;

  if (token) {
    await fetch(`${getBackendBaseUrl()}/logout`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }).catch(() => null);
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_TOKEN_COOKIE);
  return res;
}
