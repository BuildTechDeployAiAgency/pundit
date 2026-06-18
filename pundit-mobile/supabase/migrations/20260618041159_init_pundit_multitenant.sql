-- ============================================================
-- Pundit — multi-tenant schema.
-- One engine, N tenant pools. `pools.config` jsonb holds the
-- competition definition (meta/games/scoring/rules/roster seed);
-- `results` is the single mutable, realtime-broadcast table.
-- Everything is pool_id-scoped; RLS enforces tenant isolation.
-- ============================================================

-- ---------- helper: random 6-char invite code ----------
create or replace function public.gen_invite_code()
returns text
language sql
volatile
as $$
  select string_agg(
    substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', (floor(random() * 32)::int + 1), 1),
    ''
  )
  from generate_series(1, 6);
$$;

-- ---------- profiles (1:1 with auth.users) ----------
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_name  text,
  avatar_url    text,
  created_at    timestamptz not null default now()
);

-- ---------- pools (tenants) ----------
create table public.pools (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  sport           text not null default 'football',
  invite_code     text not null unique default public.gen_invite_code(),
  pot_cents       integer not null default 0,
  commissioner_id uuid not null references auth.users (id) on delete cascade,
  config          jsonb not null default '{}'::jsonb,  -- meta/games/scoring/rules/roster seed
  created_at      timestamptz not null default now()
);
create index pools_commissioner_idx on public.pools (commissioner_id);

-- ---------- pool_members (roster) ----------
create table public.pool_members (
  pool_id       uuid not null references public.pools (id) on delete cascade,
  user_id       uuid not null references auth.users (id) on delete cascade,
  player_index  integer,            -- roster order = index basis for predictions
  display_name  text,               -- the roster label this member claims
  paid          boolean not null default false,  -- commissioner toggles; no money movement
  joined_at     timestamptz not null default now(),
  primary key (pool_id, user_id)
);
create index pool_members_user_idx on public.pool_members (user_id);

-- ---------- predictions (tenant data) ----------
create table public.predictions (
  pool_id   uuid not null references public.pools (id) on delete cascade,
  game_no   integer not null,
  user_id   uuid not null references auth.users (id) on delete cascade,
  home      integer not null,
  away      integer not null,
  primary key (pool_id, game_no, user_id)
);

-- ---------- results (THE mutable, realtime table) ----------
create table public.results (
  pool_id     uuid not null references public.pools (id) on delete cascade,
  game_no     integer not null,
  home        integer not null,
  away        integer not null,
  entered_by  uuid references auth.users (id),
  updated_at  timestamptz not null default now(),
  primary key (pool_id, game_no)
);

-- ============================================================
-- RLS helper functions (SECURITY DEFINER to avoid policy recursion)
-- ============================================================
create or replace function public.is_pool_member(p_pool uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.pool_members
    where pool_id = p_pool and user_id = auth.uid()
  );
$$;

create or replace function public.is_pool_commissioner(p_pool uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.pools
    where id = p_pool and commissioner_id = auth.uid()
  );
$$;

-- ============================================================
-- Enable RLS
-- ============================================================
alter table public.profiles     enable row level security;
alter table public.pools        enable row level security;
alter table public.pool_members enable row level security;
alter table public.predictions  enable row level security;
alter table public.results      enable row level security;

-- ---------- profiles ----------
create policy "profiles: read all authenticated"
  on public.profiles for select to authenticated using (true);
create policy "profiles: insert self"
  on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "profiles: update self"
  on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- ---------- pools ----------
-- Authenticated users can look pools up (needed to preview/join by code);
-- write paths are commissioner-only.
create policy "pools: authenticated read"
  on public.pools for select to authenticated using (true);
create policy "pools: commissioner creates"
  on public.pools for insert to authenticated with check (commissioner_id = auth.uid());
create policy "pools: commissioner updates"
  on public.pools for update to authenticated
  using (commissioner_id = auth.uid()) with check (commissioner_id = auth.uid());

-- ---------- pool_members ----------
create policy "members: read within pool"
  on public.pool_members for select to authenticated
  using (public.is_pool_member(pool_id) or public.is_pool_commissioner(pool_id));
create policy "members: join self"
  on public.pool_members for insert to authenticated with check (user_id = auth.uid());
create policy "members: self or commissioner manages"
  on public.pool_members for update to authenticated
  using (user_id = auth.uid() or public.is_pool_commissioner(pool_id))
  with check (user_id = auth.uid() or public.is_pool_commissioner(pool_id));
create policy "members: self or commissioner removes"
  on public.pool_members for delete to authenticated
  using (user_id = auth.uid() or public.is_pool_commissioner(pool_id));

-- ---------- predictions ----------
create policy "predictions: read within pool"
  on public.predictions for select to authenticated using (public.is_pool_member(pool_id));
create policy "predictions: write own"
  on public.predictions for insert to authenticated
  with check (user_id = auth.uid() and public.is_pool_member(pool_id));
create policy "predictions: update own"
  on public.predictions for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- results ----------
create policy "results: read within pool"
  on public.results for select to authenticated using (public.is_pool_member(pool_id));
create policy "results: commissioner writes"
  on public.results for insert to authenticated with check (public.is_pool_commissioner(pool_id));
create policy "results: commissioner updates"
  on public.results for update to authenticated using (public.is_pool_commissioner(pool_id));
create policy "results: commissioner deletes"
  on public.results for delete to authenticated using (public.is_pool_commissioner(pool_id));

-- ============================================================
-- Realtime: broadcast result + roster changes to connected members
-- ============================================================
alter publication supabase_realtime add table public.results;
alter publication supabase_realtime add table public.pool_members;

-- ============================================================
-- Auto-create a profile row when a user signs up
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
