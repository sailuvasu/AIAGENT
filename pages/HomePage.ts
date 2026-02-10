import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private productTitles = '.card-title a';
  private addToCartButtons = '.card-footer button';
  private cartButton = '.nav-link.btn.btn-primary';

  async searchAndAddProduct(productName: string) {
    const products = await this.page.locator(this.productTitles);
    const count = await products.count();
    for (let i = 0; i < count; i++) {
      const name = await products.nth(i).textContent();
      if (name?.includes(productName)) {
        await this.page.locator(this.addToCartButtons).nth(i).click();
        break;
      }
    }
  }

  async goToCart() {
    await this.click(this.cartButton);
  }
}