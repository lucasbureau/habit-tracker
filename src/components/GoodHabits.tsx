import { HabitCard } from './HabitCard'
import { EmptyState } from './EmptyState'
import type { HabitWithStats } from '../types'

interface GoodHabitsProps {
  habits: HabitWithStats[]
  onLog: (habitId: string) => Promise<void>
  onDelete: (habitId: string) => Promise<void>
  onAdd: () => void
}

export function GoodHabits({ habits, onLog, onDelete, onAdd }: GoodHabitsProps) {
  if (habits.length === 0) {
    return <EmptyState type="good" onAdd={onAdd} />
  }

  // Sort: active streaks first
  const sorted = [...habits].sort((a, b) => b.currentStreak - a.currentStreak)

  return (
    <div className="flex flex-col gap-3 px-4 py-4">
      {/* Summary banner when there are active streaks */}
      {sorted.some((h) => h.currentStreak > 0) && (
        <div className="bg-surface-raised border border-surface-border rounded-2xl px-4 py-3
                        flex items-center gap-3 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
          <p className="text-xs text-ink-secondary leading-relaxed">
            <span className="text-ink font-semibold">
              {sorted.filter((h) => h.currentStreak > 0).length}
            </span>{' '}
            active streak{sorted.filter((h) => h.currentStreak > 0).length !== 1 ? 's' : ''}.
            Keep the momentum going.
          </p>
        </div>
      )}

      {sorted.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onLog={onLog}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
