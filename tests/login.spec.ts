import { test, expect } from '@playwright/test';

function getPassword(): string {
  const password = process.env.LOGIN_PASSWORD;
  if (!password) {
    throw new Error('Set the LOGIN_PASSWORD environment variable before running login tests.');
  }
  return password;
}

test('logs in with valid credentials and opens the shop', async ({ page }) => {
  const password = getPassword();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/\/angularpractice\/shop$/);
  await expect(page).toHaveTitle('ProtoCommerce');
  await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();
});

test('purchases an iPhone X for delivery to Chicago', { tag: '@iphone-x-chicago' }, async ({ page }) => {
  const password = getPassword();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();

  const product = page.locator('app-card').filter({
    has: page.getByRole('link', { name: 'iphone X', exact: true }),
  });
  await product.getByRole('button', { name: 'Add' }).click();

  const toggleNavigation = page.getByRole('button', { name: 'Toggle navigation' });
  if (await toggleNavigation.isVisible()) {
    await toggleNavigation.click();
  }
  await page.getByText('Checkout ( 1 )').click();
  await expect(page.getByRole('row').filter({ hasText: 'iphone X' })).toBeVisible();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await page.getByRole('textbox', { name: 'Please choose your delivery location' }).fill('Chicago, IL');
  // Click the label outside its terms link to avoid opening the modal.
  await page.getByText('I agree with the term & Conditions').click({ position: { x: 5, y: 5 } });
  await expect(page.getByRole('checkbox', { name: 'I agree with the term & Conditions' })).toBeChecked();
  await page.getByRole('button', { name: 'Purchase' }).click();
  await expect(page.getByText('Success!', { exact: true })).toBeVisible();
  await expect(page.getByText('Thank you! Your order will be delivered in next few weeks')).toBeVisible();
});
