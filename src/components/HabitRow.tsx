import { useState } from 'react'
import type { HabitWithStats } from '../types'

interface HabitRowProps {
  habit: HabitWithStats
  onLog: (habitId: string) => Promise<void>
  onDelete: (habitId: string) => Promise<void>
}

export function HabitRow({ habit, onLog, onDelete }: HabitRowProps) {
  const [logging, setLogging] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const isGood = habit.type === 'good'

  async function handleCheck() {
    if (logging || (isGood && habit.completedToday)) return
    setLogging(true)
    try {
      await onLog(habit.id)
    } finally {
      setLogging(false)
    }
  }

  const subtitle = isGood
    ? habit.currentStreak > 0
      ? `${habit.currentStreak} day streak`
      : habit.description || 'No streak yet'
    : `${habit.daysSince} day${habit.daysSince !== 1 ? 's' : ''} clean${
        habit.description ? ` · ${habit.description}` : ''
      }`

  const checked = isGood ? habit.completedToday : false

  return (
    <div className="relative">
      <div className="flex items-center px-6 py-4 gap-4 active:bg-surface-raised transition-colors">
        {/* Text */}
        <div className="flex-1 min-w-0">
          <button
            className="text-left w-full"
            onContextMenu={(e) => { e.preventDefault(); setShowMenu(true) }}
            onClick={() => setShowMenu((v) => !v)}
          >
            <p className={`text-base font-semibold leading-snug ${checked ? 'text-ink-muted line-through' : 'text-ink'}`}>
              {habit.name}
            </p>
            <p className="text-sm text-ink-muted mt-0.5 truncate">{subtitle}</p>
          </button>
        </div>

        {/* Checkbox */}
        <button
          onClick={handleCheck}
          disabled={logging}
          aria-label={checked ? 'Completed' : 'Mark complete'}
          className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center flex-shrink-0
            transition-all duration-150 active:scale-90
            ${checked
              ? 'bg-ink border-ink animate-check'
              : 'bg-transparent border-surface-border hover:border-ink-muted'
            }`}
        >
          {checked && (
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path
                d="M1.5 7L6.5 12L16.5 2"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Context menu */}
      {showMenu && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
          <div className="absolute right-6 top-2 z-20 bg-white border border-surface-border
                          rounded-2xl shadow-xl overflow-hidden animate-scale-in min-w-36">
            <div className="px-4 py-2 border-b border-surface-border">
              <p className="text-xs font-semibold text-ink-secondary uppercase tracking-wider">
                {isGood ? `${habit.currentStreak} day streak` : `${habit.daysSince}d clean`}
              </p>
            </div>
            <button
              onClick={async () => { setShowMenu(false); await onDelete(habit.id) }}
              className="w-full px-4 py-3 text-sm text-left text-red-500 font-medium
                         hover:bg-surface-raised transition-colors"
            >
              Delete habit
            </button>
          </div>
        </>
      )}

      {/* Divider */}
      <div className="mx-6 h-px bg-surface-border" />
    </div>
  )
}
