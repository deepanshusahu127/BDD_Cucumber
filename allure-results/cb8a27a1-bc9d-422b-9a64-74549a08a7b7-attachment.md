# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: src\feature\login.feature.spec.js >> Verify Login >> Verify visual user is able to login successfully
- Location: .features-gen\src\feature\login.feature.spec.js:45:7

# Error details

```
Error: Missing step: And I enter visual username
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | // Generated from: src\feature\login.feature
  2  | import { test } from "../../../src/fixture/fixture.ts";
  3  | 
  4  | test.describe('Verify Login', () => {
  5  | 
  6  |   test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
  7  |     await Given('I navigate to SauceDemo website', null, { page }); 
  8  |   });
  9  |   
  10 |   test('Verify user is able to login with valid credentials', async ({ When, Then, And, login }) => { 
  11 |     await And('I enter valid username', null, { login }); 
  12 |     await And('I enter valid password', null, { login }); 
  13 |     await When('I click on the login button', null, { login }); 
  14 |     await Then('user should see homepage', null, { login }); 
  15 |   });
  16 | 
  17 |   test('Verify locked user is not able to login', async ({ When, Then, And, login, page }) => { 
  18 |     await And('I enter locked username', null, { login }); 
  19 |     await And('I enter valid password', null, { login }); 
  20 |     await When('I click on the login button', null, { login }); 
  21 |     await Then('locked user error message should be displayed', null, { page }); 
  22 |   });
  23 | 
  24 |   test('Verify problem user is able to login successfully', async ({ When, Then, And, login }) => { 
  25 |     await And('I enter problem username', null, { login }); 
  26 |     await And('I enter valid password', null, { login }); 
  27 |     await When('I click on the login button', null, { login }); 
  28 |     await Then('user should see homepage', null, { login }); 
  29 |   });
  30 | 
  31 |   test('Verify performance glitch user is able to login successfully', async ({ When, Then, And, login }) => { 
  32 |     await And('I enter performance glitch username', null, { login }); 
  33 |     await And('I enter valid password', null, { login }); 
  34 |     await When('I click on the login button', null, { login }); 
  35 |     await Then('user should see homepage', null, { login }); 
  36 |   });
  37 | 
  38 |   test('Verify error user is able to login successfully', async ({ When, Then, And, login }) => { 
  39 |     await And('I enter error username', null, { login }); 
  40 |     await And('I enter valid password', null, { login }); 
  41 |     await When('I click on the login button', null, { login }); 
  42 |     await Then('user should see homepage', null, { login }); 
  43 |   });
  44 | 
  45 |   test('Verify visual user is able to login successfully', async ({ When, Then, And, login }) => { 
> 46 |     await And('I enter visual username', null, { login }); 
     |           ^ Error: Missing step: And I enter visual username
  47 |     await And('I enter valid password', null, { login }); 
  48 |     await When('I click on the login button', null, { login }); 
  49 |     await Then('user should see homepage', null, { login }); 
  50 |   });
  51 | 
  52 | });
  53 | 
  54 | // == technical section ==
  55 | 
  56 | test.use({
  57 |   $test: [({}, use) => use(test), { scope: 'test', box: true }],
  58 |   $uri: [({}, use) => use('src\\feature\\login.feature'), { scope: 'test', box: true }],
  59 |   $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  60 | });
  61 | 
  62 | const bddFileData = [ // bdd-data-start
  63 |   {"pwTestLine":10,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And I enter valid username","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  64 |   {"pwTestLine":17,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"And I enter locked username","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then locked user error message should be displayed","stepMatchArguments":[]}]},
  65 |   {"pwTestLine":24,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":25,"keywordType":"Context","textWithKeyword":"And I enter problem username","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  66 |   {"pwTestLine":31,"pickleLine":31,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"And I enter performance glitch username","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":34,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  67 |   {"pwTestLine":38,"pickleLine":39,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":41,"keywordType":"Context","textWithKeyword":"And I enter error username","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":42,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  68 |   {"pwTestLine":45,"pickleLine":47,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to SauceDemo website","isBg":true,"stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":49,"keywordType":"Context","textWithKeyword":"And I enter visual username","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":50,"keywordType":"Context","textWithKeyword":"And I enter valid password","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When I click on the login button","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then user should see homepage","stepMatchArguments":[]}]},
  69 | ]; // bdd-data-end
```