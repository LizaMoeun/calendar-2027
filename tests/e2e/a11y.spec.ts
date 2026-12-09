import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

for (const month of months) {
  test(`${month} has no accessibility violations`, async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: month }).click()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })
}

test('the open day panel has no accessibility violations in a light and a dark month', async ({ page }) => {
  for (const month of ['December', 'October']) {
    await page.goto('/')
    await page.getByRole('button', { name: month }).click()
    await page.getByRole('button', { name: new RegExp(`^${month} 14`) }).click()
    await page.getByLabel('Add a task').fill('Check contrast')
    await page.getByRole('button', { name: 'Add', exact: true }).click()
    await page.getByRole('checkbox', { name: 'Check contrast' }).check()
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  }
})
