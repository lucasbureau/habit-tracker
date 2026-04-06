import { format } from 'date-fns'
import { WeekStrip } from './WeekStrip'

interface HeaderProps {
  selectedDate: Date
  onSelectDate: (date: Date) => void
}

export function Header({ selectedDate, onSelectDate }: HeaderProps) {
  const today = new Date()

  return (
    <div className="bg-white pt-safe">
      <div className="px-6 pt-6 pb-2 flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-secondary font-medium">
            {format(today, 'EEEE, MMMM d')}
          </p>
          <h1 className="text-3xl font-extrabold text-ink tracking-tight mt-0.5">
            Daily Habits
          </h1>
        </div>
      </div>
      <WeekStrip selectedDate={selectedDate} onSelectDate={onSelectDate} />
      <div className="mx-6 h-px bg-surface-border" />
    </div>
  )
}
