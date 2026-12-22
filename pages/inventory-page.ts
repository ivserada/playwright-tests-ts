import { type Page, expect } from "@playwright/test";

export class InventoryPage {
  constructor(private page: Page) {}

  async addProductsToCart(productNames: string[]) {
    await expect(this.page.locator('[data-test="inventory-list"]')).toBeVisible();

    for (const productName of productNames) {
      const item = this.page
        .locator('[data-test="inventory-item"]')
        .filter({ has: this.page.getByText(productName, { exact: true }) });
      await item.getByRole("button", { name: "Add to cart" }).click();
      await expect(item.getByRole("button", { name: "Remove" })).toBeVisible();
    }

    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      String(productNames.length),
    );
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.page.locator('[data-test="title"]')).toHaveText("Your Cart");
  }
}
