import { Page } from "@playwright/test";
import { MainPage } from "../Pages/MainPage";

export class ShopService {
    private mainPage: MainPage;

    constructor(page: Page) {
        this.mainPage = new MainPage(page);
    }

    async buyProduct(product: string) {
        await this.mainPage.search(product);
        await this.mainPage.selectProduct();
        await this.mainPage.addProductToCart();
        await this.mainPage.openCart();
        await this.mainPage.proceedCheckout();
    }
}