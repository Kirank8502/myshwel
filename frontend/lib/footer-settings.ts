import "server-only";

import {
  defaultFooterSettings,
  type FooterSettingsData,
} from "@/lib/footer-settings-schema";

const backendBaseUrl =
  process.env.NEXT_PUBLIC_LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";

export async function getFooterSettings(): Promise<FooterSettingsData> {
  try {
    const response = await fetch(`${backendBaseUrl}/footer-settings`, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch footer settings");
    }

    const payload = (await response.json()) as {
      settings?: FooterSettingsData;
    };

    if (!payload.settings) {
      return defaultFooterSettings;
    }

    return payload.settings;
  } catch {
    return defaultFooterSettings;
  }
}
