import { expect, test, FileChooser } from '@playwright/test';
import path from 'path/win32';

test('upload via file chooser', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    await (page.evaluate("document.getElementById('start-date').value = '2025-12-25'"));
    await page.waitForTimeout(5000);
    //     await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.locator('#singleFileInput').click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles('E:\\playwright\\export.xlsx');
    //equivalent to Thread,sleep()
    await page.waitForTimeout(5000);
    const text = await page.locator('//table[@id=\'taskTable\']/thead/tr/th[1]').textContent();
    console.log(text);
});