-- Foundation schema for the seven-step SkillForge application wizard.
-- This migration intentionally creates no browser-facing policies.

create type public.application_status as enum (
  'New',
  'Under Review',
  'Shortlisted',
  'Selected',
  'Rejected'
);

create type public.application_track as enum (
  'web-development',
  'ai-data-science',
  'ai-automation-agents',
  'ui-ux-design',
  'digital-marketing-seo'
);

create type public.application_program as enum (
  'forge-intern',
  'forge-guided',
  'forge-academy'
);

create table public.applications (
  id uuid primary key default pg_catalog.gen_random_uuid(),
  application_id text not null unique,

  full_name text not null check (pg_catalog.length(pg_catalog.btrim(full_name)) > 0),
  email text not null check (pg_catalog.length(pg_catalog.btrim(email)) > 0),
  whatsapp text not null check (pg_catalog.length(pg_catalog.btrim(whatsapp)) > 0),
  country text not null check (pg_catalog.length(pg_catalog.btrim(country)) > 0),
  city text not null check (pg_catalog.length(pg_catalog.btrim(city)) > 0),
  age_range text not null check (age_range in ('Under 18', '18–24', '25–34', '35–44', '45+', 'Prefer not to say')),
  education_level text not null check (education_level in (
    'Secondary school',
    'Higher secondary',
    'Diploma or technical qualification',
    'Undergraduate',
    'Graduate',
    'Postgraduate',
    'Other',
    'Prefer not to say'
  )),

  selected_track public.application_track not null,
  experience_level text not null check (experience_level in ('beginner', 'basic', 'intermediate', 'advanced')),
  skills_known text not null default '',
  tools_used text not null default '',
  previous_projects text not null default '',
  current_knowledge text not null check (pg_catalog.length(pg_catalog.btrim(current_knowledge)) > 0),

  desired_outcome text not null check (pg_catalog.length(pg_catalog.btrim(desired_outcome)) > 0),
  learning_preference text not null check (learning_preference in ('structured-training', 'guided-learning', 'practical-experience')),
  guidance_need text not null check (guidance_need in ('frequent', 'some', 'limited')),
  expectations text not null check (pg_catalog.length(pg_catalog.btrim(expectations)) > 0),

  hours_per_week text not null check (hours_per_week in ('1–3 hours', '4–6 hours', '7–10 hours', '11–15 hours', '16+ hours')),
  preferred_schedule text not null check (preferred_schedule in (
    'Weekday mornings',
    'Weekday afternoons',
    'Weekday evenings',
    'Weekends',
    'Flexible',
    'Not sure yet'
  )),
  accepts_weekly_meet boolean not null default false check (accepts_weekly_meet),
  accuracy_confirmed boolean not null default false check (accuracy_confirmed),
  manual_review_understood boolean not null default false check (manual_review_understood),

  recommended_program public.application_program not null,
  reviewed_track public.application_track,
  reviewed_program public.application_program,
  status public.application_status not null default 'New',

  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now()
);

create index applications_status_created_at_idx
  on public.applications (status, created_at desc);

create index applications_selected_track_status_idx
  on public.applications (selected_track, status);

create index applications_email_lower_idx
  on public.applications (pg_catalog.lower(email));

create function public.assign_application_id()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  candidate text;
begin
  loop
    candidate := 'SF-' || pg_catalog.to_char(pg_catalog.now() at time zone 'UTC', 'YYYYMMDD')
      || '-' || pg_catalog.upper(pg_catalog.replace(pg_catalog.gen_random_uuid()::text, '-', ''));
    exit when not exists (
      select 1 from public.applications where application_id = candidate
    );
  end loop;

  new.application_id := candidate;
  return new;
end;
$$;

create function public.set_application_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

create trigger applications_assign_application_id
before insert on public.applications
for each row execute function public.assign_application_id();

create trigger applications_set_updated_at
before update on public.applications
for each row execute function public.set_application_updated_at();

alter table public.applications enable row level security;

-- No policies are defined in this phase. Browser roles cannot access applicant data.
revoke all on table public.applications from public, anon, authenticated;
revoke all on type public.application_status from public, anon, authenticated;
revoke all on type public.application_track from public, anon, authenticated;
revoke all on type public.application_program from public, anon, authenticated;
revoke execute on function public.assign_application_id() from public, anon, authenticated;
revoke execute on function public.set_application_updated_at() from public, anon, authenticated;

-- Reserved for future trusted server-side processing; never use this key in browser code.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.applications to service_role;
grant usage on type public.application_status to service_role;
grant usage on type public.application_track to service_role;
grant usage on type public.application_program to service_role;
