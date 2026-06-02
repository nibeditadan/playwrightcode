import { test, expect } from '@playwright/test';
import { createExcel } from './data/readdata/readataandwritetoexcel';
import { mailSend } from './mail/sendmail';
import data from './data/global.json';
test(" Zoho Mail Login Test", async ({ page }) => {
    await page.goto('https://www.zoho.com/mail/login.html');
    await page.getByRole('link', { name: 'Sign In ' }).click();
    await page.getByPlaceholder('Email address or mobile number').fill(data.username)
    await page.locator('//button[@id="nextbtn"]').click();
    await page.getByPlaceholder('Enter password').fill(data.password);
    await page.locator('//button[@id="nextbtn"]').click();
    await page.locator('//div[@class="zmLChk"]').first().waitFor({ state: 'visible' });
    const receiveMail = await page.locator('//div[@class="zmLChk"]').all();
    console.log(receiveMail.length);
    let mailTitle: String[] = [];
    // test.setTimeout(50000);

    for (let i: number = 1; i <= receiveMail.length; i++) {
        await page.locator('(//span[@class="zmLSender"])[' + i + ']').click();
        const heading = await page.locator("//div[@class='zmPVHeading jsConvSB']").textContent();
        if (heading != null) {
            mailTitle.push(heading);
            console.log(heading);
        }
        await page.locator('//button[@button-id=\'close\']').click();

    }
    createExcel('export.xlsx', mailTitle);
    mailSend(mailTitle.toString());
    await page.locator('//img[@alt=\'My profile\']').click();
    await page.locator('//span[text()=\'Sign Out\']').click();



});


// Practice https://testautomationpractice.blogspot.com/