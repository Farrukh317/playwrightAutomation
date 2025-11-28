const {test, expect} = require('@playwright/test');

test('handle table', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const table= await page.locator('#productTable');
    //total number of rows & columns
    const columns = await table.locator('thead tr th');
    console.log('Columns:', await columns.count());
    expect(await columns.count()).toBe(4);

    const rows = await table.locator('tbody tr');
    console.log('Rows:', await rows.count());
    expect(await rows.count()).toBe(5);
})