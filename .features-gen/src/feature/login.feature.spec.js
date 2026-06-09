// Generated from: src\feature\login.feature
import { test } from "../../../src/fixture/fixture.ts";

test.describe('Verify Login', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('I navigate to SauceDemo website', null, { page }); 
  });
  
  test('Verify user is able to login with valid credentials', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter valid username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('user should see homepage', null, { appaction, page }); 
  });

  test('Verify locked user is not able to login', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter locked username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('locked user error message should be displayed', null, { page }); 
  });

  test('Verify problem user is able to login successfully', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter problem username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('user should see homepage', null, { appaction, page }); 
  });

  test('Verify performance glitch user is able to login successfully', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter performance glitch username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('user should see homepage', null, { appaction, page }); 
  });

  test('Verify error user is able to login successfully', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter error username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('user should see homepage', null, { appaction, page }); 
  });

  test('Verify visual user is able to login successfully', async ({ When, Then, And, appaction, page }) => { 
    await And('I enter visual username', null, { appaction }); 
    await And('I enter valid password', null, { appaction }); 
    await When('I click on the login button', null, { appaction }); 
    await Then('user should see homepage', null, { appaction, page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\feature\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And I enter valid username","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I enter locked username","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then locked user error message should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":24,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"And I enter problem username","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  {"pwTestLine":31,"pickleLine":32,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":34,"keywordType":"Context","textWithKeyword":"And I enter performance glitch username","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  {"pwTestLine":38,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":42,"keywordType":"Context","textWithKeyword":"And I enter error username","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":43,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":44,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":45,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  {"pwTestLine":45,"pickleLine":48,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":50,"keywordType":"Context","textWithKeyword":"And I enter visual username","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
]; // bdd-data-end