export type FooterSettingsData = {
  description: string;
  email: string;
  phone: string;
  address: string;
  copyright: string;
};

export const defaultFooterSettings: FooterSettingsData = {
  description:
    "Elegant jewelry for the modern woman. Hand-crafted with sustainable materials.",
  email: "support@shofy.com",
  phone: "+1 234 567 890",
  address: "123 Jewelry Lane, New York",
  copyright: "© 2026 Shofy Jewelry. All Rights Reserved.",
};

export function sanitizeFooterSettings(
  value: Partial<FooterSettingsData> | null | undefined
): FooterSettingsData {
  return {
    description: String(value?.description ?? defaultFooterSettings.description).trim(),
    email: String(value?.email ?? defaultFooterSettings.email).trim(),
    phone: String(value?.phone ?? defaultFooterSettings.phone).trim(),
    address: String(value?.address ?? defaultFooterSettings.address).trim(),
    copyright: String(value?.copyright ?? defaultFooterSettings.copyright).trim(),
  };
}
