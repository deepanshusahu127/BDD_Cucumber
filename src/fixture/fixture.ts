import { test as base } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../page/loginpage';
import { AddToCartPage } from '../page/addtocart';


type Fixture = {
  
    appaction: Application;
};

type Application = {
    login:LoginPage,
    addtocart:AddToCartPage
};






export const test = base.extend<Fixture>({
  appaction: async ({ page }, use) => {



    const appaction: Application = {
      login:(new LoginPage(page)),
     addtocart: (new AddToCartPage(page)), 
    };

    await use(appaction);
  },
});
export { expect };