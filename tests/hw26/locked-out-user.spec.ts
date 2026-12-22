import { test } from "../../fixtures/pages";
import { users } from "../../config/users";

test.describe("ДЗ26: Негативный сценарий авторизации", () => {
  test("заблокированный пользователь locked_out_user видит сообщение об ошибке", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(users.lockedOutUser.username, users.lockedOutUser.password);
    await loginPage.expectErrorMessage("Epic sadface: Sorry, this user has been locked out.");
  });
});
