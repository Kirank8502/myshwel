import "server-only";

import { cookies } from "next/headers";

const backendBaseUrl =
  process.env.NEXT_PUBLIC_LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";

export const ADMIN_TOKEN_COOKIE = "admin_token";

type BackendUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export async function getCurrentAdmin(): Promise<BackendUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_TOKEN_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const response = await fetch(`${backendBaseUrl}/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const user = (await response.json()) as BackendUser;

    if (user.role !== "admin") {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}

export function getBackendBaseUrl() {
  return backendBaseUrl;
}
