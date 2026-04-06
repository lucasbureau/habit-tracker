import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { buildHabitWithStats } from '../lib/stats'
import type { Habit, HabitEntry, HabitWithStats, HabitType } from '../types'

export function useHabits() {
  const [habits, setHabits] = useState<HabitWithStats[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchHabits = useCallback(async () => {
    try {
      setError(null)

      const [{ data: habitsData, error: habitsError }, { data: entriesData, error: entriesError }] =
        await Promise.all([
          supabase.from('habits').select('*').order('created_at', { ascending: true }),
          supabase.from('habit_entries').select('*').order('logged_at', { ascending: false }),
        ])

      if (habitsError) throw habitsError
      if (entriesError) throw entriesError

      const habitsWithStats = (habitsData as Habit[]).map((habit) => {
        const entries = (entriesData as HabitEntry[]).filter((e) => e.habit_id === habit.id)
        return buildHabitWithStats(habit, entries)
      })

      setHabits(habitsWithStats)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load habits')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchHabits()

    // Real-time subscription
    const channel = supabase
      .channel('habit-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'habits' }, fetchHabits)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'habit_entries' }, fetchHabits)
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchHabits])

  const addHabit = useCallback(
    async (data: { name: string; description: string; type: HabitType }) => {
      const { error } = await supabase.from('habits').insert({
        name: data.name,
        description: data.description || null,
        type: data.type,
      })
      if (error) throw error
      await fetchHabits()
    },
    [fetchHabits]
  )

  const logHabit = useCallback(
    async (habitId: string) => {
      const { error } = await supabase.from('habit_entries').insert({
        habit_id: habitId,
        logged_at: new Date().toISOString(),
      })
      if (error) throw error
      // Optimistic local update
      setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== habitId) return h
          const newEntry: HabitEntry = {
            id: crypto.randomUUID(),
            habit_id: habitId,
            logged_at: new Date().toISOString(),
            note: null,
          }
          return buildHabitWithStats(h, [newEntry, ...h.entries])
        })
      )
    },
    []
  )

  const deleteHabit = useCallback(
    async (habitId: string) => {
      const { error } = await supabase.from('habits').delete().eq('id', habitId)
      if (error) throw error
      setHabits((prev) => prev.filter((h) => h.id !== habitId))
    },
    []
  )

  const goodHabits = habits.filter((h) => h.type === 'good')
  const badHabits = habits.filter((h) => h.type === 'bad')

  return {
    habits,
    goodHabits,
    badHabits,
    loading,
    error,
    addHabit,
    logHabit,
    deleteHabit,
    refetch: fetchHabits,
  }
}
