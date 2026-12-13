import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.redirect(new URL("/admin/login", request.url), 303);
  }

  try {
    const supabase = await createClient();
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // Always return to the public login screen; Supabase SSR clears cookies
    // when signOut succeeds, and expired sessions are no longer usable.
  }

  return NextResponse.redirect(new URL("/admin/login", request.url), 303);
}
