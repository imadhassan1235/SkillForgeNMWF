import { NextResponse } from "next/server";
import { addApplicationNote } from "@/lib/admin/applications";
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
    const form = await readSmallUrlEncodedForm(request, 12_000);
    if (!form) return NextResponse.redirect(new URL(`/admin/applications/${id}?error=1`, request.url), 303);
    await addApplicationNote(id, form.get("note"));
    return NextResponse.redirect(new URL(`/admin/applications/${id}?saved=note`, request.url), 303);
  } catch {
    return NextResponse.redirect(new URL(`/admin/applications/${id}?error=1`, request.url), 303);
  }
}
