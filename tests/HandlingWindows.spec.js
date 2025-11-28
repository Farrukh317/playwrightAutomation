const{test,expect, chromium} = require('@playwright/test');

test("Handling Windows", async ({page}) => {
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page1=await context.newPage();
    const page2=await context.newPage();

    const allPages = context.pages();
    console.log("Number of pages opened: " + allPages.length);

    await page1.goto('https://www.demoblaze.com/index.html');
    await expect(page1).toHaveTitle('STORE');

    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page2).toHaveTitle('OrangeHRM');
})

test.only("Handling Multiple Windows", async ({page}) => {
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const page1=await context.newPage();

    const allPages = context.pages();
    console.log("Number of pages opened: " + allPages.length);

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle('OrangeHRM');

    const pagePromise=context.waitForEvent('page');
    await page1.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[3]/div[2]/p[2]/a').click();

    const newPage=await pagePromise;
    await expect(newPage).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM');

    await page1.waitForTimeout(5000);
    await newPage.waitForTimeout(5000);

    await browser.close();
})