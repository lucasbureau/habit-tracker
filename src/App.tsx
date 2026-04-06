import { useState } from 'react'
import { Header } from './components/Header'
import { HabitRow } from './components/HabitRow'
import { StatsCards } from './components/StatsCards'
import { StatsScreen } from './components/StatsScreen'
import { SetupScreen } from './components/SetupScreen'
import { BottomNav } from './components/BottomNav'
import { AddHabitModal } from './components/AddHabitModal'
import { EmptyState } from './components/EmptyState'
import { useHabits } from './hooks/useHabits'
import type { HabitType } from './types'

type NavTab = 'habits' | 'stats' | 'setup'

export default function App() {
  const [navTab, setNavTab] = useState<NavTab>('habits')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState<HabitType>('good')

  const { goodHabits, badHabits, loading, error, addHabit, logHabit, deleteHabit } = useHabits()

  function openAdd(type: HabitType) {
    setModalType(type)
    setModalOpen(true)
    setNavTab('habits')
  }

  const allHabits = [...goodHabits, ...badHabits]

  return (
    <div className="min-h-dvh bg-white text-ink flex flex-col max-w-md mx-auto relative">
      {navTab === 'habits' && (
        <Header
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      )}

      <main className="flex-1 overflow-y-auto pb-28">
        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20 animate-fade-in">
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-ink-muted animate-pulse"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="mx-6 mt-6 p-4 rounded-2xl bg-surface-raised border border-surface-border">
            <p className="text-sm font-semibold text-ink mb-1">Connection error</p>
            <p className="text-xs text-ink-muted leading-relaxed">{error}</p>
          </div>
        )}

        {/* Habits tab */}
        {!loading && !error && navTab === 'habits' && (
          <>
            {allHabits.length === 0 ? (
              <EmptyState type="good" onAdd={() => openAdd('good')} />
            ) : (
              <div className="pt-2">
                {/* Good habits */}
                {goodHabits.length > 0 && (
                  <div>
                    <p className="px-6 pt-4 pb-2 text-xs font-semibold text-ink-muted uppercase tracking-widest">
                      Build
                    </p>
                    {goodHabits.map((habit) => (
                      <HabitRow
                        key={habit.id}
                        habit={habit}
                        onLog={logHabit}
                        onDelete={deleteHabit}
                      />
                    ))}
                  </div>
                )}

                {/* Bad habits */}
                {badHabits.length > 0 && (
                  <div>
                    <p className="px-6 pt-5 pb-2 text-xs font-semibold text-ink-muted uppercase tracking-widest">
                      Break
                    </p>
                    {badHabits.map((habit) => (
                      <HabitRow
                        key={habit.id}
                        habit={habit}
                        onLog={logHabit}
                        onDelete={deleteHabit}
                      />
                    ))}
                  </div>
                )}

                {/* Stats cards */}
                <StatsCards habits={allHabits} />
              </div>
            )}
          </>
        )}

        {/* Stats tab */}
        {!loading && !error && navTab === 'stats' && (
          <StatsScreen habits={allHabits} />
        )}

        {/* Setup tab */}
        {!loading && !error && navTab === 'setup' && (
          <SetupScreen onAddGood={() => openAdd('good')} onAddBad={() => openAdd('bad')} />
        )}
      </main>

      {/* FAB — only on habits tab */}
      {navTab === 'habits' && (
        <button
          onClick={() => openAdd('good')}
          className="fixed bottom-24 right-6 z-30 w-14 h-14 rounded-full bg-ink text-white
                     flex items-center justify-center text-2xl font-light shadow-lg
                     active:scale-95 transition-transform"
          aria-label="Add habit"
        >
          +
        </button>
      )}

      <BottomNav active={navTab} onChange={setNavTab} />

      <AddHabitModal
        type={modalType}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={async (data) => { await addHabit({ ...data, type: modalType }) }}
      />
    </div>
  )
}
