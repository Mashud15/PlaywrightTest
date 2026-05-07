import { test, expect } from "@playwright/test";
import { POManager } from "../pageobjects/POManager.js";

// test.describe.configure({mode:'parallel'});----------to run all the cases parallelly
// test.describe.configure({mode:'serial'});----------to run them in serial mode
test("Full E2E Order Flow", async ({ page }) => {
  const poManager = new POManager(page);

  const productName = "ZARA COAT 3";
  const username = "mashud2304@gmail.com";
  const password = "Mashu@9975";

  // Login
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);

  // Dashboard - add product to cart
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(productName);
  await dashboardPage.navigateToCart();

  // Cart - verify product & checkout
  const cartPage = poManager.getCartPage();
  await cartPage.VerifyProductIsDisplayed(productName);
  await cartPage.Checkout();

  // Orders Review - select country & submit
  const ordersReviewPage = poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  await ordersReviewPage.verifyEmail(username);
  const orderId = await ordersReviewPage.submitAndGetOrderId();
  console.log("Order ID:", orderId);
  await ordersReviewPage.verifyOrderConfirmation();

  // Navigate to Orders History
  await dashboardPage.navigateToOrders();
  const ordersHistoryPage = poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(orderId);

  // Verify order
  const displayedOrderId = await ordersHistoryPage.getOrderId();
  expect(orderId.includes(displayedOrderId)).toBeTruthy();
});