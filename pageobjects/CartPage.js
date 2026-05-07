import { expect } from "@playwright/test";

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartProducts = page.locator(".cart li"); // adjust to your cart container
    this.productText = page.locator(".cart .card-body b");
    this.checkoutButton = page.locator("text=Checkout");
  }

  async VerifyProductIsDisplayed(productName) {
    await this.cartProducts.first().waitFor({ state: "visible", timeout: 20000 });
    await expect(this.getProductLocator(productName)).toBeVisible({ timeout: 10000 });
  }

  async Checkout() {
    await this.checkoutButton.click();
  }

  getProductLocator(productName) {
    return this.page.locator(`h3:has-text("${productName}")`);
  }
}