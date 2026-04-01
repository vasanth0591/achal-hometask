import { test, expect } from "@playwright/test";
import { UserService } from "../business/UserService";
import { AuthService } from "../business/AuthService";
import { RegistrationData } from "../pages/registration";

test.describe("Registration", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://practicesoftwaretesting.com/');
        await page.locator("[data-test='nav-sign-in']").click();
        await page.locator("[data-test='register-link']").click();
    });

    test("Valid Registration", async ({ page }) => {
        const userService = new UserService(page);
        const authService = new AuthService(page);

        const data:RegistrationData = {
            firstName: "Achal",
            lastName: "Sharma",
            dob: "2003-05-29",
            street: "Omarh Morh",
            postalCode: "182101",
            city: "Udhampur",
            state: "J&K",
            country: "India",
            phone: "9622495657",
            email: `user_${Date.now()}@test.com`,
            password: "GeforceRTX@4050"
        };

        await userService.register(data);

        await expect(page).toHaveURL(/.*login/);

        await authService.login({
            email: data.email,
            password: data.password
        });

        await expect(page).toHaveURL(/.*account/);
    });

    test("Invalid Registration without DOB", async ({ page }) => {
        const userService = new UserService(page);

        const data:RegistrationData = {
            firstName: "Achal",
            lastName: "Sharma",
            street: "Omarh Morh",
            postalCode: "182101",
            city: "Udhampur",
            state: "J&K",
            country: "India",
            phone: "9622495657",
            email: `user_${Date.now()}@test.com`,
            password: "GeforceRTX@4050"
        };

        await userService.register(data);

        await expect(page.locator("[data-test='dob-error']")).toBeVisible();
    });
});