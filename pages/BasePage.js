/**
 * BasePage encapsulates common browser actions shared across all page objects.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a relative or absolute URL.
   * @param {string} path
   */
  async navigate(path = '/') {
    await this.page.goto(path);
  }

  /**
   * Get the current page title.
   * @returns {Promise<string>}
   */
  async getTitle() {
    return this.page.title();
  }
}

module.exports = { BasePage };
