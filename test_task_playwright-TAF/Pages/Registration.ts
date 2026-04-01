import { Locator, Page } from "@playwright/test";
import { BasePage } from "../Core/BasePage";

export type RegistrationData = {
    firstName: string;
    lastName: string;
    dob?: string;
    street: string;
    postalCode: string;
    city: string;
    state: string;
    country: string;
    phone: string;
    email: string;
    password: string;
};

export class RegistrationPage extends BasePage{
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly dob: Locator;
    readonly street: Locator;
    readonly postalCode: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly country: Locator;
    readonly phone: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly regBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.firstName = page.locator("#first_name");
        this.lastName = page.locator("#last_name");
        this.dob = page.locator("#dob");
        this.street = page.locator("#street");
        this.postalCode = page.locator("#postal_code");
        this.city = page.locator("#city");
        this.state = page.locator("#state");
        this.country = page.locator("#country");
        this.phone = page.locator("#phone");
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.regBtn = page.locator("[data-test='register-submit']");
    }

    async fillForm(data: RegistrationData) {
        await this.fill(this.firstName, data.firstName);
        await this.fill(this.lastName, data.lastName);

        if (data.dob) {
            await this.fill(this.dob, data.dob);
        }

        await this.fill(this.street, data.street);
        await this.fill(this.postalCode, data.postalCode);
        await this.fill(this.city, data.city);
        await this.fill(this.state, data.state);
        await this.country.selectOption(data.country);

        await this.fill(this.phone, data.phone);
        await this.fill(this.email, data.email);
        await this.fill(this.password, data.password);
    }

    async submit() {
        await this.click(this.regBtn);
    }
}