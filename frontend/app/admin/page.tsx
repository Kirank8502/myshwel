import FooterSettings from "@/app/admin/FooterSettings";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFooterSettings } from "@/lib/footer-settings";
import { getCurrentAdmin } from "@/lib/admin-auth";
import { LayoutDashboard, Settings2, ShieldCheck, Sparkles } from "lucide-react";
import { unstable_noStore as noStore } from "next/cache";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin - Footer Settings",
};

export default async function AdminPage() {
  noStore();
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const initialData = await getFooterSettings();

  return (
    <main className="min-h-screen">
      <section className="grid min-h-[calc(100vh-2rem)] w-full grid-cols-1 overflow-hidden rounded-3xl border bg-white shadow-sm md:grid-cols-[250px_1fr]">
        <aside className="border-b bg-slate-950 px-5 py-6 text-slate-200 md:border-b-0 md:border-r">
          <div className="mb-8 flex items-center gap-2 text-lg font-semibold text-white">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-white text-slate-950">
              <LayoutDashboard className="size-4" />
            </span>
            Myshwel Admin
          </div>

          <nav className="space-y-2 text-sm">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 font-medium text-white">
              <Settings2 className="size-4" />
              Footer Settings
            </div>
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-400">
              <ShieldCheck className="size-4" />
              Backend Connected
            </div>
          </nav>

          <Card className="mt-8 border-white/20 bg-white/5 text-white shadow-none">
            <CardHeader className="p-4">
              <CardTitle className="text-sm">API Source</CardTitle>
              <CardDescription className="text-xs text-slate-300">
                Laravel backend route is active.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <Badge variant="secondary" className="bg-white/20 text-white">
                /api/footer-settings
              </Badge>
            </CardContent>
          </Card>
        </aside>

        <div className="space-y-6 bg-slate-50 p-4 md:p-6">
          <header className="flex flex-col justify-between gap-3 rounded-2xl border bg-white p-5 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
              <p className="text-sm text-slate-500">
                Manage and publish footer content from one place.
              </p>
              <p className="mt-1 text-xs text-slate-400">Signed in as {admin.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <AdminLogoutButton />
            </div>
          </header>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardDescription>Support Email</CardDescription>
                <CardTitle className="truncate text-base">{initialData.email}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardDescription>Phone</CardDescription>
                <CardTitle className="text-base">{initialData.phone}</CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardDescription>Address</CardDescription>
                <CardTitle className="truncate text-base">{initialData.address}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          <FooterSettings initialData={initialData} />
        </div>
      </section>
    </main>
  );
}
