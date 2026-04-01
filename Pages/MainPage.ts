import {Page,Locator} from "@playwright/test";

export class MainPage{
    readonly page:Page;
    readonly searchField:Locator;
    readonly srchBtn:Locator;
    readonly element:Locator;
    readonly addToCart:Locator;
    readonly cartBtn:Locator;
    readonly proceedBtn:Locator;

    constructor(page:Page){
        this.page = page;
        this.searchField = page.locator("#search-query");
        this.srchBtn = page.locator("[data-test='search-submit']");
        this.element = page.locator(".container > a").nth(1);
        this.addToCart = page.locator("#btn-add-to-cart");
        this.cartBtn = page.locator("[data-test='nav-cart']");
        this.proceedBtn = page.locator("[data-test='proceed-1']");
    }

    async proceedToBuy(){
        await this.element.click();
        await this.addToCart.click();
        await this.cartBtn.click();
        await this.proceedBtn.click();
    }
    
    async fillField(search:string){
        await this.searchField.fill(search);
        await this.srchBtn.click();
    }
}