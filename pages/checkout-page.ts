import { type Page, expect } from "@playwright/test";

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillCustomerDetailsAndContinue(firstName: string, lastName: string, postalCode: string) {
    const firstNameInput = this.page.getByPlaceholder("First Name");
    const lastNameInput = this.page.getByPlaceholder("Last Name");
    const postalCodeInput = this.page.getByPlaceholder("Zip/Postal Code");

    await firstNameInput.fill(firstName);
    await lastNameInput.fill(lastName);
    await postalCodeInput.fill(postalCode);

    await expect(firstNameInput).toHaveValue(firstName);
    await expect(lastNameInput).toHaveValue(lastName);
    await expect(postalCodeInput).toHaveValue(postalCode);

    await this.page.getByRole("button", { name: "Continue" }).click();
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.page.locator('[data-test="title"]')).toHaveText("Checkout: Overview");
  }
}
