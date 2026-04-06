export type HabitType = 'good' | 'bad'

export interface Habit {
  id: string
  name: string
  description: string | null
  type: HabitType
  icon: string | null
  created_at: string
  user_id: string | null
}

export interface HabitEntry {
  id: string
  habit_id: string
  logged_at: string
  note: string | null
}

export interface HabitWithStats extends Habit {
  entries: HabitEntry[]
  currentStreak: number
  longestStreak: number
  totalCount: number
  lastEntryDate: string | null
  // For bad habits: days since last occurrence
  daysSince: number
  // For good habits: was it logged today?
  completedToday: boolean
}
