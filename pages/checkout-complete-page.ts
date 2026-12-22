import { type Page, expect } from "@playwright/test";

export class CheckoutCompletePage {
  constructor(private page: Page) {}

  async expectOrderSuccessMessage(message: string) {
    await expect(this.page.locator('[data-test="complete-header"]')).toHaveText(message);
    await expect(this.page.locator('[data-test="complete-text"]')).toBeVisible();
  }
}
