import { DashboardPage } from "./DashboardPage.js";
import { LoginPage } from "./LoginPage.js";
import { CartPage } from "./CartPage.js";
import { OrdersReviewPage } from "./OrdersReviewPage.js";
import { OrdersHistoryPage } from "./OrdersHistoryPage.js";

export class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.cartPage = new CartPage(page);
    this.ordersReviewPage = new OrdersReviewPage(page);
    this.ordersHistoryPage = new OrdersHistoryPage(page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }

  getCartPage() {
    return this.cartPage;
  }

  getOrdersReviewPage() {
    return this.ordersReviewPage;
  }

  getOrdersHistoryPage() {
    return this.ordersHistoryPage;
  }
}