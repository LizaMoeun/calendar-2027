export const STORAGE_KEY = 'calendar2027:v1'
export const MAX_TEXT = 200

export type Task = {
  id: string
  date: string // YYYY-MM-DD, for example 2027-03-14
  text: string
  done: boolean
  remindAt: string | null // stored now, used in phase 2
  createdAt: string // ISO time
}

type Store = Pick<Storage, 'getItem' | 'setItem'>

function isTask(v: unknown): v is Task {
  const t = v as Task
  return (
    !!t &&
    typeof t.id === 'string' &&
    typeof t.date === 'string' &&
    typeof t.text === 'string' &&
    typeof t.done === 'boolean' &&
    (t.remindAt === null || typeof t.remindAt === 'string') &&
    typeof t.createdAt === 'string'
  )
}

export function loadTasks(store: Store = localStorage): Task[] {
  try {
    const raw = store.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data.filter(isTask) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[], store: Store = localStorage): void {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Storage can be full or blocked; the app keeps working in memory.
  }
}

// month is 0 to 11, like Date.
export function dateKey(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  return `${year}-${mm}-${dd}`
}

export function tasksOn(tasks: Task[], date: string): Task[] {
  return tasks.filter((t) => t.date === date)
}

export function dayStatus(tasks: Task[], date: string): { total: number; done: number } {
  const day = tasksOn(tasks, date)
  return { total: day.length, done: day.filter((t) => t.done).length }
}

function newId(): string {
  return globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)
}

function clean(text: string): string {
  return text.trim().slice(0, MAX_TEXT)
}

export function addTask(
  tasks: Task[],
  date: string,
  text: string,
  now: Date = new Date(),
  id: string = newId(),
): Task[] {
  const t = clean(text)
  if (!t) return tasks
  return [...tasks, { id, date, text: t, done: false, remindAt: null, createdAt: now.toISOString() }]
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function renameTask(tasks: Task[], id: string, text: string): Task[] {
  const t = clean(text)
  if (!t) return tasks
  return tasks.map((x) => (x.id === id ? { ...x, text: t } : x))
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id)
}
