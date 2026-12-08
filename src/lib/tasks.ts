export const STORAGE_KEY = 'calendar2027:v1'

export type Task = {
  id: string
  date: string // YYYY-MM-DD, for example 2027-03-14
  text: string
  done: boolean
  remindAt: string | null // stored now, used in phase 2
  createdAt: string // ISO time
}

type Store = Pick<Storage, 'getItem' | 'setItem'>

export function loadTasks(store: Store = localStorage): Task[] {
  try {
    const raw = store.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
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
