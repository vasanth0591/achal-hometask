import { Locator, Page } from "@playwright/test";
import { BasePage } from "../Core/BasePage";

export type LoginData = {
    email: string;
    password: string;
};

export class LoginPage extends BasePage {
    readonly email: Locator;
    readonly password: Locator;
    readonly loginBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.loginBtn = page.locator("[data-test='login-submit']");
    }

    async enterEmail(email: string) {
        await this.fill(this.email, email);
    }

    async enterPassword(password: string) {
        await this.fill(this.password, password);
    }

    async clickLogin() {
        await this.click(this.loginBtn);
    }
}