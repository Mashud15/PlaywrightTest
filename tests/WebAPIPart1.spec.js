import { test, expect, request } from '@playwright/test';
import { text } from 'node:stream/consumers';
const loginPayload  = {userEmail: "mashud2304@gmail.com", userPassword: "Mashu@9975"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6262e990e26b7e1a10e89bfa"}]};

let response;
test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
})

test('@API Place the order', async ({ page }) =>
{
    await page.addInitScript(value => {
        window.localStorage.setItem("token", value);
    }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(response.orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    
    const orderIdDetails = await page.locator(".col-text").nth(1).textContent();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

})
