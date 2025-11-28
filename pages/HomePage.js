exports.HomePage = class HomePage {
    constructor(page) {
        this.page = page;
        this.productList= '//*[@id="tbodyid"]/div[3]/div/div/h4/a';
        this.addToCartButton = "//*[@id='tbodyid']/div[2]/div/a";
        this.cart= '#cartur';
    }
    async addProductToCart(productName) {
        const productList = await this.page.$$(this.productList);
        for (const product of productList) {
            if (productName === await product.textContent()) {
                await product.click();
                await this.page.waitForTimeout(5000);
                break;
            };
        };
        //await this.page.waitForTimeout(5000);
        await this.page.on('dialog', async dialog => {
                expect(dialog.message()).toBe('Product added');
                await dialog.accept();
        });
        //await this.page.waitForTimeout(5000);
        await this.page.locator(this.addToCartButton).click();
    }

    async gotoCart() {
        await this.page.locator(this.cart).click();
    }
}