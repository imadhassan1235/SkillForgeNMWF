import Link from "next/link";
import { learningTracks } from "@/data/tracks";
import { getApplicationList } from "@/lib/admin/applications";
import { APPLICATION_PAGE_SIZES, APPLICATION_STATUSES } from "@/lib/admin/application-management-policy";
import { ApplicationStatusBadge } from "@/components/admin/admin-shell";

type SearchParams = Record<string, string | string[] | undefined>;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function formatProgram(value: string) {
  return value.replaceAll("forge-", "FORGE ").replaceAll("-", " ").toUpperCase();
}

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const result = await getApplicationList(params);
  const { filters } = result;

  return (
    <div className="space-y-7">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Admissions</p><h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Applications</h1><p className="mt-2 text-sm text-muted">Search and review submitted applications.</p></div><p className="text-sm text-muted">{result.total.toLocaleString("en")} results</p></section>

      <form method="get" className="grid gap-3 rounded-card border border-border bg-surface p-4 sm:grid-cols-2 xl:grid-cols-[minmax(13rem,1fr)_10rem_12rem_9rem_7rem_auto] sm:p-5">
        <label className="space-y-2 text-xs font-medium text-muted sm:col-span-2 xl:col-span-1">Search name or email<input name="q" type="search" defaultValue={filters.search} maxLength={100} placeholder="Name or email" className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted/70" /></label>
        <label className="space-y-2 text-xs font-medium text-muted">Status<select name="status" defaultValue={filters.status} className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground"><option value="">All statuses</option>{APPLICATION_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label>
        <label className="space-y-2 text-xs font-medium text-muted">Selected track<select name="track" defaultValue={filters.track} className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground"><option value="">All tracks</option>{learningTracks.map((track) => <option key={track.slug} value={track.slug}>{track.title}</option>)}</select></label>
        <label className="space-y-2 text-xs font-medium text-muted">Submission date<select name="sort" defaultValue={filters.sort} className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
        <label className="space-y-2 text-xs font-medium text-muted">Rows<select name="pageSize" defaultValue={filters.pageSize} className="min-h-11 w-full rounded-control border border-border bg-background px-3 text-sm text-foreground">{APPLICATION_PAGE_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}</select></label>
        <div className="flex items-end gap-2"><button className="min-h-11 flex-1 rounded-control bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover">Apply</button><Link href="/admin/applications" className="inline-flex min-h-11 items-center rounded-control border border-border px-4 text-sm font-medium hover:bg-white/5">Clear</Link></div>
      </form>

      {result.applications.length === 0 ? <div className="rounded-card border border-border bg-surface px-6 py-16 text-center"><h2 className="font-semibold">No applications found</h2><p className="mt-2 text-sm text-muted">Try adjusting or clearing the filters.</p></div> : <>
        <div className="hidden overflow-hidden rounded-card border border-border bg-surface md:block">
          <div className="overflow-x-auto"><table className="w-full min-w-[68rem] text-left text-sm"><thead className="border-b border-border bg-white/[0.025] text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-4 font-medium">Applicant</th><th className="px-5 py-4 font-medium">Application ID</th><th className="px-5 py-4 font-medium">Track</th><th className="px-5 py-4 font-medium">Recommendation</th><th className="px-5 py-4 font-medium">Status</th><th className="px-5 py-4 font-medium">Submitted</th></tr></thead><tbody className="divide-y divide-border">{result.applications.map((application) => <tr key={application.id} className="hover:bg-white/[0.02]"><td className="px-5 py-4"><Link href={`/admin/applications/${application.id}`} className="font-semibold hover:text-accent">{application.full_name}</Link><p className="mt-1 text-xs text-muted">{application.email}</p></td><td className="px-5 py-4 font-mono text-xs text-muted">{application.application_id}</td><td className="px-5 py-4">{learningTracks.find((track) => track.slug === application.selected_track)?.title ?? application.selected_track}</td><td className="px-5 py-4">{formatProgram(application.recommended_program)}</td><td className="px-5 py-4"><ApplicationStatusBadge status={application.status} /></td><td className="px-5 py-4 text-xs text-muted">{formatDate(application.created_at)}</td></tr>)}</tbody></table></div>
        </div>
        <div className="space-y-3 md:hidden">{result.applications.map((application) => <Link key={application.id} href={`/admin/applications/${application.id}`} className="block rounded-card border border-border bg-surface p-4 hover:border-white/20"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="truncate font-semibold">{application.full_name}</p><p className="mt-1 truncate text-sm text-muted">{application.email}</p></div><ApplicationStatusBadge status={application.status} /></div><p className="mt-3 text-xs text-muted">{application.application_id} · {formatDate(application.created_at)}</p><p className="mt-2 text-sm">{learningTracks.find((track) => track.slug === application.selected_track)?.title ?? application.selected_track}</p><p className="mt-1 text-xs text-muted">Suggested: {formatProgram(application.recommended_program)}</p></Link>)}</div>
      </>}

      <Pagination filters={filters} pageCount={result.pageCount} total={result.total} />
    </div>
  );
}

function Pagination({ filters, pageCount, total }: { filters: Awaited<ReturnType<typeof getApplicationList>>["filters"]; pageCount: number; total: number }) {
  const href = (page: number) => {
    const query = new URLSearchParams();
    if (filters.search) query.set("q", filters.search);
    if (filters.status) query.set("status", filters.status);
    if (filters.track) query.set("track", filters.track);
    query.set("sort", filters.sort);
    query.set("pageSize", String(filters.pageSize));
    query.set("page", String(page));
    return `/admin/applications?${query.toString()}`;
  };
  const start = total === 0 ? 0 : (filters.page - 1) * filters.pageSize + 1;
  const end = Math.min(filters.page * filters.pageSize, total);
  return <nav aria-label="Application pages" className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-muted">Showing {start}–{end} of {total}</p><div className="flex gap-2"><Link aria-disabled={filters.page <= 1} className={`rounded-control border border-border px-4 py-2 text-sm ${filters.page <= 1 ? "pointer-events-none opacity-40" : "hover:bg-white/5"}`} href={href(Math.max(1, filters.page - 1))}>Previous</Link><span className="px-2 py-2 text-sm text-muted">Page {filters.page} of {pageCount}</span><Link aria-disabled={filters.page >= pageCount} className={`rounded-control border border-border px-4 py-2 text-sm ${filters.page >= pageCount ? "pointer-events-none opacity-40" : "hover:bg-white/5"}`} href={href(Math.min(pageCount, filters.page + 1))}>Next</Link></div></nav>;
}
