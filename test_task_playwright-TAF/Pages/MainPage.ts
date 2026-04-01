import { Page, Locator } from "@playwright/test";
import { BasePage } from "../Core/BasePage";

export class MainPage extends BasePage {
    readonly searchField: Locator;
    readonly srchBtn: Locator;
    readonly element: Locator;
    readonly addToCart: Locator;
    readonly cartBtn: Locator;
    readonly proceedBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.searchField = page.locator("#search-query");
        this.srchBtn = page.locator("[data-test='search-submit']");
        this.element = page.locator(".container > a").nth(1);
        this.addToCart = page.locator("#btn-add-to-cart");
        this.cartBtn = page.locator("[data-test='nav-cart']");
        this.proceedBtn = page.locator("[data-test='proceed-1']");
    }

    async search(product: string) {
        await this.fill(this.searchField, product);
        await this.click(this.srchBtn);
    }

    async selectProduct() {
        await this.click(this.element);
    }

    async addProductToCart() {
        await this.click(this.addToCart);
    }

    async openCart() {
        await this.click(this.cartBtn);
    }

    async proceedCheckout() {
        await this.click(this.proceedBtn);
    }
}