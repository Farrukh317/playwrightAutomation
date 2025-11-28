const {test, expect}=require('@playwright/test');

test('checkBoxed', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('//input[@id="sunday" and @type="checkbox"]').check();

    expect(page.locator('//input[@id="sunday" and @type="checkbox"]')).toBeChecked();
    expect(page.locator('//input[@id="sunday" and @type="checkbox"]').isChecked()).toBeTruthy();

    expect(page.locator('//input[@id="tuesday" and @type="checkbox"]')).not.toBeChecked();
    // expect(page.locator('//input[@id="tuesday" and @type="checkbox"]').isChecked()).toBeFalsy();

    const isChecked = await page.locator('//input[@id="tuesday" and @type="checkbox"]').isChecked();
    expect(isChecked).toBeFalsy();


    const checkboxLocators=[
        '//input[@id="wednesday" and @type="checkbox"]',
        '//input[@id="thursday" and @type="checkbox"]',
        '//input[@id="friday" and @type="checkbox"]'
    ];

    for (const Locators of checkboxLocators){
        await page.locator(Locators).check();
    }

    for (const Locators of checkboxLocators){
        if(await page.locator(Locators).isChecked()){
            await page.locator(Locators).uncheck();
        }
    }

    await page.waitForTimeout(5000);
})