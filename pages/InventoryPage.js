const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
  }

  /**
   * Add an item to the cart by its product slug (e.g., 'sauce-labs-backpack').
   * @param {string} itemSlug
   */
  async addItemToCart(itemSlug) {
    await this.page.locator(`[data-test="add-to-cart-${itemSlug}"]`).click();
  }

  /**
   * Sort products using the dropdown value ('az', 'za', 'lohi', 'hilo').
   * @param {'az'|'za'|'lohi'|'hilo'} sortOption
   */
  async sortBy(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  /**
   * Return all displayed item prices as numbers.
   * @returns {Promise<number[]>}
   */
  async getItemPrices() {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
