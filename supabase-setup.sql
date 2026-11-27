-- ============================================================
-- StudyBuddy — Supabase Database Setup
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Subjects table (stores user's study topics + notes)
create table if not exists subjects (
  id         uuid default gen_random_uuid() primary key,
  user_id    text not null,
  name       text not null,
  notes      text not null,
  created_at timestamp with time zone default now()
);

-- 2. Flashcards table
create table if not exists flashcards (
  id         uuid default gen_random_uuid() primary key,
  subject_id uuid references subjects(id) on delete cascade,
  user_id    text not null,
  question   text not null,
  answer     text not null,
  difficulty text default 'new',  -- 'new', 'hard', 'okay', 'easy'
  created_at timestamp with time zone default now()
);

-- ============================================================
-- IMPORTANT: Disable Row Level Security for now (simplest setup)
-- You can add proper RLS policies later when you learn more
-- ============================================================
alter table subjects  disable row level security;
alter table flashcards disable row level security;
