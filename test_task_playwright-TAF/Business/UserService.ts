import { Page } from "@playwright/test";
import { RegistrationPage, RegistrationData } from "../pages/registration";

export class UserService {
    private regPage: RegistrationPage;

    constructor(page: Page) {
        this.regPage = new RegistrationPage(page);
    }

    async register(data: RegistrationData) {
        await this.regPage.fillForm(data);
        await this.regPage.submit();
    }
}