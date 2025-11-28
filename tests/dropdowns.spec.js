const {test, expect} = require('@playwright/test');

test('dropdowns', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.locator('#country').selectOption({label: 'Japan'});       //label/visible text
    // await page.locator('#country').selectOption('Japan');                //visible text
    // await page.locator('#country').selectOption({value: 'germany'});     //by using value
    // await page.locator('#country').selectOption({index: 2});             //by using index
    // await page.selectOption('#country', 'Japan');                        //by text     


    //Assertions
    //1) total number of options in dropdowns - Approach 1
    // const optionCount = await page.locator('#country  Option')
    // await expect(optionCount).toHaveCount(10);

    //2) check number of options in dropdown - Approach 2
    // const options = await page.$$('#country  Option')
    // console.log('Total options in dropdown:', options.length);
    // await expect(options.length).toBe(10);

    //3) check pesence of values in dropdown - Approach 1
    // const content=await page.locator('#country').textContent();
    // await expect(content.includes('Unknown')).toBeTruthy();

    //4) check pesence of values in dropdown - Approach 2 - using looping
    // const options=await page.$$('#country  Option');
    // let status=false;
    // for(const option of options){
    //     // console.log(await option.textContent());
    //     let value=await option.textContent();
    //     if(value.includes('France')){
    //         status=true;
    //         break;
    //     }
    // }
    // expect(status).toBeTruthy();


    //5) select option from dropdown using loop
    const options=await page.$$('#country  Option');
    for(const option of options){
        let value=await option.getAttribute('value');
        if(value.includes('France')){
            await page.selectOption("#country", value);
            break;
        }
    }
    

    // await page.waitForTimeout(1000);
})