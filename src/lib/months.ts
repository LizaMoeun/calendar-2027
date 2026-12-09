export const YEAR = 2027

export const MONTHS = [
  { key: 'jan', name: 'January', short: 'Jan' },
  { key: 'feb', name: 'February', short: 'Feb' },
  { key: 'mar', name: 'March', short: 'Mar' },
  { key: 'apr', name: 'April', short: 'Apr' },
  { key: 'may', name: 'May', short: 'May' },
  { key: 'jun', name: 'June', short: 'Jun' },
  { key: 'jul', name: 'July', short: 'Jul' },
  { key: 'aug', name: 'August', short: 'Aug' },
  { key: 'sep', name: 'September', short: 'Sep' },
  { key: 'oct', name: 'October', short: 'Oct' },
  { key: 'nov', name: 'November', short: 'Nov' },
  { key: 'dec', name: 'December', short: 'Dec' },
] as const

// The tab to open first: this month during 2027, otherwise January.
export function startMonth(now: Date): number {
  return now.getFullYear() === YEAR ? now.getMonth() : 0
}
