import { test, expect } from "@playwright/test";
import { RegistrationPage } from "../pages/registration";
import { LoginPage } from "../Pages/Login";

test.describe("Registration", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://practicesoftwaretesting.com/');
        await page.locator("[data-test='nav-sign-in']").click();
        await page.locator("[data-test='register-link']").click();
    });

    test("Valid Registration", async ({ page }) => {

        const registrationPage = new RegistrationPage(page);
        const loginPage = new LoginPage(page);

        const email = `user_${Date.now()}@test.com`;
        const password = "GeforceRTX@4050";

        await registrationPage.setName("Achal", "Sharma");
        await registrationPage.setDob("2003-05-29");
        await registrationPage.setAddress("Omarh Morh", "182101", "Udhampur", "J&K", "India");
        await registrationPage.setInfo("9622495657", email, password);
        await registrationPage.confirm();

        await expect(page).toHaveURL(/.*login/);

        await loginPage.login(email,password);

        await expect(page).toHaveURL(/.*account/);
    });

    test("Invalid Registration without DOB", async ({ page }) => {

        const registrationPage = new RegistrationPage(page);

        await registrationPage.setName("Achal", "Sharma");
        await registrationPage.setAddress("Omarh Morh", "182101", "Udhampur", "J&K", "India");
        await registrationPage.setInfo("9622495657", `user_${Date.now()}@test.com`, "GeforceRTX@4050");
        await registrationPage.confirm();

        await expect(page.locator("[data-test='dob-error']")).toBeVisible();
    });

});