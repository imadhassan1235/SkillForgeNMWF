import { NextResponse } from "next/server";
import { ApplicationManagementError, updateApplicationStatus } from "@/lib/admin/applications";
import { isApplicationUuid } from "@/lib/admin/application-management-policy";
import { readSmallUrlEncodedForm } from "@/lib/admin/read-small-form";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin || !isApplicationUuid(id)) {
    return NextResponse.redirect(new URL("/admin/applications", request.url), 303);
  }

  try {
    const form = await readSmallUrlEncodedForm(request, 2048);
    if (!form) return NextResponse.redirect(new URL(`/admin/applications/${id}?error=1`, request.url), 303);
    const changed = await updateApplicationStatus(id, form.get("status"));
    const saved = changed ? "status" : "unchanged";
    return NextResponse.redirect(new URL(`/admin/applications/${id}?saved=${saved}`, request.url), 303);
  } catch (error) {
    const code = error instanceof ApplicationManagementError && error.status === 404 ? "missing" : "1";
    return NextResponse.redirect(new URL(`/admin/applications/${id}?error=${code}`, request.url), 303);
  }
}
