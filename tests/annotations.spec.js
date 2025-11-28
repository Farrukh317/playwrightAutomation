import {test, expect} from '@playwright/test';

test('test1', async ({browser}) => {
    console.log('Test 1');
});

test('test2', async () => {
    console.log('Test 2');
});

test('test3', async ({page, browserName }) => {
    console.log('Test 3');
    if(browserName === 'chromium') {
        test.skip();
    }
});

test('test4', async () => {
    test.fixme();
    console.log('Test 4');
});

test('test5', async () => {
    test.fail();
    console.log('Test 5');
    expect(1).toBe(2); // This will fail
});

test('test6', async ({page, browserName }) => {
    console.log('Test 6');
    if(browserName === 'firefox') {
        test.fail();
    }
});

test('test7', async ({page, browserName }) => {
    //test.slow();
    test.setTimeout(5000);
    await page.goto('https://www.demoblaze.com/index.html');
    console.log('Test 7');
});