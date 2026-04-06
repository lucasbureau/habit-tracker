import type { HabitWithStats } from '../types'

interface StatsScreenProps {
  habits: HabitWithStats[]
}

export function StatsScreen({ habits }: StatsScreenProps) {
  const goodHabits = habits.filter((h) => h.type === 'good')
  const badHabits = habits.filter((h) => h.type === 'bad')
  const completedToday = goodHabits.filter((h) => h.completedToday).length
  const completionPct = goodHabits.length > 0
    ? Math.round((completedToday / goodHabits.length) * 100)
    : 0
  const longestStreak = habits.reduce((max, h) => Math.max(max, h.longestStreak), 0)
  const totalLogs = goodHabits.reduce((sum, h) => sum + h.totalCount, 0)

  return (
    <div className="px-6 py-6 flex flex-col gap-4 animate-fade-in">
      <h2 className="text-xl font-bold text-ink">Overview</h2>

      <div className="flex gap-3">
        <StatTile value={`${completionPct}%`} label="TODAY" />
        <StatTile value={String(longestStreak)} label="BEST STREAK" />
      </div>
      <div className="flex gap-3">
        <StatTile value={String(totalLogs)} label="TOTAL LOGS" />
        <StatTile value={String(badHabits.reduce((s, h) => Math.max(s, h.daysSince), 0))} label="DAYS CLEAN" />
      </div>

      {goodHabits.length > 0 && (
        <div className="mt-2">
          <h3 className="text-sm font-semibold text-ink-secondary uppercase tracking-widest mb-3">
            Good habits
          </h3>
          <div className="flex flex-col gap-2">
            {goodHabits.map((h) => (
              <div key={h.id} className="flex items-center justify-between py-3 border-b border-surface-border">
                <p className="text-sm font-medium text-ink">{h.name}</p>
                <div className="flex gap-4">
                  <span className="text-xs text-ink-muted">{h.currentStreak}d streak</span>
                  <span className="text-xs text-ink-muted">best {h.longestStreak}d</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {badHabits.length > 0 && (
        <div className="mt-2">
          <h3 className="text-sm font-semibold text-ink-secondary uppercase tracking-widest mb-3">
            Breaking
          </h3>
          <div className="flex flex-col gap-2">
            {badHabits.map((h) => (
              <div key={h.id} className="flex items-center justify-between py-3 border-b border-surface-border">
                <p className="text-sm font-medium text-ink">{h.name}</p>
                <div className="flex gap-4">
                  <span className="text-xs text-ink-muted">{h.daysSince}d clean</span>
                  <span className="text-xs text-ink-muted">best {h.longestStreak}d</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex-1 bg-surface-raised rounded-2xl px-4 py-4">
      <p className="text-3xl font-bold text-ink leading-none">{value}</p>
      <p className="text-[10px] font-semibold text-ink-muted tracking-widest mt-2">{label}</p>
    </div>
  )
}
