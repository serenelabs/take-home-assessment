import { test, expect } from '@playwright/test'

test('assets page loads and filter controls exist', async ({ page }) => {
  await page.goto('/assets')
  await expect(page.getByRole('heading', { name: 'Assets' })).toBeVisible()
  await expect(page.getByPlaceholder('Search symbol or name')).toBeVisible()
  await expect(page.getByRole('button', { name: 'All' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Stocks' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Crypto' })).toBeVisible()
})
