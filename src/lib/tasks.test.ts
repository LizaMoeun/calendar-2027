import { describe, expect, it } from 'vitest'
import { loadTasks, saveTasks, STORAGE_KEY, type Task } from './tasks'

function fakeStore(initial?: string) {
  const data = new Map<string, string>()
  if (initial !== undefined) data.set(STORAGE_KEY, initial)
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  }
}

const task: Task = {
  id: 't1',
  date: '2027-03-14',
  text: 'Hand in report',
  done: false,
  remindAt: null,
  createdAt: '2026-12-08T00:00:00.000Z',
}

describe('task storage', () => {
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
})
