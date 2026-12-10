-- Goal Tracker Multi-Goal Migration (Safe upgrade from 001_initial_schema.sql)
-- Preserves all existing TCS NQT sprints, days, topics, and user progress.

create table if not exists public.goals (
  id text primary key,
  name text not null,
  description text not null,
  total_sprints integer not null,
  total_days integer not null,
  created_at timestamptz not null default now()
);

alter table public.goals enable row level security;
drop policy if exists "Public read goals" on public.goals;
create policy "Public read goals" on public.goals for select using (true);

insert into public.goals (id, name, description, total_sprints, total_days)
values
  ('tcs-nqt', 'TCS NQT', '60-Day TCS NQT 2027 Preparation Plan (12 Sprints x 5 Days)', 12, 60),
  ('system-design', 'System Design', '40-Day Beginner-to-Advanced System Design Roadmap (8 Sprints x 5 Days)', 8, 40)
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  total_sprints = excluded.total_sprints,
  total_days = excluded.total_days;

-- Add goal_id to sprints, days, topics, study_sessions, mock_test_results
alter table public.sprints add column if not exists goal_id text not null default 'tcs-nqt' references public.goals(id) on delete cascade;
alter table public.days add column if not exists goal_id text not null default 'tcs-nqt' references public.goals(id) on delete cascade;
alter table public.topics add column if not exists goal_id text not null default 'tcs-nqt' references public.goals(id) on delete cascade;
alter table public.study_sessions add column if not exists goal_id text not null default 'tcs-nqt' references public.goals(id) on delete cascade;
alter table public.mock_test_results add column if not exists goal_id text not null default 'tcs-nqt' references public.goals(id) on delete cascade;

-- Replace global unique constraints on sprint number / day number with per-goal uniqueness
alter table public.sprints drop constraint if exists sprints_number_key;
alter table public.days drop constraint if exists days_day_number_key;

create unique index if not exists idx_sprints_goal_number on public.sprints(goal_id, number);
create unique index if not exists idx_days_goal_day_number on public.days(goal_id, day_number);
create index if not exists idx_topics_goal_id on public.topics(goal_id);
create index if not exists idx_study_sessions_user_goal on public.study_sessions(user_id, goal_id);
create index if not exists idx_mock_tests_user_goal on public.mock_test_results(user_id, goal_id);
