// Weeks start on Sunday, matching the sketch. A null is an empty cell.
export function buildMonthGrid(year: number, month: number): (number | null)[][] {
  const lead = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const weeks: (number | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

export function isToday(year: number, month: number, day: number, now: Date): boolean {
  return now.getFullYear() === year && now.getMonth() === month && now.getDate() === day
}
