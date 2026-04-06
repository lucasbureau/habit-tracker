import { HabitCard } from './HabitCard'
import { EmptyState } from './EmptyState'
import type { HabitWithStats } from '../types'

interface BadHabitsProps {
  habits: HabitWithStats[]
  onLog: (habitId: string) => Promise<void>
  onDelete: (habitId: string) => Promise<void>
  onAdd: () => void
}

// Milestone descriptions for days clean
function getMilestoneLabel(days: number): string | null {
  if (days >= 365) return '1 year clean'
  if (days >= 180) return '6 months clean'
  if (days >= 90) return '90 days clean'
  if (days >= 30) return '30 days clean'
  if (days >= 14) return '2 weeks clean'
  if (days >= 7) return '1 week clean'
  return null
}

export function BadHabits({ habits, onLog, onDelete, onAdd }: BadHabitsProps) {
  if (habits.length === 0) {
    return <EmptyState type="bad" onAdd={onAdd} />
  }

  // Sort: most days clean first (longest abstinence)
  const sorted = [...habits].sort((a, b) => b.daysSince - a.daysSince)
  const totalDaysAcrossHabits = sorted.reduce((sum, h) => sum + h.daysSince, 0)
  const avgDays = sorted.length > 0 ? Math.round(totalDaysAcrossHabits / sorted.length) : 0

  return (
    <div className="flex flex-col gap-3 px-4 py-4">
      {/* Clean summary */}
      <div className="bg-surface-raised border border-surface-border rounded-2xl px-4 py-3
                      flex items-center gap-3 animate-fade-in">
        <div className="w-2 h-2 rounded-full bg-ink-muted flex-shrink-0" />
        <p className="text-xs text-ink-secondary leading-relaxed">
          Avg.{' '}
          <span className="text-ink font-semibold">{avgDays} day{avgDays !== 1 ? 's' : ''}</span>{' '}
          clean across {sorted.length} habit{sorted.length !== 1 ? 's' : ''}.
          Every day counts.
        </p>
      </div>

      {sorted.map((habit) => {
        const milestone = getMilestoneLabel(habit.daysSince)
        return (
          <div key={habit.id} className="relative">
            {milestone && (
              <div className="absolute -top-2 left-4 z-10">
                <span className="bg-ink text-surface text-[10px] font-semibold px-2.5 py-1
                                 rounded-full tracking-wide uppercase">
                  {milestone}
                </span>
              </div>
            )}
            <HabitCard
              habit={habit}
              onLog={onLog}
              onDelete={onDelete}
            />
          </div>
        )
      })}
    </div>
  )
}
