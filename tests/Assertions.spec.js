const {test, expect} = require('@playwright/test');

test('Assertions', async ({page}) => {
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F')

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    await expect(page.locator("xpath=//input[@id='FirstName']")).toBeVisible();
    const logoElement = await page.locator('.header-logo')
    await expect(logoElement).toBeVisible();

    const searchStoreBox = await page.locator('#small-searchterms')
    await expect(searchStoreBox).toBeEnabled();

    const genderMale = await page.locator('#gender-male');
    await genderMale.click();
    await expect(genderMale).toBeChecked();

    const newsletterCheckbox = await page.locator('#Newsletter');
    await expect(newsletterCheckbox).toBeChecked();

    const submitButton = await page.locator("#register-button");
    await expect(submitButton).toHaveAttribute('type', 'submit');

    await expect(await page.locator('.page-title h1')).toHaveText('Register');
    await expect(await page.locator('.page-title h1')).toContainText('gist');

    const inputEmail = await page.locator('#Email');
    await inputEmail.fill('test@email.com');
    await expect(inputEmail).toHaveValue('test@email.com');
})