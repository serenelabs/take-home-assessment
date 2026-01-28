import { test, expect } from '@playwright/test'

test('dashboard loads', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  await expect(page.getByText('Portfolio Summary')).toBeVisible()
  await expect(page.getByText('Top Gainers')).toBeVisible()
  await expect(page.getByText('Recent News')).toBeVisible()
  await expect(page.getByText('Active Alerts')).toBeVisible()
})
