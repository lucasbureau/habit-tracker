import { useState, useEffect, useRef } from 'react'
import type { HabitType } from '../types'

interface AddHabitModalProps {
  type: HabitType
  open: boolean
  onClose: () => void
  onSubmit: (data: { name: string; description: string }) => Promise<void>
}

const GOOD_PLACEHOLDERS = [
  'Morning workout',
  'Read 30 minutes',
  'Drink 2L of water',
  'Meditate',
  'Cold shower',
  'Journaling',
]

const BAD_PLACEHOLDERS = [
  'Social media scrolling',
  'Smoking',
  'Late night snacking',
  'Skipping workouts',
  'Alcohol',
  'Procrastinating',
]

export function AddHabitModal({ type, open, onClose, onSubmit }: AddHabitModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const placeholders = type === 'good' ? GOOD_PLACEHOLDERS : BAD_PLACEHOLDERS
  const placeholder = placeholders[Math.floor(Math.random() * placeholders.length)]

  useEffect(() => {
    if (open) {
      setName('')
      setDescription('')
      setError('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter a habit name')
      return
    }
    setLoading(true)
    setError('')
    try {
      await onSubmit({ name: trimmed, description: description.trim() })
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-surface-raised rounded-t-3xl
                      border-t border-surface-border animate-slide-up pb-safe">
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-surface-border" />
        </div>

        <div className="px-5 pb-8 pt-4">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-ink">
              {type === 'good' ? 'New good habit' : 'New habit to break'}
            </h2>
            <p className="text-xs text-ink-muted mt-1">
              {type === 'good'
                ? 'Track a positive routine you want to build.'
                : 'Track something you want to stop doing.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-ink-secondary uppercase tracking-wider">
                Habit name
              </label>
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={placeholder}
                maxLength={60}
                className="bg-surface-overlay border border-surface-border rounded-xl px-4 py-3
                           text-ink placeholder:text-ink-muted text-sm
                           focus:outline-none focus:border-ink-muted transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-ink-secondary uppercase tracking-wider">
                Description{' '}
                <span className="normal-case text-ink-muted font-normal">(optional)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Why does this matter to you?"
                maxLength={200}
                rows={3}
                className="bg-surface-overlay border border-surface-border rounded-xl px-4 py-3
                           text-ink placeholder:text-ink-muted text-sm resize-none
                           focus:outline-none focus:border-ink-muted transition-colors"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl text-sm font-medium text-ink-muted
                           border border-surface-border hover:border-ink-muted transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !name.trim()}
                className="flex-1 py-3 rounded-xl text-sm font-medium bg-ink text-surface
                           disabled:opacity-40 transition-opacity active:scale-[0.98]"
              >
                {loading ? 'Adding...' : 'Add habit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
