import {test, expect} from '@playwright/test';

test('Home Page Test', async ({page}) => {
    await page.goto('https://www.demoblaze.com/index.html')
    //login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('testuser9123');
    await page.locator('#loginpassword').fill('testpass');
    await page.locator('#logInModal .btn-primary').click();

    //Home Page
    const products = await page.$$('.hrefch');
    expect(products).toHaveLength(9);

    //logout
    await page.locator('#logout2').click();

})


test('Add Product to Cart Test', async ({page}) => {
    await page.goto('https://www.demoblaze.com/index.html')
    //login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('testuser9123');
    await page.locator('#loginpassword').fill('testpass');
    await page.locator('#logInModal .btn-primary').click();

    //add product to cart
    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click();
    await page.locator('//a[normalize-space()="Add to cart"]').click();
    //await page.on('dialog', dialog => dialog.accept());
    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Product added');
        dialog.accept();
    });

    //logout
    await page.locator('#logout2').click();


})