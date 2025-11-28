const {test, expect} = require('@playwright/test');

test('handle inputbox', async ({page}) => {
    page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#male').check();
    // await page.check('#male');

    // const maleCheck= await expect(page.locator('#male'))
    // expect(maleCheck).toBeTruthy();
    
    const isChecked = await page.locator('#male').isChecked();
    expect(isChecked).toBeTruthy();

    // await expect(page.locator('#female')).not.isChecked();
    await expect(page.locator('#female')).not.toBeChecked();

    await page.waitForTimeout(3000);
})