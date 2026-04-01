import { Page } from "@playwright/test";
import { LoginPage, LoginData } from "../Pages/Login";

export class AuthService {
    private loginPage: LoginPage;

    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
    }

    async login(data: LoginData) {
        await this.loginPage.enterEmail(data.email);
        await this.loginPage.enterPassword(data.password);
        await this.loginPage.clickLogin();
    }
}