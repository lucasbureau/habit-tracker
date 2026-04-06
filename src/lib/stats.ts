import { differenceInCalendarDays, parseISO, startOfDay, format } from 'date-fns'
import type { HabitEntry, HabitWithStats, Habit } from '../types'

/** Days since the most recent entry (or since habit creation if no entries) */
export function daysSinceLastEntry(entries: HabitEntry[], createdAt: string): number {
  if (entries.length === 0) {
    return differenceInCalendarDays(new Date(), parseISO(createdAt))
  }
  const sorted = [...entries].sort(
    (a, b) => parseISO(b.logged_at).getTime() - parseISO(a.logged_at).getTime()
  )
  return differenceInCalendarDays(new Date(), parseISO(sorted[0].logged_at))
}

/** Current consecutive-day streak for a GOOD habit */
export function calculateGoodStreak(entries: HabitEntry[]): number {
  if (entries.length === 0) return 0

  const uniqueDays = Array.from(
    new Set(entries.map((e) => format(parseISO(e.logged_at), 'yyyy-MM-dd')))
  ).sort((a, b) => b.localeCompare(a)) // newest first

  const today = format(startOfDay(new Date()), 'yyyy-MM-dd')
  const yesterday = format(
    new Date(new Date().setDate(new Date().getDate() - 1)),
    'yyyy-MM-dd'
  )

  if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) return 0

  let streak = 0
  let expected = uniqueDays[0] === today ? today : yesterday

  for (const day of uniqueDays) {
    if (day === expected) {
      streak++
      const d = parseISO(expected)
      d.setDate(d.getDate() - 1)
      expected = format(d, 'yyyy-MM-dd')
    } else {
      break
    }
  }
  return streak
}

/** Longest ever streak for a GOOD habit */
export function calculateLongestStreak(entries: HabitEntry[]): number {
  if (entries.length === 0) return 0

  const uniqueDays = Array.from(
    new Set(entries.map((e) => format(parseISO(e.logged_at), 'yyyy-MM-dd')))
  ).sort() // oldest first

  let longest = 1
  let current = 1

  for (let i = 1; i < uniqueDays.length; i++) {
    const prev = parseISO(uniqueDays[i - 1])
    const curr = parseISO(uniqueDays[i])
    if (differenceInCalendarDays(curr, prev) === 1) {
      current++
      if (current > longest) longest = current
    } else {
      current = 1
    }
  }
  return longest
}

/** Longest abstinence streak for a BAD habit (days between relapses) */
export function calculateAbstinenceStreak(entries: HabitEntry[], createdAt: string): number {
  if (entries.length === 0) {
    return differenceInCalendarDays(new Date(), parseISO(createdAt))
  }

  const dates = entries
    .map((e) => parseISO(e.logged_at))
    .sort((a, b) => a.getTime() - b.getTime())

  // gaps: from createdAt to first relapse, between relapses, and from last relapse to now
  const allPoints = [parseISO(createdAt), ...dates, new Date()]
  let longest = 0
  for (let i = 1; i < allPoints.length; i++) {
    const gap = differenceInCalendarDays(allPoints[i], allPoints[i - 1])
    if (gap > longest) longest = gap
  }
  return longest
}

export function buildHabitWithStats(habit: Habit, entries: HabitEntry[]): HabitWithStats {
  const sortedEntries = [...entries].sort(
    (a, b) => parseISO(b.logged_at).getTime() - parseISO(a.logged_at).getTime()
  )

  const today = format(startOfDay(new Date()), 'yyyy-MM-dd')
  const completedToday = entries.some(
    (e) => format(parseISO(e.logged_at), 'yyyy-MM-dd') === today
  )

  if (habit.type === 'good') {
    return {
      ...habit,
      entries: sortedEntries,
      currentStreak: calculateGoodStreak(entries),
      longestStreak: calculateLongestStreak(entries),
      totalCount: entries.length,
      lastEntryDate: sortedEntries[0]?.logged_at ?? null,
      daysSince: daysSinceLastEntry(entries, habit.created_at),
      completedToday,
    }
  } else {
    return {
      ...habit,
      entries: sortedEntries,
      currentStreak: daysSinceLastEntry(entries, habit.created_at),
      longestStreak: calculateAbstinenceStreak(entries, habit.created_at),
      totalCount: entries.length,
      lastEntryDate: sortedEntries[0]?.logged_at ?? null,
      daysSince: daysSinceLastEntry(entries, habit.created_at),
      completedToday: false,
    }
  }
}
