import { test, expect } from '@playwright/test';
""


test('my test', async ({ page }) => {
    await page.goto('https://www.zoho.com/mail/login.html');
    await page.getByRole('link', { name: 'Sign In' }).click();
    await page.getByPlaceholder('Email address or mobile number').fill('email@example.com');
    // await page.getByRole('textbox', { name: 'login_id' }).fill('nibeditadan@zohomail.in');



});