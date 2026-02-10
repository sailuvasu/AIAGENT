import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private usernameField = '#username';
  private passwordField = '#password';
  private signInButton = '#signInBtn';

  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.navigateTo('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameField, username);
    await this.fill(this.passwordField, password);
    await this.click(this.signInButton);
    await this.page.waitForNavigation();
  }
}