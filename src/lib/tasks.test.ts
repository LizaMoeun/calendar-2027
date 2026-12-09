import { describe, expect, it } from 'vitest'
import {
  addTask,
  dateKey,
  dayStatus,
  loadTasks,
  removeTask,
  renameTask,
  saveTasks,
  STORAGE_KEY,
  tasksOn,
  toggleTask,
  type Task,
} from './tasks'

function fakeStore(initial?: string) {
  const data = new Map<string, string>()
  if (initial !== undefined) data.set(STORAGE_KEY, initial)
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  }
}

const now = new Date('2026-12-08T00:00:00.000Z')
const day = '2027-03-14'

describe('task storage', () => {
  const task: Task = { id: 't1', date: day, text: 'Hand in report', done: false, remindAt: null, createdAt: now.toISOString() }

  it('starts empty', () => {
    expect(loadTasks(fakeStore())).toEqual([])
  })

  it('keeps tasks after a reload', () => {
    const store = fakeStore()
    saveTasks([task], store)
    expect(loadTasks(store)).toEqual([task])
  })

  it('ignores broken saved data', () => {
    expect(loadTasks(fakeStore('{not json'))).toEqual([])
  })

  it('drops entries with the wrong shape and keeps good ones', () => {
    const raw = JSON.stringify([task, { id: 5 }, null, 'x'])
    expect(loadTasks(fakeStore(raw))).toEqual([task])
  })
})

describe('task actions', () => {
  it('builds date keys with zero padding', () => {
    expect(dateKey(2027, 0, 5)).toBe('2027-01-05')
    expect(dateKey(2027, 11, 31)).toBe('2027-12-31')
  })

  it('adds a trimmed task with a stored reminder slot', () => {
    const tasks = addTask([], day, '  Buy gift  ', now, 'a')
    expect(tasks).toEqual([
      { id: 'a', date: day, text: 'Buy gift', done: false, remindAt: null, createdAt: now.toISOString() },
    ])
  })

  it('ignores empty text and cuts very long text', () => {
    expect(addTask([], day, '   ', now, 'a')).toEqual([])
    expect(addTask([], day, 'x'.repeat(500), now, 'a')[0].text).toHaveLength(200)
  })

  it('ticks and unticks a task', () => {
    const once = toggleTask(addTask([], day, 'A', now, 'a'), 'a')
    expect(once[0].done).toBe(true)
    expect(toggleTask(once, 'a')[0].done).toBe(false)
  })

  it('renames, but not to empty text', () => {
    const tasks = addTask([], day, 'A', now, 'a')
    expect(renameTask(tasks, 'a', 'B')[0].text).toBe('B')
    expect(renameTask(tasks, 'a', '  ')[0].text).toBe('A')
  })

  it('removes only the chosen task', () => {
    const tasks = addTask(addTask([], day, 'A', now, 'a'), day, 'B', now, 'b')
    expect(removeTask(tasks, 'a').map((t) => t.id)).toEqual(['b'])
  })

  it('counts tasks and done tasks for one day', () => {
    let tasks = addTask([], day, 'A', now, 'a')
    tasks = addTask(tasks, day, 'B', now, 'b')
    tasks = addTask(tasks, '2027-03-15', 'C', now, 'c')
    tasks = toggleTask(tasks, 'a')
    expect(tasksOn(tasks, day)).toHaveLength(2)
    expect(dayStatus(tasks, day)).toEqual({ total: 2, done: 1 })
    expect(dayStatus(tasks, '2027-04-01')).toEqual({ total: 0, done: 0 })
  })
})
