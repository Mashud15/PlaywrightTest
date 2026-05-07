import { expect } from "@playwright/test";

export class OrdersReviewPage {
  constructor(page) {
    this.page = page;
    this.country = page.locator("input[placeholder*='Country']");
    this.emailId = page.locator(".user__name [type='text']").first();
    this.submit = page.locator(".action__submit");
    this.orderConfirmationText = page.locator(".hero-primary");
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
  }

  async searchCountryAndSelect(countryCode, countryName) {
    await expect(this.country).toBeVisible({ timeout: 20000 });
    await this.country.type(countryCode, { delay: 100 });

    // Get all buttons in dropdown
    const buttons = this.page.locator("button.ta-item");
    await expect(buttons.first()).toBeVisible({ timeout: 10000 });

    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const text = (await buttons.nth(i).innerText()).trim();
      if (text.endsWith(countryName)) {
        await buttons.nth(i).click();
        break;
      }
    }
  }

  async verifyEmail(username) {
    await expect(this.emailId).toHaveText(username, { timeout: 5000 });
  }

  async submitAndGetOrderId() {
    await this.submit.click();
    await expect(this.orderConfirmationText).toBeVisible({ timeout: 10000 });
    return (await this.orderId.textContent()).trim();
  }

  async verifyOrderConfirmation(expectedText = "Thankyou for the order.") {
    await expect(this.orderConfirmationText).toHaveText(expectedText, { timeout: 5000 });
  }
}