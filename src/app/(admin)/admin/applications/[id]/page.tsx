import Link from "next/link";
import { notFound } from "next/navigation";
import { getApplicationDetail } from "@/lib/admin/applications";
import { ApplicationManagementError } from "@/lib/admin/applications";
import { APPLICATION_STATUSES } from "@/lib/admin/application-management-policy";
import { ApplicationStatusBadge } from "@/components/admin/admin-shell";
import { learningTracks } from "@/data/tracks";
import { programs } from "@/data/programs";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeStyle: "short" }).format(new Date(value));
}

function readable(value: string | null | undefined) {
  if (!value) return "Not provided";
  const labels: Record<string, string> = {
    beginner: "Complete Beginner", basic: "Basic Knowledge", intermediate: "Intermediate", advanced: "Advanced",
    "structured-training": "Structured training and foundations", "guided-learning": "Guided learning with regular feedback", "practical-experience": "Practical internship-style experience",
    frequent: "Frequent guidance and check-ins", some: "Some guidance along the way", limited: "Limited guidance; works independently",
  };
  return labels[value] ?? value;
}

export default async function ApplicationDetailPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  let detail;
  try {
    detail = await getApplicationDetail(id);
  } catch (error) {
    if (error instanceof ApplicationManagementError && error.status === 404) notFound();
    throw error;
  }
  const { application, notes, history } = detail;
  const track = learningTracks.find((item) => item.slug === application.selected_track)?.title ?? application.selected_track;
  const program = programs.find((item) => item.slug === application.recommended_program);
  const reviewedTrack = application.reviewed_track ? learningTracks.find((item) => item.slug === application.reviewed_track)?.title ?? application.reviewed_track : null;
  const reviewedProgram = application.reviewed_program ? programs.find((item) => item.slug === application.reviewed_program)?.name ?? application.reviewed_program : null;

  return (
    <div className="space-y-7">
      <Link href="/admin/applications" className="text-sm font-medium text-muted hover:text-foreground">← Applications</Link>
      {query.saved === "status" && <p role="status" className="rounded-control border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">Status updated and recorded in history.</p>}
      {query.saved === "unchanged" && <p role="status" className="rounded-control border border-border bg-white/5 px-4 py-3 text-sm text-muted">Status was unchanged, so no history entry was needed.</p>}
      {query.saved === "note" && <p role="status" className="rounded-control border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">Internal note added.</p>}
      {query.error && <p role="alert" className="rounded-control border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">The action could not be completed. Check your input and try again.</p>}
      {detail.managementUnavailable && <p role="alert" className="rounded-control border border-accent/30 bg-accent/10 px-4 py-3 text-sm leading-6 text-foreground">Application management tables are not available yet. Ask your Supabase operator to apply <code className="font-mono">20261214100000_add_application_management.sql</code>. Status changes, notes, and history are temporarily disabled.</p>}

      <section className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5 sm:flex-row sm:items-start sm:justify-between sm:p-7">
        <div className="min-w-0"><p className="font-mono text-xs text-muted">{application.application_id}</p><h1 className="mt-2 break-words text-3xl font-semibold tracking-tight">{application.full_name}</h1><p className="mt-2 break-all text-sm text-muted">{application.email}</p><p className="mt-1 text-sm text-muted">Submitted {formatDate(application.created_at)}</p></div>
        <div className="flex flex-wrap items-center gap-3"><ApplicationStatusBadge status={application.status} /><span className="text-xs text-muted">Updated {formatDate(application.updated_at)}</span></div>
      </section>

      <section className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          <AnswerSection title="1. Personal information">
            <Answer label="Full name" value={application.full_name} /><Answer label="Email address" value={application.email} /><Answer label="WhatsApp" value={application.whatsapp} /><Answer label="Country / city" value={`${application.country} · ${application.city}`} /><Answer label="Age range" value={application.age_range} /><Answer label="Education level" value={application.education_level} />
          </AnswerSection>
          <AnswerSection title="2. Selected track"><Answer label="Learning track" value={track} /><Answer label="Reviewed track" value={reviewedTrack ?? "Not reviewed"} /></AnswerSection>
          <AnswerSection title="3. Experience and knowledge"><Answer label="Experience level" value={readable(application.experience_level)} /><Answer label="Skills known" value={application.skills_known} /><Answer label="Tools used" value={application.tools_used} /><Answer label="Previous projects / experience" value={application.previous_projects} /><Answer label="Current knowledge" value={application.current_knowledge} /></AnswerSection>
          <AnswerSection title="4. Learning goals"><Answer label="Desired outcome" value={application.desired_outcome} /><Answer label="Learning preference" value={readable(application.learning_preference)} /><Answer label="Guidance needed" value={readable(application.guidance_need)} /><Answer label="Expectations" value={application.expectations} /></AnswerSection>
          <AnswerSection title="5. Availability"><Answer label="Hours per week" value={application.hours_per_week} /><Answer label="Preferred schedule" value={application.preferred_schedule} /><Answer label="Weekly Google Meet" value={application.accepts_weekly_meet ? "Confirmed" : "Not confirmed"} /></AnswerSection>
          <AnswerSection title="6. Program recommendation"><Answer label="Server recommendation" value={program?.name ?? application.recommended_program} /><Answer label="Reviewed program" value={reviewedProgram ?? "Not reviewed"} /><Answer label="Current status" value={application.status} /></AnswerSection>
          <AnswerSection title="7. Submission confirmations"><Answer label="Accuracy confirmed" value={application.accuracy_confirmed ? "Yes" : "No"} /><Answer label="Manual review understood" value={application.manual_review_understood ? "Yes" : "No"} /><Answer label="Submitted" value={formatDate(application.created_at)} /></AnswerSection>
        </div>

        <aside className="space-y-5">
          {!detail.managementUnavailable && <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="font-semibold">Update status</h2><p className="mt-1 text-xs leading-5 text-muted">This change is recorded with the acting administrator and timestamp.</p>
            <form action={`/api/admin/applications/${application.id}/status`} method="post" className="mt-4 space-y-3">
              <label htmlFor="new-status" className="sr-only">New application status</label><select id="new-status" name="status" defaultValue={application.status} className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground">{APPLICATION_STATUSES.map((status) => <option key={status}>{status}</option>)}</select>
              <button className="min-h-11 w-full rounded-control bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">Save status</button>
            </form>
          </section>}

          {!detail.managementUnavailable && <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="font-semibold">Internal notes</h2><p className="mt-1 text-xs leading-5 text-muted">Visible only to authorized administrators.</p>
            <form action={`/api/admin/applications/${application.id}/notes`} method="post" className="mt-4 space-y-3"><label className="sr-only" htmlFor="internal-note">Internal note</label><textarea id="internal-note" name="note" required maxLength={5000} rows={4} placeholder="Add a private review note…" className="w-full resize-y rounded-control border border-border bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted/70" /><button className="min-h-10 w-full rounded-control border border-border px-4 text-sm font-semibold hover:bg-white/5">Add note</button></form>
            <div className="mt-5 space-y-3">{notes.length === 0 ? <p className="text-xs text-muted">No internal notes yet.</p> : notes.map((note) => <article key={note.id} className="rounded-control border border-border bg-background p-3"><p className="whitespace-pre-wrap break-words text-sm leading-6">{note.body}</p><p className="mt-2 text-[11px] text-muted">Administrator · {formatDate(note.created_at)}</p></article>)}</div>
          </section>}

          <section className="rounded-card border border-border bg-surface p-5">
            <h2 className="font-semibold">Status history</h2><div className="mt-4 space-y-4">{history.length === 0 ? <p className="text-xs leading-5 text-muted">No status changes have been recorded yet. New changes will appear here.</p> : history.map((entry) => <div key={entry.id} className="border-l border-accent/50 pl-3"><p className="text-sm"><span className="text-muted">{entry.previous_status}</span><span className="px-2 text-accent">→</span><span className="font-medium">{entry.new_status}</span></p><p className="mt-1 text-[11px] text-muted">Administrator · {formatDate(entry.created_at)}</p></div>)}</div>
          </section>
        </aside>
      </section>
    </div>
  );
}

function AnswerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-card border border-border bg-surface px-5 py-3 sm:px-6"><h2 className="py-3 font-semibold">{title}</h2><dl className="divide-y divide-border">{children}</dl></section>;
}

function Answer({ label, value }: { label: string; value: string }) {
  return <div className="grid gap-1 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-4"><dt className="text-xs font-medium text-muted">{label}</dt><dd className="min-w-0 whitespace-pre-wrap break-words text-sm leading-6">{value || "Not provided"}</dd></div>;
}
