"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FooterSettingsData = {
  description: string;
  email: string;
  phone: string;
  address: string;
  copyright: string;
};

type FooterSettingsProps = {
  initialData: FooterSettingsData;
};

export default function FooterSettings({ initialData }: FooterSettingsProps) {
  const [formData, setFormData] = useState<FooterSettingsData>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<string>("");

  function handleChange<K extends keyof FooterSettingsData>(key: K, value: FooterSettingsData[K]) {
    setFormData((previous) => ({ ...previous, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setStatus("");

    try {
      const res = await fetch("/api/admin/footer-settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string; message?: string }
          | null;
        throw new Error(
          data?.message ?? data?.error ?? "Failed to update footer settings"
        );
      }

      const data = (await res.json()) as { settings: FooterSettingsData };
      setFormData(data.settings);
      setStatus("Footer settings updated.");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      setStatus(message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-1 text-2xl font-semibold text-slate-900">Footer Settings</h2>
      <p className="mb-6 text-sm text-slate-500">Edit the content shown in the website footer.</p>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="description" className="text-sm font-medium text-slate-700">
            Company Description
          </label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(event) => handleChange("description", event.target.value)}
            className="min-h-24"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">
              Support Email
            </label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(event) => handleChange("email", event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(event) => handleChange("phone", event.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="address" className="text-sm font-medium text-slate-700">
            Address
          </label>
          <Input
            id="address"
            value={formData.address}
            onChange={(event) => handleChange("address", event.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="copyright" className="text-sm font-medium text-slate-700">
            Copyright Text
          </label>
          <Input
            id="copyright"
            value={formData.copyright}
            onChange={(event) => handleChange("copyright", event.target.value)}
            required
          />
        </div>

        {status ? <p className="text-sm text-slate-600">{status}</p> : null}

        <Button type="submit" disabled={isSaving} className="h-10 px-4">
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </div>
  );
}