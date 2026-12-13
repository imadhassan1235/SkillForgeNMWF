-- Private role registry for server-verified SkillForge administrators.
-- Application data policies and grants are intentionally untouched.

create table public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete restrict,
  role text not null check (role in ('owner', 'admin')),
  created_at timestamptz not null default pg_catalog.now()
);

create unique index admin_roles_single_owner_idx
  on public.admin_roles (role)
  where role = 'owner';

create function public.guard_admin_role_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.admin_roles) then
    if new.role <> 'owner' then
      raise exception 'Initial administrator must be the owner';
    end if;
  elsif new.role <> 'admin' then
    raise exception 'Only one owner may exist';
  end if;

  return new;
end;
$$;

create function public.guard_admin_role_mutation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'DELETE' and old.role = 'owner' then
    raise exception 'The owner role cannot be deleted';
  end if;

  if tg_op = 'UPDATE' then
    raise exception 'Administrator roles cannot be updated';
  end if;

  return old;
end;
$$;

revoke all on function public.guard_admin_role_insert() from public, anon, authenticated;
revoke all on function public.guard_admin_role_mutation() from public, anon, authenticated;

create trigger admin_roles_guard_insert
before insert on public.admin_roles
for each row execute function public.guard_admin_role_insert();

create trigger admin_roles_guard_mutation
before update or delete on public.admin_roles
for each row execute function public.guard_admin_role_mutation();

alter table public.admin_roles enable row level security;

revoke all on table public.admin_roles from public, anon, authenticated, service_role;
grant select on table public.admin_roles to authenticated;
grant select, insert, delete on table public.admin_roles to service_role;

create policy "Admins can read their own role"
  on public.admin_roles
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

comment on table public.admin_roles is
  'Trusted role registry. Initial owner is provisioned by a privileged operator. Authenticated users can read only their own role. Client role writes are prohibited; privileged server actions must verify owner authorization. Owner deletion and all role updates are blocked by trigger.';
