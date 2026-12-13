import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminAuthorization } from "@/lib/supabase/admin-auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const authorization = await getAdminAuthorization();

  if (authorization.status === "unauthenticated") redirect("/admin/login");
  if (authorization.status === "forbidden") {
    return <main className="grid min-h-screen place-items-center bg-background px-6 text-center"><section><p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">403 · Access denied</p><h1 className="mt-4 text-3xl font-semibold text-foreground">This area is for SkillForge administrators.</h1></section></main>;
  }

  return <AdminShell>{children}</AdminShell>;
}
