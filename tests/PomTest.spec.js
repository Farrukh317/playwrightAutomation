import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test ('test1', async ({page}) => {
    //LoginPage instance
    const loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.login('testuser9123', 'testpass');
    console.log('Test 1');
    await page.waitForTimeout(3000);

    //HomePage instance
    const homePage = new HomePage(page);
    await homePage.addProductToCart('Nexus 6');
    await homePage.gotoCart();

    //CartPage instance
    const cartPage = new CartPage(page);
    await page.waitForTimeout(3000);
    const status=await cartPage.checkProductInCart('Nexus 6');
    console.log('Final status:', status);
    expect(await status).toBe(true);
});