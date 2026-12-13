import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminAuthorization } from "@/lib/supabase/admin-auth";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const authorization = await getAdminAuthorization();
  if (authorization.status === "authorized") redirect("/admin");

  const params = await searchParams;
  return (
    <main className="relative grid min-h-screen overflow-hidden bg-[#111111] px-5 py-10 text-[#f6f4f1] sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-0 lg:py-0">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#f05a32]/10 blur-[110px]" aria-hidden="true" />
      <section className="relative hidden flex-col justify-between border-r border-white/10 px-12 py-10 lg:flex xl:px-20">
        <Link href="/" className="w-fit text-xl font-bold tracking-tight">SKILL<span className="text-[#f05a32]">FORGE</span></Link>
        <div className="max-w-xl pb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#f05a32]">Owner workspace</p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.08] tracking-tight xl:text-6xl">Build what comes next.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/55">A private space for the people shaping SkillForge programs and experiences.</p>
          <div className="mt-12 flex items-center gap-3 text-sm text-white/40"><span className="h-px w-10 bg-[#f05a32]" /> Learn. Build. Experience.</div>
        </div>
        <p className="text-xs text-white/35">© {new Date().getFullYear()} SkillForge</p>
      </section>

      <section className="relative flex items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#191919]/90 p-7 shadow-[0_24px_90px_rgba(0,0,0,0.35)] sm:p-10">
          <Link href="/" className="text-lg font-bold tracking-tight lg:hidden">SKILL<span className="text-[#f05a32]">FORGE</span></Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#f05a32] lg:mt-0">Administrator sign in</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back.</h2>
          <p className="mt-3 text-sm leading-6 text-white/50">Sign in with your invited SkillForge administrator account.</p>
          <AdminLoginForm showError={params.error === "1"} />
          <p className="mt-7 text-center text-xs text-white/35">Access is limited to provisioned administrators.</p>
        </div>
      </section>
    </main>
  );
}
