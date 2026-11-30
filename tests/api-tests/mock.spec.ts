import { test, expect } from "@playwright/test";

const MOCKED_FRUITS = ["Apple", "Banana", "Cherry", "Mango"];

test("mocked fruits are rendered on the api-mocking demo page", async ({
  page,
}) => {
  await page.route("**/api/v1/fruits", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(
        MOCKED_FRUITS.map((name, index) => ({ id: index + 1, name }))
      ),
    })
  );

  await page.goto("https://demo.playwright.dev/api-mocking/");

  const items = page.locator("li");
  await expect(items).toHaveCount(MOCKED_FRUITS.length);
  for (let i = 0; i < MOCKED_FRUITS.length; i++) {
    await expect(items.nth(i)).toHaveText(MOCKED_FRUITS[i]);
  }
});
