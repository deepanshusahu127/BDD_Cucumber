import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixture/fixture';
import testdata from "../testdata/login.json";

const { Given, When, Then } = createBdd(test);

Given('user is logged in', async ({ page, appaction }) => {

  await page.goto('https://www.saucedemo.com');

  await appaction.login.username.fill(testdata.validLogin.username);
  await appaction.login.password.fill(testdata.validLogin.password);

  await appaction.login.loginbutton.click();
});



When('user clicks on Add to Cart button of a product', async ({ page,appaction }) => {

  await appaction.addtocart.addToCartBtn.click();
});


Then('cart badge should show one item', async ({ appaction }) => {

  await expect(appaction.addtocart.cartBadge).toHaveText('1');

});