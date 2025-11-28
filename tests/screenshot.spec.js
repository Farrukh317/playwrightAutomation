import {test, expect} from '@playwright/test';


test('Page Screenshot', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/');
    await page.screenshot({ path: 'tests/screenshot/' + Date.now()+ 'HomePage.png' });
})

test('Full Page Screenshot', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/');
    await page.screenshot({ path: 'tests/screenshot/' + Date.now()+ 'FullPage.png', fullPage: true });
})

test.only('Element Screenshot', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/');
    await page.locator("//div[@class='product-grid home-page-product-grid']").screenshot({ path: 'tests/screenshot/' + Date.now()+ 'ElementPage.png'});
})