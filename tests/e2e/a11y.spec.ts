import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Later: loop over data-month values jan to dec to check all 12 themes.
test('home page has no accessibility violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})
