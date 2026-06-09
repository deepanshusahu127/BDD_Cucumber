import { Before, After } from "@cucumber/cucumber";
import {test} from "../fixture/fixture"
import testdata from "../testdata/login.json"
import { createBdd } from "playwright-bdd";
 
const { Given, When, Then } = createBdd(test);
 
Before(async function ({} )  {
 
    Given('I go to {string}', async ({page }, url) => {
    await page.goto(url);
});
 
Given('I enter username {string}', async ({appaction}) => {
    await appaction.login.username.fill(testdata.validLogin.username);
});
 
Given('I enter password {string}', async ({appaction}, password) => {
    await appaction.login.password.fill(testdata.validLogin.password)
});
 
When('I click on login button', async ({appaction}) => {
    await appaction.login.loginbutton.click();
});
 
 
});
 
 
After(async function () {
 
    console.log("Scenario is completed");
});