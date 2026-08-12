-- 0001_init.sql
-- Day 1 minimum data model: organizations, users, agents, contacts
-- (calls, call_results, appointments, webhook_events land Day 2-4)

create extension if not exists "pgcrypto";

-- ORGANIZATIONS (tenant boundary)
create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- USERS (mirrors auth.users, adds org + role)
create table if not exists users (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null references organizations(id) on delete cascade,
  email text not null,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now()
);

-- AGENTS
create table if not exists agents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  prompt text,
  greeting text,
  language text default 'en',
  provider_agent_id text, -- Retell agent id, set on Day 2
  created_at timestamptz not null default now()
);

-- CONTACTS / LEADS
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  phone text not null,
  email text,
  company text,
  status text not null default 'new'
    check (status in ('new','contacted','interested','qualified','meeting_booked','not_interested','call_back_later')),
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_users_org on users(organization_id);
create index if not exists idx_agents_org on agents(organization_id);
create index if not exists idx_contacts_org on contacts(organization_id);

-- ROW LEVEL SECURITY: every table scoped strictly to the caller's organization
alter table organizations enable row level security;
alter table users enable row level security;
alter table agents enable row level security;
alter table contacts enable row level security;

-- Helper: current user's organization
create or replace function current_org_id()
returns uuid
language sql
stable
as $$
  select organization_id from users where id = auth.uid()
$$;

create policy "org members can read own org" on organizations
  for select using (id = current_org_id());

create policy "user can read self" on users
  for select using (id = auth.uid());

create policy "org isolation - agents select" on agents
  for select using (organization_id = current_org_id());
create policy "org isolation - agents insert" on agents
  for insert with check (organization_id = current_org_id());
create policy "org isolation - agents update" on agents
  for update using (organization_id = current_org_id());

create policy "org isolation - contacts select" on contacts
  for select using (organization_id = current_org_id());
create policy "org isolation - contacts insert" on contacts
  for insert with check (organization_id = current_org_id());
create policy "org isolation - contacts update" on contacts
  for update using (organization_id = current_org_id());
