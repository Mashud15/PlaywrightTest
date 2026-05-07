

import { test, expect } from '@playwright/test';

test('@Webst Client App Login', async ({ page }) => {
  const productName = 'ZARA COAT 3';
  const email = "mashud2304@gmail.com";

  await page.goto("https://rahulshettyacademy.com/client");

  await page.getByPlaceholder("email@example.com").fill(email);
  await page.getByPlaceholder("enter your passsword").fill("Mashu@9975");
  await page.getByRole('button', { name: "Login" }).click();

  // Locate the correct product card
  const productCard = page.locator('.card-body').filter({ hasText: productName });
  await productCard.waitFor();

  // Click "Add To Cart" inside that card
  await productCard.getByRole('button', { name: 'Add To Cart' }).click();

  // Open cart
  await page.getByRole('listitem').getByRole('button', { name: 'Cart' }).click();

  // Validate product in cart
  await expect(page.getByText(productName)).toBeVisible();

  // Checkout
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Select country
  await page.getByPlaceholder("Select Country").fill("ind");
  await page.getByRole('button', { name: 'India' }).nth(1).click();

  // Place order
  await page.getByText("PLACE ORDER").click();

  // Final validation
  await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});