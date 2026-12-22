-- RecordDigest schema. Everything is prefixed rd_ so it can share a project with another app.
-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table public.rd_profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  full_name text not null default '',
  firm_name text not null default '',
  plan text not null default 'free' check (plan in ('free','starter','professional','firm')),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table public.rd_matters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (length(title) between 1 and 200),
  client_name text not null default '',
  incident_date date,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.rd_documents (
  id uuid primary key default gen_random_uuid(),
  matter_id uuid not null,
  user_id uuid not null default auth.uid(),
  name text not null,
  storage_path text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0),
  created_at timestamptz not null default now(),
  foreign key (matter_id, user_id) references public.rd_matters (id, user_id) on delete cascade,
  check (storage_path like user_id::text || '/%')
);

create table public.rd_analyses (
  id uuid primary key default gen_random_uuid(),
  matter_id uuid not null,
  user_id uuid not null default auth.uid(),
  kind text not null check (length(kind) between 1 and 40),
  result jsonb not null,
  created_at timestamptz not null default now(),
  foreign key (matter_id, user_id) references public.rd_matters (id, user_id) on delete cascade
);

create table public.rd_messages (
  id uuid primary key default gen_random_uuid(),
  matter_id uuid not null,
  user_id uuid not null default auth.uid(),
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now(),
  foreign key (matter_id, user_id) references public.rd_matters (id, user_id) on delete cascade
);

create table public.rd_liens (
  id uuid primary key default gen_random_uuid(),
  matter_id uuid not null,
  user_id uuid not null default auth.uid(),
  holder text not null check (length(holder) between 1 and 200),
  lien_type text not null default 'Medical',
  amount numeric(12,2) not null check (amount >= 0),
  status text not null default 'Open',
  created_at timestamptz not null default now(),
  foreign key (matter_id, user_id) references public.rd_matters (id, user_id) on delete cascade
);

create table public.rd_leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (length(name) between 1 and 200),
  contact text not null default '',
  incident_date date,
  description text not null check (length(description) between 1 and 5000),
  assessment jsonb,
  matter_id uuid references public.rd_matters on delete set null,
  created_at timestamptz not null default now()
);

create table public.rd_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  kind text not null,
  created_at timestamptz not null default now()
);

create table public.rd_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  plan text not null,
  status text not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  stripe_session_id text unique,
  amount_cents integer,
  created_at timestamptz not null default now()
);

alter table public.rd_profiles enable row level security;
alter table public.rd_matters enable row level security;
alter table public.rd_documents enable row level security;
alter table public.rd_analyses enable row level security;
alter table public.rd_messages enable row level security;
alter table public.rd_liens enable row level security;
alter table public.rd_leads enable row level security;
alter table public.rd_usage_events enable row level security;
alter table public.rd_subscriptions enable row level security;

create policy "read own profile" on public.rd_profiles for select using (id = auth.uid());
create policy "update own profile" on public.rd_profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- plan and billing columns are writable only by the service role
revoke insert, update, delete on public.rd_profiles from anon, authenticated;
grant update (full_name, firm_name) on public.rd_profiles to authenticated;

create policy "own matters" on public.rd_matters for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own documents" on public.rd_documents for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own analyses" on public.rd_analyses for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own messages" on public.rd_messages for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own liens" on public.rd_liens for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own leads" on public.rd_leads for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "read own usage" on public.rd_usage_events for select using (user_id = auth.uid());
create policy "read own subscriptions" on public.rd_subscriptions for select using (user_id = auth.uid());

create function public.rd_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.rd_profiles (id, email, full_name, firm_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.raw_user_meta_data->>'firm_name',''))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger rd_on_auth_user_created after insert on auth.users
  for each row execute function public.rd_handle_new_user();
insert into public.rd_profiles (id, email) select id, email from auth.users on conflict do nothing;

-- Atomically reserve one AI run against the monthly plan limit. Keep limits in sync with lib/plans.ts.
create function public.rd_reserve_run(run_kind text) returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); p text; lim int; used int; new_id uuid;
begin
  if uid is null then raise exception 'not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select plan into p from rd_profiles where id = uid;
  lim := case p when 'starter' then 50 when 'professional' then 150 when 'firm' then 500 else 3 end;
  select count(*) into used from rd_usage_events where user_id = uid and created_at >= date_trunc('month', now());
  if used >= lim then return null; end if;
  insert into rd_usage_events (user_id, kind) values (uid, run_kind) returning id into new_id;
  return new_id;
end $$;
revoke execute on function public.rd_reserve_run(text) from public, anon;
grant execute on function public.rd_reserve_run(text) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('rd-records','rd-records', false, 15728640, array['application/pdf','image/png','image/jpeg','text/plain'])
on conflict (id) do nothing;
create policy "rd read own records" on storage.objects for select to authenticated
  using (bucket_id = 'rd-records' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "rd upload own records" on storage.objects for insert to authenticated
  with check (bucket_id = 'rd-records' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "rd delete own records" on storage.objects for delete to authenticated
  using (bucket_id = 'rd-records' and (storage.foldername(name))[1] = auth.uid()::text);
-- Restrictive: broader storage policies from other apps can never open these files.
create policy "rd private records" on storage.objects as restrictive for all to public
  using (bucket_id <> 'rd-records' or (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id <> 'rd-records' or (storage.foldername(name))[1] = auth.uid()::text);
notify pgrst, 'reload schema';
