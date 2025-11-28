import {test, expect} from '@playwright/test';
import { before } from 'node:test';

test.beforeAll(async ({browser}) => {
    console.log('Running before all tests');
});

test.afterAll(async () => {
    console.log('Running after all tests');
});

test.beforeEach(async ({page}) => {
    console.log('Running before each test');
});

test.afterEach(async () => {
    console.log('Running after each test');
});

test.describe.skip('Grouping Tests', () => {
    test ('Test 1', async ({page}) => {
        console.log('Test 1');
    })

    test ('Test 2', async ({page}) => {
        console.log('Test 2');
    })
});

test.describe('Additional Tests', () => {
    test ('Test 3', async ({page}) => {
        console.log('Test 3');
    })

    test ('Test 4', async ({page}) => {
        console.log('Test 4');
    })
});
