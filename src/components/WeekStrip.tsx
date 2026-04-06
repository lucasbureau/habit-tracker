import { format, startOfWeek, addDays, isToday, isSameDay } from 'date-fns'

interface WeekStripProps {
  selectedDate: Date
  onSelectDate: (date: Date) => void
}

export function WeekStrip({ selectedDate, onSelectDate }: WeekStripProps) {
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 }) // Monday
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  return (
    <div className="flex justify-between px-6 py-3">
      {days.map((day, i) => {
        const selected = isSameDay(day, selectedDate)
        const today = isToday(day)
        const future = day > new Date()

        return (
          <button
            key={i}
            onClick={() => !future && onSelectDate(day)}
            disabled={future}
            className="flex flex-col items-center gap-1.5"
          >
            <span className="text-xs font-medium text-ink-muted">
              {dayLabels[i]}
            </span>
            <span
              className={`w-9 h-9 flex items-center justify-center rounded-xl text-sm font-semibold
                transition-all duration-150
                ${selected
                  ? 'bg-ink text-white'
                  : today
                  ? 'text-ink'
                  : future
                  ? 'text-ink-faint'
                  : 'text-ink-secondary'
                }`}
            >
              {format(day, 'd')}
            </span>
          </button>
        )
      })}
    </div>
  )
}
