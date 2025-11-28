import {test, expect} from '@playwright/test';

test('test1@sanity', async ({browser}) => {
    console.log('Test 1');
});

test('test2@sanity', async () => {
    console.log('Test 2');
});

test('test3@reg', async ({page}) => {
    console.log('Test 3');
});

test('test4@reg', async () => {
    console.log('Test 4');
});

test('test5@sanity@reg', async () => {
    console.log('Test 5');
});

