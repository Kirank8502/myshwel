import { NextResponse } from "next/server";
import { ADMIN_TOKEN_COOKIE, getBackendBaseUrl } from "@/lib/admin-auth";

type LoginPayload = {
  email?: string;
  password?: string;
};

type LoginResponse = {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as LoginPayload | null;

  if (!body?.email || !body?.password) {
    return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
  }

  const response = await fetch(`${getBackendBaseUrl()}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email: body.email, password: body.password }),
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => null)) as LoginResponse | { message?: string } | null;

  if (!response.ok || !payload || !("token" in payload)) {
    return NextResponse.json(
      { message: payload && "message" in payload ? payload.message : "Invalid credentials" },
      { status: response.status || 401 }
    );
  }

  if (payload.user.role !== "admin") {
    await fetch(`${getBackendBaseUrl()}/logout`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
      cache: "no-store",
    }).catch(() => null);

    return NextResponse.json({ message: "Admin access only" }, { status: 403 });
  }

  const res = NextResponse.json({ user: payload.user });
  res.cookies.set({
    name: ADMIN_TOKEN_COOKIE,
    value: payload.token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return res;
}
