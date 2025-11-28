const {test, expect} = require('@playwright/test');

test('Home Page', async ({page}) => {
    await page.goto('https://playwright.dev/');
    
    const pagetitle = await page.title();
    console.log('Page Title:', pagetitle);
    await expect(pagetitle).toContain('Playwright');
    
    const pageURL = await page.url();
    console.log('Page URL:', pageURL);
    await expect(page).toHaveURL('https://playwright.dev/');
    await page.close();
})