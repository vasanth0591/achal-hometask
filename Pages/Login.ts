import { Locator ,Page } from "@playwright/test";

export class LoginPage{
    readonly page:Page;
    readonly email:Locator;
    readonly password:Locator;
    readonly loginBtn:Locator;
    
    constructor(page:Page) {
        this.page = page;
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.loginBtn = page.locator("[data-test='login-submit']");
    }
    async login(email:string,password:string){
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginBtn.click();
    }
}