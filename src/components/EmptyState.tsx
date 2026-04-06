interface EmptyStateProps {
  type: 'good' | 'bad'
  onAdd: () => void
}

export function EmptyState({ type, onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-8 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-full border-2 border-surface-border flex items-center
                      justify-center mb-5">
        <span className="text-2xl text-ink-faint">
          {type === 'good' ? '◎' : '⊘'}
        </span>
      </div>
      <p className="text-ink-secondary font-medium mb-1">
        {type === 'good' ? 'No good habits yet' : 'No habits to break yet'}
      </p>
      <p className="text-ink-muted text-sm mb-6 leading-relaxed max-w-48">
        {type === 'good'
          ? 'Start building a positive routine.'
          : 'Track something you want to stop doing.'}
      </p>
      <button
        onClick={onAdd}
        className="px-5 py-2.5 rounded-xl border border-surface-border text-sm font-medium
                   text-ink-secondary hover:text-ink hover:border-ink-muted transition-colors"
      >
        Add your first habit
      </button>
    </div>
  )
}
