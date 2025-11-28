import {test, expect} from '@playwright/test';

// let page;

test.beforeEach(async ({ page }) => {
    // await browser.newPage();
    
    await page.goto('https://www.demoblaze.com/index.html')
    //login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('testuser9123');
    await page.locator('#loginpassword').fill('testpass');
    await page.locator('#logInModal .btn-primary').click();
})

test.afterEach(async({ page }) => {
    //logout
    await page.locator('#logout2').click();
})

test('Home Page Test', async ({ page }) => {
    //Home Page
    await page.waitForSelector('.hrefch');
    const products = await page.$$('.hrefch');
    // expect(products).toHaveLength(9);
    expect(products.length).toBe(9);

})


test('Add Product to Cart Test', async ({ page }) => {
    //add product to cart
    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
    await page.locator('//a[normalize-space()="Add to cart"]').click();
    //await page.on('dialog', dialog => dialog.accept());
    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Product added');
        dialog.accept();
    });

})