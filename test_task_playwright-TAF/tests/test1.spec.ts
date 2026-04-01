import { test, expect } from "@playwright/test";
import { AuthService } from "../business/AuthService";
import { LoginData } from "../Pages/Login";

test.describe("Login", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://practicesoftwaretesting.com/');
        await page.locator("[data-test='nav-sign-in']").click();
    });

    test("Login with Invalid Credentials", async ({ page }) => {
        const authService = new AuthService(page);

        const data:LoginData = {
            email: "wronguser@test.com",
            password: "wrongpassword"
        };

        await authService.login(data);

        await expect(page.locator("[data-test='login-error']")).toBeVisible();
    });

    test("Login with Valid Credentials", async ({ page }) => {
        const authService = new AuthService(page);

        const data:LoginData = {
            email: "customer2@practicesoftwaretesting.com",
            password: "welcome01"
        }

        await authService.login(data);

        await expect(page).toHaveURL(/.*account/);
        await expect(page.locator("[data-test='page-title']")).toContainText("My account");
    });

});