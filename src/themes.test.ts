import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { MONTHS } from './lib/months'

const css = readFileSync('src/themes.css', 'utf8')

function vars(block: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}

const base = vars(/:root\s*\{([^}]*)\}/.exec(css)![1])
const themes: Record<string, Record<string, string>> = {}
for (const m of css.matchAll(/\[data-month="(\w+)"\]\s*\{([^}]*)\}/g)) {
  themes[m[1]] = { ...base, ...vars(m[2]) }
}

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('month themes', () => {
  it('defines a theme for every month', () => {
    expect(Object.keys(themes).sort()).toEqual(MONTHS.map((m) => m.key).sort())
  })

  for (const { key } of MONTHS) {
    const t = themes[key]
    const pairs: [string, string, string, number][] = [
      ['text on page', t?.ink, t?.bg, 4.5],
      ['text on cells', t?.ink, t?.paper, 4.5],
      ['text on tabs', t?.ink, t?.card, 4.5],
      ['text on today and active tab', t?.['on-pop'] ?? t?.ink, t?.pop, 4.5],
      ['month title (large text)', t?.heading ?? t?.accent, t?.paper, 3],
    ]
    for (const [name, fg, bg, min] of pairs) {
      it(`${key}: ${name} has contrast of at least ${min}`, () => {
        expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min)
      })
    }
  }
})

describe('sticker-only colors', () => {
  it('are never used as text colors', async () => {
    const { readdirSync } = await import('node:fs')
    const names = 'soft|blush|sky|cerise|warm|thistle|red|green|rose|sticker-pink|sticker-blue'
    const rule = new RegExp(`(^|[^-\\w])color:\\s*var\\(--(${names})[,)]`)
    const files = readdirSync('src', { recursive: true })
      .map(String)
      .filter((f) => /\.(svelte|css)$/.test(f) && !f.endsWith('themes.css'))
    expect(files.length).toBeGreaterThan(0)
    for (const f of files) {
      expect(readFileSync(`src/${f}`, 'utf8'), f).not.toMatch(rule)
    }
  })
})
