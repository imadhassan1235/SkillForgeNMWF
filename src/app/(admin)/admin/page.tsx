import Link from "next/link";
import { getDashboardOverview, trackLabel } from "@/lib/admin/applications";
import { ApplicationStatusBadge } from "@/components/admin/admin-shell";

const countCards = [
  { status: "New", label: "New" },
  { status: "Under Review", label: "Under review" },
  { status: "Shortlisted", label: "Shortlisted" },
  { status: "Selected", label: "Selected" },
  { status: "Rejected", label: "Rejected" },
] as const;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default async function AdminHomePage() {
  const overview = await getDashboardOverview();

  return (
    <div className="space-y-9">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Admissions</p><h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Overview</h1><p className="mt-2 text-sm text-muted">A current view of SkillForge applications.</p></div>
        <Link href="/admin/applications" className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover">View applications</Link>
      </section>

      <section aria-label="Application totals" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Total applications" value={overview.total} featured />
        <MetricCard label="Pending" value={overview.pending} hint="New + Under Review + Shortlisted" />
        {countCards.map(({ status, label }) => <MetricCard key={status} label={label} value={overview.countByStatus[status]} />)}
      </section>

      <section className="overflow-hidden rounded-card border border-border bg-surface">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div><h2 className="font-semibold">Recent applications</h2><p className="mt-1 text-sm text-muted">Latest submissions by date.</p></div>
          <Link href="/admin/applications" className="text-sm font-semibold text-accent hover:text-accent-hover">All applications</Link>
        </div>
        {overview.recentApplications.length === 0 ? <p className="px-6 py-12 text-center text-sm text-muted">No applications have been submitted yet.</p> : (
          <div className="divide-y divide-border">
            {overview.recentApplications.map((application) => (
              <Link key={application.id} href={`/admin/applications/${application.id}`} className="grid gap-3 px-5 py-4 transition-colors hover:bg-white/[0.025] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-6">
                <div className="min-w-0"><p className="truncate font-medium">{application.full_name}</p><p className="mt-1 truncate text-sm text-muted">{application.email} <span aria-hidden="true">·</span> {trackLabel(application.selected_track)}</p></div>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end"><ApplicationStatusBadge status={application.status} /><span className="text-xs text-muted">{formatDate(application.created_at)}</span></div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function MetricCard({ label, value, hint, featured = false }: { label: string; value: number; hint?: string; featured?: boolean }) {
  return <div className={`rounded-card border p-5 ${featured ? "border-accent/35 bg-accent/5" : "border-border bg-surface"}`}><p className="text-sm text-muted">{label}</p><p className="mt-3 text-3xl font-semibold tracking-tight">{value.toLocaleString("en")}</p>{hint && <p className="mt-2 text-xs text-muted">{hint}</p>}</div>;
}
