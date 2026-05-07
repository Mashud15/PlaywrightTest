import { test, expect, request } from '@playwright/test';
const {APIUtils} = require('../utils/APIUtils');
const loginPayload  = {userEmail: "mashud2304@gmail.com", userPassword: "Mashu@9975"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6262e990e26b7e1a10e89bfa"}]};
const fakePayLoadOrders = {data: [], message: "No Orders"};

let response;
test.beforeAll(async() => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})

// create order is success
test('@SP Place the order', async({page}) => {
    page.addInitScript(value =>{

        window.localStorage.setItem('token', value);
        },  response.token);

        await page.goto("https://rahulshettyacademy.com/client");

        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                response,
                body,
        });
        });

        await page.locator("button[routerlink*='myorders']").click();
        await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");

        console.log(await page.locator(".mt-4").textContent());
    });


