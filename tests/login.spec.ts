import { test, expect } from '@playwright/test';

test('logs in with valid credentials and opens the shop', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Learning@830$3mK2');
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/\/angularpractice\/shop$/);
  await expect(page).toHaveTitle('ProtoCommerce');
  await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
});
