import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixture/fixture';
import testdata from "../testdata/login.json";

const { Given, When, Then } = createBdd(test);
Given('I navigate to SauceDemo website', async ({ page }) => {
    await page.goto(testdata.url);
});

Given('I enter valid username', async ({ appaction }) => {
    await appaction.login.username.fill(
        testdata.validLogin.username
    );
});

Given('I enter valid password', async ({ appaction }) => {
    await appaction.login.password.fill(
        testdata.validLogin.password
    );
});

When('I click on the login button', async ({ appaction }) => {
    await appaction.login.loginbutton.click();
});

Then('user should see homepage', async ({ appaction,page }) => {

await expect(appaction.login.logo).toBeVisible();

});


Given('I enter locked username', async ({appaction}) => {
   await appaction.login.username.fill(
        testdata.lockedUser.username
    );
});
Then('locked user error message should be displayed', async ({ page }) => {

    await expect(page.getByText("Epic sadface: Sorry, this user has been locked out.")).toBeVisible();

});

Given('I enter problem username', async ({  appaction}) => {
await appaction.login.username.fill(testdata.problemUser.username)
});
Then('problem user should see homepage', async ({ appaction}) => {

    await expect(appaction.login.logo).toBeVisible();

});


Given('I enter performance glitch username', async ({appaction}) => {
await appaction.login.username.fill(testdata.performanceGlitchUser.username)
});
Then('performance glitch user should see homepage', async ({ appaction}) => {
    await expect(appaction.login.logo).toBeVisible();

});


Given('I enter error username', async ({appaction}) => {
  await appaction.login.username.fill(testdata.errorUser.username)
});
Then('error user should see homepage', async ({ appaction }) => {

    await expect(appaction.login.logo).toBeVisible();
});

Given('I enter visual username', async ({appaction}) => {
 await appaction.login.username.fill(testdata.visualUser.username)

});
Then('visual user should see homepage', async ({ page }) => {
  await expect(page).toHaveURL(/inventory.html/);
});
