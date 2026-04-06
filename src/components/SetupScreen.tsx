interface SetupScreenProps {
  onAddGood: () => void
  onAddBad: () => void
}

export function SetupScreen({ onAddGood, onAddBad }: SetupScreenProps) {
  return (
    <div className="px-6 py-6 flex flex-col gap-6 animate-fade-in">
      <h2 className="text-xl font-bold text-ink">Setup</h2>

      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold text-ink-secondary uppercase tracking-widest">Add habits</p>
        <button
          onClick={onAddGood}
          className="flex items-center justify-between px-5 py-4 bg-surface-raised
                     rounded-2xl text-sm font-semibold text-ink active:opacity-70 transition-opacity"
        >
          <span>+ Good habit</span>
          <span className="text-ink-muted font-normal text-xs">Build a routine</span>
        </button>
        <button
          onClick={onAddBad}
          className="flex items-center justify-between px-5 py-4 bg-surface-raised
                     rounded-2xl text-sm font-semibold text-ink active:opacity-70 transition-opacity"
        >
          <span>+ Break a habit</span>
          <span className="text-ink-muted font-normal text-xs">Track abstinence</span>
        </button>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <p className="text-xs font-semibold text-ink-secondary uppercase tracking-widest mb-1">About</p>
        <p className="text-sm text-ink-muted leading-relaxed">
          Good habits are logged daily — build a streak by checking them off each day.
        </p>
        <p className="text-sm text-ink-muted leading-relaxed">
          Bad habits track how many days since you last relapsed. The circle counts up.
        </p>
      </div>
    </div>
  )
}
