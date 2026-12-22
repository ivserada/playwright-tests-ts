import { test } from "../../fixtures/pages";
import { users } from "../../config/users";

test.describe("ДЗ26: E2E оформление заказа", () => {
  test("standard_user оформляет заказ с двумя товарами и удалением одного из корзины", async ({ loginPage, inventoryPage, cartPage, checkoutPage, checkoutOverviewPage, checkoutCompletePage }) => {
    const backpack = "Sauce Labs Backpack";
    const bikeLight = "Sauce Labs Bike Light";

    await loginPage.open();
    await loginPage.loginWithCredentials(users.standardUser.username, users.standardUser.password);

    await inventoryPage.addProductsToCart([backpack, bikeLight]);
    await inventoryPage.openCart();

    await cartPage.expectItemsInCart([backpack, bikeLight]);

    await cartPage.removeProduct(backpack);
    await cartPage.expectItemsInCart([bikeLight]);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerDetailsAndContinue("Ivan", "Petrov", "12345");

    await checkoutOverviewPage.expectOrderDetails([bikeLight]);
    await checkoutOverviewPage.finishOrder();

    await checkoutCompletePage.expectOrderSuccessMessage("Thank you for your order!");
  });
});
