"use client";

import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-white/30 disabled:opacity-60">{pending ? "Signing out…" : "Sign out"}</button>;
}

export function LogoutButton() {
  return <form action="/api/admin/auth/logout" method="post"><SubmitButton /></form>;
}
