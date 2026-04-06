interface StreakBadgeProps {
  value: number
  label: string
  highlight?: boolean
}

export function StreakBadge({ value, label, highlight = false }: StreakBadgeProps) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span
        className={`text-2xl font-bold tabular-nums leading-none ${
          highlight ? 'text-ink' : 'text-ink-secondary'
        }`}
      >
        {value}
      </span>
      <span className="text-[10px] font-medium uppercase tracking-widest text-ink-muted">
        {label}
      </span>
    </div>
  )
}
