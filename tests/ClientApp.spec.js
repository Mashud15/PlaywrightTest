import { test, expect } from '@playwright/test';
import { text } from 'node:stream/consumers';

test('Browser Context Playwright test', async ({ page }) =>
 {
  const productName = 'ZARA COAT 3';
  const email = "mashud2304@gmail.com";
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill("Mashu@9975");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const title = await page.locator(".card-body b").allTextContents();
  console.log(title);
  const count = await products.count();
  for(let i =0; i < count; ++i)
  {
if(await products.nth(i).locator("b").textContent() === productName)
{
  //add to cart
  await products.nth(i).locator("text= Add To Cart").click();
}
  }
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const bool = await page.locator("h3:has-text('Zara Coat 3')").isVisible();
expect(bool).toBeTruthy();

await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay: 150});

const dropdown = page.locator(".ta-results");
await dropdown.waitFor();
const optionsCount = await dropdown.locator("button").count();
for(let i=0; i<optionsCount; ++i)
{
  await dropdown.locator("button").nth(i).textContent();
  if(text === " India")
  {
    await dropdown.locator("button").nth(i).click();
    break;
  }
}
expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit").click();
expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderid = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderid);



});
