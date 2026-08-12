# packages/database

Supabase Postgres migrations.

## Apply on Supabase

1. Create a Supabase project (staging).
2. Open SQL Editor → paste contents of `migrations/0001_init.sql` → Run.
   OR, if you have the Supabase CLI linked to the project:

```bash
supabase db push
```

## What this migration creates

- `organizations`, `users`, `agents`, `contacts` (Day 1 tables)
- Row Level Security on every table, scoped to `organization_id`
- `current_org_id()` helper used by RLS policies

`calls`, `call_results`, `appointments`, `webhook_events` are added in the
Day 2–4 migrations as those flows come online.
