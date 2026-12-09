import { expect, test } from '@playwright/test'

const day = (name: string) => ({ name: new RegExp(`^${name}(,|$)`) })

test('add a task, tick it, and it survives a reload', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', day('January 5')).click()
  await page.getByLabel('Add a task').fill('Buy stickers')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await page.getByRole('checkbox', { name: 'Buy stickers' }).check()

  await page.reload()
  await page.getByRole('button', day('January 5')).click()
  await expect(page.getByRole('checkbox', { name: 'Buy stickers' })).toBeChecked()
})

test('a day with tasks says so, and a finished day shows a check mark', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', day('January 6')).click()
  await page.getByLabel('Add a task').fill('One')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await expect(page.getByRole('button', { name: 'January 6, 1 task, 0 done' })).toBeVisible()
  await page.getByRole('checkbox', { name: 'One' }).check()
  await expect(page.getByRole('button', { name: 'January 6, 1 task, 1 done' })).toBeVisible()
})

test('edit and delete a task', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', day('January 7')).click()
  await page.getByLabel('Add a task').fill('Old name')
  await page.getByRole('button', { name: 'Add', exact: true }).click()

  await page.getByRole('button', { name: 'Edit Old name' }).click()
  await page.getByLabel('Edit task text').fill('New name')
  await page.getByRole('button', { name: 'Save' }).click()
  await expect(page.getByRole('checkbox', { name: 'New name' })).toBeVisible()

  await page.getByRole('button', { name: 'Delete New name' }).click()
  await expect(page.getByRole('checkbox', { name: 'New name' })).toHaveCount(0)
})

test('Escape closes the panel and focus returns to the day', async ({ page }) => {
  await page.goto('/')
  const dayButton = page.getByRole('button', day('January 8'))
  await dayButton.click()
  await expect(page.getByRole('complementary')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('complementary')).toHaveCount(0)
  await expect(dayButton).toBeFocused()
})
