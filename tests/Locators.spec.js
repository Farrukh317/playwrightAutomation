// const {test, expect} = require('@playwright/test');
import { test, expect } from '@playwright/test';

test('Locators', async ({page})=>{
    await page.goto('https://adorable-kitten-ebbd88.netlify.app/data-catalogue/aimos');

    // await page.locator("xpath=//input[@placeholder='Search']").click();
    await page.fill("xpath=//input[@placeholder='Search']", 'Data Search');

    await expect(page.locator("xpath=//input[@placeholder='Search']")).toHaveValue('Data Search');
    console.log('Search input value:', await page.locator("xpath=//input[@placeholder='Search']").inputValue());

    // await page.locator("xpath=//main//div[2]/div[1]/div[1]//div/span");
    // console.log('Title: ', await page.locator("xpath=//main//div[2]/div[1]/div[1]//div/span").textContent());

    await page.close();
})

test('multipleLocators', async ({page})=>{
    await page.goto('https://adorable-kitten-ebbd88.netlify.app/data-catalogue/aimos');

    const titles=await page.$$('//main//div[1]/div[1]//div/span');

    // for(const title of titles){
    //     const titletext= await title.textContent();
    //     console.log('Title: ', titletext);
    // }
    
    page.waitForSelector("//main//div[1]/div[1]//div/span")

    const dataCatalogueTitle=await page.$$('//main//div[1]/div[1]//div/span');
    for(const dataCatalogue of dataCatalogueTitle){
        const dataCatalogueTitle= await dataCatalogue.textContent();
        console.log('Data Catalogue Title: ', dataCatalogueTitle);
    }
})