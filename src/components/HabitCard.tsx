import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { CircleCounter } from './CircleCounter'
import { StreakBadge } from './StreakBadge'
import type { HabitWithStats } from '../types'

interface HabitCardProps {
  habit: HabitWithStats
  onLog: (habitId: string) => Promise<void>
  onDelete: (habitId: string) => Promise<void>
}

export function HabitCard({ habit, onLog, onDelete }: HabitCardProps) {
  const [logging, setLogging] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [justLogged, setJustLogged] = useState(false)

  const isGood = habit.type === 'good'

  async function handleLog() {
    if (logging) return
    setLogging(true)
    try {
      await onLog(habit.id)
      setJustLogged(true)
      setTimeout(() => setJustLogged(false), 1500)
    } finally {
      setLogging(false)
    }
  }

  async function handleDelete() {
    setShowMenu(false)
    await onDelete(habit.id)
  }

  // For the circle ring progress: cap at 365 days, normalize to 0–1
  const circleProgress = isGood
    ? Math.min(habit.currentStreak / 30, 1)        // 30-day goal for good
    : Math.min(habit.daysSince / 30, 1)             // 30-day abstinence goal

  const lastDate = habit.lastEntryDate
    ? format(parseISO(habit.lastEntryDate), 'MMM d')
    : null

  return (
    <div className="relative bg-surface-raised rounded-2xl p-5 border border-surface-border animate-slide-up">
      {/* Menu button */}
      <button
        onClick={() => setShowMenu((v) => !v)}
        className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center
                   text-ink-muted hover:text-ink transition-colors rounded-full"
        aria-label="Options"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="8" cy="3" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="8" cy="13" r="1.5" />
        </svg>
      </button>

      {/* Dropdown menu */}
      {showMenu && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute top-12 right-4 z-20 bg-surface-overlay border border-surface-border
                          rounded-xl overflow-hidden shadow-2xl animate-scale-in min-w-32">
            <button
              onClick={handleDelete}
              className="w-full px-4 py-3 text-sm text-left text-red-400 hover:bg-surface-border
                         transition-colors font-medium"
            >
              Delete
            </button>
          </div>
        </>
      )}

      <div className="flex items-start gap-4">
        {/* Circle counter */}
        <div className="flex-shrink-0">
          <CircleCounter
            value={isGood ? habit.currentStreak : habit.daysSince}
            label={isGood ? 'day streak' : 'days clean'}
            size={100}
            strokeWidth={2.5}
            progress={circleProgress}
            dimmed={isGood && habit.currentStreak === 0}
          />
        </div>

        {/* Right side */}
        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-base font-semibold text-ink leading-tight truncate pr-6">
            {habit.name}
          </h3>
          {habit.description && (
            <p className="text-xs text-ink-muted mt-0.5 line-clamp-2 leading-relaxed">
              {habit.description}
            </p>
          )}

          {/* Stats row */}
          <div className="flex gap-5 mt-4">
            {isGood ? (
              <>
                <StreakBadge
                  value={habit.currentStreak}
                  label="Current"
                  highlight={habit.currentStreak > 0}
                />
                <StreakBadge value={habit.longestStreak} label="Best" />
                <StreakBadge value={habit.totalCount} label="Total" />
              </>
            ) : (
              <>
                <StreakBadge
                  value={habit.daysSince}
                  label="Days since"
                  highlight={habit.daysSince >= 7}
                />
                <StreakBadge value={habit.longestStreak} label="Best" />
                <StreakBadge value={habit.totalCount} label="Relapses" />
              </>
            )}
          </div>

          {lastDate && (
            <p className="text-[10px] text-ink-muted mt-3 tracking-wide">
              {isGood ? 'Last logged' : 'Last relapse'}: {lastDate}
            </p>
          )}
        </div>
      </div>

      {/* Log button */}
      <button
        onClick={handleLog}
        disabled={logging}
        className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-200
          border active:scale-[0.98] ${
            justLogged
              ? 'bg-ink text-surface border-ink'
              : isGood
              ? 'bg-transparent text-ink border-surface-border hover:border-ink'
              : 'bg-transparent text-ink-secondary border-surface-border hover:border-ink-muted'
          }`}
      >
        {justLogged
          ? isGood ? '✓ Logged!' : '✓ Recorded'
          : logging
          ? '...'
          : isGood
          ? 'Mark done today'
          : 'Log relapse'}
      </button>
    </div>
  )
}
