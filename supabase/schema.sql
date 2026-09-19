-- ============================================================
-- FitBU — Supabase schema  (paste this whole file into the
-- Supabase Dashboard → SQL Editor → New query → Run)
--
-- Safe to run on a fresh project. Creates tables, enums, RLS,
-- the @bennett.edu.in gate, auto profile-on-signup, and seeds
-- the two campus gyms.
-- ============================================================

create extension if not exists "uuid-ossp";

-- ---- ENUMS (create only if missing) ------------------------
do $$ begin
  create type gym_id as enum ('sports-complex', 'd6-hostel');
exception when duplicate_object then null; end $$;

do $$ begin
  create type fitness_goal as enum ('Muscle Gain', 'Fat Loss', 'Strength', 'Maintenance');
exception when duplicate_object then null; end $$;

do $$ begin
  create type meal_type as enum ('Breakfast', 'Lunch', 'Snacks', 'Dinner');
exception when duplicate_object then null; end $$;

do $$ begin
  create type notif_tone as enum ('crowd', 'streak', 'nutrition', 'system');
exception when duplicate_object then null; end $$;

-- ---- GYMS --------------------------------------------------
create table if not exists gyms (
  id gym_id primary key,
  name text not null,
  block text not null,
  location text not null,
  capacity int not null check (capacity > 0),
  girls_only_before_hour int,           -- null = no restriction (D6 = 13)
  created_at timestamptz default now()
);

-- ---- USERS (profile; auth handled by Supabase Auth) --------
create table if not exists users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  name text not null,
  department text,
  year text,
  height_cm numeric,
  weight_kg numeric,
  target_weight_kg numeric,
  goal fitness_goal default 'Maintenance',
  streak int default 0,
  total_visits int default 0,
  created_at timestamptz default now()
);

-- Restrict FitBU to @bennett.edu.in accounts (defense in depth).
create or replace function is_bennett_email(addr text)
returns boolean language sql immutable as $$
  select lower(addr) like '%@bennett.edu.in'
$$;

create or replace function enforce_bennett_domain()
returns trigger language plpgsql as $$
begin
  if not is_bennett_email(new.email) then
    raise exception 'FitBU is restricted to @bennett.edu.in accounts';
  end if;
  return new;
end $$;

drop trigger if exists trg_bennett_domain on users;
create trigger trg_bennett_domain
  before insert or update on users
  for each row execute function enforce_bennett_domain();

-- Auto-create a profile row whenever a new auth user signs up.
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not is_bennett_email(new.email) then
    raise exception 'FitBU is restricted to @bennett.edu.in accounts';
  end if;
  insert into public.users (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---- GYM SESSIONS (QR check-in / check-out) ----------------
create table if not exists gym_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  gym_id gym_id not null references gyms(id),
  checked_in_at timestamptz not null default now(),
  checked_out_at timestamptz,
  duration_sec int,
  volume_kg numeric default 0,
  plan_name text
);
create index if not exists idx_sessions_gym on gym_sessions (gym_id, checked_out_at);
create index if not exists idx_sessions_user on gym_sessions (user_id, checked_in_at desc);

-- Live occupancy = open sessions per gym.
create or replace view live_occupancy as
  select
    g.id as gym_id,
    g.capacity,
    count(s.id) filter (where s.checked_out_at is null) as current,
    round(100.0 * count(s.id) filter (where s.checked_out_at is null) / g.capacity) as percent
  from gyms g
  left join gym_sessions s on s.gym_id = g.id
  group by g.id, g.capacity;

-- ---- ATTENDANCE LOGS (history → powers AI prediction) ------
create table if not exists attendance_logs (
  id bigserial primary key,
  gym_id gym_id not null references gyms(id),
  logged_at timestamptz not null default now(),
  weekday int not null,
  hour int not null,
  occupancy int not null,
  is_exam_week boolean default false
);
create index if not exists idx_attendance on attendance_logs (gym_id, weekday, hour);

-- ---- WORKOUTS ----------------------------------------------
create table if not exists workouts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  name text not null,
  focus text,
  accent text,
  est_minutes int,
  created_at timestamptz default now()
);

create table if not exists workout_exercises (
  id uuid primary key default uuid_generate_v4(),
  workout_id uuid not null references workouts(id) on delete cascade,
  name text not null,
  muscle text,
  sets int not null,
  reps int not null,
  weight_kg numeric default 0,
  rest_sec int default 60,
  personal_record numeric,
  position int default 0
);

