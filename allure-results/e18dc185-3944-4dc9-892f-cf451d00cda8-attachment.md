# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: src\feature\Addtocart.feature.spec.js >> Add To Cart >> User adds product to cart
- Location: .features-gen\src\feature\Addtocart.feature.spec.js:6:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'addtocart')
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - generic:
            - generic [ref=e7]:
              - button "Open Menu" [ref=e8] [cursor=pointer]
              - img "Open Menu" [ref=e9]
            - generic [ref=e10]:
              - navigation [ref=e12]:
                - link [ref=e13] [cursor=pointer]:
                  - /url: "#"
                  - text: All Items
                - link [ref=e14] [cursor=pointer]:
                  - /url: https://saucelabs.com/
                  - text: About
                - link [ref=e15] [cursor=pointer]:
                  - /url: "#"
                  - text: Logout
                - link [ref=e16] [cursor=pointer]:
                  - /url: "#"
                  - text: Reset App State
              - generic [ref=e17]:
                - button [ref=e18] [cursor=pointer]: Close Menu
                - img [ref=e19]
        - generic [ref=e21]: Swag Labs
        - generic [ref=e24]: "1"
      - generic [ref=e25]:
        - generic [ref=e26]: Products
        - generic [ref=e28] [cursor=pointer]:
          - generic [ref=e29]: Name (A to Z)
          - combobox [ref=e30]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - generic [ref=e34]:
      - generic [ref=e35]:
        - link "Sauce Labs Backpack" [ref=e37] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Backpack" [ref=e38]
        - generic [ref=e39]:
          - generic [ref=e40]:
            - link "Sauce Labs Backpack" [ref=e41] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e42]: Sauce Labs Backpack
            - generic [ref=e43]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e44]:
            - generic [ref=e45]: $29.99
            - button "Remove" [ref=e46] [cursor=pointer]
      - generic [ref=e47]:
        - link "Sauce Labs Bike Light" [ref=e49] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bike Light" [ref=e50]
        - generic [ref=e51]:
          - generic [ref=e52]:
            - link "Sauce Labs Bike Light" [ref=e53] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e54]: Sauce Labs Bike Light
            - generic [ref=e55]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
          - generic [ref=e56]:
            - generic [ref=e57]: $9.99
            - button "Add to cart" [ref=e58] [cursor=pointer]
      - generic [ref=e59]:
        - link "Sauce Labs Bolt T-Shirt" [ref=e61] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Bolt T-Shirt"
        - generic [ref=e62]:
          - generic [ref=e63]:
            - link "Sauce Labs Bolt T-Shirt" [ref=e64] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e65]: Sauce Labs Bolt T-Shirt
            - generic [ref=e66]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
          - generic [ref=e67]:
            - generic [ref=e68]: $15.99
            - button "Add to cart" [ref=e69] [cursor=pointer]
      - generic [ref=e70]:
        - link "Sauce Labs Fleece Jacket" [ref=e72] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Fleece Jacket"
        - generic [ref=e73]:
          - generic [ref=e74]:
            - link "Sauce Labs Fleece Jacket" [ref=e75] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e76]: Sauce Labs Fleece Jacket
            - generic [ref=e77]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
          - generic [ref=e78]:
            - generic [ref=e79]: $49.99
            - button "Add to cart" [ref=e80] [cursor=pointer]
      - generic [ref=e81]:
        - link "Sauce Labs Onesie" [ref=e83] [cursor=pointer]:
          - /url: "#"
          - img "Sauce Labs Onesie" [ref=e84]
        - generic [ref=e85]:
          - generic [ref=e86]:
            - link "Sauce Labs Onesie" [ref=e87] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e88]: Sauce Labs Onesie
            - generic [ref=e89]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
          - generic [ref=e90]:
            - generic [ref=e91]: $7.99
            - button "Add to cart" [ref=e92] [cursor=pointer]
      - generic [ref=e93]:
        - link "Test.allTheThings() T-Shirt (Red)" [ref=e95] [cursor=pointer]:
          - /url: "#"
          - img "Test.allTheThings() T-Shirt (Red)"
        - generic [ref=e96]:
          - generic [ref=e97]:
            - link "Test.allTheThings() T-Shirt (Red)" [ref=e98] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e99]: Test.allTheThings() T-Shirt (Red)
            - generic [ref=e100]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
          - generic [ref=e101]:
            - generic [ref=e102]: $15.99
            - button "Add to cart" [ref=e103] [cursor=pointer]
  - contentinfo [ref=e104]:
    - list [ref=e105]:
      - listitem [ref=e106]:
        - link "Twitter" [ref=e107] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e108]:
        - link "Facebook" [ref=e109] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e110]:
        - link "LinkedIn" [ref=e111] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e112]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { createBdd } from 'playwright-bdd';
  2  | import { expect } from '@playwright/test';
  3  | import { test } from '../fixture/fixture';
  4  | import testdata from "../testdata/login.json";
  5  | 
  6  | const { Given, When, Then } = createBdd(test);
  7  | 
  8  | Given('user is logged in', async ({ page, appaction }) => {
  9  | 
  10 |   await page.goto('https://www.saucedemo.com');
  11 | 
  12 |   await appaction.login.username.fill(testdata.validLogin.username);
  13 |   await appaction.login.password.fill(testdata.validLogin.password);
  14 | 
  15 |   await appaction.login.loginbutton.click();
  16 | });
  17 | 
  18 | 
  19 | 
  20 | When('user clicks on Add to Cart button of a product', async ({ page,appaction }) => {
  21 | 
  22 |   await appaction.addtocart.addToCartBtn.click();
  23 | });
  24 | 
  25 | Then('product should be added to cart', async ({ page ,appaction}) => {
  26 | 
  27 |   await expect(appaction.addtocart.removeBtn).toBeVisible();
  28 | });
  29 | 
  30 | Then('cart badge should show one item', async ({ page }, count: number,appaction) => {
  31 | 
  32 |   await expect(appaction.addtocart.removeBtn).toHaveText(count.toString(1));
  33 | });
     |                                     ^ TypeError: Cannot read properties of undefined (reading 'addtocart')
```