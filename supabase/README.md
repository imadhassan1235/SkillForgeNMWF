# Supabase database foundation

This directory contains the initial applications schema migration. The project owner reports that Phase 5B-1 applied it to the intended Supabase project; this application phase does not independently verify the remote schema.

## Phase 6A-1: administrator roles and initial owner

Apply `migrations/20261213180000_create_admin_roles.sql` in the intended Supabase project's SQL Editor before using `/admin/login`.

### Establish the initial owner (trusted operator steps)

1. In Supabase **Authentication → Settings**, disable new user signups. Keep public registration disabled after creating the owner.
2. In **Authentication → Users**, use the dashboard's **Add user** action to create the owner's email/password account. Do not create accounts through the SkillForge website; no signup route or UI exists.
3. Copy the new Auth user's UUID from the dashboard. Confirm it belongs to the intended owner account.
4. In **SQL Editor**, run the following after replacing the placeholder with that UUID:

   ```sql
   insert into public.admin_roles (user_id, role)
   values ('00000000-0000-0000-0000-000000000000'::uuid, 'owner')
   on conflict do nothing;
   ```

   The statement is safe to retry. The role table has a primary key per Auth user and a unique partial index allowing only one owner. The insert trigger permits only the initial owner role before any role exists; it rejects a second owner.

5. Verify the result using the same UUID, without selecting email or other Auth user data:

   ```sql
   select role from public.admin_roles
   where user_id = '00000000-0000-0000-0000-000000000000'::uuid;
   ```

6. Sign in at `/admin/login` and use the owner account's email/password. This project phase does not test the account against the live Supabase project.

The SQL Editor is a trusted privileged operator context. Never expose the service/secret key in a browser. The server-only `bootstrapInitialOwner(userId)` helper in `src/lib/supabase/admin-role-bootstrap.ts` is also idempotent and can be used by a controlled private operator script; it is not exposed as an HTTP endpoint.

### Role security model

- `public.admin_roles` has RLS enabled. Authenticated users may select only their own row. Authenticated has no insert, update, or delete privileges.
- The service role is server-only and has only select, insert, and delete grants on this table. A trigger blocks every role update and blocks owner deletion; a unique index prevents multiple owners.
- Initial owner bootstrap is performed by a trusted operator, not by the first public visitor. Future invitation/revocation handlers must use `requireOwnerApiAccess()` and the service role after verifying the Auth user server-side. Additional admins cannot call those owner-only operations.
- The applications migration and its RLS/grants are unchanged.

## Phase 6B: application management

Before using the dashboard's private notes, status history, or status actions, apply `migrations/20261214100000_add_application_management.sql` to the same Supabase project. This migration does not modify the existing applications or admin roles migrations. Notes and history have RLS enabled and no browser policies; only the server-side service role has the required table grants. Status updates run through the database function so the application status update and history record share one transaction; submitting the current status is a no-op and does not create a history row. Foreign keys preserve note/history rows by restricting deletion of their referenced application and Auth actor records.

The dashboard reads applicant data only from server-rendered, authorization-guarded code. Do not add a browser query for `applications`, `application_admin_notes`, or `application_status_history`. The migration has not been applied by the implementation task; review and apply it manually.

## Apply through the Supabase SQL Editor

1. Open the intended Supabase project and select **Table Editor**.
2. Verify `public.applications`, its constraints, indexes and enabled RLS. Confirm there are no policies for `anon` or `authenticated`.
3. For a new project that has not applied the migration, open **SQL Editor**, create a query, paste the complete contents of `migrations/20261213171145_create_applications.sql`, review it, and run it once.

Running SQL manually does not add this migration to Supabase CLI migration history. Keep the migration file in source control as the schema record.

## Apply through the Supabase CLI

After installing the Supabase CLI and creating or selecting the intended project:

1. Run `supabase init` from the repository root if this repository has not been initialized for the CLI yet.
2. Run `supabase login`.
3. Run `supabase link --project-ref <your-project-ref>`.
4. Run `supabase db push` from the repository root.

The CLI requires its project configuration and migration history to match the linked database. Review its proposed changes and current CLI documentation before pushing to a project with existing database objects.

## Access model

RLS is enabled and this migration defines no application policies. It revokes table privileges from `PUBLIC`, `anon` and `authenticated`; it grants database operations to `service_role` for future trusted server-side processing. Never send the service role key to a browser. Add narrowly scoped admin and student access policies only when those authentication and ownership models are implemented.

The trigger creates an `SF-YYYYMMDD-<random UUID>` application reference inside PostgreSQL. The UUID primary key remains the database key. Applicant answers, the recommended program, optional admin-reviewed track/program, workflow status and timestamps are stored in the same row.
