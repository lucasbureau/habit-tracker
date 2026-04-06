import { useState } from 'react'
import { Header } from './components/Header'
import { GoodHabits } from './components/GoodHabits'
import { BadHabits } from './components/BadHabits'
import { AddHabitModal } from './components/AddHabitModal'
import { useHabits } from './hooks/useHabits'

type Tab = 'good' | 'bad'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('good')
  const [modalOpen, setModalOpen] = useState(false)
  const { goodHabits, badHabits, loading, error, addHabit, logHabit, deleteHabit } = useHabits()

  async function handleAddHabit(data: { name: string; description: string }) {
    await addHabit({ ...data, type: activeTab })
  }

  return (
    <div className="min-h-dvh bg-surface text-ink flex flex-col max-w-md mx-auto">
      <Header
        onAddGood={() => { setActiveTab('good'); setModalOpen(true) }}
        onAddBad={() => { setActiveTab('bad'); setModalOpen(true) }}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="flex-1 overflow-y-auto pb-8">
        {loading && (
          <div className="flex items-center justify-center py-20 animate-fade-in">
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

        {error && !loading && (
          <div className="mx-4 mt-6 p-4 rounded-xl bg-surface-raised border border-red-900/40">
            <p className="text-red-400 text-sm font-medium mb-1">Connection error</p>
            <p className="text-ink-muted text-xs leading-relaxed">{error}</p>
            <p className="text-ink-muted text-xs mt-2">
              Make sure your <code className="text-ink-secondary">.env</code> file has
              the correct Supabase credentials.
            </p>
          </div>
        )}

        {!loading && !error && (
          <>
            {activeTab === 'good' ? (
              <GoodHabits
                habits={goodHabits}
                onLog={logHabit}
                onDelete={deleteHabit}
                onAdd={() => setModalOpen(true)}
              />
            ) : (
              <BadHabits
                habits={badHabits}
                onLog={logHabit}
                onDelete={deleteHabit}
                onAdd={() => setModalOpen(true)}
              />
            )}
          </>
        )}
      </main>

      <AddHabitModal
        type={activeTab}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddHabit}
      />
    </div>
  )
}
