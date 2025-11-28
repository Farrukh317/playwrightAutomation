const {test, expect} = require('@playwright/test');
const { table } = require('console');

test('Paginated Table', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#productTable')
    
    const columns = await table.locator('thead tr th')
    console.log('Columns:', await columns.count());

    const rows = await table.locator('tbody tr')
    console.log('Rows:', await rows.count());

    expect(await columns.count()).toBe(4);
    expect(await rows.count()).toBe(5);
})