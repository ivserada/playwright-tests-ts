import { type Page, expect } from "@playwright/test";

export class CheckoutOverviewPage {
  constructor(private page: Page) {}

  async expectOrderDetails(productNames: string[]) {
    const orderItems = this.page.locator(
      '[data-test="checkout-summary-container"] [data-test="inventory-item"]',
    );
    await expect(orderItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      const item = orderItems.filter({ has: this.page.getByText(productName, { exact: true }) });
      await expect(item).toHaveCount(1);
    }

    await expect(this.page.locator('[data-test="payment-info-value"]')).toBeVisible();
    await expect(this.page.locator('[data-test="shipping-info-value"]')).toBeVisible();
    await expect(this.page.locator('[data-test="subtotal-label"]')).toContainText(
      /Item total: \$\d+\.\d{2}/,
    );
    await expect(this.page.locator('[data-test="total-label"]')).toContainText(
      /Total: \$\d+\.\d{2}/,
    );
  }

  async finishOrder() {
    await this.page.getByRole("button", { name: "Finish" }).click();
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.page.locator('[data-test="complete-header"]')).toBeVisible();
  }
}
