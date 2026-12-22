import { type Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto("https://www.saucedemo.com/");
    await expect(this.page.getByRole("textbox", { name: "Username" })).toBeVisible();
  }

  async loginWithCredentials(username: string, password: string) {
    await this.page.getByRole("textbox", { name: "Username" }).fill(username);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.getByRole("button", { name: "Login", exact: true }).click();
    await expect(
      this.page
        .getByRole("button", { name: "Login", exact: true })
        .or(this.page.locator('[data-test="title"]')),
    ).toBeVisible();
  }

  async expectErrorMessage(message: string) {
    await expect(this.page.getByRole("alert")).toHaveText(message);
    await expect(this.page).toHaveURL("https://www.saucedemo.com/");
  }
}
