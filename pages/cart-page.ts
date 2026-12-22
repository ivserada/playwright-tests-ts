import { type Page, expect } from "@playwright/test";

export class CartPage {
  constructor(private page: Page) {}

  async expectItemsInCart(productNames: string[]) {
    const cartItems = this.page.locator('[data-test="cart-list"] [data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(productNames.length);

    for (const productName of productNames) {
      const item = cartItems.filter({ has: this.page.getByText(productName, { exact: true }) });
      await expect(item).toHaveCount(1);
    }
  }

  async removeProduct(productName: string) {
    const item = this.page
      .locator('[data-test="cart-list"] [data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await item.getByRole("button", { name: "Remove" }).click();
    await expect(item).toHaveCount(0);
  }

  async proceedToCheckout() {
    await this.page.getByRole("button", { name: "Checkout", exact: true }).click();
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(this.page.getByPlaceholder("First Name")).toBeVisible();
  }
}
