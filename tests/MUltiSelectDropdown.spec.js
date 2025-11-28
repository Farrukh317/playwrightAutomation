const {test, expect} = require('@playwright/test');

test('Multiple dropdowns handling', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    // await page.selectOption('#colors', 'Blue', 'Yellow');
    

    //Assertions
    //1. check number of optiions in dropdown
    // await page.waitForSelector('#colors');
    // const options = await page.locator("#colors option")
    // await expect(options).toHaveCount(7);

    // //2. check number of options in dropdown using JS array
    // const options = await page.$$('#colors option');
    // // console.log('Total options in dropdown:', options.length);
    // await expect(options.length).toBe(7);

    //3. check presence of values in dropdown
    const options = await page.locator('#colors').textContent();
    await expect(options.includes('Blue')).toBeTruthy();
    await expect(options.includes('Black')).toBeFalsy();

    // await page.waitForTimeout(2000);
})