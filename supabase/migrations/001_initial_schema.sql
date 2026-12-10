-- TCS NQT 2027 Complete Preparation Tracker - Initial Schema & RLS
-- Run this migration in your Supabase SQL Editor or via Supabase CLI.

create extension if not exists "pgcrypto";

-- 1. Syllabus Content Tables (Publicly readable)
create table if not exists public.sprints (
  id integer primary key,
  number integer not null unique,
  title text not null,
  day_start integer not null,
  day_end integer not null,
  focus_summary text not null
);

create table if not exists public.days (
  id integer primary key,
  sprint_id integer not null references public.sprints(id) on delete cascade,
  day_number integer not null unique,
  title text not null,
  focus_areas text[] not null default '{}'
);

create table if not exists public.topics (
  id text primary key,
  day_id integer not null references public.days(id) on delete cascade,
  subject text not null,
  title text not null,
  difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  estimated_minutes integer not null default 30,
  explanation text not null,
  subtopics jsonb not null default '[]',
  formulas_or_rules jsonb not null default '[]',
  examples jsonb not null default '[]',
  mcqs jsonb not null default '[]',
  coding_problems jsonb not null default '[]',
  sort_order integer not null default 0
);

-- 2. User-Scoped Tables (Isolated per Clerk userId)
create table if not exists public.user_profiles (
  id text primary key, -- Clerk user_id
  email text,
  full_name text,
  target_exam_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_preferences (
  user_id text primary key references public.user_profiles(id) on delete cascade,
  daily_study_minutes integer not null default 180 check (daily_study_minutes between 30 and 720),
  subject_allocations jsonb not null default '{
    "Quantitative Aptitude": 30,
    "Logical Reasoning": 25,
    "Verbal Ability": 30,
    "Programming Logic / Java / DSA": 65,
    "Core CS / Interview Preparation": 20,
    "Revision & Practice Test": 10
  }',
  editable_exam_config jsonb not null default '{
    "note": "TCS NQT 2027 official pattern may change. Customize sections and timings below.",
    "sections": [
      {"name": "Numerical Ability", "questions": 20, "minutes": 25},
      {"name": "Verbal Ability", "questions": 25, "minutes": 25},
      {"name": "Reasoning Ability", "questions": 20, "minutes": 25},
      {"name": "Programming Logic & Coding (Java)", "questions": 2, "minutes": 90}
    ]
  }',
  updated_at timestamptz not null default now()
);

create table if not exists public.topic_progress (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  topic_id text not null references public.topics(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed', 'needs_revision')),
  study_minutes integer not null default 0 check (study_minutes >= 0),
  difficulty_rating integer check (difficulty_rating between 1 and 5),
  personal_notes text not null default '',
  revision_scheduled_for date,
  last_studied_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, topic_id)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  topic_id text references public.topics(id) on delete set null,
  subject text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  session_date date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.mcq_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  topic_id text not null references public.topics(id) on delete cascade,
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  answers jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists public.coding_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  topic_id text not null references public.topics(id) on delete cascade,
  problem_title text not null,
  language text not null default 'java',
  status text not null default 'attempted' check (status in ('attempted', 'solved', 'needs_review')),
  solution_code text,
  notes text,
  time_taken_minutes integer check (time_taken_minutes >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.mock_test_results (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  test_name text not null,
  test_type text not null check (test_type in ('daily', 'sprint', 'full_length')),
  sprint_number integer,
  total_questions integer not null check (total_questions > 0),
  correct_answers integer not null check (correct_answers >= 0),
  accuracy numeric(5,2) not null check (accuracy >= 0 and accuracy <= 100),
  duration_minutes integer not null check (duration_minutes > 0),
  section_scores jsonb not null default '{}',
  notes text,
  taken_at timestamptz not null default now()
);

create table if not exists public.revision_schedules (
  id uuid primary key default gen_random_uuid(),
  user_id text not null references public.user_profiles(id) on delete cascade,
  topic_id text not null references public.topics(id) on delete cascade,
  scheduled_date date not null,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Indexes for performance
create index if not exists idx_days_sprint_id on public.days(sprint_id);
create index if not exists idx_topics_day_id on public.topics(day_id);
create index if not exists idx_topics_subject on public.topics(subject);
create index if not exists idx_topic_progress_user on public.topic_progress(user_id);
create index if not exists idx_study_sessions_user_date on public.study_sessions(user_id, session_date);
create index if not exists idx_mcq_attempts_user on public.mcq_attempts(user_id, topic_id);
create index if not exists idx_coding_attempts_user on public.coding_attempts(user_id, topic_id);
create index if not exists idx_mock_tests_user on public.mock_test_results(user_id, taken_at);
create index if not exists idx_revision_schedules_user_date on public.revision_schedules(user_id, scheduled_date);

-- Row Level Security (RLS)
alter table public.sprints enable row level security;
alter table public.days enable row level security;
alter table public.topics enable row level security;
alter table public.user_profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.topic_progress enable row level security;
alter table public.study_sessions enable row level security;
alter table public.mcq_attempts enable row level security;
alter table public.coding_attempts enable row level security;
alter table public.mock_test_results enable row level security;
alter table public.revision_schedules enable row level security;

-- Public read access for syllabus tables
create policy "Public read sprints" on public.sprints for select using (true);
create policy "Public read days" on public.days for select using (true);
create policy "Public read topics" on public.topics for select using (true);

-- Strict user isolation policies (compatible with Clerk JWT sub claim)
create policy "Users manage own profile" on public.user_profiles
  for all using ((auth.jwt() ->> 'sub') = id) with check ((auth.jwt() ->> 'sub') = id);

create policy "Users manage own preferences" on public.user_preferences
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own topic_progress" on public.topic_progress
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own study_sessions" on public.study_sessions
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own mcq_attempts" on public.mcq_attempts
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own coding_attempts" on public.coding_attempts
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own mock_test_results" on public.mock_test_results
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);

create policy "Users manage own revision_schedules" on public.revision_schedules
  for all using ((auth.jwt() ->> 'sub') = user_id) with check ((auth.jwt() ->> 'sub') = user_id);
