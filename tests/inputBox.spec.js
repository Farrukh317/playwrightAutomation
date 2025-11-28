const {test, expect} = require('@playwright/test');

test('handle inputbox', async ({page}) => {
    page.goto('https://testautomationpractice.blogspot.com/');

    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#name')).toBeEmpty();
    await expect(page.locator('#name')).toBeEditable();
    await expect(page.locator('#name')).toBeEnabled();
    
    
    await page.locator('#name').fill('Test User');
    // page.fill('#name', 'Test User');

    await page.waitForTimeout(3000);
})