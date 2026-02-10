import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private cartItemLocator = 'h4 a';

  constructor(page: Page) {
    super(page);
  }

  async verifyProductInCart(expectedProductName: string) {
    const cartItem = await this.getText(this.cartItemLocator);
    if (!cartItem?.includes(expectedProductName)) {
      throw new Error(`Expected product ${expectedProductName} not found in cart.`);
    }
  }
}