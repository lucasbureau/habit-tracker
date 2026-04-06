-- ============================================================
-- Habit Tracker Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Habits table
CREATE TABLE IF NOT EXISTS public.habits (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  description TEXT,
  type        TEXT NOT NULL CHECK (type IN ('good', 'bad')),
  icon        TEXT,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Habit entries table (completions for good / relapses for bad)
CREATE TABLE IF NOT EXISTS public.habit_entries (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id   UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  logged_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  note       TEXT
);

-- Indexes
CREATE INDEX IF NOT EXISTS habit_entries_habit_id_idx ON public.habit_entries(habit_id);
CREATE INDEX IF NOT EXISTS habit_entries_logged_at_idx ON public.habit_entries(logged_at DESC);

-- ============================================================
-- Row Level Security
-- ============================================================

ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.habit_entries ENABLE ROW LEVEL SECURITY;

-- Habits: open access (no auth required for personal use)
-- To restrict to authenticated users, swap the policy below.
CREATE POLICY "Allow all on habits"
  ON public.habits FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all on habit_entries"
  ON public.habit_entries FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================================
-- Real-time
-- ============================================================

-- Enable real-time for both tables (do this in the Supabase dashboard
-- under Database → Replication → supabase_realtime publication,
-- or run these commands):
ALTER PUBLICATION supabase_realtime ADD TABLE public.habits;
ALTER PUBLICATION supabase_realtime ADD TABLE public.habit_entries;
