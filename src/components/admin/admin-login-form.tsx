"use client";

import { useFormStatus } from "react-dom";
import { Input } from "@/components/ui/input";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#f05a32] px-5 font-semibold text-white transition-colors hover:bg-[#ff7048] disabled:cursor-wait disabled:opacity-65">{pending ? "Signing in…" : "Sign in"}</button>;
}

export function AdminLoginForm({ showError }: { showError: boolean }) {
  return (
    <form action="/api/admin/auth/login" method="post" className="mt-8 space-y-5">
      {showError && <p role="alert" className="rounded-xl border border-[#f05a32]/30 bg-[#f05a32]/10 px-4 py-3 text-sm text-[#ffb09c]">Sign in could not be completed. Check your details or contact the SkillForge owner.</p>}
      <label className="block space-y-2 text-sm font-medium text-white/80" htmlFor="email">Email address
        <Input id="email" name="email" type="email" autoComplete="username" required maxLength={254} className="border-white/10 bg-[#101010]" />
      </label>
      <label className="block space-y-2 text-sm font-medium text-white/80" htmlFor="password">Password
        <Input id="password" name="password" type="password" autoComplete="current-password" required maxLength={256} className="border-white/10 bg-[#101010]" />
      </label>
      <SubmitButton />
    </form>
  );
}
