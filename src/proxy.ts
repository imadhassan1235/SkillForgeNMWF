import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicEnvironment } from "@/lib/supabase/env";
import type { Database } from "@/lib/supabase/database.types";

/** Refresh Supabase SSR cookies before protected admin pages and auth routes. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { url, publishableKey } = getSupabasePublicEnvironment();

  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const path = request.nextUrl.pathname;
  const publicAdminAuthRoute = path === "/admin/login"
    || path === "/api/admin/auth/login"
    || path === "/api/admin/auth/logout";

  if (!publicAdminAuthRoute) {
    const { data: { user } } = await supabase.auth.getUser();
    const isApi = path.startsWith("/api/admin/");

    if (!user) {
      const denied = isApi
        ? NextResponse.json({ error: "Authentication required" }, { status: 401 })
        : NextResponse.redirect(new URL("/admin/login", request.url));
      response.cookies.getAll().forEach((cookie) => denied.cookies.set(cookie));
      return denied;
    }

    const { data: roleRecord, error } = await supabase
      .from("admin_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error || !roleRecord || (roleRecord.role !== "owner" && roleRecord.role !== "admin")) {
      const denied = isApi
        ? NextResponse.json({ error: "Access denied" }, { status: 403 })
        : new NextResponse("403 · Access denied. This area is for SkillForge administrators.", { status: 403 });
      response.cookies.getAll().forEach((cookie) => denied.cookies.set(cookie));
      return denied;
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
