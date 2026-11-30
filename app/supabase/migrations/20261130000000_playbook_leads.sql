-- Leads captured by the free Playbook extract form on /playbook.
-- Rows are written only by the server-side service role (see
-- app/api/playbook/extract); there is no public or authenticated access.
create table public.pp_playbook_leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.pp_playbook_leads enable row level security;

-- Table privileges for the API roles. The service role bypasses RLS, but it
-- still needs explicit grants — this project has been bitten by missing
-- GRANTs before (42501 permission denied on user_subscriptions/user_files).
grant select, insert on public.pp_playbook_leads to service_role;

notify pgrst, 'reload schema';
