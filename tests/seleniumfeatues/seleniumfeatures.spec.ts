import { test, expect } from "@playwright/test";

test("Selenium Features Popup", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("//button[@id='alertBtn']").click();
    page.on('dialog', async dialog => {
        await dialog.accept('my input text'); // Fills the prompt and clicks OK
    });
    await page.waitForTimeout(5000);
    // Click OK
});