interface HeaderProps {
  onAddGood: () => void
  onAddBad: () => void
  activeTab: 'good' | 'bad'
  onTabChange: (tab: 'good' | 'bad') => void
}

export function Header({ onAddGood, onAddBad, activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface/80 glass border-b border-surface-border px-5 pt-safe">
      <div className="flex items-center justify-between pt-4 pb-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink">Habit</h1>
          <p className="text-xs text-ink-muted font-medium tracking-wider uppercase">Tracker</p>
        </div>
        <button
          onClick={activeTab === 'good' ? onAddGood : onAddBad}
          className="w-9 h-9 rounded-full bg-ink text-surface flex items-center justify-center
                     text-lg font-light transition-opacity active:opacity-60"
          aria-label="Add habit"
        >
          +
        </button>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 pb-0">
        <TabButton
          label="Good habits"
          active={activeTab === 'good'}
          onClick={() => onTabChange('good')}
        />
        <TabButton
          label="Bad habits"
          active={activeTab === 'bad'}
          onClick={() => onTabChange('bad')}
        />
      </div>
    </header>
  )
}

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`relative px-4 py-2.5 text-sm font-medium transition-colors ${
        active ? 'text-ink' : 'text-ink-muted'
      }`}
    >
      {label}
      {active && (
        <span className="absolute bottom-0 left-0 right-0 h-px bg-ink rounded-full" />
      )}
    </button>
  )
}
