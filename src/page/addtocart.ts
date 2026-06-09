import { Locator, Page } from "@playwright/test";

export class AddToCartPage {

    readonly page: Page;
    readonly addToCartBtn: Locator;
    readonly removeBtn: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {

        this.page = page;
        this.addToCartBtn = page.locator('#add-to-cart-sauce-labs-backpack');
        this.removeBtn = page.locator('#remove-sauce-labs-backpack');
        this.cartBadge = page.locator(".shopping_cart_badge");
    }
}
//first test case 