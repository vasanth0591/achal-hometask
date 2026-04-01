import { test, expect, Page } from "@playwright/test";
import { LoginPage } from "../Pages/Login";

let lgnPage: LoginPage;

test.beforeEach(async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await page.locator("[data-test='nav-sign-in']").click();

    lgnPage = new LoginPage(page);
});

test.describe('Login', () => {

    test("Login with Invalid credentials", async ({ page }) => {
        await lgnPage.login("sharmaachal02@gmail.com", "2345654345");

        await expect(page.locator("[data-test='login-error']")).toBeVisible();
    });

    test("Login with Valid Credentials", async ({ page }) => {
        await lgnPage.login("customer2@practicesoftwaretesting.com", "welcome01");

        await expect(page).toHaveURL(/.*account/);

        await expect(page.locator("[data-test='page-title']")).toContainText("My account");
    });

});