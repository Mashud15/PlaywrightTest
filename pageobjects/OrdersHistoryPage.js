export class OrdersHistoryPage {
  constructor(page) {
    this.page = page;
    this.rows = page.locator("tbody tr");
    this.orderIdDetails = page.locator(".col-text");
  }

  async searchOrderAndSelect(orderId) {
    await this.rows.first().waitFor({ state: "visible", timeout: 10000 });
    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      const rowOrderId = await this.rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
        await this.rows.nth(i).locator("button").first().click();
        break;
      }
    }
  }

  async getOrderId() {
    return await this.orderIdDetails.textContent();
  }
}