-- ---- NUTRITION ---------------------------------------------
create table if not exists nutrition_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  logged_on date not null default current_date,
  protein numeric default 0,
  calories numeric default 0,
  carbs numeric default 0,
  fat numeric default 0,
  unique (user_id, logged_on)
);

create table if not exists water_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  logged_on date not null default current_date,
  glasses int default 0,
  unique (user_id, logged_on)
);

create table if not exists protein_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  logged_on date not null default current_date,
  source text,
  grams numeric not null
);

-- ---- MESS MENU (admin-managed) -----------------------------
create table if not exists mess_menu (
  id uuid primary key default uuid_generate_v4(),
  serve_date date not null default current_date,
  meal meal_type not null,
  serve_time text,
  item_name text not null,
  protein numeric default 0,
  calories numeric default 0,
  veg boolean default true
);
create index if not exists idx_mess on mess_menu (serve_date, meal);

-- ---- FITNESS SCORES ----------------------------------------
create table if not exists fitness_scores (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  scored_on date not null default current_date,
  score int not null check (score between 0 and 100),
  unique (user_id, scored_on)
);

-- ---- GOALS -------------------------------------------------
create table if not exists goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  goal fitness_goal not null,
  target_weight_kg numeric,
  set_at timestamptz default now()
);

-- ---- NOTIFICATIONS -----------------------------------------
create table if not exists notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,  -- null = broadcast
  icon text,
  title text not null,
  body text,
  tone notif_tone default 'system',
  read boolean default false,
  created_at timestamptz default now()
);
create index if not exists idx_notifications on notifications (user_id, created_at desc);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table users            enable row level security;
alter table gym_sessions     enable row level security;
alter table workouts         enable row level security;
alter table workout_exercises enable row level security;
alter table nutrition_logs   enable row level security;
alter table water_logs       enable row level security;
alter table protein_logs     enable row level security;
alter table fitness_scores   enable row level security;
alter table goals            enable row level security;
alter table notifications    enable row level security;
alter table gyms             enable row level security;
alter table mess_menu        enable row level security;
alter table attendance_logs  enable row level security;

-- Helper to (re)create a policy idempotently is verbose in SQL, so we
-- drop-if-exists then create for each.

-- Per-user private data
drop policy if exists "own profile" on users;
create policy "own profile" on users
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own sessions" on gym_sessions;
create policy "own sessions" on gym_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own workouts" on workouts;
create policy "own workouts" on workouts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own exercises" on workout_exercises;
create policy "own exercises" on workout_exercises
  for all using (
    exists (select 1 from workouts w where w.id = workout_id and w.user_id = auth.uid())
  ) with check (
    exists (select 1 from workouts w where w.id = workout_id and w.user_id = auth.uid())
  );

drop policy if exists "own nutrition" on nutrition_logs;
create policy "own nutrition" on nutrition_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own water" on water_logs;
create policy "own water" on water_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own protein" on protein_logs;
create policy "own protein" on protein_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own scores" on fitness_scores;
create policy "own scores" on fitness_scores
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own goals" on goals;
create policy "own goals" on goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Notifications: your own + broadcasts
drop policy if exists "read notifications" on notifications;
create policy "read notifications" on notifications
  for select using (user_id is null or auth.uid() = user_id);

-- Shared reference data readable by any signed-in student
drop policy if exists "read gyms" on gyms;
create policy "read gyms" on gyms
  for select using (auth.role() = 'authenticated');

drop policy if exists "read live occupancy sessions" on gym_sessions;
-- (occupancy counts come from the aggregate view; the "own sessions"
--  policy already lets a user read their own rows. For a public live
--  count, expose the live_occupancy view via a SECURITY DEFINER RPC
--  in a later step if you want cross-user visibility.)

drop policy if exists "read mess" on mess_menu;
create policy "read mess" on mess_menu
  for select using (auth.role() = 'authenticated');

drop policy if exists "read attendance" on attendance_logs;
create policy "read attendance" on attendance_logs
  for select using (auth.role() = 'authenticated');

-- ============================================================
-- SEED — the two campus gyms
-- ============================================================
insert into gyms (id, name, block, location, capacity, girls_only_before_hour) values
  ('sports-complex', 'Sports Complex Gym', 'K Block', 'Sports Complex · K Block', 70, null),
  ('d6-hostel', 'D6 Hostel Gym', 'D6 Girls Hostel', 'Basement · D6 Girls Hostel', 30, 13)
on conflict (id) do nothing;
