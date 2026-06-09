import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
 readonly loginbutton: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginbutton = page.getByRole('button', { name: /login/i });
    this.logo = page.locator('.app_logo');
    
    
  }
}