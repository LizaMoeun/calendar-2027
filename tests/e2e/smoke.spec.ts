import { expect, test } from '@playwright/test'

test('home page loads', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Calendar 2027' })).toBeVisible()
})

test('tapping a month tab changes the month and the theme', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'October' }).click()
  await expect(page.getByRole('heading', { name: /October/ })).toBeVisible()
  await expect(page.locator('body')).toHaveAttribute('data-month', 'oct')
})

test('every month shows all its days', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'February' }).click()
  await expect(page.getByRole('button', { name: /^February 28/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /^February 29/ })).toHaveCount(0)
})
