import { describe, expect, it } from 'vitest'
import { buildMonthGrid, isToday } from './calendar'
import { MONTHS, startMonth } from './months'

const flat = (w: (number | null)[][]) => w.flat()

describe('month grid', () => {
  it('March 2027 starts on a Monday and fills 5 weeks', () => {
    const weeks = buildMonthGrid(2027, 2)
    expect(weeks).toHaveLength(5)
    expect(weeks[0].slice(0, 2)).toEqual([null, 1])
  })

  it('January 2027 starts on a Friday and needs 6 weeks', () => {
    const weeks = buildMonthGrid(2027, 0)
    expect(weeks).toHaveLength(6)
    expect(weeks[0].indexOf(1)).toBe(5)
  })

  it('every week has 7 cells and every month has all its days', () => {
    const lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    lengths.forEach((n, m) => {
      const weeks = buildMonthGrid(2027, m)
      expect(weeks.every((w) => w.length === 7)).toBe(true)
      expect(flat(weeks).filter((d) => d !== null)).toHaveLength(n)
    })
  })
})

describe('today and start month', () => {
  it('finds today', () => {
    const now = new Date(2027, 2, 14)
    expect(isToday(2027, 2, 14, now)).toBe(true)
    expect(isToday(2027, 2, 15, now)).toBe(false)
  })

  it('opens January before 2027 and the current month during it', () => {
    expect(startMonth(new Date(2026, 11, 8))).toBe(0)
    expect(startMonth(new Date(2027, 6, 1))).toBe(6)
  })

  it('has twelve months', () => {
    expect(MONTHS).toHaveLength(12)
  })
})
