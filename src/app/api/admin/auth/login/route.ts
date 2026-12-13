import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

function loginFailure(request: Request) {
  return NextResponse.redirect(new URL("/admin/login?error=1", request.url), 303);
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin !== null && origin === new URL(request.url).origin;
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return loginFailure(request);

  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/x-www-form-urlencoded" && contentType !== "multipart/form-data") {
    return loginFailure(request);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return loginFailure(request);
  }

  const email = formData.get("email");
  const password = formData.get("password");
  if (typeof email !== "string" || typeof password !== "string" || email.length > 254 || password.length > 256 || !email.trim() || !password) {
    return loginFailure(request);
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return loginFailure(request);

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      await supabase.auth.signOut();
      return loginFailure(request);
    }

    const { data: role } = await supabase
      .from("admin_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!role || (role.role !== "owner" && role.role !== "admin")) {
      await supabase.auth.signOut();
      return loginFailure(request);
    }

    return NextResponse.redirect(new URL("/admin", request.url), 303);
  } catch {
    return loginFailure(request);
  }
}
