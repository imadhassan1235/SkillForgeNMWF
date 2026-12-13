-- Private notes and an audit trail for application status changes.
-- Existing applications schema, status values, and grants remain unchanged.

create table public.application_admin_notes (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete restrict,
  author_id uuid not null references auth.users (id) on delete restrict,
  body text not null check (
    pg_catalog.length(pg_catalog.btrim(body)) between 1 and 10000
  ),
  created_at timestamptz not null default pg_catalog.now()
);

create index application_admin_notes_application_created_idx
  on public.application_admin_notes (application_id, created_at desc);

create table public.application_status_history (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete restrict,
  previous_status public.application_status not null,
  new_status public.application_status not null,
  changed_by uuid not null references auth.users (id) on delete restrict,
  created_at timestamptz not null default pg_catalog.now(),
  check (previous_status <> new_status)
);

create index application_status_history_application_created_idx
  on public.application_status_history (application_id, created_at desc);

alter table public.application_admin_notes enable row level security;
alter table public.application_status_history enable row level security;

revoke all on table public.application_admin_notes from public, anon, authenticated, service_role;
revoke all on table public.application_status_history from public, anon, authenticated, service_role;

grant select, insert on table public.application_admin_notes to service_role;
grant select on table public.application_status_history to service_role;

create function public.admin_update_application_status(
  p_application_id uuid,
  p_new_status public.application_status,
  p_actor_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_status public.application_status;
begin
  if not exists (
    select 1 from public.admin_roles
    where user_id = p_actor_id and role in ('owner', 'admin')
  ) then
    raise exception 'An authorized administrator is required';
  end if;

  select application.status
    into current_status
    from public.applications as application
    where application.id = p_application_id
    for update;

  if not found then
    raise exception 'Application not found' using errcode = 'P0002';
  end if;

  if current_status = p_new_status then
    return false;
  end if;

  update public.applications
    set status = p_new_status
    where id = p_application_id;

  insert into public.application_status_history (
    application_id, previous_status, new_status, changed_by
  ) values (
    p_application_id, current_status, p_new_status, p_actor_id
  );
  return true;
end;
$$;

revoke all on function public.admin_update_application_status(uuid, public.application_status, uuid)
  from public, anon, authenticated, service_role;
grant execute on function public.admin_update_application_status(uuid, public.application_status, uuid)
  to service_role;

comment on table public.application_admin_notes is
  'Private internal administrator notes for application review; never expose to applicants or browser database clients.';

comment on table public.application_status_history is
  'Auditable administrator status transitions. New rows are written atomically with status updates by admin_update_application_status.';
