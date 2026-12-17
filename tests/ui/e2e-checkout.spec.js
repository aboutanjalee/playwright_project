const { test, expect } = require('../../fixtures/testFixtures');
const { users, checkoutCustomer, products } = require('../../test-data/testData');

test.describe('E-Commerce Checkout Flow @ui', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should sort products by price low to high @regression', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('should complete end-to-end checkout flow @smoke', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addItemToCart(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(
      checkoutCustomer.firstName,
      checkoutCustomer.lastName,
      checkoutCustomer.postalCode
    );
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText(
      'Thank you for your order!'
    );
  });
});
