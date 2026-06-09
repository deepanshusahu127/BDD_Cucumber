// Generated from: src\feature\Addtocart.feature
import { test } from "../../../src/fixture/fixture.ts";

test.describe('Add To Cart', () => {

  test('User adds product to cart', async ({ Given, When, And, appaction, page }) => { 
    await Given('user is logged in', null, { appaction, page }); 
    await When('user clicks on Add to Cart button of a product', null, { appaction, page }); 
    await And('cart badge should show one item', null, { appaction }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\feature\\Addtocart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is logged in","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user clicks on Add to Cart button of a product","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And cart badge should show one item","stepMatchArguments":[]}]},
]; // bdd-data-end