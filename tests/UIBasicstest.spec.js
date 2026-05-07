import { test, expect } from '@playwright/test';

test('Browser Context Playwright test', async ({ browser }) =>
 {

  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator('#username');
  const signIn = page.locator("#signInBtn");
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  await userName.fill("rahulshetty");
  await page.locator("[type='password']").fill("learning");
  await signIn.click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText('Incorrect');

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();
  console.log(await page.locator(".card-body a").first.textContent());
  console.log(await page.locator(".card-body a").nth.textContent());


});

test('Page Playwright test', async ({ page }) => {
  await page.goto('https://google.com/');
  console.log(await page.title());
  await expect(page).toHaveTitle('Google');
});

test.only('UI Controls', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName = page.locator('#username');
  const signIn = page.locator("#signInBtn");
  const dropdown= page.locator("select.form-control");
  await dropdown.selectOption("consult");
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();
  console.log(await page.locator(".radiotextsty").last().isChecked());
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();

});

test.only('@Child windows handle', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator('#username');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all(
    [
      context.waitForEvent('page'),
      documentLink.click(),
    ])

const text = await newPage.locator(".red").textContent();
const arrayText = text.split("@");
const domain = arrayText[1].split(" ")[0];
console.log(domain);
await page.locator("#username").fill(domain);
console.log(await page.locator("#username").inputValue());
      

});




