import type { HabitWithStats } from '../types'

interface StatsCardsProps {
  habits: HabitWithStats[]
}

export function StatsCards({ habits: allHabits }: StatsCardsProps) {
  const goodHabits = allHabits.filter((h) => h.type === 'good')
  const completedToday = goodHabits.filter((h) => h.completedToday).length
  const completionPct = goodHabits.length > 0
    ? Math.round((completedToday / goodHabits.length) * 100)
    : 0

  const longestStreak = allHabits.reduce((max, h) => Math.max(max, h.longestStreak), 0)

  return (
    <div className="flex gap-3 px-6 py-4">
      <StatCard
        value={`${completionPct}%`}
        label="COMPLETION"
      />
      <StatCard
        value={String(longestStreak)}
        label="LONGEST STREAK"
      />
    </div>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex-1 bg-surface-raised rounded-2xl px-4 py-4">
      <p className="text-3xl font-bold text-ink leading-none">{value}</p>
      <p className="text-xs font-semibold text-ink-muted tracking-widest mt-2">{label}</p>
    </div>
  )
}
