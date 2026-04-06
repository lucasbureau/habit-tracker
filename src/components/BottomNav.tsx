type NavTab = 'habits' | 'stats' | 'setup'

interface BottomNavProps {
  active: NavTab
  onChange: (tab: NavTab) => void
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  const tabs: { id: NavTab; label: string }[] = [
    { id: 'habits', label: 'HABITS' },
    { id: 'stats', label: 'STATS' },
    { id: 'setup', label: 'SETUP' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-surface-border
                    max-w-md mx-auto pb-safe">
      <div className="flex">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className="flex-1 flex flex-col items-center gap-1.5 py-3 transition-opacity active:opacity-60"
          >
            <NavIcon id={id} active={active === id} />
            <span className={`text-[10px] font-semibold tracking-widest ${
              active === id ? 'text-ink' : 'text-ink-muted'
            }`}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function NavIcon({ id, active }: { id: NavTab; active: boolean }) {
  const color = active ? '#111111' : '#aaaaaa'
  if (id === 'habits') {
    return (
      <div className={`w-6 h-6 rounded-sm ${active ? 'bg-ink' : 'bg-ink-muted'}`} />
    )
  }
  if (id === 'stats') {
    return (
      <div className={`w-6 h-6 rounded-sm border-2 ${active ? 'border-ink' : 'border-ink-muted'}`} />
    )
  }
  // setup
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="1.5" fill={color} />
      <rect x="14" y="3" width="7" height="7" rx="1.5" fill={color} />
      <rect x="3" y="14" width="7" height="7" rx="1.5" fill={color} />
      <rect x="14" y="14" width="7" height="7" rx="1.5" fill={color} />
    </svg>
  )
}
